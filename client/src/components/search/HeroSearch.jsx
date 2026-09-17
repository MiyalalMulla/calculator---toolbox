import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, Clock, HelpCircle, CornerDownLeft } from 'lucide-react';
import { allTools } from '../../registry/index.js';
import { useLocalStorage } from '../../hooks/useLocalStorage.js';

export function HeroSearch() {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [activeIdx, setActiveIdx] = useState(-1);
  const [showDropdown, setShowDropdown] = useState(false);
  const [recentSearches, setRecentSearches] = useLocalStorage('recent_searches', []);
  
  const navigate = useNavigate();
  const dropdownRef = useRef(null);
  const inputRef = useRef(null);

  // Filter tools based on query using tokenized multi-word match
  useEffect(() => {
    const cleanQuery = query.trim().toLowerCase().replace(/\s+/g, ' ');
    if (!cleanQuery) {
      setSuggestions([]);
      return;
    }

    const tokens = cleanQuery.split(' ');
    const matches = allTools.filter(tool => {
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
        .map(t => t.toLowerCase())
        .join(' ');

      return tokens.every(token => searchableText.includes(token));
    }).slice(0, 6); // Max 6 results

    setSuggestions(matches);
    setActiveIdx(-1);
  }, [query]);

  // Click outside listener to close dropdown
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  // Keyboard navigation inside input dropdown
  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIdx(prev => (prev < suggestions.length - 1 ? prev + 1 : prev));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIdx(prev => (prev > -1 ? prev - 1 : prev));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (activeIdx >= 0 && activeIdx < suggestions.length) {
        selectTool(suggestions[activeIdx]);
      } else if (suggestions.length > 0) {
        selectTool(suggestions[0]);
      }
    }
  };

  // Keyboard shortcuts listener
  useEffect(() => {
    const handleGlobalKeyDown = (e) => {
      // Focus global search input on Ctrl+K / Cmd+K
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
      }

      // Escape to clear or blur
      if (e.key === 'Escape' && document.activeElement === inputRef.current) {
        if (query.trim() !== '') {
          setQuery('');
        } else {
          inputRef.current?.blur();
          setShowDropdown(false);
        }
      }
    };

    document.addEventListener('keydown', handleGlobalKeyDown);
    return () => {
      document.removeEventListener('keydown', handleGlobalKeyDown);
    };
  }, [query]);

  const selectTool = (tool) => {
    // Add to recent searches cache (max 5 items, prevent duplicates)
    setRecentSearches(prev => {
      const filtered = prev.filter(t => t.slug !== tool.slug);
      return [tool, ...filtered].slice(0, 5);
    });

    setQuery('');
    setShowDropdown(false);
    navigate(`/${tool.slug}`);
  };

  const handleRecentClick = (tool) => {
    navigate(`/${tool.slug}`);
  };

  const handleClearRecent = (e) => {
    e.stopPropagation();
    setRecentSearches([]);
  };

  // Helper to highlight matching characters
  const highlightText = (text, highlight) => {
    if (!highlight.trim()) return <span>{text}</span>;
    const cleanHighlight = highlight.trim().replace(/\s+/g, ' ');
    const regex = new RegExp(`(${cleanHighlight})`, 'gi');
    const parts = text.split(regex);
    return (
      <span>
        {parts.map((part, i) => 
          regex.test(part) 
            ? <mark key={i} class="bg-brand-100 text-brand-700 font-bold px-0.5 rounded">{part}</mark> 
            : <span key={i}>{part}</span>
        )}
      </span>
    );
  };

  return (
    <div ref={dropdownRef} class="relative w-full max-w-2xl mx-auto z-40">
      
      {/* Search Input Bar */}
      <div class="relative flex items-center">
        <label htmlFor="global-search-input" class="sr-only">
          Search calculators, converters & tools
        </label>
        <div class="absolute left-4.5 text-slate-400 select-none pointer-events-none">
          <Search class="h-5.5 w-5.5" />
        </div>
        <input
          id="global-search-input"
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setShowDropdown(true);
          }}
          onFocus={() => setShowDropdown(true)}
          onKeyDown={handleKeyDown}
          placeholder="Search calculators, converters & tools..."
          aria-label="Search calculators, converters & tools"
          class="w-full pl-12 pr-28 py-3.5 bg-white border border-slate-200 rounded-full shadow-premium focus:ring-2 focus:ring-brand-500/25 focus:border-brand-500 text-slate-800 placeholder:text-slate-400 focus:shadow-premium-hover transition-all duration-200 focus:outline-none"
          autoComplete="off"
        />
        {query && (
          <button
            onClick={() => setQuery('')}
            aria-label="Clear tool search"
            class="absolute right-[92px] p-1 text-slate-400 hover:text-slate-600 rounded-full transition-all duration-150 scale-100 hover:scale-110 active:scale-95"
          >
            <X class="h-4 w-4" />
          </button>
        )}
        <button
          type="button"
          onClick={() => {
            if (suggestions.length > 0) {
              selectTool(suggestions[0]);
            }
          }}
          className="absolute right-1.5 px-6 py-2 bg-[#3B82F6] hover:bg-[#2563EB] text-white text-xs font-bold rounded-full transition-all"
        >
          Search
        </button>
      </div>

      {/* Autocomplete Dropdown List */}
      {showDropdown && (
        <div class="absolute w-full mt-2 bg-white border border-slate-100 rounded-card shadow-premium-hover overflow-hidden animate-fade-in-up">
          
          {/* 1. Results suggestions */}
          {suggestions.length > 0 ? (
            <div class="py-2 border-b border-slate-50">
              <span class="block px-4 py-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider select-none">Suggested Tools</span>
              {suggestions.map((tool, idx) => (
                <button
                  key={tool.slug}
                  onClick={() => selectTool(tool)}
                  onMouseEnter={() => setActiveIdx(idx)}
                  class={`w-full text-left px-4 py-2.5 flex items-center justify-between transition-colors ${
                    activeIdx === idx ? 'bg-slate-50' : ''
                  }`}
                >
                  <div class="flex flex-col">
                    <span class="font-semibold text-slate-800 text-sm">{highlightText(tool.name, query)}</span>
                    <span class="text-xs text-slate-400 truncate max-w-md">{tool.description}</span>
                  </div>
                  <div class="flex items-center gap-2">
                    <span class="text-[10px] font-semibold uppercase tracking-wider bg-brand-50 text-brand-600 px-2 py-0.5 rounded-full select-none">
                      {tool.category}
                    </span>
                    {activeIdx === idx && (
                      <span class="text-[10px] text-slate-400 flex items-center gap-0.5 select-none">
                        <CornerDownLeft class="h-3 w-3" />
                      </span>
                    )}
                  </div>
                </button>
              ))}
            </div>
          ) : query.trim() ? (
            <div class="px-4 py-6 text-center text-slate-500">
              <HelpCircle class="h-8 w-8 mx-auto text-slate-300 mb-2 select-none" />
              <p class="font-semibold text-sm">No tools found for "{query}"</p>
              <p class="text-xs text-slate-400 mt-1 select-none">Try searching for: <span class="font-semibold text-brand-600">EMI</span>, <span class="font-semibold text-brand-600">Percentage</span>, <span class="font-semibold text-brand-600">KG</span>, or <span class="font-semibold text-brand-600">BMI</span></p>
            </div>
          ) : null}

          {/* 2. Recent Searches (Only shown when query input is empty) */}
          {!query.trim() && recentSearches.length > 0 && (
            <div class="py-2">
              <div class="flex items-center justify-between px-4 py-1 border-b border-slate-50 mb-1 select-none">
                <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                  <Clock class="h-3 w-3" /> Recent Searches
                </span>
                <button 
                  onClick={handleClearRecent}
                  class="text-[10px] font-semibold text-slate-400 hover:text-brand-500 transition-colors"
                >
                  Clear History
                </button>
              </div>
              {recentSearches.map(tool => (
                <button
                  key={tool.slug}
                  onClick={() => handleRecentClick(tool)}
                  class="w-full text-left px-4 py-2 hover:bg-slate-50 transition-colors flex items-center justify-between"
                >
                  <span class="text-sm font-medium text-slate-700">{tool.name}</span>
                  <span class="text-[10px] text-slate-400 uppercase font-semibold select-none">{tool.category}</span>
                </button>
              ))}
            </div>
          )}

          {/* 3. Helper bottom banner */}
          <div class="bg-slate-50/50 px-4 py-2 text-[10px] text-slate-400 flex items-center justify-between select-none">
            <span>Use &uarr; &darr; keys to navigate, Esc to close</span>
            <span>ToolBox Search</span>
          </div>
        </div>
      )}
    </div>
  );
}

export default HeroSearch;
