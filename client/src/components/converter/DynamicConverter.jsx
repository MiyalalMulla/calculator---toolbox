import React, { useState, useEffect } from 'react';
import { ArrowUpDown, Copy, Check, Info } from 'lucide-react';
import { convertUnits, getConversionTable, unitRegistry } from '../../utils/converterEngine.js';

export function DynamicConverter({ tool }) {
  const [val, setVal] = useState('1');
  const [result, setResult] = useState(0);
  const [fromUnit, setFromUnit] = useState(tool.fromUnit || '');
  const [toUnit, setToUnit] = useState(tool.toUnit || '');
  const [baseMode, setBaseMode] = useState('1024'); // For data converters
  const [copied, setCopied] = useState(false);

  const unitType = tool.unitType || 'length';
  const registryCategory = unitRegistry[unitType];

  // Reset inputs when tool properties switch
  useEffect(() => {
    setVal('1');
    setFromUnit(tool.fromUnit || '');
    setToUnit(tool.toUnit || '');
  }, [tool]);

  // Run calculation as soon as values change
  useEffect(() => {
    const res = convertUnits(val, fromUnit, toUnit, unitType, { base: baseMode });
    setResult(res);
  }, [val, fromUnit, toUnit, unitType, baseMode]);

  const handleSwap = () => {
    const temp = fromUnit;
    setFromUnit(toUnit);
    setToUnit(temp);
  };

  const handleCopy = () => {
    const copyText = `${val} ${fromUnit.toUpperCase()} = ${result.toFixed(4)} ${toUnit.toUpperCase()}\nCalculated on ToolBox.com`;
    navigator.clipboard.writeText(copyText).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  // Get common lookup table
  const commonConversions = getConversionTable(fromUnit, toUnit, unitType, { base: baseMode });

  return (
    <div class="space-y-6">
      
      {/* Converter Panel */}
      <div class="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        
        {/* From Section */}
        <div class="md:col-span-5 space-y-1">
          <label class="text-xs font-bold text-slate-500 uppercase tracking-wide">From</label>
          <div class="space-y-2">
            <input
              type="number"
              value={val}
              onChange={(e) => setVal(e.target.value)}
              placeholder="Enter value"
              min="0"
              class="w-full"
            />
            {registryCategory && (
              <select
                value={fromUnit}
                onChange={(e) => setFromUnit(e.target.value)}
                class="w-full font-semibold"
              >
                {Object.keys(registryCategory.units).map(key => (
                  <option key={key} value={key}>{registryCategory.units[key].name} ({key.toUpperCase()})</option>
                ))}
              </select>
            )}
            {unitType === 'temperature' && (
              <select
                value={fromUnit}
                onChange={(e) => setFromUnit(e.target.value)}
                class="w-full font-semibold"
              >
                <option value="c">Celsius (&deg;C)</option>
                <option value="f">Fahrenheit (&deg;F)</option>
              </select>
            )}
          </div>
        </div>

        {/* Swap Button */}
        <div class="md:col-span-2 flex items-center justify-center pt-5">
          <button
            type="button"
            onClick={handleSwap}
            class="h-11 w-11 bg-brand-50 border border-brand-100 hover:bg-brand-100 text-brand-600 rounded-full flex items-center justify-center shadow-premium transition-transform active:scale-95 hover:rotate-180 duration-300"
            title="Swap Conversion Units"
          >
            <ArrowUpDown class="h-4.5 w-4.5" />
          </button>
        </div>

        {/* To Section */}
        <div class="md:col-span-5 space-y-1">
          <label class="text-xs font-bold text-slate-500 uppercase tracking-wide">To</label>
          <div class="space-y-2">
            {/* Output Field (Read Only) */}
            <div class="relative flex items-center">
              <input
                type="text"
                value={isNaN(result) ? '0' : result.toFixed(5).replace(/\.?0+$/, "")}
                readOnly
                class="w-full bg-slate-50 border-slate-200 cursor-default font-extrabold text-slate-900 focus:ring-0"
              />
              <button
                type="button"
                onClick={handleCopy}
                class="absolute right-3 p-1.5 text-slate-400 hover:text-brand-500 transition-colors"
                title="Copy converted value"
              >
                {copied ? <Check class="h-4 w-4 text-emerald-600" /> : <Copy class="h-4 w-4" />}
              </button>
            </div>
            {registryCategory && (
              <select
                value={toUnit}
                onChange={(e) => setToUnit(e.target.value)}
                class="w-full font-semibold"
              >
                {Object.keys(registryCategory.units).map(key => (
                  <option key={key} value={key}>{registryCategory.units[key].name} ({key.toUpperCase()})</option>
                ))}
              </select>
            )}
            {unitType === 'temperature' && (
              <select
                value={toUnit}
                onChange={(e) => setToUnit(e.target.value)}
                class="w-full font-semibold"
              >
                <option value="c">Celsius (&deg;C)</option>
                <option value="f">Fahrenheit (&deg;F)</option>
              </select>
            )}
          </div>
        </div>

      </div>

      {/* Data base configuration select (Binary vs Decimal) */}
      {unitType === 'data' && (
        <div class="bg-slate-50 p-4 border border-slate-200 rounded-card flex flex-col sm:flex-row items-center gap-3 justify-between">
          <div class="flex items-center gap-2">
            <Info class="h-4.5 w-4.5 text-slate-400 shrink-0" />
            <span class="text-xs text-slate-500 leading-tight">Switch between OS standard binary limits (1024) or device manufacturer standard decimal values (1000).</span>
          </div>
          <select
            value={baseMode}
            onChange={(e) => setBaseMode(e.target.value)}
            class="w-full sm:max-w-[200px] text-xs py-1.5 px-3 bg-white"
          >
            <option value="1024">Binary (Base 1024)</option>
            <option value="1000">Decimal (Base 1000)</option>
          </select>
        </div>
      )}

      {/* Copy Toast notifications */}
      {copied && (
        <div class="bg-emerald-600 text-white text-xs font-bold px-4 py-2 rounded-card w-fit mx-auto mt-2 text-center transition-all shadow-premium animate-fade-in-up">
          Copied result: {val} {fromUnit.toUpperCase()} = {result.toFixed(4)} {toUnit.toUpperCase()}!
        </div>
      )}

      {/* Conversion Lookup Chart Grid */}
      <div class="pt-6 border-t border-slate-50 space-y-3">
        <h4 class="text-xs font-bold text-slate-500 uppercase tracking-wide">Common Conversions Chart</h4>
        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {commonConversions.map((conv, idx) => (
            <div
              key={idx}
              class="p-2.5 bg-slate-50 border border-slate-100 rounded-card flex justify-between items-center text-xs text-slate-600 hover:bg-slate-100/50 transition-colors"
            >
              <span class="font-bold text-slate-800">{conv.from}</span>
              <span class="font-bold text-brand-600">&rarr; {conv.to}</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

export default DynamicConverter;
