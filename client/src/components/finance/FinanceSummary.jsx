import React from 'react';
import { formatIndianCurrency, formatPercentage } from '../../utils/financeFormatters.js';

export function FinanceSummary({ items }) {
  return (
    <div class="space-y-1 animate-fade-in-up select-none">
      {items.map((item, idx) => {
        const isTotal = item.isTotal;
        const color = item.color;
        
        if (isTotal) {
          return (
            <div
              key={idx}
              class="flex justify-between items-center pt-2.5 mt-2 border-t border-[#D7E0EA] text-[#102A43] text-[14px] font-bold"
            >
              <div class="flex items-center gap-1.5">
                {item.label}
              </div>
              <span>
                {item.type === 'percentage' 
                  ? formatPercentage(item.value) 
                  : (item.type === 'number' ? item.value.toFixed(2) : formatIndianCurrency(item.value))}
              </span>
            </div>
          );
        }

        return (
          <div
            key={idx}
            class="flex justify-between items-center py-1 text-[#64748B] text-[13px] font-medium"
          >
            <div class="flex items-center gap-2">
              {color && (
                <span 
                  class="h-2 w-2 rounded-full block shrink-0" 
                  style={{ backgroundColor: color === '#ea580c' ? '#F59E0B' : color }} 
                />
              )}
              {item.label}
            </div>
            
            <span class="text-[#102A43] font-semibold">
              {item.type === 'percentage' 
                ? formatPercentage(item.value) 
                : (item.type === 'number' ? item.value.toFixed(2) : formatIndianCurrency(item.value))}
            </span>
          </div>
        );
      })}
    </div>
  );
}

export default FinanceSummary;
