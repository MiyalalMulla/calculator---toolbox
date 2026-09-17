import React from 'react';
import { Link } from 'react-router-dom';

export function MegaDropdown({ label, path, popular = [], additional = [], onClose }) {
  return (
    <div className="absolute left-1/2 -translate-x-1/2 mt-1 w-[560px] bg-white border border-slate-100 rounded-card shadow-premium-hover p-4 grid grid-cols-2 gap-4 animate-fade-in-up">
      {/* Column 1: Popular */}
      <div className="space-y-2.5">
        <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider pb-1 border-b border-slate-50 select-none">
          Popular {label}
        </span>
        <div className="space-y-1">
          {popular.map((item, idx) => (
            <Link
              key={idx}
              to={item.path}
              onClick={onClose}
              className="block p-1.5 hover:bg-teal-50/30 rounded-[6px] group transition-all"
            >
              <span className="block text-xs font-bold text-slate-700 group-hover:text-brand-600 transition-colors">
                {item.name}
              </span>
              {item.desc && (
                <span className="block text-[10px] text-slate-400 font-medium truncate">
                  {item.desc}
                </span>
              )}
            </Link>
          ))}
        </div>
      </div>

      {/* Column 2: Additional */}
      <div className="space-y-2.5">
        <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider pb-1 border-b border-slate-50 select-none">
          Additional Tools
        </span>
        <div className="space-y-1">
          {additional.map((item, idx) => (
            <Link
              key={idx}
              to={item.path}
              onClick={onClose}
              className="block p-1.5 hover:bg-teal-50/30 rounded-[6px] group transition-all"
            >
              <span className="block text-xs font-semibold text-slate-600 group-hover:text-brand-600 transition-colors">
                {item.name}
              </span>
            </Link>
          ))}
          <div className="pt-2 border-t border-slate-50 mt-1">
            <Link
              to={path}
              onClick={onClose}
              className="block text-center py-1.5 bg-slate-50 hover:bg-brand-50 text-[10px] font-bold text-slate-500 hover:text-brand-600 rounded-[5px] border border-slate-100 transition-colors"
            >
              View All {label}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MegaDropdown;
