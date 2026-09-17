import React, { useState } from 'react';
import { Upload, ImageIcon, Download, Check, AlertCircle } from 'lucide-react';

export function JPGToPNG() {
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleFileChange = (e) => {
    setError('');
    setSuccess(false);
    const selected = e.target.files[0];
    if (selected) {
      // Allow only jpeg/jpg uploads
      const isJpg = selected.type === 'image/jpeg' || selected.type === 'image/jpg';
      if (!isJpg) {
        setError('Please upload a valid JPG/JPEG image.');
        return;
      }
      setFile(selected);
      setPreviewUrl(URL.createObjectURL(selected));
    }
  };

  const convertToPNG = () => {
    if (!file) return;

    setIsProcessing(true);
    setError('');
    setSuccess(false);

    const img = new Image();
    img.src = previewUrl;

    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');

        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;

        // Draw image onto canvas
        ctx.drawImage(img, 0, 0);

        // Convert and download as image/png
        canvas.toBlob((blob) => {
          if (blob) {
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `${file.name.split('.')[0]}.png`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            setSuccess(true);
            setFile(null);
          }
          setIsProcessing(false);
        }, 'image/png');
      } catch (err) {
        console.error('Conversion error:', err);
        setError('Failed to convert image to PNG.');
        setIsProcessing(false);
      }
    };
  };

  return (
    <div class="space-y-6 max-w-lg mx-auto">
      
      {/* Upload Zone */}
      {!file ? (
        <div class="border-2 border-dashed border-slate-200 hover:border-brand-500 rounded-section p-8 text-center bg-slate-50/50 hover:bg-slate-50 transition-colors cursor-pointer relative">
          <input
            type="file"
            accept="image/jpeg,image/jpg"
            onChange={handleFileChange}
            class="absolute inset-0 opacity-0 cursor-pointer"
          />
          <div class="space-y-2">
            <div class="h-12 w-12 bg-white rounded-full flex items-center justify-center mx-auto shadow-sm text-slate-400">
              <Upload class="h-6 w-6" />
            </div>
            <h3 class="font-bold text-slate-800 text-sm">Select JPG image to convert</h3>
            <p class="text-xs text-slate-400">Supports JPG and JPEG formats. Processes offline.</p>
          </div>
        </div>
      ) : (
        <div class="flex items-center justify-between p-4 bg-slate-50 border border-slate-200 rounded-card text-xs">
          <div class="flex items-center gap-2 truncate">
            <ImageIcon class="h-4.5 w-4.5 text-brand-500 shrink-0" />
            <span class="font-bold text-slate-700 truncate">{file.name}</span>
          </div>
          <button
            onClick={() => { setFile(null); setPreviewUrl(''); }}
            class="text-[10px] font-semibold text-rose-500 hover:underline"
          >
            Remove
          </button>
        </div>
      )}

      {/* Alerts */}
      {error && (
        <div class="p-3.5 bg-rose-50 border border-rose-100 text-rose-800 rounded-card text-xs flex gap-2">
          <AlertCircle class="h-4.5 w-4.5 shrink-0" /> {error}
        </div>
      )}

      {success && (
        <div class="p-3.5 bg-emerald-50 border border-emerald-100 text-emerald-800 rounded-card text-xs flex gap-2">
          <Check class="h-4.5 w-4.5 shrink-0" /> Image converted to PNG and downloaded successfully!
        </div>
      )}

      {file && (
        <button
          onClick={convertToPNG}
          disabled={isProcessing}
          class="btn-primary w-full"
        >
          <Download class="h-4.5 w-4.5" /> {isProcessing ? 'Converting...' : 'Convert to PNG'}
        </button>
      )}

    </div>
  );
}

export default JPGToPNG;
