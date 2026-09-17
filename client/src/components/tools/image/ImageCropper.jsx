import React, { useState, useEffect, useRef } from 'react';
import { Upload, Image as ImageIcon, Download, Check, AlertCircle, Maximize2 } from 'lucide-react';

export function ImageCropper() {
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  
  // Crop coordinates (percentages of actual size)
  const [cropX, setCropX] = useState(10); // starting percentages
  const [cropY, setCropY] = useState(10);
  const [cropW, setCropW] = useState(80);
  const [cropH, setCropH] = useState(80);
  
  // Real dimensions
  const [imgNaturalWidth, setImgNaturalWidth] = useState(0);
  const [imgNaturalHeight, setImgNaturalHeight] = useState(0);

  const [isProcessing, setIsProcessing] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const imageRef = useRef(null);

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

      const img = new Image();
      img.src = url;
      img.onload = () => {
        setImgNaturalWidth(img.naturalWidth);
        setImgNaturalHeight(img.naturalHeight);
        
        // Reset crop box
        setCropX(15);
        setCropY(15);
        setCropW(70);
        setCropH(70);
      };
    }
  };

  const handlePreset = (aspect) => {
    if (aspect === '1:1') {
      const size = Math.min(70, Math.round(70 * (imgNaturalWidth / imgNaturalHeight)));
      setCropW(size);
      setCropH(size);
    } else if (aspect === '16:9') {
      setCropW(70);
      setCropH(Math.round(70 * (9 / 16)));
    } else if (aspect === '4:3') {
      setCropW(70);
      setCropH(Math.round(70 * (3 / 4)));
    } else {
      setCropW(70);
      setCropH(70);
    }
  };

  const cropImage = () => {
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

        // Translate percentages to real pixel coordinates
        const xPx = Math.round((cropX / 100) * imgNaturalWidth);
        const yPx = Math.round((cropY / 100) * imgNaturalHeight);
        const wPx = Math.round((cropW / 100) * imgNaturalWidth);
        const hPx = Math.round((cropH / 100) * imgNaturalHeight);

        canvas.width = wPx;
        canvas.height = hPx;

        // Crop drawing slice: drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh)
        ctx.drawImage(img, xPx, yPx, wPx, hPx, 0, 0, wPx, hPx);

        canvas.toBlob((blob) => {
          if (blob) {
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `cropped_${file.name}`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            setSuccess(true);
          }
          setIsProcessing(false);
        }, file.type);
      } catch (err) {
        console.error('Image crop error:', err);
        setError('Failed to crop image.');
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
            accept="image/*"
            onChange={handleFileChange}
            class="absolute inset-0 opacity-0 cursor-pointer"
          />
          <div class="space-y-2">
            <div class="h-12 w-12 bg-white rounded-full flex items-center justify-center mx-auto shadow-sm text-slate-400">
              <Upload class="h-6 w-6" />
            </div>
            <h3 class="font-bold text-slate-800 text-sm">Select Image to crop</h3>
            <p class="text-xs text-slate-400 font-medium">Interactive coordinate crop offsets. Processed offline.</p>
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

      {error && (
        <div class="p-3.5 bg-rose-50 border border-rose-100 text-rose-800 rounded-card text-xs flex gap-2">
          <AlertCircle class="h-4.5 w-4.5 shrink-0" /> {error}
        </div>
      )}

      {success && (
        <div class="p-3.5 bg-emerald-50 border border-emerald-100 text-emerald-800 rounded-card text-xs flex gap-2">
          <Check class="h-4.5 w-4.5 shrink-0" /> Image cropped and downloaded successfully!
        </div>
      )}

      {file && (
        <div class="space-y-6 pt-4 border-t border-slate-100 animate-fade-in-up">
          
          {/* Preset Buttons */}
          <div class="space-y-1">
            <span class="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Aspect Presets</span>
            <div class="flex flex-wrap gap-2">
              {['1:1', '16:9', '4:3', 'Free'].map((aspect) => (
                <button
                  key={aspect}
                  type="button"
                  onClick={() => handlePreset(aspect)}
                  class="px-3 py-1.5 bg-slate-50 hover:bg-slate-100 text-[10px] font-bold rounded-card border border-slate-200 text-slate-600 transition-colors"
                >
                  {aspect}
                </button>
              ))}
            </div>
          </div>

          {/* Visual Crop Highlight Preview Area */}
          <div class="relative max-w-sm mx-auto overflow-hidden bg-slate-100 border border-slate-200 rounded-card flex items-center justify-center">
            <img
              ref={imageRef}
              src={previewUrl}
              alt="Crop preview"
              class="max-w-full h-auto object-contain block select-none"
            />
            {/* Darkening overlay masks */}
            <div 
              class="absolute border-2 border-brand-500 shadow-[0_0_0_9999px_rgba(15,23,42,0.65)] pointer-events-none"
              style={{
                left: `${cropX}%`,
                top: `${cropY}%`,
                width: `${cropW}%`,
                height: `${cropH}%`
              }}
            />
          </div>

          {/* Sliders inputs */}
          <div class="grid grid-cols-2 gap-4">
            <div class="space-y-1">
              <span class="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Offset X ({cropX}%)</span>
              <input
                type="range"
                min="0"
                max={100 - cropW}
                value={cropX}
                onChange={(e) => setCropX(parseInt(e.target.value))}
                class="w-full h-1 bg-slate-150 rounded appearance-none cursor-pointer accent-brand-500"
              />
            </div>
            <div class="space-y-1">
              <span class="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Offset Y ({cropY}%)</span>
              <input
                type="range"
                min="0"
                max={100 - cropH}
                value={cropY}
                onChange={(e) => setCropY(parseInt(e.target.value))}
                class="w-full h-1 bg-slate-150 rounded appearance-none cursor-pointer accent-brand-500"
              />
            </div>
            <div class="space-y-1">
              <span class="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Crop Width ({cropW}%)</span>
              <input
                type="range"
                min="5"
                max={100 - cropX}
                value={cropW}
                onChange={(e) => setCropW(parseInt(e.target.value))}
                class="w-full h-1 bg-slate-150 rounded appearance-none cursor-pointer accent-brand-500"
              />
            </div>
            <div class="space-y-1">
              <span class="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Crop Height ({cropH}%)</span>
              <input
                type="range"
                min="5"
                max={100 - cropY}
                value={cropH}
                onChange={(e) => setCropH(parseInt(e.target.value))}
                class="w-full h-1 bg-slate-150 rounded appearance-none cursor-pointer accent-brand-500"
              />
            </div>
          </div>

          <button
            onClick={cropImage}
            disabled={isProcessing}
            class="btn-primary w-full"
          >
            <Maximize2 class="h-4.5 w-4.5" /> {isProcessing ? 'Cropping...' : 'Crop & Download'}
          </button>
        </div>
      )}

    </div>
  );
}

export default ImageCropper;
