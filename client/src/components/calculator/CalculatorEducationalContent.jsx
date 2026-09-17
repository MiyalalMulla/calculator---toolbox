import React from 'react';
import { BookOpen, AlertCircle, ExternalLink } from 'lucide-react';

export function CalculatorEducationalContent({ tool }) {
  if (!tool || !tool.educationalContent || tool.educationalContent.length === 0) {
    return null;
  }

  const renderSection = (section, idx) => {
    switch (section.type) {
      case 'intro':
        return (
          <p key={idx} className="text-sm text-slate-600 leading-relaxed font-medium my-3">
            {section.content}
          </p>
        );

      case 'formula':
        return (
          <div key={idx} className="space-y-3 my-4">
            {section.title && <h3 className="font-bold text-slate-800 text-sm">{section.title}</h3>}
            <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 sm:p-5 font-mono text-xs sm:text-sm text-slate-800 text-center select-all whitespace-pre-wrap shadow-inner">
              {section.formula}
            </div>
            {section.variables && section.variables.length > 0 && (
              <ul className="list-disc list-inside text-xs text-slate-500 space-y-1 pl-2">
                {section.variables.map((variable, i) => (
                  <li key={i}>{variable}</li>
                ))}
              </ul>
            )}
          </div>
        );

      case 'table':
        return (
          <div key={idx} className="space-y-3 my-5">
            {section.title && <h3 className="font-bold text-slate-800 text-sm">{section.title}</h3>}
            <div className="overflow-x-auto border border-slate-100 rounded-xl shadow-sm">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 text-slate-700 font-bold border-b border-slate-100 select-none">
                    {section.headers.map((h, i) => (
                      <th key={i} className="p-3 font-semibold">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-600">
                  {section.rows.map((row, i) => (
                    <tr key={i} className="hover:bg-slate-50/30 transition-colors">
                      {row.map((col, j) => (
                        <td key={j} className="p-3 font-medium">{col}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      case 'example':
        return (
          <div key={idx} className="border border-brand-100 bg-brand-50/10 rounded-xl p-4 sm:p-5 my-4 space-y-3">
            {section.title && <h4 className="text-xs font-bold text-brand-700 uppercase tracking-wider">{section.title}</h4>}
            {section.inputs && (
              <div className="grid grid-cols-2 gap-2 text-xs text-slate-600 border-b border-brand-100/50 pb-2 mb-2">
                {Object.entries(section.inputs).map(([key, val]) => (
                  <div key={key}>
                    <strong className="text-slate-700 font-semibold">{key}:</strong> {val}
                  </div>
                ))}
              </div>
            )}
            {section.steps && (
              <ol className="list-decimal list-inside text-xs text-slate-500 space-y-1.5 pl-1">
                {section.steps.map((step, i) => (
                  <li key={i} className="leading-relaxed">{step}</li>
                ))}
              </ol>
            )}
            {section.result && (
              <div className="pt-2 border-t border-brand-100/50 text-xs font-bold text-slate-700">
                Result: {section.result}
              </div>
            )}
          </div>
        );

      case 'sources':
        return (
          <div key={idx} className="mt-6 pt-5 border-t border-slate-100 space-y-2 select-none">
            <h4 className="font-bold text-slate-800 text-xs flex items-center gap-1">
              📚 Official References & Sources
            </h4>
            <ul className="space-y-1">
              {section.items.map((item, i) => (
                <li key={i} className="text-xs">
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand-600 hover:text-brand-700 hover:underline inline-flex items-center gap-1 font-semibold transition"
                  >
                    {item.name} <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        );

      case 'text':
      default:
        return (
          <div key={idx} className="space-y-2.5 my-4">
            {section.title && <h3 className="font-bold text-slate-800 text-sm mt-3">{section.title}</h3>}
            {section.paragraphs && section.paragraphs.map((p, i) => (
              <p key={i} className="text-xs text-slate-500 leading-relaxed">{p}</p>
            ))}
          </div>
        );
    }
  };

  return (
    <div className="bg-white border border-slate-100 rounded-section shadow-premium p-6 sm:p-8 space-y-6">
      
      {/* Title Header */}
      <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-2">
        <BookOpen className="h-5 w-5 text-brand-500" /> Reference & Calculation Guide
      </h2>

      {/* Main Sections */}
      <div className="space-y-4">
        {tool.educationalContent.map((section, idx) => renderSection(section, idx))}
      </div>

      {/* Disclaimer Box */}
      {tool.disclaimer && (
        <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 flex gap-3 text-xs text-slate-500 leading-relaxed shadow-sm mt-6 select-none">
          <AlertCircle className="h-5 w-5 text-slate-400 shrink-0 mt-0.5" />
          <div>
            <strong className="text-slate-700 font-semibold block mb-0.5">Disclaimer Notice:</strong>
            {tool.disclaimer}
          </div>
        </div>
      )}

      {/* Verification Timestamps */}
      {tool.lastUpdated && (
        <div className="text-[10px] text-slate-400 text-right mt-2 font-medium italic select-none">
          Verified Content — Last Updated: {tool.lastUpdated}
        </div>
      )}

    </div>
  );
}

export default CalculatorEducationalContent;
