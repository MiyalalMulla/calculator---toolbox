import React, { useState, useEffect } from 'react';
import { Upload, Image as ImageIcon, Download, Check, AlertCircle, Link as LinkIcon, Link2Off } from 'lucide-react';

export function ImageResizer() {
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [width, setWidth] = useState(0);
  const [height, setHeight] = useState(0);
  const [aspectRatio, setAspectRatio] = useState(1);
  const [lockAspectRatio, setLockAspectRatio] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleFileChange = (e) => {
    setError('');
    setSuccess(false);
    const selected = e.target.files[0];
    if (selected) {
      if (!selected.type.startsWith('image/')) {
        setError('Please upload a valid image file.');
        return;
      }
      setFile(selected);
      const url = URL.createObjectURL(selected);
      setPreviewUrl(url);

      // Load image to get original dimensions
      const img = new Image();
      img.src = url;
      img.onload = () => {
        setWidth(img.naturalWidth);
        setHeight(img.naturalHeight);
        setAspectRatio(img.naturalWidth / img.naturalHeight);
      };
    }
  };

  const handleWidthChange = (val) => {
    const num = Math.max(1, parseInt(val) || 0);
    setWidth(num);
    if (lockAspectRatio) {
      setHeight(Math.round(num / aspectRatio));
    }
  };

  const handleHeightChange = (val) => {
    const num = Math.max(1, parseInt(val) || 0);
    setHeight(num);
    if (lockAspectRatio) {
      setWidth(Math.round(num * aspectRatio));
    }
  };

  const resizeImage = () => {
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

        canvas.width = width;
        canvas.height = height;

        // Draw rescaled image
        ctx.drawImage(img, 0, 0, width, height);

        // Convert and download
        canvas.toBlob((blob) => {
          if (blob) {
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `resized_${file.name}`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            setSuccess(true);
          }
          setIsProcessing(false);
        }, file.type);
      } catch (err) {
        console.error('Image resize error:', err);
        setError('Failed to resize image.');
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
            accept="image/*"
            onChange={handleFileChange}
            class="absolute inset-0 opacity-0 cursor-pointer"
          />
          <div class="space-y-2">
            <div class="h-12 w-12 bg-white rounded-full flex items-center justify-center mx-auto shadow-sm text-slate-400">
              <Upload class="h-6 w-6" />
            </div>
            <h3 class="font-bold text-slate-800 text-sm">Select Image to resize</h3>
            <p class="text-xs text-slate-400">Lock dimensions or resize freely client-side.</p>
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

      {/* Message banners */}
      {error && (
        <div class="p-3.5 bg-rose-50 border border-rose-100 text-rose-800 rounded-card text-xs flex gap-2">
          <AlertCircle class="h-4.5 w-4.5 shrink-0" /> {error}
        </div>
      )}

      {success && (
        <div class="p-3.5 bg-emerald-50 border border-emerald-100 text-emerald-800 rounded-card text-xs flex gap-2">
          <Check class="h-4.5 w-4.5 shrink-0" /> Image resized and downloaded successfully!
        </div>
      )}

      {file && (
        <div class="space-y-6 pt-4 border-t border-slate-100 animate-fade-in-up">
          
          {/* Sizing inputs */}
          <div class="flex items-center justify-center gap-4">
            <div class="space-y-1 w-full">
              <span class="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Width (px)</span>
              <input
                type="number"
                value={width}
                onChange={(e) => handleWidthChange(e.target.value)}
                min="1"
                class="w-full text-center text-sm"
              />
            </div>
            
            {/* Lock Aspect ratio button */}
            <button
              type="button"
              onClick={() => setLockAspectRatio(prev => !prev)}
              class={`p-2 border rounded-full mt-5 transition-colors shrink-0 ${
                lockAspectRatio 
                  ? 'border-brand-100 bg-brand-50 text-brand-600' 
                  : 'border-slate-200 text-slate-400'
              }`}
              title={lockAspectRatio ? "Aspect ratio locked" : "Aspect ratio unlocked"}
            >
              {lockAspectRatio ? <LinkIcon class="h-4 w-4" /> : <Link2Off class="h-4 w-4" />}
            </button>

            <div class="space-y-1 w-full">
              <span class="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Height (px)</span>
              <input
                type="number"
                value={height}
                onChange={(e) => handleHeightChange(e.target.value)}
                min="1"
                class="w-full text-center text-sm"
              />
            </div>
          </div>

          <button
            onClick={resizeImage}
            disabled={isProcessing || !width || !height}
            class="btn-primary w-full"
          >
            <Download class="h-4.5 w-4.5" /> {isProcessing ? 'Resizing...' : 'Resize & Download'}
          </button>
        </div>
      )}

    </div>
  );
}

export default ImageResizer;
