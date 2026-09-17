import React from 'react';
import { BarChart2, Calendar } from 'lucide-react';

export function FinanceToggle({ activeMode, onChange }) {
  return (
    <div class="flex justify-center w-full select-none">
      <div class="bg-[#EEF2F6] p-0.5 rounded-full flex items-center shadow-inner">
        {/* Graph Option */}
        <button
          type="button"
          onClick={() => onChange('graph')}
          class={`flex items-center gap-1.5 py-1 px-4 text-[11px] font-bold rounded-full transition-all duration-150 ${
            activeMode === 'graph'
              ? 'bg-[#0F9D91] text-white shadow-sm'
              : 'bg-transparent text-[#64748B] hover:text-slate-800'
          }`}
        >
          <BarChart2 class="h-3 w-3" /> Graph
        </button>

        {/* Schedule Option */}
        <button
          type="button"
          onClick={() => onChange('schedule')}
          class={`flex items-center gap-1.5 py-1 px-4 text-[11px] font-bold rounded-full transition-all duration-150 ${
            activeMode === 'schedule'
              ? 'bg-[#0F9D91] text-white shadow-sm'
              : 'bg-transparent text-[#64748B] hover:text-slate-800'
          }`}
        >
          <Calendar class="h-3 w-3" /> Schedule
        </button>
      </div>
    </div>
  );
}

export default FinanceToggle;
