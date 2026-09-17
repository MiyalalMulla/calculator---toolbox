import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, Calendar, User, ArrowRight, BookOpen, AlertCircle } from 'lucide-react';
import AdSlot from '../../components/ads/AdSlot.jsx';

const CATEGORIES = [
  { name: 'All Guides', slug: '' },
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

const RELATED_CALCULATORS = [
  { name: 'EMI Calculator', path: '/emi-calculator', emoji: '💸' },
  { name: 'Home Loan Calculator', path: '/home-loan-calculator', emoji: '🏠' },
  { name: 'SIP Calculator', path: '/sip-calculator', emoji: '📈' },
  { name: 'Income Tax Calculator', path: '/income-tax-calculator', emoji: '📊' }
];

export default function BlogList() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchVal, setSearchVal] = useState(searchParams.get('search') || '');
  const [pagination, setPagination] = useState({ page: 1, pages: 1 });

  const activeCategory = searchParams.get('category') || '';
  const currentPage = parseInt(searchParams.get('page') || '1');

  useEffect(() => {
    fetchPosts();
  }, [activeCategory, currentPage, searchParams]);

  const fetchPosts = async () => {
    setLoading(true);
    setError(null);
    try {
      const searchParam = searchParams.get('search') || '';
      let url = `/api/blog?page=${currentPage}&limit=9`;
      if (activeCategory) url += `&category=${encodeURIComponent(activeCategory)}`;
      if (searchParam) url += `&search=${encodeURIComponent(searchParam)}`;

      const res = await fetch(url);
      const data = await res.json();

      if (data.status === 'success') {
        setPosts(data.posts || []);
        setPagination(data.pagination || { page: 1, pages: 1 });
      } else {
        setError(data.message || 'Failed to load articles.');
      }
    } catch (err) {
      setError('Could not connect to the server. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const newParams = new URLSearchParams(searchParams);
    if (searchVal.trim()) {
      newParams.set('search', searchVal.trim());
    } else {
      newParams.delete('search');
    }
    newParams.set('page', '1'); // reset page
    setSearchParams(newParams);
  };

  const handleCategorySelect = (slug) => {
    const newParams = new URLSearchParams(searchParams);
    if (slug) {
      newParams.set('category', slug);
    } else {
      newParams.delete('category');
    }
    newParams.set('page', '1');
    setSearchParams(newParams);
  };

  const handlePageChange = (newPage) => {
    const newParams = new URLSearchParams(searchParams);
    newParams.set('page', newPage.toString());
    setSearchParams(newParams);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Find featured article (usually the first featured article or the latest article)
  const featuredPost = posts.find(p => p.isFeatured) || posts[0];
  const regularPosts = featuredPost ? posts.filter(p => p._id !== featuredPost._id) : posts;

  return (
    <div className="min-h-screen bg-slate-50/50 py-8 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 select-none">
          <Link to="/" className="hover:text-brand-500">Home</Link>
          <span>&rsaquo;</span>
          <span class="text-slate-600 font-bold">Blog</span>
        </nav>

        {/* Hero Headers */}
        <div className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-10 shadow-sm relative overflow-hidden">
          <div className="relative z-10 space-y-2 max-w-3xl">
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#102A43]">
              Financial Guides & Latest Updates
            </h1>
            <p className="text-sm text-slate-500 leading-relaxed">
              Practical guides about EMI, loans, home loans, government rules, taxes, investments, banking, and consumer financial rights.
            </p>
          </div>
          <div className="absolute right-0 bottom-0 top-0 w-1/3 bg-brand-500/5 clip-path-slant hidden md:block"></div>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearchSubmit} className="flex gap-2 max-w-lg">
          <div className="relative flex-1">
            <input
              type="text"
              placeholder="Search articles..."
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
              className="w-full !pl-10 pr-4 py-2.5 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition"
            />
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            {searchVal && (
              <button
                type="button"
                onClick={() => {
                  setSearchVal('');
                  const newParams = new URLSearchParams(searchParams);
                  newParams.delete('search');
                  setSearchParams(newParams);
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600 bg-slate-100 hover:bg-slate-200 px-1.5 py-0.5 rounded"
              >
                Clear
              </button>
            )}
          </div>
          <button
            type="submit"
            className="px-5 py-2.5 bg-brand-500 text-white font-semibold text-sm rounded-xl hover:bg-brand-600 shadow-premium transition"
          >
            Search
          </button>
        </form>

        {/* Category Filters Tab List */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin select-none">
          {CATEGORIES.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => handleCategorySelect(cat.slug)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all border ${
                activeCategory === cat.slug
                  ? 'bg-brand-500 text-white border-brand-500 shadow-md'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* AdSense Horizontal Banner */}
        <AdSlot type="horizontal" className="my-2" />

        {/* Main Content Grid */}
        {loading ? (
          <div className="min-h-[30vh] flex flex-col items-center justify-center space-y-4">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-500"></div>
            <p className="text-sm text-slate-500 font-medium">Loading guides...</p>
          </div>
        ) : error ? (
          <div className="bg-red-50 border border-red-100 rounded-2xl p-6 text-center text-red-600 space-y-2">
            <AlertCircle className="h-8 w-8 mx-auto" />
            <p className="font-semibold">{error}</p>
          </div>
        ) : posts.length === 0 ? (
          <div className="bg-white border border-slate-100 rounded-3xl p-10 text-center space-y-3">
            <BookOpen className="h-10 w-10 text-slate-300 mx-auto" />
            <h3 className="font-bold text-slate-800 text-base">No Articles Found</h3>
            <p className="text-xs text-slate-400 max-w-md mx-auto">
              We couldn't find any articles matching your search criteria. Try modifying your filters or search keywords.
            </p>
          </div>
        ) : (
          <div className="space-y-12">
            
            {/* Featured Post Card (Only shown on Page 1 without active category/search filter) */}
            {currentPage === 1 && !activeCategory && !searchParams.get('search') && featuredPost && (
              <div className="bg-white border border-slate-100 rounded-3xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden grid grid-cols-1 lg:grid-cols-2">
                {featuredPost.featuredImage && (
                  <div className="h-64 lg:h-full relative min-h-[300px]">
                    <img
                      src={featuredPost.featuredImage}
                      alt={featuredPost.title}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className="absolute top-4 left-4 bg-brand-500 text-white font-bold text-[10px] tracking-wider uppercase px-2.5 py-0.5 rounded-full">
                      Featured
                    </div>
                  </div>
                )}
                <div className="p-6 sm:p-10 flex flex-col justify-center space-y-4">
                  <span className="text-[10px] font-bold text-brand-600 uppercase tracking-widest bg-brand-50 px-2.5 py-0.5 rounded-full w-max">
                    {featuredPost.category}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-snug">
                    <Link to={`/blog/${featuredPost.slug}`} className="hover:text-brand-500 transition">
                      {featuredPost.title}
                    </Link>
                  </h2>
                  <p className="text-xs text-slate-500 leading-relaxed line-clamp-3">
                    {featuredPost.excerpt}
                  </p>
                  <div className="flex items-center gap-4 text-[10px] font-semibold text-slate-400">
                    <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {new Date(featuredPost.publishedAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</span>
                    <span className="flex items-center gap-1"><User className="h-3.5 w-3.5" /> {featuredPost.author || 'Admin'}</span>
                  </div>
                  <Link
                    to={`/blog/${featuredPost.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-500 hover:text-brand-600 group mt-2"
                  >
                    Read Full Article <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            )}

            {/* Articles Grid list */}
            <div className="space-y-6">
              <h2 className="text-lg font-bold text-[#102A43]">
                {activeCategory ? `${CATEGORIES.find(c => c.slug === activeCategory)?.name} Articles` : 'Latest Articles'}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {regularPosts.map((post) => (
                  <article key={post._id} className="bg-white border border-slate-100 rounded-2xl shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 flex flex-col overflow-hidden">
                    {post.featuredImage && (
                      <div className="h-48 overflow-hidden relative">
                        <img
                          src={post.featuredImage}
                          alt={post.title}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      </div>
                    )}
                    <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-2">
                        <span className="text-[9px] font-bold text-brand-600 uppercase tracking-widest bg-brand-50 px-2 py-0.5 rounded-full w-max block">
                          {post.category}
                        </span>
                        <h3 className="font-bold text-[#102A43] text-sm leading-snug line-clamp-2 hover:text-brand-500 transition">
                          <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                        </h3>
                        <p className="text-xs text-slate-500 leading-relaxed line-clamp-3">
                          {post.excerpt}
                        </p>
                      </div>
                      <div className="pt-2">
                        <div className="flex items-center justify-between text-[9px] text-slate-400 font-semibold mb-3 border-t border-slate-50 pt-3">
                          <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {new Date(post.publishedAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</span>
                          <span className="flex items-center gap-1"><User className="h-3.5 w-3.5" /> {post.author || 'Admin'}</span>
                        </div>
                        <Link
                          to={`/blog/${post.slug}`}
                          className="inline-flex items-center gap-1 text-xs font-bold text-brand-500 hover:text-brand-600 group"
                        >
                          Read Guide <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* Pagination Controls */}
            {pagination.pages > 1 && (
              <div className="flex justify-center items-center gap-2 pt-6 select-none">
                <button
                  disabled={currentPage === 1}
                  onClick={() => handlePageChange(currentPage - 1)}
                  className="px-3 py-1.5 text-xs font-semibold bg-white border border-slate-200 rounded-lg hover:bg-slate-50 disabled:opacity-50 transition"
                >
                  Previous
                </button>
                {Array.from({ length: pagination.pages }, (_, i) => i + 1).map((pNum) => (
                  <button
                    key={pNum}
                    onClick={() => handlePageChange(pNum)}
                    className={`h-8 w-8 text-xs font-semibold rounded-lg border transition ${
                      currentPage === pNum
                        ? 'bg-brand-500 text-white border-brand-500 shadow-sm'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {pNum}
                  </button>
                ))}
                <button
                  disabled={currentPage === pagination.pages}
                  onClick={() => handlePageChange(currentPage + 1)}
                  className="px-3 py-1.5 text-xs font-semibold bg-white border border-slate-200 rounded-lg hover:bg-slate-50 disabled:opacity-50 transition"
                >
                  Next
                </button>
              </div>
            )}
          </div>
        )}

        {/* Related Calculators block section */}
        <div className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
          <div>
            <h3 className="font-bold text-[#102A43] text-base">Popular Interactive Calculators</h3>
            <p className="text-xs text-slate-400 mt-1">Cross-check estimates and rates using our official financial planning tools.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {RELATED_CALCULATORS.map((calc, idx) => (
              <Link
                key={idx}
                to={calc.path}
                className="flex items-center gap-3 p-4 rounded-2xl border border-slate-100 hover:bg-slate-50 hover:-translate-y-0.5 transition-all duration-200"
              >
                <span className="text-xl">{calc.emoji}</span>
                <span className="text-xs font-bold text-slate-700 leading-tight">{calc.name}</span>
              </Link>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
