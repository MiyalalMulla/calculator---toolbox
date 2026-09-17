import React from 'react';

export function FinanceInput({ id, label, value, onChange, error, prefix, suffix, placeholder }) {
  return (
    <div class="w-full">
      {/* Label */}
      <label
        htmlFor={id}
        class="text-[11px] font-bold text-[#64748B] uppercase tracking-wider block mb-1 select-none"
      >
        {label}
      </label>
      
      {/* Input container box */}
      <div class="relative flex items-center border border-[#CBD5E1] focus-within:border-[#0F9D91] focus-within:ring-2 focus-within:ring-[#0F9D91]/10 rounded-[8px] bg-white transition-all duration-150 overflow-hidden h-[42px] px-2.5">
        {prefix && (
          <span class="text-[#8A9AAF] font-semibold text-sm select-none pr-2 border-r border-[#E1E7EE] mr-2">
            {prefix}
          </span>
        )}
        
        <input
          type="number"
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          class="border-0 p-0 text-[#102A43] font-semibold text-[16px] focus:ring-0 w-full bg-transparent placeholder-slate-300 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
        />

        {suffix && (
          <span class="text-[#64748B] font-bold text-xs select-none pl-1">
            {suffix}
          </span>
        )}
      </div>

      {error && (
        <span class="text-[10px] font-bold text-rose-500 block mt-0.5 ml-0.5 animate-fade-in-up">
          {error}
        </span>
      )}
    </div>
  );
}

export default FinanceInput;
