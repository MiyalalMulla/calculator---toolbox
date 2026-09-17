import React from 'react';

export function FinanceChart({ type = 'donut', data = [] }) {
  if (data.length === 0) return null;

  // 1. Render Donut Chart
  if (type === 'donut') {
    const principal = data[0]?.value || 0;
    const interest = data[1]?.value || 0;
    const total = principal + interest;

    const principalPct = total > 0 ? (principal / total) * 100 : 100;
    const interestPct = total > 0 ? (interest / total) * 100 : 0;

    return (
      <div class="relative h-[180px] w-[180px] mx-auto flex items-center justify-center animate-fade-in-up select-none shrink-0">
        <svg viewBox="0 0 36 36" class="w-full h-full transform -rotate-90">
          {/* Background circle */}
          <circle cx="18" cy="18" r="15.915" fill="none" stroke="#EEF2F6" strokeWidth="4.5" />
          
          {/* Principal (Teal: #0F9D91) */}
          <circle
            cx="18"
            cy="18"
            r="15.915"
            fill="none"
            stroke="#0F9D91"
            strokeWidth="4.5"
            strokeDasharray={`${principalPct} ${100 - principalPct}`}
            strokeDashoffset="0"
            class="transition-all duration-500 ease-out"
          />
          
          {/* Interest (Orange: #F59E0B) */}
          <circle
            cx="18"
            cy="18"
            r="15.915"
            fill="none"
            stroke="#F59E0B"
            strokeWidth="4.5"
            strokeDasharray={`${interestPct} ${100 - interestPct}`}
            strokeDashoffset={`${-principalPct}`}
            class="transition-all duration-500 ease-out"
          />
        </svg>
        <div class="absolute text-center space-y-0.5 select-none">
          <span class="text-[10px] font-bold text-[#64748B] block uppercase tracking-wider">Interest</span>
          <span class="text-sm font-bold text-[#102A43] block">{Math.round(interestPct)}%</span>
        </div>
      </div>
    );
  }

  // 2. Render Growth Area/Line Chart (responsive SVG)
  if (type === 'growth' || type === 'bar') {
    const points = data;
    const totalPoints = points.length;

    if (totalPoints < 2) return null;

    const width = 240;
    const height = 120;
    const padding = 8;

    // Find max value to scale Y axis
    const maxVal = Math.max(...points.map(p => Math.max(p.principal || 0, p.closingBalance || 0))) || 1;

    // Map data to SVG coordinates
    const coordsPrincipal = points.map((p, idx) => {
      const x = padding + (idx / (totalPoints - 1)) * (width - 2 * padding);
      const y = height - padding - ((p.principal || 0) / maxVal) * (height - 2 * padding);
      return { x, y };
    });

    const coordsTotal = points.map((p, idx) => {
      const x = padding + (idx / (totalPoints - 1)) * (width - 2 * padding);
      const y = height - padding - ((p.closingBalance || 0) / maxVal) * (height - 2 * padding);
      return { x, y };
    });

    // Create SVG paths
    const makeAreaPath = (coords) => {
      if (coords.length === 0) return "";
      let path = `M ${coords[0].x} ${height - padding}`;
      coords.forEach(c => {
        path += ` L ${c.x} ${c.y}`;
      });
      path += ` L ${coords[coords.length - 1].x} ${height - padding} Z`;
      return path;
    };

    const makeLinePath = (coords) => {
      if (coords.length === 0) return "";
      let path = `M ${coords[0].x} ${coords[0].y}`;
      coords.forEach(c => {
        path += ` L ${c.x} ${c.y}`;
      });
      return path;
    };

    const areaTotalPath = makeAreaPath(coordsTotal);
    const lineTotalPath = makeLinePath(coordsTotal);
    
    const areaPrincipalPath = makeAreaPath(coordsPrincipal);
    const linePrincipalPath = makeLinePath(coordsPrincipal);

    return (
      <div class="space-y-2 animate-fade-in-up select-none">
        {/* SVG Drawing */}
        <div class="relative w-full overflow-hidden border border-[#D5DFEA] rounded-[10px] p-1.5 bg-white">
          <svg viewBox={`0 0 ${width} ${height}`} class="w-full h-auto">
            {/* Total value area (Orange: #F59E0B) */}
            <path d={areaTotalPath} fill="#FEF3C7" opacity="0.4" />
            <path d={lineTotalPath} fill="none" stroke="#F59E0B" strokeWidth="1.5" strokeLinecap="round" />
            
            {/* Principal area (Teal: #0F9D91) */}
            <path d={areaPrincipalPath} fill="#E6F4F2" opacity="0.6" />
            <path d={linePrincipalPath} fill="none" stroke="#0F9D91" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>

        {/* Legend */}
        <div class="flex justify-center gap-4 text-[10px] font-bold text-[#64748B] uppercase tracking-wide">
          <div class="flex items-center gap-1">
            <span class="h-2 w-2 rounded-full bg-[#0F9D91] block shrink-0" />
            Invested
          </div>
          <div class="flex items-center gap-1">
            <span class="h-2 w-2 rounded-full bg-[#F59E0B] block shrink-0" />
            Total Value
          </div>
        </div>
      </div>
    );
  }

  return null;
}

export default FinanceChart;
