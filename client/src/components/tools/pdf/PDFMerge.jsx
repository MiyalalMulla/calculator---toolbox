import React, { useState } from 'react';
import { PDFDocument } from 'pdf-lib';
import { Upload, File, Trash2, ArrowUp, ArrowDown, Download, Check, AlertCircle } from 'lucide-react';

export function PDFMerge() {
  const [files, setFiles] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB limit per file

  const handleFileChange = (e) => {
    setError('');
    setSuccess(false);
    const selected = Array.from(e.target.files);
    
    const validFiles = selected.filter(file => {
      if (file.type !== 'application/pdf') {
        setError('Only PDF files are supported.');
        return false;
      }
      if (file.size > MAX_FILE_SIZE) {
        setError('Some files exceed the 10MB size limit.');
        return false;
      }
      return true;
    });

    setFiles(prev => [...prev, ...validFiles]);
  };

  const removeFile = (idx) => {
    setFiles(prev => prev.filter((_, i) => i !== idx));
  };

  const moveFile = (idx, direction) => {
    if (direction === 'up' && idx === 0) return;
    if (direction === 'down' && idx === files.length - 1) return;

    const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
    const updated = [...files];
    const temp = updated[idx];
    updated[idx] = updated[targetIdx];
    updated[targetIdx] = temp;
    setFiles(updated);
  };

  const mergePDFs = async () => {
    if (files.length < 2) {
      setError('Please upload at least 2 PDF files to merge.');
      return;
    }

    setIsProcessing(true);
    setProgress(10);
    setError('');
    
    try {
      // 1. Create a fresh PDF document
      const mergedPdf = await PDFDocument.create();
      
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        
        // Read file bytes
        const fileBuffer = await file.arrayBuffer();
        
        // Load into pdf-lib
        const srcDoc = await PDFDocument.load(fileBuffer);
        
        // Copy all pages
        const pageIndices = srcDoc.getPageIndices();
        const copiedPages = await mergedPdf.copyPages(srcDoc, pageIndices);
        
        // Add pages to output doc
        copiedPages.forEach((page) => mergedPdf.addPage(page));
        
        // Update progress bar
        setProgress(Math.round(((i + 1) / files.length) * 80) + 10);
      }

      // 2. Save document to bytes
      const pdfBytes = await mergedPdf.save();
      setProgress(95);

      // 3. Create browser download link
      const blob = new Blob([pdfBytes], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      
      const link = document.createElement('a');
      link.href = url;
      link.download = 'merged_document.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      setProgress(100);
      setSuccess(true);
      setFiles([]);
    } catch (err) {
      console.error('PDF Merge Error:', err);
      setError('An error occurred while compiling your PDFs. Ensure your files are not password-protected.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDragOver = (e) => e.preventDefault();

  const handleDrop = (e) => {
    e.preventDefault();
    setError('');
    setSuccess(false);
    
    if (e.dataTransfer.files) {
      const selected = Array.from(e.dataTransfer.files);
      const validFiles = selected.filter(file => {
        if (file.type !== 'application/pdf') {
          setError('Only PDF files are supported.');
          return false;
        }
        if (file.size > MAX_FILE_SIZE) {
          setError('Some files exceed the 10MB size limit.');
          return false;
        }
        return true;
      });
      setFiles(prev => [...prev, ...validFiles]);
    }
  };

  return (
    <div class="space-y-6">
      
      {/* Drag & Drop Upload Zone */}
      <div
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        class="border-2 border-dashed border-slate-200 hover:border-brand-500 rounded-section p-8 text-center bg-slate-50/50 hover:bg-slate-50 transition-colors cursor-pointer relative"
      >
        <input
          type="file"
          multiple
          accept="application/pdf"
          onChange={handleFileChange}
          class="absolute inset-0 opacity-0 cursor-pointer"
        />
        <div class="space-y-2">
          <div class="h-12 w-12 bg-white rounded-full flex items-center justify-center mx-auto shadow-sm text-slate-400">
            <Upload class="h-6 w-6" />
          </div>
          <h3 class="font-bold text-slate-800 text-sm">Drag and drop your PDF files here</h3>
          <p class="text-xs text-slate-400">or click to browse. Max size 10MB per file.</p>
        </div>
      </div>

      {/* Errors display */}
      {error && (
        <div class="p-3.5 bg-rose-50 border border-rose-100 text-rose-800 rounded-card text-xs flex gap-2 animate-fade-in-up">
          <AlertCircle class="h-4.5 w-4.5 shrink-0" /> {error}
        </div>
      )}

      {/* Success banner */}
      {success && (
        <div class="p-3.5 bg-emerald-50 border border-emerald-100 text-emerald-800 rounded-card text-xs flex gap-2 animate-fade-in-up">
          <Check class="h-4.5 w-4.5 shrink-0" /> PDFs compiled and downloaded successfully!
        </div>
      )}

      {/* Uploaded File List */}
      {files.length > 0 && (
        <div class="space-y-3">
          <h4 class="text-xs font-bold text-slate-500 uppercase tracking-wider">File Sequence</h4>
          <div class="space-y-2 max-h-60 overflow-y-auto pr-1">
            {files.map((file, idx) => (
              <div
                key={idx}
                class="flex items-center justify-between p-3 bg-white border border-slate-100 rounded-card shadow-sm text-xs animate-fade-in-up"
              >
                <div class="flex items-center gap-2 truncate">
                  <File class="h-4 w-4 text-brand-500 shrink-0" />
                  <span class="font-semibold text-slate-700 truncate">{file.name}</span>
                  <span class="text-[10px] text-slate-400">({(file.size / (1024 * 1024)).toFixed(2)} MB)</span>
                </div>

                <div class="flex items-center gap-1">
                  <button
                    onClick={() => moveFile(idx, 'up')}
                    disabled={idx === 0}
                    class="p-1 hover:bg-slate-50 disabled:text-slate-200 rounded"
                    title="Move up"
                  >
                    <ArrowUp class="h-3.5 w-3.5" />
                  </button>
                  <button
                    onClick={() => moveFile(idx, 'down')}
                    disabled={idx === files.length - 1}
                    class="p-1 hover:bg-slate-50 disabled:text-slate-200 rounded"
                    title="Move down"
                  >
                    <ArrowDown class="h-3.5 w-3.5" />
                  </button>
                  <button
                    onClick={() => removeFile(idx)}
                    class="p-1 hover:bg-rose-50 text-rose-500 rounded ml-2"
                    title="Delete file"
                  >
                    <Trash2 class="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Merge Trigger Button */}
          <div class="pt-4 border-t border-slate-100 flex items-center justify-between">
            <button
              onClick={mergePDFs}
              disabled={isProcessing}
              class="btn-primary"
            >
              <Download class="h-4.5 w-4.5" /> Merge & Download
            </button>
            
            {isProcessing && (
              <div class="flex items-center gap-2">
                <div class="w-24 bg-slate-100 rounded-full h-1.5 overflow-hidden">
                  <div class="bg-brand-500 h-1.5 transition-all duration-300" style={{ width: `${progress}%` }}></div>
                </div>
                <span class="text-[10px] text-slate-400 font-bold">{progress}%</span>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}

export default PDFMerge;
