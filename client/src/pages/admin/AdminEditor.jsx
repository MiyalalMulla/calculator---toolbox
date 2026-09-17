import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { ArrowLeft, Save, Eye, Upload, Trash2, Plus, Calendar, AlertCircle } from 'lucide-react';

const CATEGORIES = [
  { name: 'EMI & Loans', slug: 'emi-loans' },
  { name: 'Home Loans', slug: 'home-loans' },
  { name: 'Personal Loans', slug: 'personal-loans' },
  { name: 'Car & Bike Loans', slug: 'car-bike-loans' },
  { name: 'RBI & Government Rules', slug: 'rbi-government-rules' },
  { name: 'Income Tax & GST', slug: 'income-tax-gst' },
  { name: 'SIP & Investments', slug: 'sip-investments' },
  { name: 'Banking & Credit', slug: 'banking-credit' },
  { name: 'Court Cases & Consumer Rights', slug: 'court-cases-consumer-rights' },
  { name: 'Financial Guides', slug: 'financial-guides' }
];

export default function AdminEditor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = !!id;

  const [csrfToken, setCsrfToken] = useState('');
  const [localRegistryTools, setLocalRegistryTools] = useState([]);
  const [activeTab, setActiveTab] = useState('write'); // 'write' | 'preview'

  // Form Fields State
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0].slug);
  const [tags, setTags] = useState('');
  const [featuredImage, setFeaturedImage] = useState('');
  const [content, setContent] = useState('');
  const [seoTitle, setSeoTitle] = useState('');
  const [seoDescription, setSeoDescription] = useState('');
  const [publishedAt, setPublishedAt] = useState(new Date().toISOString().substring(0, 16));
  const [reviewedAt, setReviewedAt] = useState('');
  const [relatedCalculators, setRelatedCalculators] = useState([]);
  const [sources, setSources] = useState([{ title: '', url: '' }]);
  const [disclaimer, setDisclaimer] = useState('ToolBox provides general educational information and calculator estimates. Financial rules, interest rates, tax rules and lending policies may change. Verify important information with the relevant bank, lender, government authority or qualified professional before making financial decisions.');
  const [isFeatured, setIsFeatured] = useState(false);
  const [status, setStatus] = useState('draft');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    const token = sessionStorage.getItem('csrfToken');
    if (!token) {
      navigate('/admin/login');
      return;
    }
    setCsrfToken(token);

    // Fetch calculators registry for selectors mapping
    fetch('/api/tools')
      .then(res => res.json())
      .then(data => setLocalRegistryTools(data))
      .catch(() => {});

    if (isEditMode) {
      fetchPostDetails();
    }
  }, [id, navigate]);

  const fetchPostDetails = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/blog/`); // First fetch admin index
      const adminRes = await fetch('/api/admin/blog');
      const adminData = await adminRes.json();
      
      if (adminData.status === 'success') {
        const post = adminData.posts.find(p => p._id === id);
        if (post) {
          setTitle(post.title || '');
          setSlug(post.slug || '');
          setExcerpt(post.excerpt || '');
          setCategory(post.category || CATEGORIES[0].slug);
          setTags(post.tags ? post.tags.join(', ') : '');
          setFeaturedImage(post.featuredImage || '');
          setContent(post.content || '');
          setSeoTitle(post.seoTitle || '');
          setSeoDescription(post.seoDescription || '');
          setPublishedAt(new Date(post.publishedAt).toISOString().substring(0, 16));
          setReviewedAt(post.reviewedAt ? new Date(post.reviewedAt).toISOString().substring(0, 16) : '');
          setRelatedCalculators(post.relatedCalculators || []);
          setSources(post.sources && post.sources.length > 0 ? post.sources : [{ title: '', url: '' }]);
          setDisclaimer(post.disclaimer || '');
          setIsFeatured(post.isFeatured || false);
          setStatus(post.status || 'draft');
        } else {
          setError('Article not found.');
        }
      } else {
        setError('Failed to load article metadata.');
      }
    } catch (err) {
      setError('Could not connect to database.');
    } finally {
      setLoading(false);
    }
  };

  const handleTitleChange = (e) => {
    const val = e.target.value;
    setTitle(val);
    if (!isEditMode) {
      // Auto formatting slug
      setSlug(val.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''));
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      alert('File size exceeds the 5MB limits.');
      return;
    }

    const formData = new FormData();
    formData.append('image', file);

    setUploading(true);
    try {
      const res = await fetch('/api/admin/media/upload', {
        method: 'POST',
        headers: {
          'X-CSRF-Token': csrfToken
        },
        body: formData
      });
      const data = await res.json();
      if (data.status === 'success') {
        setFeaturedImage(data.imageUrl);
      } else {
        alert(data.message || 'Image upload failed.');
      }
    } catch (err) {
      alert('Upload error. Check console details.');
    } finally {
      setUploading(false);
    }
  };

  const handleSourceChange = (idx, field, val) => {
    const list = [...sources];
    list[idx][field] = val;
    setSources(list);
  };

  const addSource = () => {
    setSources([...sources, { title: '', url: '' }]);
  };

  const removeSource = (idx) => {
    const list = [...sources];
    list.splice(idx, 1);
    setSources(list.length > 0 ? list : [{ title: '', url: '' }]);
  };

  const handleCalculatorToggle = (toolSlug) => {
    if (relatedCalculators.includes(toolSlug)) {
      setRelatedCalculators(relatedCalculators.filter(s => s !== toolSlug));
    } else {
      setRelatedCalculators([...relatedCalculators, toolSlug]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !slug || !excerpt || !content) {
      setError('Please fill in all required fields (Title, Slug, Excerpt, Content).');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const postPayload = {
      title,
      slug,
      excerpt,
      category,
      tags: tags.split(',').map(t => t.trim()).filter(Boolean),
      featuredImage,
      content,
      seoTitle,
      seoDescription,
      publishedAt: new Date(publishedAt),
      reviewedAt: reviewedAt ? new Date(reviewedAt) : undefined,
      relatedCalculators,
      sources: sources.filter(s => s.title.trim() && s.url.trim()),
      disclaimer,
      isFeatured,
      status
    };

    setLoading(true);
    setError(null);
    try {
      const url = isEditMode ? `/api/admin/blog/${id}` : '/api/admin/blog';
      const method = isEditMode ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'X-CSRF-Token': csrfToken
        },
        body: JSON.stringify(postPayload)
      });
      const data = await res.json();

      if (data.status === 'success') {
        navigate('/admin/blog');
      } else {
        setError(data.message || 'Failed to save blog post.');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } catch (err) {
      setError('Network communication failure.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/50 py-8 font-sans">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        
        {/* Navigation back and header controls */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white border border-slate-100 rounded-3xl p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <Link
              to="/admin/blog"
              className="inline-flex items-center justify-center h-9 w-9 bg-slate-50 text-slate-500 hover:bg-slate-100 rounded-xl transition"
            >
              <ArrowLeft className="h-4.5 w-4.5" />
            </Link>
            <div>
              <h1 className="text-lg font-bold text-slate-800">{isEditMode ? 'Edit Article' : 'New Article'}</h1>
              <p className="text-xs text-slate-400 mt-0.5">Write guidelines, configure tags, and check previews.</p>
            </div>
          </div>
          
          {/* Write / Preview Tab toggles */}
          <div className="flex gap-2 bg-slate-100 p-1.5 rounded-xl self-end sm:self-center select-none">
            <button
              onClick={() => setActiveTab('write')}
              className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-all ${
                activeTab === 'write' ? 'bg-white text-[#102A43] shadow-sm' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Write Content
            </button>
            <button
              onClick={() => setActiveTab('preview')}
              className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-all ${
                activeTab === 'preview' ? 'bg-white text-[#102A43] shadow-sm' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Live Preview
            </button>
          </div>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-100 rounded-2xl p-4 flex items-start gap-3 text-red-600 text-xs">
            <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <span className="font-bold">Error Processing Post:</span>
              <p>{error}</p>
            </div>
          </div>
        )}

        {/* Tab contents */}
        {activeTab === 'write' ? (
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Primary Details Block */}
            <div className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 space-y-4 shadow-sm">
              <h3 className="font-bold text-slate-800 text-sm border-b border-slate-50 pb-2">Primary Details</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Title <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={handleTitleChange}
                    placeholder="e.g. How home loan prepayment works in India"
                    className="w-full px-3.5 py-2.5 text-xs bg-slate-50/50 border border-slate-200 focus:border-brand-500 focus:bg-white rounded-xl focus:outline-none transition"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Slug <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    required
                    value={slug}
                    onChange={(e) => setSlug(e.target.value.toLowerCase())}
                    placeholder="e.g. home-loan-prepayment-rules"
                    className="w-full px-3.5 py-2.5 text-xs bg-slate-50/50 border border-slate-200 focus:border-brand-500 focus:bg-white rounded-xl focus:outline-none transition"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Short Excerpt / Meta Description <span className="text-red-500">*</span></label>
                <textarea
                  required
                  rows={2}
                  value={excerpt}
                  onChange={(e) => setExcerpt(e.target.value)}
                  placeholder="Summarize the article in 120-160 characters for search snippet previews."
                  className="w-full px-3.5 py-2.5 text-xs bg-slate-50/50 border border-slate-200 focus:border-brand-500 focus:bg-white rounded-xl focus:outline-none transition resize-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs bg-slate-50/50 border border-slate-200 focus:border-brand-500 focus:bg-white rounded-xl focus:outline-none transition"
                  >
                    {CATEGORIES.map((cat, idx) => (
                      <option key={idx} value={cat.slug}>{cat.name}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Tags (comma separated)</label>
                  <input
                    type="text"
                    value={tags}
                    onChange={(e) => setTags(e.target.value)}
                    placeholder="e.g. emi, loan prepayments, rbi rules"
                    className="w-full px-3.5 py-2.5 text-xs bg-slate-50/50 border border-slate-200 focus:border-brand-500 focus:bg-white rounded-xl focus:outline-none transition"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Featured Image URL</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={featuredImage}
                      onChange={(e) => setFeaturedImage(e.target.value)}
                      placeholder="/uploads/filename.jpg or external url"
                      className="flex-1 px-3.5 py-2.5 text-xs bg-slate-50/50 border border-slate-200 focus:border-brand-500 focus:bg-white rounded-xl focus:outline-none transition"
                    />
                    <label className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 cursor-pointer flex items-center justify-center gap-1 transition">
                      <Upload className="h-4 w-4" /> {uploading ? '...' : 'Upload'}
                      <input type="file" onChange={handleImageUpload} className="hidden" accept="image/*" />
                    </label>
                  </div>
                </div>
              </div>

            </div>

            {/* Content Body Editor Area */}
            <div className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 space-y-3 shadow-sm">
              <div className="flex justify-between items-center border-b border-slate-50 pb-2">
                <h3 className="font-bold text-slate-800 text-sm">Article Content (Markdown) <span className="text-red-500">*</span></h3>
                <span className="text-[10px] text-slate-400 font-semibold font-mono">Use standard tags: # h1, ## h2, ### h3, **bold**, - lists, [text](url)</span>
              </div>
              <textarea
                required
                rows={14}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write the full body of the article in markdown here..."
                className="w-full px-4 py-3 text-xs bg-slate-50/50 border border-slate-200 focus:border-brand-500 focus:bg-white rounded-2xl focus:outline-none transition font-mono leading-relaxed"
              />
            </div>

            {/* Custom Sources block section */}
            <div className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 space-y-4 shadow-sm">
              <div className="flex justify-between items-center border-b border-slate-50 pb-2">
                <h3 className="font-bold text-slate-800 text-sm">References & Sources</h3>
                <button
                  type="button"
                  onClick={addSource}
                  className="px-2.5 py-1 bg-brand-50 hover:bg-brand-100 text-brand-600 font-bold text-[10px] rounded-lg flex items-center gap-0.5 transition"
                >
                  <Plus className="h-3 w-3" /> Add Source
                </button>
              </div>
              {sources.map((src, idx) => (
                <div key={idx} className="flex gap-3 items-center">
                  <input
                    type="text"
                    value={src.title}
                    onChange={(e) => handleSourceChange(idx, 'title', e.target.value)}
                    placeholder="Source Title (e.g. RBI Master Circular)"
                    className="flex-1 px-3.5 py-2 text-xs bg-slate-50/50 border border-slate-200 focus:border-brand-500 focus:bg-white rounded-xl focus:outline-none transition"
                  />
                  <input
                    type="text"
                    value={src.url}
                    onChange={(e) => handleSourceChange(idx, 'url', e.target.value)}
                    placeholder="Source URL (https://rbi.org.in/...)"
                    className="flex-1 px-3.5 py-2 text-xs bg-slate-50/50 border border-slate-200 focus:border-brand-500 focus:bg-white rounded-xl focus:outline-none transition"
                  />
                  <button
                    type="button"
                    onClick={() => removeSource(idx)}
                    className="p-2 text-slate-400 hover:text-red-500 transition"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>

            {/* Related Tools Multiselect list */}
            <div className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 space-y-3 shadow-sm">
              <h3 className="font-bold text-slate-800 text-sm border-b border-slate-50 pb-2">Related Calculators</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 select-none">
                {localRegistryTools.map((tool) => {
                  const isChecked = relatedCalculators.includes(tool.slug);
                  return (
                    <button
                      key={tool.slug}
                      type="button"
                      onClick={() => handleCalculatorToggle(tool.slug)}
                      className={`px-3 py-2 text-left rounded-xl text-xs font-semibold border transition ${
                        isChecked
                          ? 'bg-brand-50 border-brand-300 text-brand-600'
                          : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {tool.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Custom SEO & Scheduling fields block */}
            <div className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 space-y-4 shadow-sm">
              <h3 className="font-bold text-slate-800 text-sm border-b border-slate-50 pb-2">SEO & Scheduling Options</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Custom SEO Title</label>
                  <input
                    type="text"
                    value={seoTitle}
                    onChange={(e) => setSeoTitle(e.target.value)}
                    placeholder="Leave empty to use main article title"
                    className="w-full px-3.5 py-2.5 text-xs bg-slate-50/50 border border-slate-200 focus:border-brand-500 focus:bg-white rounded-xl focus:outline-none transition"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Custom SEO Meta Description</label>
                  <input
                    type="text"
                    value={seoDescription}
                    onChange={(e) => setSeoDescription(e.target.value)}
                    placeholder="Leave empty to use excerpt"
                    className="w-full px-3.5 py-2.5 text-xs bg-slate-50/50 border border-slate-200 focus:border-brand-500 focus:bg-white rounded-xl focus:outline-none transition"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Publish Date & Time</label>
                  <input
                    type="datetime-local"
                    value={publishedAt}
                    onChange={(e) => setPublishedAt(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs bg-slate-50/50 border border-slate-200 focus:border-brand-500 focus:bg-white rounded-xl focus:outline-none transition"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Last Reviewed Date & Time</label>
                  <input
                    type="datetime-local"
                    value={reviewedAt}
                    onChange={(e) => setReviewedAt(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs bg-slate-50/50 border border-slate-200 focus:border-brand-500 focus:bg-white rounded-xl focus:outline-none transition"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Status</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs bg-slate-50/50 border border-slate-200 focus:border-brand-500 focus:bg-white rounded-xl focus:outline-none transition font-bold"
                  >
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                    <option value="scheduled">Scheduled</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center gap-3 select-none pt-2 border-t border-slate-50">
                <input
                  type="checkbox"
                  id="isFeatured"
                  checked={isFeatured}
                  onChange={(e) => setIsFeatured(e.target.checked)}
                  className="h-4 w-4 text-brand-500 rounded border-slate-300 focus:ring-brand-500"
                />
                <label htmlFor="isFeatured" className="text-xs font-bold text-slate-600 block cursor-pointer">
                  Feature this article (Pin it on top of the main listing layout and activate partner affiliate CTA block)
                </label>
              </div>

            </div>

            {/* Disclaimer edit */}
            <div className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 space-y-2 shadow-sm">
              <h3 className="font-bold text-slate-800 text-sm border-b border-slate-50 pb-2">Financial / Legal Disclaimer</h3>
              <textarea
                rows={3}
                value={disclaimer}
                onChange={(e) => setDisclaimer(e.target.value)}
                placeholder="Include custom disclaimer warning notes here..."
                className="w-full px-3.5 py-2.5 text-xs bg-slate-50/50 border border-slate-200 focus:border-brand-500 focus:bg-white rounded-xl focus:outline-none transition resize-none"
              />
            </div>

            {/* Action buttons panel */}
            <div className="flex justify-end gap-3 select-none pt-4">
              <button
                type="button"
                onClick={() => navigate('/admin/blog')}
                className="px-5 py-3 bg-white text-slate-600 border border-slate-200 rounded-xl text-xs font-bold hover:bg-slate-50 transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center gap-1.5 px-6 py-3 bg-brand-500 hover:bg-brand-600 text-white rounded-xl text-xs font-bold hover:shadow-premium transition"
              >
                <Save className="h-4 w-4" /> {loading ? 'Saving...' : 'Save Article'}
              </button>
            </div>

          </form>
        ) : (
          /* Live secure preview block mimicking BlogPostDetail layout in memory */
          <div className="bg-white border border-slate-100 rounded-3xl shadow-premium p-6 sm:p-10 space-y-6">
            
            <div className="space-y-3 pb-6 border-b border-slate-50">
              <span className="inline-block px-2.5 py-0.5 bg-brand-50 text-brand-600 text-[10px] font-bold rounded-full uppercase tracking-wider">
                {category.replace(/-/g, ' ')}
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#102A43] leading-snug">
                {title || 'Untranslated Title'}
              </h1>
              <div className="flex flex-wrap items-center gap-4 text-[10px] text-slate-400 font-semibold">
                <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> Published: {new Date(publishedAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</span>
                {reviewedAt && (
                  <span className="flex items-center gap-1 text-slate-500"><Calendar className="h-3.5 w-3.5" /> Reviewed: {new Date(reviewedAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</span>
                )}
                <span className="flex items-center gap-1">Status: <span className="uppercase text-brand-600 font-bold">{status}</span></span>
              </div>
            </div>

            {featuredImage && (
              <div className="rounded-2xl overflow-hidden shadow-sm max-h-[350px]">
                <img src={featuredImage} alt={title} className="w-full h-auto object-cover" />
              </div>
            )}

            <div
              className="prose prose-slate max-w-none text-slate-600 leading-relaxed text-xs space-y-4"
              dangerouslySetInnerHTML={{ __html: parseMarkdown(content) || '<p class="text-slate-400 italic">No content written yet.</p>' }}
            />

            {sources.filter(s => s.title.trim() && s.url.trim()).length > 0 && (
              <div className="mt-8 pt-6 border-t border-slate-50 space-y-3">
                <h4 className="font-bold text-slate-800 text-xs">📚 Reference Sources</h4>
                <ul className="space-y-1">
                  {sources.map((src, idx) => (
                    <li key={idx} className="text-xs">
                      <a href={src.url} target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline font-semibold">{src.title}</a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {relatedCalculators.length > 0 && (
              <div className="mt-8 pt-6 border-t border-slate-50 space-y-4">
                <h4 className="font-bold text-slate-800 text-xs">Related Calculators</h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {relatedCalculators.map((tSlug, idx) => {
                    const resolvedMatch = localRegistryTools.find(t => t.slug === tSlug);
                    const name = resolvedMatch ? resolvedMatch.name : tSlug;
                    return (
                      <div key={idx} className="p-3 bg-slate-50 rounded-xl text-xs font-semibold text-slate-600 text-center">
                        {name}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {disclaimer && (
              <div className="bg-slate-50/70 border border-slate-100 rounded-2xl p-4 text-[10px] text-slate-400 leading-relaxed space-y-1">
                <span className="font-bold text-slate-500 block">Disclaimer Notice:</span>
                <p>{disclaimer}</p>
              </div>
            )}

          </div>
        )}

      </div>
    </div>
  );
}
