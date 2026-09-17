import React, { useContext } from 'react';
import { ConfigContext } from '../../layouts/Layout.jsx';

export function AffiliateBlock({ category, toolId }) {
  const { AFFILIATE_ENABLED } = useContext(ConfigContext);

  if (!AFFILIATE_ENABLED) return null;

  // Custom product offerings based on category
  const productDatabase = {
    construction: {
      title: "Recommended Project Supplies",
      items: [
        { name: "Professional Paint Roller Kit", desc: "Heavy-duty painting tray, roller, and brush set for clean walls.", link: "https://amazon.com" },
        { name: "Laser Distance Tape Measure", desc: "Measure room layouts and dimensions with 1/16-inch accuracy.", link: "https://amazon.com" }
      ]
    },
    finance: {
      title: "Compare Financial Offers",
      items: [
        { name: "Top Low-Interest Personal Loans", desc: "Compare verified loan rates from national lenders with 0% fees.", link: "https://bankrate.com" },
        { name: "Zero-Fee Investment Account", desc: "Open a SIP stock account and get $50 bonus trading credits.", link: "https://robinhood.com" }
      ]
    },
    student: {
      title: "Recommended Study Planners",
      items: [
        { name: "Digital Pomodoro Productivity Timer", desc: "Compact desk clock to track study sessions and test prep schedules.", link: "https://amazon.com" },
        { name: "College Academic Desk Planner", desc: "Track semester assignments, exams, and credit workloads.", link: "https://amazon.com" }
      ]
    }
  };

  const defaultGroup = {
    title: "Useful Tools & Gadgets",
    items: [
      { name: "Ergonomic Office Desk Organizer", desc: "Clear desktop clutter and organize calculator gear, notebooks, and tools.", link: "https://amazon.com" }
    ]
  };

  const group = productDatabase[category] || defaultGroup;

  return (
    <div class="my-8 p-6 bg-white border border-slate-100 rounded-card shadow-premium max-w-3xl mx-auto">
      <div class="flex items-center justify-between mb-4 pb-2 border-b border-slate-100">
        <h4 class="text-sm font-bold text-slate-800 uppercase tracking-wide">{group.title}</h4>
        <span class="text-[10px] text-slate-400 bg-slate-50 px-2.5 py-1 rounded-full font-medium">Sponsored Offers</span>
      </div>
      
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {group.items.map((item, idx) => (
          <a
            key={idx}
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            class="group p-4 bg-slate-50 hover:bg-slate-100/70 border border-slate-100 rounded-card transition-all duration-200 block"
          >
            <h5 class="font-bold text-slate-900 group-hover:text-brand-500 transition-colors text-sm">{item.name}</h5>
            <p class="text-xs text-slate-500 mt-1 leading-relaxed">{item.desc}</p>
            <span class="text-xs text-brand-600 font-semibold mt-3 block group-hover:underline">View Details &rarr;</span>
          </a>
        ))}
      </div>

      <p class="text-[10px] text-slate-400 mt-4 leading-relaxed italic">
        Disclosure: ToolBox participates in affiliate marketing programs. We may receive commissions on purchases made through links in this block at no extra cost to you.
      </p>
    </div>
  );
}

export default AffiliateBlock;
