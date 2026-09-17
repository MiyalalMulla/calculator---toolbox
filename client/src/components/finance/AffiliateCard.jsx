import React from 'react';
import { Landmark, ArrowUpRight } from 'lucide-react';

export function AffiliateCard({ title, description, linkText, redirectUrl, enabled = false }) {
  if (!enabled || !redirectUrl) return null;

  return (
    <div class="p-5 border border-teal-100 bg-teal-50/20 rounded-card shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4 animate-fade-in-up">
      <div class="space-y-1.5">
        <div class="flex items-center gap-1.5 text-xs font-bold text-teal-700">
          <Landmark class="h-4 w-4" /> Recommended Partnership
        </div>
        <h4 class="font-extrabold text-slate-800 text-sm">{title}</h4>
        <p class="text-xs text-slate-500 leading-relaxed max-w-xl">{description}</p>
      </div>

      <a
        href={redirectUrl}
        target="_blank"
        rel="noopener noreferrer"
        class="btn-primary py-2 px-5 text-xs bg-teal-600 hover:bg-teal-700 shrink-0 flex items-center justify-center gap-1 shadow-sm"
      >
        {linkText} <ArrowUpRight class="h-3.5 w-3.5" />
      </a>
    </div>
  );
}

export default AffiliateCard;
