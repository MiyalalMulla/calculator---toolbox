import React, { useState } from 'react';
import { Download, ChevronLeft, ChevronRight } from 'lucide-react';
import { formatIndianCurrency } from '../../utils/financeFormatters.js';

export function FinanceSchedule({ schedule = [], name }) {
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;

  if (!schedule || schedule.length === 0) return null;

  // Pagination calculations
  const indexOfLastRow = currentPage * rowsPerPage;
  const indexOfFirstRow = indexOfLastRow - rowsPerPage;
  const currentRows = schedule.slice(indexOfFirstRow, indexOfLastRow);
  const totalPages = Math.ceil(schedule.length / rowsPerPage);

  // Client-side secure CSV Downloader
  const downloadCSV = () => {
    const headers = ['Period', 'Opening Balance (₹)', 'Principal Paid (₹)', 'Interest Paid (₹)', 'Maturity/Closing Balance (₹)'];
    const rows = schedule.map(row => [
      row.period,
      Math.round(row.openingBalance || 0),
      Math.round(row.principal || 0),
      Math.round(row.interest || 0),
      Math.round(row.closingBalance || 0)
    ]);

    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
      
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `${name.toLowerCase().replace(/\s+/g, '_')}_schedule.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div class="space-y-4 animate-fade-in-up">
      {/* Table container */}
      <div class="overflow-x-auto border border-slate-100 rounded-card bg-white shadow-sm">
        <table class="w-full text-left border-collapse text-xs select-none">
          <thead>
            <tr class="bg-slate-50 border-b border-slate-100 text-slate-400 font-bold uppercase tracking-wider text-[10px]">
              <th class="p-3">Period</th>
              <th class="p-3">Opening Bal</th>
              <th class="p-3">Paid Principal</th>
              <th class="p-3">Interest</th>
              <th class="p-3">Closing Bal</th>
            </tr>
          </thead>
          <tbody>
            {currentRows.map((row, idx) => (
              <tr key={idx} class="border-b border-slate-50 text-slate-600 hover:bg-slate-50/50 transition-colors">
                <td class="p-3 font-bold text-slate-800">{row.period}</td>
                <td class="p-3">{formatIndianCurrency(row.openingBalance || 0)}</td>
                <td class="p-3 font-medium text-emerald-600">+{formatIndianCurrency(row.principal || 0)}</td>
                <td class="p-3 text-orange-600">+{formatIndianCurrency(row.interest || 0)}</td>
                <td class="p-3 font-bold text-slate-700">{formatIndianCurrency(row.closingBalance || 0)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination & Export Toolbar */}
      <div class="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
        {/* CSV trigger */}
        <button
          onClick={downloadCSV}
          class="btn-secondary py-1.5 px-4 text-xs flex items-center gap-1.5 rounded-card w-full sm:w-auto justify-center"
        >
          <Download class="h-4 w-4" /> Export CSV Table
        </button>

        {/* Navigation pages */}
        {totalPages > 1 && (
          <div class="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
              class="p-1.5 border border-slate-200 rounded disabled:text-slate-200 text-slate-600 hover:bg-slate-50"
            >
              <ChevronLeft class="h-4 w-4" />
            </button>
            <span class="text-xs font-bold text-slate-500">
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages}
              class="p-1.5 border border-slate-200 rounded disabled:text-slate-200 text-slate-600 hover:bg-slate-50"
            >
              <ChevronRight class="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default FinanceSchedule;
