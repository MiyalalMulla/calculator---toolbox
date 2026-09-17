import React from 'react';
import { formatIndianCurrency } from '../../utils/financeFormatters.js';

export function FinanceResult({ label, value, subLabel }) {
  return (
    <div class="text-center pb-4 border-b border-[#D7E0EA] animate-fade-in-up select-none">
      {/* Label */}
      <span class="text-[11px] font-bold text-[#64748B] uppercase tracking-wider block">
        {label}
      </span>
      
      {/* Value */}
      <span class="text-[32px] font-bold text-[#102A43] tracking-tight block mt-1 leading-none font-sans">
        {value === 0 && (label.toLowerCase().includes('emi') || label.toLowerCase().includes('payment'))
          ? "No loan required"
          : (typeof value === 'number' && !label.toLowerCase().includes('rate') && !label.toLowerCase().includes('ratio')
            ? formatIndianCurrency(value)
            : (typeof value === 'number' ? `${value.toFixed(2)}%` : value))}
      </span>
      
      {/* Sublabel */}
      {subLabel && (
        <span class="text-[10px] font-bold text-[#8A9AAF] block mt-1.5 uppercase tracking-widest">
          {subLabel}
        </span>
      )}
    </div>
  );
}

export default FinanceResult;
