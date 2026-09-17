import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';

export function FinanceFAQ({ faqs = [] }) {
  const [openIdx, setOpenIdx] = useState(null);

  if (!faqs || faqs.length === 0) return null;

  const toggleFaq = (idx) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <div class="space-y-4">
      <h2 class="text-base font-bold text-slate-900 flex items-center gap-2 border-b border-slate-50 pb-2">
        <HelpCircle class="h-4.5 w-4.5 text-teal-600 shrink-0" /> Frequently Asked Questions
      </h2>
      
      <div class="space-y-3">
        {faqs.map((faq, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div
              key={idx}
              class="border border-slate-100/80 rounded-card bg-white overflow-hidden shadow-sm"
            >
              <button
                type="button"
                onClick={() => toggleFaq(idx)}
                class="w-full p-4 flex justify-between items-center text-xs font-bold text-slate-700 hover:bg-slate-50/50 transition-colors text-left"
              >
                <span>{faq.question}</span>
                {isOpen ? <ChevronUp class="h-4 w-4 text-slate-400 shrink-0" /> : <ChevronDown class="h-4 w-4 text-slate-400 shrink-0" />}
              </button>

              {isOpen && (
                <div class="p-4 pt-0 border-t border-slate-50 animate-fade-in-up">
                  <p class="text-xs text-slate-500 leading-relaxed font-medium">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default FinanceFAQ;
