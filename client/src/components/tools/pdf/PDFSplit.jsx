import React, { useState } from 'react';
import { PDFDocument } from 'pdf-lib';
import { Upload, File, Download, Check, AlertCircle } from 'lucide-react';

export function PDFSplit() {
  const [file, setFile] = useState(null);
  const [ranges, setRanges] = useState('1-2');
  const [isProcessing, setIsProcessing] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleFileChange = (e) => {
    setError('');
    setSuccess(false);
    const selected = e.target.files[0];
    if (selected) {
      if (selected.type !== 'application/pdf') {
        setError('Only PDF files are supported.');
        return;
      }
      setFile(selected);
    }
  };

  const handleSplit = async (e) => {
    if (e) e.preventDefault();
    if (!file) {
      setError('Please upload a PDF file.');
      return;
    }

    setIsProcessing(true);
    setError('');
    setSuccess(false);

    try {
      const fileBuffer = await file.arrayBuffer();
      const srcDoc = await PDFDocument.load(fileBuffer);
      const totalPages = srcDoc.getPageCount();

      // Parse range string (e.g. "1-3, 5" -> [0, 1, 2, 4])
      const pagesToExtract = [];
      const parts = ranges.split(',');

      for (let part of parts) {
        const cleanPart = part.trim();
        if (cleanPart.includes('-')) {
          const [startStr, endStr] = cleanPart.split('-');
          const start = parseInt(startStr.trim());
          const end = parseInt(endStr.trim());

          if (isNaN(start) || isNaN(end) || start < 1 || end > totalPages || start > end) {
            throw new Error(`Invalid page range: ${cleanPart}. Total pages = ${totalPages}.`);
          }

          for (let p = start; p <= end; p++) {
            pagesToExtract.push(p - 1); // 0-indexed
          }
        } else {
          const page = parseInt(cleanPart);
          if (isNaN(page) || page < 1 || page > totalPages) {
            throw new Error(`Invalid page number: ${cleanPart}. Total pages = ${totalPages}.`);
          }
          pagesToExtract.push(page - 1);
        }
      }

      if (pagesToExtract.length === 0) {
        throw new Error('No pages selected to extract.');
      }

      // Create new PDF doc and copy pages
      const newPdf = await PDFDocument.create();
      const copiedPages = await newPdf.copyPages(srcDoc, pagesToExtract);
      copiedPages.forEach(page => newPdf.addPage(page));

      const pdfBytes = await newPdf.save();

      // Download
      const blob = new Blob([pdfBytes], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `split_${file.name}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setSuccess(true);
    } catch (err) {
      console.error('PDF Split Error:', err);
      setError(err.message || 'Error occurred while splitting the PDF.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div class="space-y-6 max-w-md mx-auto">
      
      {/* File Upload Zone */}
      {!file ? (
        <div class="border-2 border-dashed border-slate-200 hover:border-brand-500 rounded-section p-8 text-center bg-slate-50/50 hover:bg-slate-50 transition-colors cursor-pointer relative">
          <input
            type="file"
            accept="application/pdf"
            onChange={handleFileChange}
            class="absolute inset-0 opacity-0 cursor-pointer"
          />
          <div class="space-y-2">
            <div class="h-12 w-12 bg-white rounded-full flex items-center justify-center mx-auto shadow-sm text-slate-400">
              <Upload class="h-6 w-6" />
            </div>
            <h3 class="font-bold text-slate-800 text-sm">Select PDF to split</h3>
            <p class="text-xs text-slate-400 font-medium">Files are processed offline in your browser memory.</p>
          </div>
        </div>
      ) : (
        <div class="flex items-center justify-between p-4 bg-slate-50 border border-slate-200 rounded-card text-xs">
          <div class="flex items-center gap-2 truncate">
            <File class="h-4.5 w-4.5 text-brand-500 shrink-0" />
            <span class="font-bold text-slate-700 truncate">{file.name}</span>
          </div>
          <button
            onClick={() => setFile(null)}
            class="text-[10px] font-semibold text-rose-500 hover:underline"
          >
            Remove
          </button>
        </div>
      )}

      {/* Errors and Success displays */}
      {error && (
        <div class="p-3.5 bg-rose-50 border border-rose-100 text-rose-800 rounded-card text-xs flex gap-2 animate-fade-in-up">
          <AlertCircle class="h-4.5 w-4.5 shrink-0" /> {error}
        </div>
      )}

      {success && (
        <div class="p-3.5 bg-emerald-50 border border-emerald-100 text-emerald-800 rounded-card text-xs flex gap-2 animate-fade-in-up">
          <Check class="h-4.5 w-4.5 shrink-0" /> Selected pages split and downloaded successfully!
        </div>
      )}

      {file && (
        <form onSubmit={handleSplit} class="space-y-4 pt-4 border-t border-slate-100 animate-fade-in-up">
          <div class="space-y-1">
            <label class="text-xs font-bold text-slate-500 uppercase tracking-wider block">Page Range to Extract</label>
            <input
              type="text"
              value={ranges}
              onChange={(e) => setRanges(e.target.value)}
              placeholder="e.g. 1-3, 5"
              required
            />
            <span class="text-[10px] text-slate-400 leading-tight block">Use hyphen for ranges (e.g., 1-5) and commas to separate page blocks.</span>
          </div>

          <button
            type="submit"
            disabled={isProcessing}
            class="btn-primary w-full"
          >
            <Download class="h-4.5 w-4.5" /> {isProcessing ? 'Processing...' : 'Split & Download'}
          </button>
        </form>
      )}

    </div>
  );
}

export default PDFSplit;
