import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Calendar, User, ArrowLeft, ArrowUpRight, BookOpen, Calculator, ShieldAlert, Award } from 'lucide-react';
import AdSlot from '../../components/ads/AdSlot.jsx';

// Custom lightweight client-side markdown parser
const parseMarkdown = (markdown) => {
  if (!markdown) return '';
  
  // Escape basic HTML tags to prevent XSS
  let html = markdown
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  // Headings
  html = html.replace(/^### (.*?)$/gm, '<h3 class="text-sm font-bold text-slate-800 mt-5 mb-2">$1</h3>');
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

  // Links
  html = html.replace(/\[(.*?)\]\((.*?)\)/g, (match, text, url) => {
    const isSafeUrl = url.startsWith('http://') || url.startsWith('https://') || url.startsWith('/') || url.startsWith('mailto:');
    const targetUrl = isSafeUrl ? url : '#';
    return `<a href="${targetUrl}" class="text-brand-600 hover:underline hover:text-brand-700" target="_blank" rel="noopener noreferrer">${text}</a>`;
  });

  // Images
  html = html.replace(/!\[(.*?)\]\((.*?)\)/g, (match, alt, url) => {
    const isSafeUrl = url.startsWith('http://') || url.startsWith('https://') || url.startsWith('/');
    const targetUrl = isSafeUrl ? url : '';
    return `<img src="${targetUrl}" alt="${alt}" class="w-full h-auto rounded-xl my-4" loading="lazy" />`;
  });

  // Inline Code
  html = html.replace(/`(.*?)`/g, '<code class="bg-slate-50 border border-slate-100 rounded px-1.5 py-0.5 text-xs text-brand-600">$1</code>');

  // Paragraphs
  const paragraphs = html.split(/\n\n+/);
  html = paragraphs.map(p => {
    const trimmed = p.trim();
    if (!trimmed) return '';
    if (trimmed.startsWith('<h') || trimmed.startsWith('<blockquote') || trimmed.startsWith('<li') || trimmed.startsWith('<ul') || trimmed.startsWith('<ol')) {
      return trimmed;
    }
    return `<p class="text-xs text-slate-600 leading-relaxed my-3">${trimmed}</p>`;
  }).filter(Boolean).join('\n');

  return html;
};

// Reusable Affiliate CTA Block component
function FinancialProductCTA({ title, description, link, name }) {
  if (!link || !name) return null;
  return (
    <div className="bg-[#FAFBFD] border-2 border-brand-100 rounded-3xl p-6 sm:p-8 space-y-4 my-8 shadow-sm">
      <div className="flex items-start gap-4">
        <div className="h-10 w-10 bg-brand-50 rounded-2xl flex items-center justify-center text-brand-500 shrink-0">
          <Award className="h-5.5 w-5.5" />
        </div>
        <div className="space-y-1">
          <h4 className="font-bold text-slate-900 text-sm">{title || `Explore Options with Our Partner`}</h4>
          <p className="text-xs text-slate-500 leading-relaxed">{description || `Get competitive rates and instant digital approval matching your profile requirements.`}</p>
        </div>
      </div>
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 border-t border-slate-100/70">
        <span className="text-[10px] text-slate-400 font-semibold max-w-sm leading-relaxed">
          *Some links on this page may be partner affiliate links. We receive compensation if you make a purchase. This does not impact our editorial integrity.
        </span>
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 bg-brand-500 hover:bg-brand-600 text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow-premium transition whitespace-nowrap"
        >
          {name} <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}

export default function BlogPostDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [localRegistryTools, setLocalRegistryTools] = useState([]);

  useEffect(() => {
    fetchPost();
    // Load local tools mapping to resolve related calculators display names
    fetch('/api/tools')
      .then(res => res.json())
      .then(data => setLocalRegistryTools(data))
      .catch(() => {});
  }, [slug]);

  const fetchPost = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/blog/${slug}`);
      const data = await res.json();
      if (data.status === 'success') {
        setPost(data.post);
      } else {
        setError(data.message || 'Article not found.');
      }
    } catch (err) {
      setError('Could not connect to the server.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center space-y-4">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-500"></div>
        <p className="text-sm text-slate-500 font-medium">Loading guide details...</p>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
        <ShieldAlert className="h-12 w-12 text-red-500 mx-auto" />
        <h2 className="text-xl font-bold text-slate-800">Article Unavailable</h2>
        <p className="text-sm text-slate-500">{error || 'This guide is either a draft or does not exist.'}</p>
        <button
          onClick={() => navigate('/blog')}
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-brand-500 text-white rounded-xl text-xs font-semibold hover:bg-brand-600 transition"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Blog
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50/50 py-8 font-sans">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        
        {/* Breadcrumb navigation */}
        <nav className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 select-none">
          <Link to="/" className="hover:text-brand-500">Home</Link>
          <span>&rsaquo;</span>
          <Link to="/blog" className="hover:text-brand-500">Blog</Link>
          <span>&rsaquo;</span>
          <span className="text-slate-600 font-bold truncate max-w-[200px] sm:max-w-none">{post.title}</span>
        </nav>

        {/* Article Container */}
        <article className="bg-white border border-slate-100 rounded-3xl shadow-premium p-6 sm:p-10 space-y-6">
          
          {/* Header Metadata */}
          <div className="space-y-3 pb-6 border-b border-slate-50">
            <Link
              to={`/blog?category=${encodeURIComponent(post.category)}`}
              className="inline-block px-2.5 py-0.5 bg-brand-50 hover:bg-brand-100 text-brand-600 text-[10px] font-bold rounded-full uppercase tracking-wider transition"
            >
              {post.category.replace(/-/g, ' ')}
            </Link>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#102A43] leading-snug">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-[10px] text-slate-400 font-semibold">
              <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> Published: {new Date(post.publishedAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</span>
              {post.reviewedAt && (
                <span className="flex items-center gap-1 text-slate-500"><BookOpen className="h-3.5 w-3.5" /> Reviewed: {new Date(post.reviewedAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</span>
              )}
              <span className="flex items-center gap-1"><User className="h-3.5 w-3.5" /> By: {post.author || 'Admin'}</span>
            </div>
          </div>

          {/* Featured Image */}
          {post.featuredImage && (
            <div className="rounded-2xl overflow-hidden shadow-sm max-h-[400px]">
              <img
                src={post.featuredImage}
                alt={post.title}
                className="w-full h-auto object-cover"
              />
            </div>
          )}

          {/* Article markdown body rendering */}
          <div
            className="prose prose-slate max-w-none text-slate-600 leading-relaxed text-xs space-y-4"
            dangerouslySetInnerHTML={{ __html: parseMarkdown(post.content) }}
          />

          {/* AdSense Horizontal Banner */}
          <AdSlot type="horizontal" className="my-4" />

          {/* Financial Product Affiliate CTA (Render if configured) */}
          {post.relatedCalculators && post.relatedCalculators.length > 0 && post.isFeatured && (
            <FinancialProductCTA
              title="Need assistance with loan calculations or applications?"
              description="Get customized finance offers from certified banking partners tailored to your exact EMI limits."
              link="https://toolbox.com/apply-partner"
              name="Compare Pre-Approved Loans"
            />
          )}

          {/* Sources and references links list */}
          {post.sources && post.sources.length > 0 && (
            <div className="mt-8 pt-6 border-t border-slate-50 space-y-3">
              <h4 className="font-bold text-slate-800 text-xs flex items-center gap-1">
                📚 Official References & Sources
              </h4>
              <ul className="space-y-1.5">
                {post.sources.map((src, idx) => (
                  <li key={idx} className="text-xs">
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-brand-600 hover:text-brand-700 hover:underline inline-flex items-center gap-1 font-semibold"
                    >
                      {src.title} <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Related Tools/Calculators component grid */}
          {post.relatedCalculators && post.relatedCalculators.length > 0 && (
            <div className="mt-8 pt-6 border-t border-slate-50 space-y-4">
              <h4 className="font-bold text-slate-800 text-xs flex items-center gap-1.5">
                <Calculator className="h-4 w-4 text-brand-500" /> Related Calculation Tools
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {post.relatedCalculators.map((tSlug, idx) => {
                  const resolvedMatch = localRegistryTools.find(t => t.slug === tSlug);
                  const name = resolvedMatch ? resolvedMatch.name : tSlug.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
                  const category = resolvedMatch ? resolvedMatch.category : '';
                  const pathPrefix = category === 'fitness' ? '/fitness' : '';
                  return (
                    <Link
                      key={idx}
                      to={`${pathPrefix}/${tSlug}`}
                      className="p-3 bg-slate-50 hover:bg-brand-50/30 border border-slate-100 rounded-xl flex items-center justify-between text-xs font-semibold text-slate-700 hover:text-brand-600 transition"
                    >
                      <span>{name}</span>
                      <ArrowLeft className="h-3 w-3 rotate-180 text-slate-400" />
                    </Link>
                  );
                })}
              </div>
            </div>
          )}

          {/* Standard educational/legal warnings disclaimer block */}
          {post.disclaimer && (
            <div className="bg-slate-50/70 border border-slate-100 rounded-2xl p-4 text-[10px] text-slate-400 leading-relaxed space-y-1">
              <span className="font-bold text-slate-500 block">Disclaimer Notice:</span>
              <p>{post.disclaimer}</p>
            </div>
          )}

        </article>

        {/* Back control */}
        <div className="flex justify-center select-none">
          <Link
            to="/blog"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-brand-500 transition"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Guides directory
          </Link>
        </div>

      </div>
    </div>
  );
}
