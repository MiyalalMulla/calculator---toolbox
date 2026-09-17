import React, { useState } from 'react';
import { PDFDocument } from 'pdf-lib';
import { Upload, File, Download, Check, AlertCircle } from 'lucide-react';

export function PDFCompress() {
  const [file, setFile] = useState(null);
  const [originalSize, setOriginalSize] = useState(0);
  const [compressedSize, setCompressedSize] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleFileChange = (e) => {
    setError('');
    setSuccess(false);
    setCompressedSize(0);
    
    const selected = e.target.files[0];
    if (selected) {
      if (selected.type !== 'application/pdf') {
        setError('Only PDF files are supported.');
        return;
      }
      setFile(selected);
      setOriginalSize(selected.size);
    }
  };

  const handleCompress = async (e) => {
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
      const pdfDoc = await PDFDocument.load(fileBuffer);
      
      // Perform client-side compression:
      // 1. Remove redundant document metadata info (Author, Creator, Producer, Title, etc.)
      pdfDoc.setTitle('');
      pdfDoc.setAuthor('');
      pdfDoc.setSubject('');
      pdfDoc.setCreator('');
      pdfDoc.setProducer('');

      // 2. Compress PDF object streams on save (using object stream flags)
      const compressedBytes = await pdfDoc.save({
        useObjectStreams: true,
        addOriginalLineBreaks: false
      });

      setCompressedSize(compressedBytes.length);

      // 3. Trigger Download
      const blob = new Blob([compressedBytes], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `compressed_${file.name}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setSuccess(true);
    } catch (err) {
      console.error('PDF Compress Error:', err);
      setError('Failed to compress PDF document.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div class="space-y-6 max-w-md mx-auto">
      
      {/* File Upload Area */}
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
            <h3 class="font-bold text-slate-800 text-sm">Select PDF to compress</h3>
            <p class="text-xs text-slate-400">Compress object streams offline in browser memory.</p>
          </div>
        </div>
      ) : (
        <div class="flex items-center justify-between p-4 bg-slate-50 border border-slate-200 rounded-card text-xs">
          <div class="flex items-center gap-2 truncate">
            <File class="h-4.5 w-4.5 text-brand-500 shrink-0" />
            <span class="font-bold text-slate-700 truncate">{file.name}</span>
            <span class="text-[10px] text-slate-400">({(originalSize / (1024 * 1024)).toFixed(2)} MB)</span>
          </div>
          <button
            onClick={() => { setFile(null); setCompressedSize(0); }}
            class="text-[10px] font-semibold text-rose-500 hover:underline"
          >
            Remove
          </button>
        </div>
      )}

      {/* Alerts */}
      {error && (
        <div class="p-3.5 bg-rose-50 border border-rose-100 text-rose-800 rounded-card text-xs flex gap-2 animate-fade-in-up">
          <AlertCircle class="h-4.5 w-4.5 shrink-0" /> {error}
        </div>
      )}

      {success && (
        <div class="p-3.5 bg-emerald-50 border border-emerald-100 text-emerald-800 rounded-card text-xs flex flex-col gap-1.5 animate-fade-in-up">
          <div class="flex gap-2">
            <Check class="h-4.5 w-4.5 shrink-0" /> PDF compressed successfully!
          </div>
          {compressedSize > 0 && (
            <div class="text-[10px] text-slate-500 pl-6">
              Original Size: <span class="font-bold">{(originalSize / 1024).toFixed(1)} KB</span> | 
              Compressed Size: <span class="font-bold">{(compressedSize / 1024).toFixed(1)} KB</span> 
              ({Math.round((1 - compressedSize / originalSize) * 100)}% savings)
            </div>
          )}
        </div>
      )}

      {file && (
        <button
          onClick={handleCompress}
          disabled={isProcessing}
          class="btn-primary w-full"
        >
          {isProcessing ? 'Compressing...' : 'Compress & Download'}
        </button>
      )}

    </div>
  );
}

export default PDFCompress;
