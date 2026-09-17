import React, { useState } from 'react';
import { PDFDocument } from 'pdf-lib';
import { Upload, Image, Trash2, ArrowUp, ArrowDown, Download, Check, AlertCircle } from 'lucide-react';

export function JPGToPDF() {
  const [images, setImages] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleImageChange = (e) => {
    setError('');
    setSuccess(false);
    const selected = Array.from(e.target.files);

    const validImages = selected.filter(file => {
      const isImg = file.type === 'image/jpeg' || file.type === 'image/png';
      if (!isImg) {
        setError('Only JPG/JPEG and PNG images are supported.');
        return false;
      }
      return true;
    });

    setImages(prev => [...prev, ...validImages]);
  };

  const removeImage = (idx) => {
    setImages(prev => prev.filter((_, i) => i !== idx));
  };

  const moveImage = (idx, direction) => {
    if (direction === 'up' && idx === 0) return;
    if (direction === 'down' && idx === images.length - 1) return;

    const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
    const updated = [...images];
    const temp = updated[idx];
    updated[idx] = updated[targetIdx];
    updated[targetIdx] = temp;
    setImages(updated);
  };

  const convertToPDF = async () => {
    if (images.length === 0) {
      setError('Please upload at least 1 image.');
      return;
    }

    setIsProcessing(true);
    setError('');
    setSuccess(false);

    try {
      const pdfDoc = await PDFDocument.create();

      for (let i = 0; i < images.length; i++) {
        const file = images[i];
        const arrayBuffer = await file.arrayBuffer();
        
        let embeddedImage;
        if (file.type === 'image/png') {
          embeddedImage = await pdfDoc.embedPng(arrayBuffer);
        } else {
          embeddedImage = await pdfDoc.embedJpg(arrayBuffer);
        }

        // Get dimensions
        const { width, height } = embeddedImage.scale(1.0);

        // Add a page of matching size
        const page = pdfDoc.addPage([width, height]);

        // Draw image onto page
        page.drawImage(embeddedImage, {
          x: 0,
          y: 0,
          width: width,
          height: height,
        });
      }

      const pdfBytes = await pdfDoc.save();

      // Download
      const blob = new Blob([pdfBytes], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'images_compiled.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setSuccess(true);
      setImages([]);
    } catch (err) {
      console.error('Image to PDF compilation error:', err);
      setError('An error occurred while compiling your images. Verify that they are valid JPEG/PNG formats.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div class="space-y-6">
      
      {/* File Upload Zone */}
      <div class="border-2 border-dashed border-slate-200 hover:border-brand-500 rounded-section p-8 text-center bg-slate-50/50 hover:bg-slate-50 transition-colors cursor-pointer relative">
        <input
          type="file"
          multiple
          accept="image/jpeg,image/png"
          onChange={handleImageChange}
          class="absolute inset-0 opacity-0 cursor-pointer"
        />
        <div class="space-y-2">
          <div class="h-12 w-12 bg-white rounded-full flex items-center justify-center mx-auto shadow-sm text-slate-400">
            <Upload class="h-6 w-6" />
          </div>
          <h3 class="font-bold text-slate-800 text-sm">Select images to compile into PDF</h3>
          <p class="text-xs text-slate-400">Supports JPG, JPEG, and PNG. Processed offline.</p>
        </div>
      </div>

      {/* Alerts */}
      {error && (
        <div class="p-3.5 bg-rose-50 border border-rose-100 text-rose-800 rounded-card text-xs flex gap-2 animate-fade-in-up">
          <AlertCircle class="h-4.5 w-4.5 shrink-0" /> {error}
        </div>
      )}

      {success && (
        <div class="p-3.5 bg-emerald-50 border border-emerald-100 text-emerald-800 rounded-card text-xs flex gap-2 animate-fade-in-up">
          <Check class="h-4.5 w-4.5 shrink-0" /> Images compiled to PDF downloaded successfully!
        </div>
      )}

      {/* Images list */}
      {images.length > 0 && (
        <div class="space-y-3">
          <h4 class="text-xs font-bold text-slate-500 uppercase tracking-wider">Image Ordering</h4>
          <div class="space-y-2 max-h-60 overflow-y-auto">
            {images.map((img, idx) => (
              <div
                key={idx}
                class="flex items-center justify-between p-3 bg-white border border-slate-100 rounded-card shadow-sm text-xs animate-fade-in-up"
              >
                <div class="flex items-center gap-2 truncate">
                  <Image class="h-4.5 w-4.5 text-brand-500 shrink-0" />
                  <span class="font-semibold text-slate-700 truncate">{img.name}</span>
                </div>

                <div class="flex items-center gap-1">
                  <button
                    onClick={() => moveImage(idx, 'up')}
                    disabled={idx === 0}
                    class="p-1 hover:bg-slate-50 disabled:text-slate-200 rounded"
                  >
                    <ArrowUp class="h-3.5 w-3.5" />
                  </button>
                  <button
                    onClick={() => moveImage(idx, 'down')}
                    disabled={idx === images.length - 1}
                    class="p-1 hover:bg-slate-50 disabled:text-slate-200 rounded"
                  >
                    <ArrowDown class="h-3.5 w-3.5" />
                  </button>
                  <button
                    onClick={() => removeImage(idx)}
                    class="p-1 hover:bg-rose-50 text-rose-500 rounded ml-2"
                  >
                    <Trash2 class="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div class="pt-4 border-t border-slate-100 flex items-center justify-between">
            <button
              onClick={convertToPDF}
              disabled={isProcessing}
              class="btn-primary"
            >
              <Download class="h-4.5 w-4.5" /> Compile PDF
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

export default JPGToPDF;
