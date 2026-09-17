import React, { useState } from 'react';
import { PDFDocument, degrees } from 'pdf-lib';
import { Upload, File, Download, Check, AlertCircle, RotateCw } from 'lucide-react';

export function PDFRotate() {
  const [file, setFile] = useState(null);
  const [rotationAngle, setRotationAngle] = useState(90); // 90, 180, 270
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

  const handleRotate = async (e) => {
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
      const pages = pdfDoc.getPages();

      // Rotate each page in the document
      pages.forEach(page => {
        const currentRotation = page.getRotation().angle;
        // Rotate page clockwise
        page.setRotation(degrees((currentRotation + rotationAngle) % 360));
      });

      const pdfBytes = await pdfDoc.save();

      // Download
      const blob = new Blob([pdfBytes], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `rotated_${file.name}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setSuccess(true);
    } catch (err) {
      console.error('PDF Rotate Error:', err);
      setError('Error occurred while rotating the PDF.');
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
            <h3 class="font-bold text-slate-800 text-sm">Select PDF to rotate</h3>
            <p class="text-xs text-slate-400 font-medium">Rotation processes entirely in browser memory.</p>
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

      {/* Message alerts */}
      {error && (
        <div class="p-3.5 bg-rose-50 border border-rose-100 text-rose-800 rounded-card text-xs flex gap-2 animate-fade-in-up">
          <AlertCircle class="h-4.5 w-4.5 shrink-0" /> {error}
        </div>
      )}

      {success && (
        <div class="p-3.5 bg-emerald-50 border border-emerald-100 text-emerald-800 rounded-card text-xs flex gap-2 animate-fade-in-up">
          <Check class="h-4.5 w-4.5 shrink-0" /> PDF pages rotated and downloaded successfully!
        </div>
      )}

      {file && (
        <form onSubmit={handleRotate} class="space-y-4 pt-4 border-t border-slate-100 animate-fade-in-up">
          <div class="space-y-1">
            <label class="text-xs font-bold text-slate-500 uppercase tracking-wider block">Rotation Angle</label>
            <select
              value={rotationAngle}
              onChange={(e) => setRotationAngle(parseInt(e.target.value))}
              class="w-full font-semibold"
            >
              <option value="90">90&deg; Clockwise</option>
              <option value="180">180&deg; Clockwise</option>
              <option value="270">270&deg; Clockwise</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={isProcessing}
            class="btn-primary w-full"
          >
            <RotateCw class="h-4.5 w-4.5 animate-spin-slow" /> {isProcessing ? 'Processing...' : 'Rotate & Download'}
          </button>
        </form>
      )}

    </div>
  );
}

export default PDFRotate;
