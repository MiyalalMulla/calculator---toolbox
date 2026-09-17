import React, { useState } from 'react';
import { PDFDocument } from 'pdf-lib';
import { Upload, File, Download, Check, AlertCircle, ImageIcon } from 'lucide-react';

export function PDFToJPG() {
  const [file, setFile] = useState(null);
  const [extractedImages, setExtractedImages] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleFileChange = (e) => {
    setError('');
    setSuccess(false);
    setExtractedImages([]);
    
    const selected = e.target.files[0];
    if (selected) {
      if (selected.type !== 'application/pdf') {
        setError('Only PDF files are supported.');
        return;
      }
      setFile(selected);
    }
  };

  const extractImages = async () => {
    if (!file) {
      setError('Please upload a PDF file.');
      return;
    }

    setIsProcessing(true);
    setError('');
    setSuccess(false);
    setExtractedImages([]);

    try {
      const fileBuffer = await file.arrayBuffer();
      const pdfDoc = await PDFDocument.load(fileBuffer);
      
      const imagesList = [];
      const pages = pdfDoc.getPages();
      
      // Iterate through pages and locate embedded image objects (XObjects)
      for (let pIdx = 0; pIdx < pages.length; pIdx++) {
        const page = pages[pIdx];
        const { node } = page;
        
        // Find Resources dictionary
        const resources = node.Resources();
        if (!resources) continue;

        const xObjects = resources.get(PDFDocument.create().context.obj('XObject'));
        if (!xObjects || typeof xObjects.toMap !== 'function') continue;

        // Iterate objects to find Subtype = Image
        xObjects.toMap().forEach((obj, name) => {
          const objRef = xObjects.get(name);
          const resolvedObj = pdfDoc.context.lookup(objRef);
          
          if (resolvedObj && typeof resolvedObj.get === 'function') {
            const subtype = resolvedObj.get(pdfDoc.context.obj('Subtype'));
            
            if (subtype && subtype.toString() === '/Image') {
              // Extract raw bytes
              const bytes = resolvedObj.contents;
              const width = resolvedObj.get(pdfDoc.context.obj('Width')).value;
              const height = resolvedObj.get(pdfDoc.context.obj('Height')).value;
              
              // Guess image extension from PDF filter format (standard is DCTDecode for JPEG)
              const filter = resolvedObj.get(pdfDoc.context.obj('Filter'));
              let ext = 'jpg';
              let mime = 'image/jpeg';
              if (filter && filter.toString().includes('FlateDecode')) {
                ext = 'png';
                mime = 'image/png';
              }

              const blob = new Blob([bytes], { type: mime });
              const url = URL.createObjectURL(blob);

              imagesList.push({
                name: `page_${pIdx + 1}_image_${imagesList.length + 1}.${ext}`,
                url,
                width,
                height,
                size: (bytes.length / 1024).toFixed(1)
              });
            }
          }
        });
      }

      if (imagesList.length === 0) {
        throw new Error('No embedded images found in this PDF document.');
      }

      setExtractedImages(imagesList);
      setSuccess(true);
    } catch (err) {
      console.error('Image Extraction Error:', err);
      setError(err.message || 'Failed to extract images from PDF.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDownloadSingle = (img) => {
    const link = document.createElement('a');
    link.href = img.url;
    link.download = img.name;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div class="space-y-6 max-w-lg mx-auto">
      
      {/* Upload card */}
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
            <h3 class="font-bold text-slate-800 text-sm">Select PDF to extract images</h3>
            <p class="text-xs text-slate-400">Extract high-resolution embedded JPG/PNG photos locally.</p>
          </div>
        </div>
      ) : (
        <div class="flex items-center justify-between p-4 bg-slate-50 border border-slate-200 rounded-card text-xs">
          <div class="flex items-center gap-2 truncate">
            <File class="h-4.5 w-4.5 text-brand-500 shrink-0" />
            <span class="font-bold text-slate-700 truncate">{file.name}</span>
          </div>
          <button
            onClick={() => { setFile(null); setExtractedImages([]); }}
            class="text-[10px] font-semibold text-rose-500 hover:underline"
          >
            Remove
          </button>
        </div>
      )}

      {/* Errors & Success */}
      {error && (
        <div class="p-3.5 bg-rose-50 border border-rose-100 text-rose-800 rounded-card text-xs flex gap-2 animate-fade-in-up">
          <AlertCircle class="h-4.5 w-4.5 shrink-0" /> {error}
        </div>
      )}

      {success && (
        <div class="p-3.5 bg-emerald-50 border border-emerald-100 text-emerald-800 rounded-card text-xs flex gap-2 animate-fade-in-up">
          <Check class="h-4.5 w-4.5 shrink-0" /> Extracted {extractedImages.length} images from document!
        </div>
      )}

      {file && extractedImages.length === 0 && (
        <button
          onClick={extractImages}
          disabled={isProcessing}
          class="btn-primary w-full"
        >
          {isProcessing ? 'Extracting...' : 'Extract Embedded Images'}
        </button>
      )}

      {/* Extracted Images gallery */}
      {extractedImages.length > 0 && (
        <div class="space-y-3 pt-4 border-t border-slate-100 animate-fade-in-up">
          <h4 class="text-xs font-bold text-slate-500 uppercase tracking-wider">Extracted Photos</h4>
          <div class="grid grid-cols-2 gap-4 max-h-80 overflow-y-auto p-1">
            {extractedImages.map((img, idx) => (
              <div key={idx} class="bg-slate-50 border border-slate-150 rounded-card p-3 flex flex-col justify-between items-center text-center space-y-2">
                <div class="h-16 w-16 bg-white border border-slate-100 rounded-card flex items-center justify-center overflow-hidden">
                  <img src={img.url} alt={img.name} class="max-h-full max-w-full object-cover" />
                </div>
                <div class="space-y-0.5 truncate w-full">
                  <span class="text-[10px] font-bold text-slate-700 block truncate">{img.name}</span>
                  <span class="text-[9px] text-slate-400 block">{img.width}x{img.height} ({img.size} KB)</span>
                </div>
                <button
                  onClick={() => handleDownloadSingle(img)}
                  class="btn-secondary py-1 px-3 text-[10px] w-full"
                >
                  <Download class="h-3 w-3" /> Download
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}

export default PDFToJPG;
