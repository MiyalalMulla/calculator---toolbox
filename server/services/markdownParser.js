export const parseMarkdown = (markdown) => {
  if (!markdown) return '';
  
  // Escape basic HTML tags to prevent direct stored XSS injection
  let html = markdown
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  // Headings
  html = html.replace(/^### (.*?)$/gm, '<h3 class="text-sm font-bold text-slate-800 mt-4 mb-2">$1</h3>');
  html = html.replace(/^## (.*?)$/gm, '<h2 class="text-base font-bold text-slate-900 mt-6 mb-3 border-b border-slate-100 pb-1">$1</h2>');
  html = html.replace(/^# (.*?)$/gm, '<h1 class="text-xl font-bold text-slate-900 mt-8 mb-4">$1</h1>');

  // Bold
  html = html.replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold text-slate-900">$1</strong>');
  html = html.replace(/__(.*?)__/g, '<strong class="font-bold text-slate-900">$1</strong>');

  // Italic
  html = html.replace(/\*(.*?)\*/g, '<em class="italic text-slate-800">$1</em>');
  html = html.replace(/_(.*?)_/g, '<em class="italic text-slate-800">$1</em>');

  // Blockquotes
  html = html.replace(/^&gt; (.*?)$/gm, '<blockquote class="border-l-4 border-slate-300 pl-4 py-1 my-3 text-slate-500 italic">$1</blockquote>');

  // Unordered Lists
  html = html.replace(/^\s*-\s+(.*?)$/gm, '<li class="ml-4 list-disc text-xs text-slate-600 my-1">$1</li>');
  html = html.replace(/^\s*\*\s+(.*?)$/gm, '<li class="ml-4 list-disc text-xs text-slate-600 my-1">$1</li>');

  // Ordered Lists
  html = html.replace(/^\s*\d+\.\s+(.*?)$/gm, '<li class="ml-4 list-decimal text-xs text-slate-600 my-1">$1</li>');

  // Links ([text](url)) - Sanitized to prevent dangerous URI protocols
  html = html.replace(/\[(.*?)\]\((.*?)\)/g, (match, text, url) => {
    const isSafeUrl = url.startsWith('http://') || url.startsWith('https://') || url.startsWith('/') || url.startsWith('mailto:');
    const targetUrl = isSafeUrl ? url : '#';
    return `<a href="${targetUrl}" class="text-brand-600 hover:underline hover:text-brand-700" target="_blank" rel="noopener noreferrer">${text}</a>`;
  });

  // Images (![alt](url)) - Sanitized
  html = html.replace(/!\[(.*?)\]\((.*?)\)/g, (match, alt, url) => {
    const isSafeUrl = url.startsWith('http://') || url.startsWith('https://') || url.startsWith('/');
    const targetUrl = isSafeUrl ? url : '';
    return `<img src="${targetUrl}" alt="${alt}" class="w-full h-auto rounded-card my-4" loading="lazy" />`;
  });

  // Inline Code
  html = html.replace(/`(.*?)`/g, '<code class="bg-slate-50 border border-slate-100 rounded px-1.5 py-0.5 text-xs text-brand-600">$1</code>');

  // Paragraph blocks (split double newlines)
  const paragraphs = html.split(/\n\n+/);
  html = paragraphs.map(p => {
    const trimmed = p.trim();
    if (!trimmed) return '';
    // Skip wrapping tags that are already blocks
    if (trimmed.startsWith('<h') || trimmed.startsWith('<blockquote') || trimmed.startsWith('<li') || trimmed.startsWith('<ul') || trimmed.startsWith('<ol')) {
      return trimmed;
    }
    return `<p class="text-xs text-slate-600 leading-relaxed my-3">${trimmed}</p>`;
  }).filter(Boolean).join('\n');

  return html;
};
