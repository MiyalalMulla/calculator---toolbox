import React from 'react';
import { ShieldAlert } from 'lucide-react';

export function FinanceDisclaimer({ text }) {
  if (!text) return null;

  return (
    <div class="p-3.5 bg-amber-50/50 border border-amber-100/60 rounded-card flex gap-2.5 items-start text-amber-800 text-[10px] sm:text-xs leading-relaxed max-w-4xl animate-fade-in-up">
      <ShieldAlert class="h-4 w-4 shrink-0 text-amber-500 mt-0.5" />
      <span>
        <strong class="font-bold">Important Disclaimer:</strong> {text}
      </span>
    </div>
  );
}

export default FinanceDisclaimer;
