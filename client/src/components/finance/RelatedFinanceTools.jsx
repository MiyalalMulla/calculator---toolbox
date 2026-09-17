import React from 'react';
import { Link } from 'react-router-dom';
import { allTools } from '../../registry/index.js';

export function RelatedFinanceTools({ list = [] }) {
  if (!list || list.length === 0) return null;

  // Filter existing tools mapping slugs
  const matchedTools = allTools.filter(t => list.includes(t.slug));

  if (matchedTools.length === 0) return null;

  return (
    <div class="space-y-4">
      <h3 class="text-sm font-bold text-slate-800 uppercase tracking-wider border-b border-slate-50 pb-2">
        Related Finance Tools
      </h3>
      
      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5">
        {matchedTools.map((tool) => (
          <Link
            key={tool.slug}
            to={tool.category === 'fitness' ? `/fitness/${tool.slug}` : `/${tool.slug}`}
            class="block p-3.5 bg-white border border-slate-100/80 rounded-card hover:bg-teal-50/20 hover:border-teal-500/30 transition-all text-xs font-bold text-slate-700 truncate shadow-sm"
          >
            {tool.name}
          </Link>
        ))}
      </div>
    </div>
  );
}

export default RelatedFinanceTools;
