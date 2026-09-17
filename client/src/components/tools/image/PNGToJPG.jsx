import React, { useState } from 'react';
import { Upload, ImageIcon, Download, Check, AlertCircle } from 'lucide-react';

export function PNGToJPG() {
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [quality, setQuality] = useState(90); // 90% default quality
  const [isProcessing, setIsProcessing] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleFileChange = (e) => {
    setError('');
    setSuccess(false);
    const selected = e.target.files[0];
    if (selected) {
      const isPng = selected.type === 'image/png';
      if (!isPng) {
        setError('Please upload a valid PNG image.');
        return;
      }
      setFile(selected);
      setPreviewUrl(URL.createObjectURL(selected));
    }
  };

  const convertToJPG = () => {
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

        // Draw solid white background (since JPEGs do not support transparency)
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Draw image onto white canvas background
        ctx.drawImage(img, 0, 0);

        // Convert and download
        canvas.toBlob((blob) => {
          if (blob) {
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `${file.name.split('.')[0]}.jpg`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            setSuccess(true);
            setFile(null);
          }
          setIsProcessing(false);
        }, 'image/jpeg', quality / 100);
      } catch (err) {
        console.error('PNG to JPG conversion error:', err);
        setError('Failed to convert image to JPG.');
        setIsProcessing(false);
      }
    };
  };

  return (
    <div class="space-y-6 max-w-lg mx-auto">
      
      {/* Upload Box */}
      {!file ? (
        <div class="border-2 border-dashed border-slate-200 hover:border-brand-500 rounded-section p-8 text-center bg-slate-50/50 hover:bg-slate-50 transition-colors cursor-pointer relative">
          <input
            type="file"
            accept="image/png"
            onChange={handleFileChange}
            class="absolute inset-0 opacity-0 cursor-pointer"
          />
          <div class="space-y-2">
            <div class="h-12 w-12 bg-white rounded-full flex items-center justify-center mx-auto shadow-sm text-slate-400">
              <Upload class="h-6 w-6" />
            </div>
            <h3 class="font-bold text-slate-800 text-sm">Select PNG image to convert</h3>
            <p class="text-xs text-slate-400">Processes offline. Solid white background applied automatically.</p>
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
          <Check class="h-4.5 w-4.5 shrink-0" /> Image converted to JPG and downloaded successfully!
        </div>
      )}

      {file && (
        <div class="space-y-4 pt-4 border-t border-slate-100 animate-fade-in-up">
          {/* Quality Slider */}
          <div class="space-y-2">
            <div class="flex justify-between items-center text-xs font-bold text-slate-500 uppercase tracking-wide">
              <span>Output JPEG Quality</span>
              <span class="text-brand-600">{quality}%</span>
            </div>
            <input
              type="range"
              min="10"
              max="100"
              value={quality}
              onChange={(e) => setQuality(parseInt(e.target.value))}
              class="w-full h-1.5 bg-slate-150 rounded-lg appearance-none cursor-pointer accent-brand-500"
            />
          </div>

          <button
            onClick={convertToJPG}
            disabled={isProcessing}
            class="btn-primary w-full"
          >
            <Download class="h-4.5 w-4.5" /> {isProcessing ? 'Converting...' : 'Convert to JPG'}
          </button>
        </div>
      )}

    </div>
  );
}

export default PNGToJPG;
