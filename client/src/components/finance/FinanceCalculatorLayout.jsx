import React, { useState } from 'react';
import { RotateCcw, Share2, Printer, Copy, Check, BarChart2, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import FinanceToggle from './FinanceToggle.jsx';
import FinanceChart from './FinanceChart.jsx';
import FinanceSchedule from './FinanceSchedule.jsx';
import FinanceDisclaimer from './FinanceDisclaimer.jsx';
import RelatedFinanceTools from './RelatedFinanceTools.jsx';
import FinanceFAQ from './FinanceFAQ.jsx';
import AffiliateCard from './AffiliateCard.jsx';
import AdSlot from '../ads/AdSlot.jsx';

export function FinanceCalculatorLayout({
  tool,
  inputsNode,
  resultsNode,
  summaryNode,
  chartType,
  chartData = [],
  scheduleData = [],
  disclaimerText,
  onReset
}) {
  const [activeTab, setActiveTab] = useState('graph'); // graph, schedule
  const [copied, setCopied] = useState(false);

  // Copy result text to clipboard
  const handleCopy = () => {
    try {
      const toolTitle = `${tool.name} Results`;
      const values = document.getElementById('finance-summary-box')?.innerText || "";
      const text = `${toolTitle}\n\n${values}\n\nCalculated on ToolBox.`;
      
      navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Copy failed:", err);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: tool.name,
        text: tool.description,
        url: window.location.href
      }).catch(console.error);
    } else {
      handleCopy();
    }
  };

  return (
    <div class="max-w-[820px] mx-auto p-3 sm:p-4 space-y-6 font-sans overflow-x-hidden">
      
      {/* Locked Compact Widget Card Wrapper */}
      <div class="bg-white border border-[#D5DFEA] rounded-[10px] shadow-[0_2px_12px_rgba(23,43,77,0.05)] overflow-hidden">
        
        {/* Header bar row */}
        <div class="h-12 px-4 border-b border-[#D5DFEA] flex items-center justify-between bg-slate-50 select-none">
          <span class="text-xs font-bold text-[#102A43] uppercase tracking-wide">
            {tool.name}
          </span>
          <Link
            to="/finance"
            class="text-[11px] font-bold text-[#64748B] hover:text-[#0F9D91] flex items-center gap-1 transition-colors duration-150"
          >
            Close <X class="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* 50/50 Columns Split, Zero Gap */}
        <div class="grid grid-cols-1 md:grid-cols-2 gap-0">
          
          {/* Left Inputs Panel (50% Width) */}
          <div class="p-5 bg-white md:border-r border-[#D5DFEA] md:h-[580px] md:overflow-y-auto space-y-4 [scrollbar-width:thin] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:bg-slate-200 [&::-webkit-scrollbar-thumb]:rounded-full">
            <div class="space-y-4">
              {inputsNode}
            </div>

            {/* Reset Action */}
            <div class="pt-3 border-t border-[#D7E0EA]">
              <button
                onClick={onReset}
                class="flex items-center gap-1.5 text-[11px] font-semibold text-[#8293A8] hover:text-[#0F9D91] transition-colors duration-150 uppercase tracking-wider select-none"
              >
                ↻ RESET INPUTS
              </button>
            </div>
          </div>

          {/* Right Outputs Panel (50% Width) */}
          <div class="p-5 bg-white md:h-[580px] md:overflow-y-auto flex flex-col justify-between space-y-4 [scrollbar-width:thin] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:bg-slate-200 [&::-webkit-scrollbar-thumb]:rounded-full">
            <div class="space-y-4">
              {/* Primary Display Result */}
              {resultsNode}

              {/* Mode Switcher */}
              {scheduleData.length > 0 && (
                <FinanceToggle activeMode={activeTab} onChange={setActiveTab} />
              )}

              {/* Chart vs Schedule Amortization */}
              <div id="finance-summary-box" class="space-y-4 pt-1">
                {activeTab === 'graph' || scheduleData.length === 0 ? (
                  /* Compact Donut + breakdown layout */
                  <div class="flex flex-col sm:flex-row items-center gap-4 justify-between w-full">
                    {chartData.length > 0 && (
                      <FinanceChart type={chartType} data={chartData} />
                    )}
                    <div class="flex-grow w-full">
                      {summaryNode}
                    </div>
                  </div>
                ) : (
                  <FinanceSchedule schedule={scheduleData} name={tool.name} />
                )}
              </div>
            </div>

            {/* Squeezed 44px Primary Actions Toolbar */}
            <div class="pt-4 border-t border-[#D7E0EA] space-y-2 print:hidden select-none">
              <button
                onClick={handleCopy}
                class="h-11 w-full bg-[#0F9D91] hover:bg-[#0d8c81] text-white font-bold rounded-[6px] text-xs transition-all duration-150 flex items-center justify-center gap-2"
              >
                {copied ? (
                  <>
                    <Check class="h-4 w-4 text-emerald-100" /> Copied Report!
                  </>
                ) : (
                  <>
                    <Copy class="h-4 w-4 text-emerald-100" /> Copy Calculation Report
                  </>
                )}
              </button>
              
              <div class="flex gap-2">
                <button
                  onClick={handlePrint}
                  class="h-8 flex-1 text-[11px] font-semibold text-[#64748B] border border-[#D5DFEA] hover:border-[#0F9D91] hover:text-[#0F9D91] bg-white rounded-[6px] transition-all duration-150 flex items-center justify-center gap-1.5"
                >
                  <Printer class="h-3.5 w-3.5 text-[#64748B]" /> Print
                </button>
                
                <button
                  onClick={handleShare}
                  class="h-8 flex-1 text-[11px] font-semibold text-[#64748B] border border-[#D5DFEA] hover:border-[#0F9D91] hover:text-[#0F9D91] bg-white rounded-[6px] transition-all duration-150 flex items-center justify-center gap-1.5"
                >
                  <Share2 class="h-3.5 w-3.5 text-[#64748B]" /> Share
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Banner Placement */}
      <AdSlot type="horizontal" slot="finance-middle" />

      {/* FAQs & Disclaimers */}
      <div class="space-y-6">
        <FinanceDisclaimer text={disclaimerText} />
      </div>

    </div>
  );
}

export default FinanceCalculatorLayout;
