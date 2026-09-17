import React from 'react';
import { ExternalLink, Tag } from 'lucide-react';
import { getOffersByCategory } from '@shared/affiliateOffers/offers.js';

export function RelatedOffers({ category }) {
  const offers = getOffersByCategory(category);

  if (!offers || offers.length === 0) {
    return null;
  }

  return (
    <div className="bg-white border border-slate-100 rounded-section shadow-premium p-6 sm:p-8 space-y-6 my-6 select-none animate-fade-in-up">
      {/* Title Header */}
      <div className="flex justify-between items-center border-b border-slate-100 pb-3">
        <h2 className="text-sm font-bold text-slate-800 flex items-center gap-1.5 uppercase tracking-wide">
          <Tag className="h-4 w-4 text-brand-500" /> Sponsored Partner Offers
        </h2>
        <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest bg-slate-50 border border-slate-100 px-2 py-0.5 rounded-full">
          Partner Content
        </span>
      </div>

      {/* Offers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {offers.slice(0, 2).map((offer) => (
          <div
            key={offer.id}
            className="border border-slate-100 bg-slate-50/20 hover:bg-slate-50/50 rounded-xl p-4 sm:p-5 flex flex-col justify-between space-y-3.5 transition-all hover:shadow-sm"
          >
            <div className="space-y-1.5">
              <h3 className="font-bold text-slate-800 text-sm leading-snug">
                {offer.title}
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                {offer.description}
              </p>
            </div>
            <div>
              <a
                href={offer.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-bold text-brand-600 hover:text-brand-700 transition"
              >
                {offer.cta} <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RelatedOffers;
