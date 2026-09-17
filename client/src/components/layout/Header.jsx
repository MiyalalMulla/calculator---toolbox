import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Search, Pocket, ChevronDown, Moon, Star } from 'lucide-react';
import { getDropdownData, navigationCategories } from '../../config/navigationConfig.js';
import MegaDropdown from './MegaDropdown.jsx';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null); // category ID or null
  const [mobileExpanded, setMobileExpanded] = useState(null); // category ID or null
  const location = useLocation();
  const dropdownRef = useRef(null);
  const hoverTimeout = useRef(null);

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  // Close dropdown on click outside
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  // Cleanup timeouts on unmount
  useEffect(() => {
    return () => {
      if (hoverTimeout.current) clearTimeout(hoverTimeout.current);
    };
  }, []);

  const handleMouseEnter = (catId) => {
    if (hoverTimeout.current) clearTimeout(hoverTimeout.current);
    // Instant switch if another dropdown is already active, otherwise 150ms delay
    const delay = activeDropdown ? 0 : 150;
    hoverTimeout.current = setTimeout(() => {
      setActiveDropdown(catId);
    }, delay);
  };

  const handleMouseLeave = () => {
    if (hoverTimeout.current) clearTimeout(hoverTimeout.current);
    hoverTimeout.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 200); // 200ms buffer to allow diagonal cursor movement
  };

  const handleDropdownMouseEnter = () => {
    if (hoverTimeout.current) clearTimeout(hoverTimeout.current);
  };

  const handleKeyDown = (e, catId) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setActiveDropdown(prev => (prev === catId ? null : catId));
    } else if (e.key === 'Escape') {
      setActiveDropdown(null);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm transition-all duration-200" ref={dropdownRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group select-none">
            <div className="h-10 w-10 bg-brand-500 rounded-card flex items-center justify-center text-white shadow-premium transition-transform duration-200 group-hover:scale-105">
              <Pocket className="h-5.5 w-5.5" />
            </div>
            <span className="text-xl font-bold text-slate-900 tracking-tight">
              Tool<span className="text-brand-500">Box</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex space-x-1 items-center">
            {navigationCategories.map((cat) => {
              const isOpen = activeDropdown === cat.id;
              const { popular, additional } = getDropdownData(cat.id);

              return (
                <div
                  key={cat.id}
                  className="relative nav-dropdown-container"
                  onMouseEnter={() => handleMouseEnter(cat.id)}
                  onMouseLeave={handleMouseLeave}
                >
                  <button
                    type="button"
                    onClick={() => setActiveDropdown(isOpen ? null : cat.id)}
                    onKeyDown={(e) => handleKeyDown(e, cat.id)}
                    aria-haspopup="true"
                    aria-expanded={isOpen ? "true" : "false"}
                    aria-controls={`dropdown-panel-${cat.id}`}
                    className={`px-3 py-2 text-sm font-semibold rounded-card transition-all duration-150 flex items-center gap-1 focus:outline-none focus:bg-slate-50 ${
                      isActive(cat.path)
                        ? 'bg-brand-50 text-brand-600'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    {cat.label} <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${isOpen ? 'rotate-180 text-brand-600' : 'text-slate-400'}`} />
                  </button>

                  {/* Standardized Mega Dropdown Panel */}
                  {isOpen && (
                    <div
                      id={`dropdown-panel-${cat.id}`}
                      onMouseEnter={handleDropdownMouseEnter}
                      onMouseLeave={handleMouseLeave}
                    >
                      <MegaDropdown
                        label={cat.label}
                        path={cat.path}
                        popular={popular}
                        additional={additional}
                        onClose={() => setActiveDropdown(null)}
                      />
                    </div>
                  )}
                </div>
              );
            })}
            <Link
              to="/blog"
              className={`px-3 py-2 text-sm font-semibold rounded-card transition-all duration-150 flex items-center gap-1 focus:outline-none focus:bg-slate-50 ${
                isActive('/blog')
                  ? 'bg-brand-50 text-brand-600'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              Blog
            </Link>
          </nav>

          {/* Actions & Utilities Toolbar */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={() => {
                const searchInput = document.getElementById('global-search-input');
                if (searchInput) {
                  searchInput.scrollIntoView({ behavior: 'smooth' });
                  searchInput.focus();
                } else {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
              className="p-2 text-slate-500 hover:text-brand-500 hover:bg-slate-50 rounded-full transition-colors duration-150"
              title="Search tools"
            >
              <Search className="h-5 w-5" />
            </button>

            <button
              type="button"
              className="p-2 text-slate-500 hover:text-[#2563EB] hover:bg-slate-50 rounded-full transition-colors duration-150"
              title="Toggle Dark Mode"
            >
              <Moon className="h-5 w-5" />
            </button>

            <Link
              to="/favorites"
              className="inline-flex items-center gap-1.5 px-4.5 py-2 bg-[#4F46E5] hover:bg-[#4338CA] text-white text-xs font-bold rounded-full transition-all shadow-sm"
            >
              <Star className="h-3.5 w-3.5 fill-current" /> Favorites
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-card text-slate-500 hover:text-brand-500 hover:bg-slate-50 focus:outline-none transition-colors"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-slate-100 bg-white px-4 pt-2 pb-4 space-y-1 animate-fade-in-up max-h-[80vh] overflow-y-auto select-none">
          {navigationCategories.map((cat) => {
            const isExpanded = mobileExpanded === cat.id;
            const { popular } = getDropdownData(cat.id);

            return (
              <div key={cat.id} className="space-y-1">
                <button
                  onClick={() => setMobileExpanded(isExpanded ? null : cat.id)}
                  className={`w-full text-left px-4 py-3 text-base font-semibold rounded-card flex items-center justify-between transition-all ${
                    isActive(cat.path)
                      ? 'bg-brand-50 text-brand-600'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <span>{cat.label}</span>
                  <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${isExpanded ? 'rotate-180 text-brand-600' : 'text-slate-400'}`} />
                </button>

                {isExpanded && (
                  <div className="pl-4 border-l-2 border-slate-100 space-y-1.5 py-1">
                    <Link
                      to={cat.path}
                      onClick={() => {
                        setMobileMenuOpen(false);
                        setMobileExpanded(null);
                      }}
                      className="block px-3 py-2 text-xs font-bold text-brand-600 hover:bg-slate-50 rounded-card"
                    >
                      → View Category Page
                    </Link>
                    {popular.slice(0, 6).map((item, idx) => (
                      <Link
                        key={idx}
                        to={item.path}
                        onClick={() => {
                          setMobileMenuOpen(false);
                          setMobileExpanded(null);
                        }}
                        className="block px-3 py-2 text-sm font-semibold text-[#102A43] hover:bg-slate-50 rounded-card"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
          <div className="space-y-1">
            <Link
              to="/blog"
              onClick={() => {
                setMobileMenuOpen(false);
                setMobileExpanded(null);
              }}
              className={`w-full text-left px-4 py-3 text-base font-semibold rounded-card flex items-center justify-between transition-all ${
                isActive('/blog')
                  ? 'bg-brand-50 text-brand-600'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              Blog
            </Link>
          </div>
          <div className="pt-4 border-t border-slate-100 flex justify-center">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
                setTimeout(() => {
                  const searchInput = document.getElementById('global-search-input');
                  if (searchInput) searchInput.focus();
                }, 300);
              }}
              className="w-full py-2.5 px-4 bg-slate-50 text-slate-700 font-semibold rounded-card flex items-center justify-center gap-2"
            >
              <Search className="h-4 w-4" /> Search ToolBox
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;
