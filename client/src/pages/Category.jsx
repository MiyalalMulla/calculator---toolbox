import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, Search, Landmark, Calculator, ArrowLeftRight, Paintbrush, 
  GraduationCap, FileText, Image as ImageIcon, Gamepad2, ChevronRight, X
} from 'lucide-react';
import { toolsByCategory, categoriesMeta } from '../registry/index.js';
import AdSlot from '../components/ads/AdSlot.jsx';
import SchemaMarkup from '../components/seo/SchemaMarkup.jsx';

export function Category({ category }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  
  const meta = categoriesMeta[category] || {
    name: category,
    title: `${category.charAt(0).toUpperCase() + category.slice(1)} Tools`,
    description: `A collection of useful ${category} tools.`,
    seoTitle: `${category.charAt(0).toUpperCase() + category.slice(1)} Tools | ToolBox`,
    seoDescription: `Discover free online ${category} tools.`
  };

  const tools = category === 'tools'
    ? [...(toolsByCategory['pdf'] || []), ...(toolsByCategory['image'] || [])]
    : (toolsByCategory[category] || []);

  // Filter tools based on query using useMemo for derived state filtering
  const filteredTools = useMemo(() => {
    const cleanQ = query.trim().toLowerCase().replace(/\s+/g, ' ');
    if (!cleanQ) {
      return tools;
    }

    const tokens = cleanQ.split(' ');

    return tools.filter(tool => {
      // Build searchable text including tags, keywords and searchTerms if available
      const tags = Array.isArray(tool.tags) ? tool.tags : [];
      const keywords = Array.isArray(tool.keywords) ? tool.keywords : [];
      const searchTerms = Array.isArray(tool.searchTerms) ? tool.searchTerms : [];

      const searchableText = [
        tool.name,
        tool.title,
        tool.description,
        tool.category,
        ...tags,
        ...keywords,
        ...searchTerms
      ]
        .filter(Boolean)
        .map(text => text.toLowerCase())
        .join(' ');

      // Every word token must match somewhere in the searchable text
      return tokens.every(token => searchableText.includes(token));
    });
  }, [query, tools]);

  // Handle clearing the search
  const handleClear = () => {
    setQuery('');
    inputRef.current?.focus();
  };

  // Keyboard shortcuts listener
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Ctrl + K or Cmd + K to focus search
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
      }

      // Escape key behavior
      if (e.key === 'Escape') {
        if (query.trim() !== '') {
          setQuery('');
          inputRef.current?.focus();
        } else {
          inputRef.current?.blur();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [query]);

  // Icon switcher helper
  const getCategoryIcon = (catId) => {
    switch (catId) {
      case 'calculators': return Calculator;
      case 'finance': return Landmark;
      case 'converters': return ArrowLeftRight;
      case 'construction': return Paintbrush;
      case 'student': return GraduationCap;
      case 'pdf': return FileText;
      case 'image': return ImageIcon;
      case 'games': return Gamepad2;
      default: return Calculator;
    }
  };

  // Structured breadcrumb schema
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": window.location.origin
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": meta.name,
        "item": window.location.href
      }
    ]
  };

  // Related categories filter
  const relatedCategories = Object.keys(categoriesMeta)
    .filter(key => key !== category)
    .map(key => categoriesMeta[key])
    .slice(0, 3);

  const financeGroups = {
    "Loans & EMIs": [
      "emi-calculator",
      "loan-calculator",
      "home-loan-calculator",
      "car-loan-calculator",
      "bike-loan-calculator",
      "personal-loan-calculator",
      "loan-comparison-calculator",
      "loan-eligibility-calculator",
      "home-loan-eligibility-calculator",
      "car-loan-emi-calculator",
      "education-loan-calculator",
      "gold-loan-calculator",
      "mortgage-calculator",
      "debt-to-income-ratio-calculator"
    ],
    "Investments & Wealth": [
      "sip-calculator",
      "sip-return-calculator",
      "lumpsum-calculator",
      "step-up-sip-calculator",
      "swp-calculator",
      "cagr-calculator",
      "investment-calculator",
      "roi-calculator",
      "xirr-calculator",
      "npv-calculator",
      "future-value-calculator",
      "present-value-calculator",
      "interest-rate-calculator"
    ],
    "Tax & GST": [
      "hra-calculator",
      "gst-calculator",
      "gst-inclusive-exclusive-calculator",
      "income-tax-calculator"
    ],
    "Salary & Retirals": [
      "salary-calculator",
      "take-home-salary-calculator",
      "gratuity-calculator",
      "retirement-calculator",
      "ppf-calculator",
      "nps-calculator",
      "epf-calculator"
    ],
    "Savings & Deposits": [
      "fd-calculator",
      "rd-calculator",
      "simple-interest-calculator",
      "compound-interest-calculator",
      "inflation-calculator"
    ]
  };

  if (category === 'finance' && query.trim() === '') {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
        <SchemaMarkup schema={breadcrumbSchema} />

        {/* Breadcrumbs */}
        <nav className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 select-none">
          <Link to="/" className="hover:text-brand-500 transition-colors">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-slate-600 font-bold">{meta.name}</span>
        </nav>

        {/* Hero Header */}
        <div className="bg-white border border-slate-100 rounded-section shadow-premium p-6 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-xl select-none">
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 leading-tight">
              {meta.title}
            </h1>
            <p className="text-sm text-slate-500 leading-relaxed">
              {meta.description}
            </p>
          </div>
          
          {/* Inline Search Bar */}
          <div className="relative w-full md:max-w-xs shrink-0 rounded-card transition-all duration-200">
            <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 select-none pointer-events-none">
              <Search className="h-4.5 w-4.5" />
            </div>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search finance tools..."
              className="w-full !pl-10 pr-10 py-2.5 bg-slate-50 focus:bg-white text-sm border border-slate-200 focus:border-brand-500 rounded-card focus:ring-2 focus:ring-brand-500/10 focus:outline-none transition-all duration-200"
            />
          </div>
        </div>

        {/* Grouped Lists */}
        {Object.entries(financeGroups).map(([groupName, slugs]) => {
          const groupTools = filteredTools.filter(t => slugs.includes(t.slug));
          if (groupTools.length === 0) return null;
          
          return (
            <div key={groupName} className="space-y-4 animate-fade-in-up">
              <h2 className="text-lg font-extrabold text-[#102A43] border-b border-slate-100 pb-2 select-none">
                {groupName}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {groupTools.map((tool) => {
                  const Icon = getCategoryIcon(tool.category);
                  const toolLink = `/` + tool.slug;
                  return (
                    <Link 
                      key={tool.slug}
                      to={toolLink}
                      className="group bg-white border border-slate-100 hover:border-slate-200 rounded-card shadow-premium hover:shadow-premium-hover p-5 transition-all duration-300 flex flex-col justify-between"
                    >
                      <div className="space-y-4">
                        <div className="h-10 w-10 bg-brand-50 text-brand-500 rounded-card flex items-center justify-center">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div className="space-y-1">
                          <h3 className="font-bold text-slate-800 text-sm group-hover:text-brand-500 transition-colors">
                            {tool.name}
                          </h3>
                          <p className="text-[11px] text-slate-500 leading-relaxed line-clamp-2">
                            {tool.description}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 text-[11px] font-bold text-slate-400 group-hover:text-brand-500 transition-colors mt-4">
                        Open Tool <ChevronRight className="h-3.5 w-3.5" />
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <SchemaMarkup schema={breadcrumbSchema} />

      {/* Breadcrumbs */}
      <nav className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 select-none">
        <Link to="/" className="hover:text-brand-500 transition-colors">Home</Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="text-slate-600 font-bold">{meta.name}</span>
      </nav>

      {/* Hero Header */}
      <div className="bg-white border border-slate-100 rounded-section shadow-premium p-6 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-3 max-w-xl select-none">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 leading-tight">
            {meta.title}
          </h1>
          <p className="text-sm text-slate-500 leading-relaxed">
            {meta.description}
          </p>
        </div>
        
        {/* Inline Search Bar (Accessible structure) */}
        <div className="relative w-full md:max-w-xs shrink-0 rounded-card transition-all duration-200">
          <label htmlFor="game-search" className="sr-only">
            Search {meta.name.toLowerCase()}
          </label>
          <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 select-none pointer-events-none">
            <Search className="h-4.5 w-4.5" />
          </div>
          <input
            id="game-search"
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${meta.name.toLowerCase()}...`}
            aria-label={`Search ${meta.name.toLowerCase()}`}
            className="w-full !pl-10 pr-10 py-2.5 bg-slate-50 focus:bg-white text-sm border border-slate-200 focus:border-brand-500 rounded-card focus:ring-2 focus:ring-brand-500/10 focus:outline-none transition-all duration-200"
          />
          {query.trim() !== '' && (
            <button
              type="button"
              onClick={handleClear}
              aria-label="Clear game search"
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-all duration-150 scale-100 hover:scale-110 active:scale-95"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* CLS-safe Advertisement Slot */}
      <AdSlot type="horizontal" />

      {/* Tools Grid */}
      <div className="space-y-6">
        <div className="flex items-baseline justify-between border-b border-slate-100 pb-2 select-none">
          <h2 className="text-xl font-bold text-slate-900">
            {category === 'games' ? 'Available Games' : 'Available Tools'}
          </h2>
          {query.trim() !== '' && (
            <span className="text-xs font-semibold text-slate-400 animate-fade-in">
              {filteredTools.length}{' '}
              {category === 'games' 
                ? (filteredTools.length === 1 ? 'game' : 'games') 
                : (filteredTools.length === 1 ? 'tool' : 'tools')}{' '}
              found
            </span>
          )}
        </div>
        
        {filteredTools.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredTools.map((tool) => {
              const Icon = getCategoryIcon(tool.category);
              const toolLink = tool.category === 'fitness' ? `/fitness/${tool.slug}` : `/${tool.slug}`;
              return (
                <Link 
                  key={tool.slug}
                  to={toolLink}
                  className="group bg-white border border-slate-100 hover:border-slate-200 rounded-card shadow-premium hover:shadow-premium-hover p-5 transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="h-10 w-10 bg-brand-50 text-brand-500 rounded-card flex items-center justify-center">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-bold text-slate-800 group-hover:text-brand-500 transition-colors text-sm">
                        {tool.name}
                      </h3>
                      <p className="text-xs text-slate-500 leading-relaxed line-clamp-3">
                        {tool.description}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center text-xs text-brand-600 font-semibold mt-6 pt-3 border-t border-slate-50 group">
                    Open {category === 'games' ? 'Game' : 'Tool'}
                    <ArrowRight className="h-3 w-3 ml-1 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="bg-white border border-slate-100 rounded-card p-10 text-center text-slate-500 shadow-premium animate-fade-in-up">
            <p className="font-bold text-base">
              {category === 'games' ? 'No games found' : 'No tools found matching your search'}
            </p>
            <p className="text-xs text-slate-400 mt-1">
              {category === 'games' 
                ? 'Try searching for typing, math, multiplication, etc.' 
                : 'Try resetting the search filter or look for other category tabs.'}
            </p>
            <button 
              onClick={handleClear}
              className="mt-4 px-4 py-2 bg-brand-50 text-brand-600 hover:bg-brand-100 text-xs font-semibold rounded-card transition-colors"
            >
              {category === 'games' ? 'Clear Search' : 'Reset Search'}
            </button>
          </div>
        )}
      </div>

      {/* CLS-safe Advertisement Slot */}
      <AdSlot type="horizontal" />

      {/* Related Categories Grid */}
      <div className="space-y-4 pt-4 select-none">
        <h3 className="text-lg font-bold text-slate-900">Explore Other Categories</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {relatedCategories.map((cat) => {
            const Icon = getCategoryIcon(cat.slug);
            return (
              <Link 
                key={cat.slug} 
                to={cat.slug === 'pdf' ? '/pdf-tools' : cat.slug === 'image' ? '/image-tools' : `/${cat.slug}`}
                className="bg-white hover:bg-slate-50/50 p-4 border border-slate-100 rounded-card shadow-premium flex items-center gap-3 transition-colors"
              >
                <div className="h-9 w-9 bg-brand-50 text-brand-500 rounded-card flex items-center justify-center shrink-0">
                  <Icon className="h-4.5 w-4.5" />
                </div>
                <div className="truncate">
                  <h4 className="font-bold text-slate-800 text-sm">{cat.name}</h4>
                  <p className="text-[10px] text-slate-400 truncate">{cat.description}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

    </div>
  );
}

export default Category;
