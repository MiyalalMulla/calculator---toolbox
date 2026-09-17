import React, { useState, useEffect } from 'react';
import { Upload, Image as ImageIcon, Download, Check, AlertCircle } from 'lucide-react';

export function ImageCompressor() {
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [quality, setQuality] = useState(80); // 80% default
  const [compressedBlob, setCompressedBlob] = useState(null);
  const [compressedUrl, setCompressedUrl] = useState('');
  const [originalSize, setOriginalSize] = useState(0);
  const [compressedSize, setCompressedSize] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState('');

  const handleFileChange = (e) => {
    setError('');
    const selected = e.target.files[0];
    if (selected) {
      if (!selected.type.startsWith('image/')) {
        setError('Please upload a valid image file.');
        return;
      }
      setFile(selected);
      setOriginalSize(selected.size);
      setPreviewUrl(URL.createObjectURL(selected));
    }
  };

  // Perform compression when file or quality slider shifts
  useEffect(() => {
    if (!file) return;

    setIsProcessing(true);
    const img = new Image();
    img.src = previewUrl;

    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');

      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;

      // Draw original onto canvas
      ctx.drawImage(img, 0, 0);

      // Convert canvas to compressed jpeg stream
      canvas.toBlob(
        (blob) => {
          if (blob) {
            setCompressedBlob(blob);
            setCompressedSize(blob.size);
            if (compressedUrl) URL.revokeObjectURL(compressedUrl);
            setCompressedUrl(URL.createObjectURL(blob));
          }
          setIsProcessing(false);
        },
        'image/jpeg',
        quality / 100
      );
    };

    img.onerror = () => {
      setError('Failed to load image.');
      setIsProcessing(false);
    };
  }, [file, quality, previewUrl]);

  const handleDownload = () => {
    if (!compressedUrl) return;
    const link = document.createElement('a');
    link.href = compressedUrl;
    link.download = `compressed_${file.name.split('.')[0]}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div class="space-y-6 max-w-lg mx-auto">
      
      {/* Upload Zone */}
      {!file ? (
        <div class="border-2 border-dashed border-slate-200 hover:border-brand-500 rounded-section p-8 text-center bg-slate-50/50 hover:bg-slate-50 transition-colors cursor-pointer relative">
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            class="absolute inset-0 opacity-0 cursor-pointer"
          />
          <div class="space-y-2">
            <div class="h-12 w-12 bg-white rounded-full flex items-center justify-center mx-auto shadow-sm text-slate-400">
              <Upload class="h-6 w-6" />
            </div>
            <h3 class="font-bold text-slate-800 text-sm">Select Image to compress</h3>
            <p class="text-xs text-slate-400">Supports JPG, PNG, and WebP. Processed offline.</p>
          </div>
        </div>
      ) : (
        <div class="flex items-center justify-between p-4 bg-slate-50 border border-slate-200 rounded-card text-xs">
          <div class="flex items-center gap-2 truncate">
            <ImageIcon class="h-4.5 w-4.5 text-brand-500 shrink-0" />
            <span class="font-bold text-slate-700 truncate">{file.name}</span>
            <span class="text-[10px] text-slate-400">({(originalSize / 1024).toFixed(1)} KB)</span>
          </div>
          <button
            onClick={() => { setFile(null); setCompressedBlob(null); }}
            class="text-[10px] font-semibold text-rose-500 hover:underline"
          >
            Remove
          </button>
        </div>
      )}

      {error && (
        <div class="p-3.5 bg-rose-50 border border-rose-100 text-rose-800 rounded-card text-xs flex gap-2">
          <AlertCircle class="h-4.5 w-4.5 shrink-0" /> {error}
        </div>
      )}

      {file && (
        <div class="space-y-6 pt-4 border-t border-slate-100 animate-fade-in-up">
          
          {/* Quality Slider */}
          <div class="space-y-2">
            <div class="flex justify-between items-center text-xs font-bold text-slate-500 uppercase tracking-wide">
              <span>Compression Quality</span>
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

          {/* Sizing Comparison panel */}
          <div class="grid grid-cols-2 gap-4 bg-slate-50 p-4 rounded-card border border-slate-100 text-center">
            <div>
              <span class="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">Original Size</span>
              <span class="text-base font-extrabold text-slate-700 block">{(originalSize / 1024).toFixed(1)} KB</span>
            </div>
            <div class="border-l border-slate-200">
              <span class="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">Compressed Size</span>
              <span class="text-base font-extrabold text-brand-600 block">
                {isProcessing ? 'Estimating...' : `${(compressedSize / 1024).toFixed(1)} KB`}
              </span>
              {compressedSize > 0 && !isProcessing && (
                <span class="text-[9px] font-bold text-emerald-600 mt-0.5 block">
                  {Math.round((1 - compressedSize / originalSize) * 100)}% Smallest
                </span>
              )}
            </div>
          </div>

          {/* Trigger Download */}
          <button
            onClick={handleDownload}
            disabled={isProcessing || !compressedUrl}
            class="btn-primary w-full"
          >
            <Download class="h-4.5 w-4.5" /> Download Compressed Image
          </button>
        </div>
      )}

    </div>
  );
}

export default ImageCompressor;
