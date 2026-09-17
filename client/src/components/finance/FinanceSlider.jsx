import React from 'react';

export function FinanceSlider({ id, value, onChange, min = 0, max = 100, step = 1, isCurrency = false, isPercentage = false, isTenure = false }) {
  // Preset calculations
  const getPresets = () => {
    if (isCurrency) {
      return [
        { label: "₹1L", value: 100000 },
        { label: "₹5L", value: 500000 },
        { label: "₹10L", value: 1000000 },
        { label: "₹50L", value: 5000000 },
        { label: "₹1Cr", value: 10000000 }
      ];
    }
    if (isTenure) {
      return [
        { label: "1Y", value: 1 },
        { label: "3Y", value: 3 },
        { label: "5Y", value: 5 },
        { label: "10Y", value: 10 },
        { label: "20Y", value: 20 },
        { label: "30Y", value: 30 }
      ];
    }
    if (isPercentage) {
      return [
        { label: "7%", value: 7 },
        { label: "8%", value: 8 },
        { label: "9%", value: 9 },
        { label: "10%", value: 10 },
        { label: "12%", value: 12 },
        { label: "15%", value: 15 }
      ];
    }
    return [];
  };

  const presets = getPresets();

  // Helper to format values for readability
  const formatLabelValue = (val) => {
    if (!isCurrency) {
      return `${val}${isPercentage ? '%' : (isTenure ? 'Y' : '')}`;
    }
    if (val === 0) return "₹0";
    if (val >= 10000000) return `₹${(val / 10000000).toLocaleString('en-IN')}Cr`;
    if (val >= 100000) return `₹${(val / 100000).toLocaleString('en-IN')}L`;
    return `₹${val.toLocaleString('en-IN')}`;
  };

  // Safe percentage calculation to handle divide by zero
  const rangeDiff = max - min;
  const percentage = rangeDiff > 0 ? ((value - min) / rangeDiff) * 100 : 0;

  return (
    <div class="w-full">
      {/* Range slider bar wrapper */}
      <div class="mt-1.5 mb-1 select-none">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(parseFloat(e.target.value))}
          style={{
            background: `linear-gradient(to right, #0F9D91 0%, #0F9D91 ${percentage}%, #AEBBC8 ${percentage}%, #AEBBC8 100%)`,
            height: '4px'
          }}
          class="w-full rounded-full appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#0F9D91]/10 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#0F9D91] [&::-webkit-slider-thumb]:shadow-[0_2px_6px_rgba(0,0,0,0.15)] [&::-webkit-slider-thumb]:transition-transform [&::-webkit-slider-thumb]:duration-150 hover:[&::-webkit-slider-thumb]:scale-110 [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-[#0F9D91] [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:shadow-[0_2px_6px_rgba(0,0,0,0.15)] [&::-moz-range-thumb]:transition-transform [&::-moz-range-thumb]:duration-150 hover:[&::-moz-range-thumb]:scale-110"
        />
        
        {/* Min / Max Labels */}
        <div class="flex justify-between text-[11px] text-[#8A9AAF] font-semibold mt-1">
          <span>{formatLabelValue(min)}</span>
          <span>{formatLabelValue(max)}</span>
        </div>
      </div>

      {/* Preset shortcut buttons */}
      {presets.length > 0 && (
        <div class="flex flex-wrap gap-1 mt-1.5 select-none">
          {presets.map((preset, idx) => {
            const isSelected = Math.round(value) === Math.round(preset.value);
            return (
              <button
                key={idx}
                type="button"
                onClick={() => onChange(preset.value)}
                class={`h-[30px] px-2.5 text-[11px] font-semibold rounded-[5px] border transition-all duration-150 flex items-center justify-center ${
                  isSelected
                    ? 'border-[#0F9D91] bg-[#F0FAF8] text-[#0F9D91]'
                    : 'border-[#D5DFEA] text-[#64748B] bg-white hover:bg-slate-50 hover:text-slate-700'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default FinanceSlider;
