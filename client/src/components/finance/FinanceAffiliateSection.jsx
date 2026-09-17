import React, { useContext } from 'react';
import { Landmark, ArrowUpRight } from 'lucide-react';
import { ConfigContext } from '../../layouts/Layout.jsx';

export function FinanceAffiliateSection({ tool }) {
  const { AFFILIATE_ENABLED } = useContext(ConfigContext);

  // If globally disabled, render nothing
  if (!AFFILIATE_ENABLED) return null;

  // Check if tool has commercial setup
  const commercial = tool?.commercial;
  if (!commercial || !commercial.enabled || !commercial.offers || commercial.offers.length === 0) {
    return null;
  }

  return (
    <div className="bg-white border border-slate-100 rounded-section shadow-premium p-6 space-y-4 animate-fade-in-up select-none">
      <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wide border-b border-slate-100 pb-2 flex items-center gap-1.5">
        <Landmark className="h-4.5 w-4.5 text-teal-600" /> {commercial.sectionTitle || "Compare Offers"}
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {commercial.offers.map((offer, idx) => {
          if (!offer.affiliateUrl) return null;
          return (
            <div key={idx} className="p-4 border border-teal-100 bg-teal-50/10 rounded-card flex flex-col justify-between gap-3">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-teal-600 uppercase tracking-wider bg-teal-50 px-2 py-0.5 rounded">
                    {offer.providerName}
                  </span>
                </div>
                <h4 className="font-bold text-slate-800 text-sm">{offer.productName}</h4>
                <p className="text-xs text-slate-500 leading-relaxed">{offer.description}</p>
              </div>

              <div className="space-y-2">
                <a
                  href={offer.affiliateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2 px-4 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-[6px] text-xs transition-colors duration-150 flex items-center justify-center gap-1 shadow-sm"
                >
                  {offer.ctaText || "Check Offer"} <ArrowUpRight className="h-3.5 w-3.5" />
                </a>

                {offer.disclosure && (
                  <span className="block text-[9px] text-slate-400 font-medium leading-normal italic text-center">
                    {offer.disclosure}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
      
      {/* Global disclosure */}
      <p className="text-[10px] text-slate-400 leading-relaxed pt-2 border-t border-slate-100 select-none">
        Disclosure: Some links on this page may be affiliate links. If you use them, ToolBox may earn a commission at no additional cost to you.
      </p>
    </div>
  );
}

export default FinanceAffiliateSection;
