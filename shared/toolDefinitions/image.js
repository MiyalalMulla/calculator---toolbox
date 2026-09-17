export const imageTools = [
  {
    id: "image-compress",
    slug: "image-compressor",
    name: "Image Compressor",
    category: "image",
    description: "Compress JPG, PNG, and WebP images to reduce file size with adjustable quality settings.",
    searchTerms: ["image compressor", "compress photo", "reduce photo size", "optimize images", "shrink image"],
    seoTitle: "Image Compressor — Reduce Photo File Size Online | ToolBox",
    seoDescription: "Compress images online. Set quality slider and compare original vs compressed files in real-time, 100% locally.",
    customComponent: "ImageCompressor",
    educationalContent: [{ title: "Client-Side Image Optimization", paragraphs: ["This tool renders uploaded images onto an HTML5 canvas and converts them back to a data stream with adjusted compression quality (from 0 to 1). Processing runs entirely in your RAM, keeping files offline."] }],
    faqs: []
  },
  {
    id: "image-resize",
    slug: "image-resizer",
    name: "Image Resizer",
    category: "image",
    description: "Resize images to custom width and height dimensions, maintaining aspect ratios.",
    searchTerms: ["image resizer", "resize photo", "photo dimensions", "scale image"],
    seoTitle: "Image Resizer — Scale Image Width & Height | ToolBox",
    seoDescription: "Resize image dimensions online. Enter custom width, height, scale percentage, or lock aspect ratios client-side.",
    customComponent: "ImageResizer",
    educationalContent: [],
    faqs: []
  },
  {
    id: "image-crop",
    slug: "image-cropper",
    name: "Image Cropper",
    category: "image",
    description: "Crop images with interactive boundary boxes and crop aspect ratio presets.",
    searchTerms: ["image cropper", "crop photo", "cut image", "avatar crop"],
    seoTitle: "Image Cropper — Crop Photos Online | ToolBox",
    seoDescription: "Crop images into standard aspect ratios (1:1, 16:9, 4:3) or customize bounding crop windows securely in-browser.",
    customComponent: "ImageCropper",
    educationalContent: [],
    faqs: []
  },
  {
    id: "jpg-to-png",
    slug: "jpg-to-png",
    name: "JPG → PNG Converter",
    category: "image",
    description: "Convert JPG/JPEG images to lossless PNG format in your browser.",
    searchTerms: ["jpg to png", "jpeg to png", "convert to png"],
    seoTitle: "JPG to PNG Converter — Convert Photos to PNG | ToolBox",
    seoDescription: "Convert JPG files to transparent-ready PNG files. Processed locally in-browser with zero uploads.",
    customComponent: "JPGToPNG",
    educationalContent: [],
    faqs: []
  },
  {
    id: "png-to-jpg",
    slug: "png-to-jpg",
    name: "PNG → JPG Converter",
    category: "image",
    description: "Convert PNG images to JPG format with quality compression control.",
    searchTerms: ["png to jpg", "png to jpeg", "convert to jpg"],
    seoTitle: "PNG to JPG Converter — Convert PNG to JPG | ToolBox",
    seoDescription: "Convert PNG images to standard JPEG format. Adjust quality output settings to compress output sizes.",
    customComponent: "PNGToJPG",
    educationalContent: [],
    faqs: []
  }
];
