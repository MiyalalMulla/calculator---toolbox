import React from 'react';
import { Link } from 'react-router-dom';
import { Pocket } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const categories = [
    { name: 'Calculators', path: '/calculators' },
    { name: 'Finance', path: '/finance' },
    { name: 'Fitness', path: '/fitness' },
    { name: 'Converters', path: '/converters' },
    { name: 'Construction', path: '/construction' },
    { name: 'Games', path: '/games' },
    { name: 'Tools', path: '/tools' }
  ];

  const legal = [
    { name: 'Privacy Policy', path: '/privacy-policy' },
    { name: 'Terms of Service', path: '/terms' },
    { name: 'Disclaimer', path: '/disclaimer' }
  ];

  const company = [
    { name: 'About Us', path: '/about' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <footer class="bg-white border-t border-slate-100 mt-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Brand Info */}
          <div class="space-y-4">
            <Link to="/" class="flex items-center gap-2">
              <div class="h-9 w-9 bg-brand-500 rounded-card flex items-center justify-center text-white shadow-premium">
                <Pocket class="h-5 w-5" />
              </div>
              <span class="text-lg font-bold text-slate-900">
                Tool<span class="text-brand-500">Box</span>
              </span>
            </Link>
            <p class="text-sm text-slate-500 leading-relaxed max-w-sm">
              Free online calculators, unit converters, and useful browser tools for everyday math, finance, and productivity tasks. 100% private, processed client-side.
            </p>
          </div>

          {/* Categories links */}
          <div>
            <h3 class="text-sm font-bold text-slate-900 tracking-wider uppercase mb-4">Tools & Utilities</h3>
            <ul class="space-y-2">
              {categories.map(link => (
                <li key={link.path}>
                  <Link to={link.path} class="text-sm text-slate-500 hover:text-brand-500 transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company links */}
          <div>
            <h3 class="text-sm font-bold text-slate-900 tracking-wider uppercase mb-4">Company</h3>
            <ul class="space-y-2">
              {company.map(link => (
                <li key={link.path}>
                  <Link to={link.path} class="text-sm text-slate-500 hover:text-brand-500 transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal and XML Links */}
          <div>
            <h3 class="text-sm font-bold text-slate-900 tracking-wider uppercase mb-4">Legal</h3>
            <ul class="space-y-2">
              {legal.map(link => (
                <li key={link.path}>
                  <Link to={link.path} class="text-sm text-slate-500 hover:text-brand-500 transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
              <li>
                {/* External XML Sitemap anchor for search engine visibility */}
                <a href="/sitemap.xml" target="_blank" rel="noopener noreferrer" class="text-sm text-slate-500 hover:text-brand-500 transition-colors">
                  XML Sitemap
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright banner */}
        <div class="mt-12 pt-8 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p class="text-xs text-slate-400">
            &copy; {currentYear} ToolBox. All rights reserved. Calculations are estimates.
          </p>
          <p class="text-xs text-slate-400 flex items-center gap-1">
            Made for organic speed and browser performance.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
