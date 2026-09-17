import React, { useState, useEffect } from 'react';
import { Share2, Copy, RotateCcw, Printer, Check, Calculator } from 'lucide-react';
import { calculatorRegistryMath, formatCurrency, formatNumber, formatPercentage } from '../../utils/calculatorEngine.js';

export function DynamicCalculator({ tool }) {
  const [inputs, setInputs] = useState({});
  const [results, setResults] = useState(null);
  const [copied, setCopied] = useState(false);
  const [isCalculating, setIsCalculating] = useState(false);

  // Initialize input states based on registry defaults
  useEffect(() => {
    const defaultVals = {};
    if (tool.inputs) {
      tool.inputs.forEach(input => {
        // Handle dynamic default value overrides (e.g. today's date)
        if (input.type === 'date' && input.defaultValue === '') {
          defaultVals[input.id] = new Date().toISOString().split('T')[0];
        } else {
          defaultVals[input.id] = input.defaultValue;
        }
      });
    }
    setInputs(defaultVals);
    setResults(null);
  }, [tool]);

  const handleInputChange = (id, value) => {
    setInputs(prev => ({
      ...prev,
      [id]: value
    }));
  };

  const handleCalculate = (e) => {
    if (e) e.preventDefault();
    
    // Brief animation simulation for results updating (150ms)
    setIsCalculating(true);
    setTimeout(() => {
      // Find math executor function from engine
      const calculatorMath = calculatorRegistryMath[tool.id];
      if (calculatorMath) {
        try {
          const res = calculatorMath(inputs);
          setResults(res);
        } catch (err) {
          console.error(`Calculation Error inside ${tool.id}:`, err);
        }
      }
      setIsCalculating(false);
    }, 150);
  };

  const handleReset = () => {
    const defaultVals = {};
    if (tool.inputs) {
      tool.inputs.forEach(input => {
        if (input.type === 'date' && input.defaultValue === '') {
          defaultVals[input.id] = new Date().toISOString().split('T')[0];
        } else {
          defaultVals[input.id] = input.defaultValue;
        }
      });
    }
    setInputs(defaultVals);
    setResults(null);
  };

  const handleCopy = () => {
    if (!results) return;
    
    let copyText = `--- ${tool.name} Result ---\n`;
    if (tool.outputs) {
      tool.outputs.forEach(out => {
        if (out.id in results) {
          copyText += `${out.label}: ${formatOutputValue(results[out.id], out.type, out.suffix)}\n`;
        }
      });
    } else {
      // Direct raw results copy
      Object.keys(results).forEach(key => {
        copyText += `${key}: ${results[key]}\n`;
      });
    }
    copyText += `Calculated on ToolBox.com`;

    navigator.clipboard.writeText(copyText).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: tool.seoTitle || tool.name,
        text: tool.description,
        url: window.location.href,
      }).catch(() => null);
    } else {
      // Fallback copy url
      navigator.clipboard.writeText(window.location.href).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      });
    }
  };

  const handlePrint = () => {
    window.print();
  };

  // Outputs visual formatter helper
  const formatOutputValue = (val, type, suffix = '') => {
    if (val === undefined || val === null) return '0';
    
    let formatted = val;
    if (type === 'currency') {
      // Check if Indian Rupee or standard dollar
      const isInd = window.navigator.language === 'en-IN';
      formatted = formatCurrency(val, isInd ? 'INR' : 'USD');
    } else if (type === 'percentage') {
      formatted = formatPercentage(val);
    } else if (type === 'number') {
      formatted = formatNumber(val, typeof val === 'number' && val % 1 !== 0 ? 2 : 0);
    }

    return `${formatted}${suffix}`;
  };

  return (
    <div class="space-y-6">
      
      {/* Calculator Input Form */}
      <form onSubmit={handleCalculate} class="space-y-4">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          {tool.inputs && tool.inputs.map((input) => (
            <div key={input.id} class="space-y-1">
              <label htmlFor={input.id} class="text-xs font-bold text-slate-500 uppercase tracking-wide flex items-center gap-1">
                {input.label}
              </label>
              
              <div class="relative flex items-center">
                {input.prefix && (
                  <span class="absolute left-4 text-slate-400 font-semibold text-sm">{input.prefix}</span>
                )}
                
                {input.type === 'select' ? (
                  <select
                    id={input.id}
                    value={inputs[input.id] || ''}
                    onChange={(e) => handleInputChange(input.id, e.target.value)}
                    class="w-full"
                  >
                    {input.options.map(opt => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                ) : (
                  <input
                    id={input.id}
                    type={input.type === 'date' ? 'date' : 'number'}
                    value={inputs[input.id] === undefined ? '' : inputs[input.id]}
                    onChange={(e) => handleInputChange(input.id, e.target.value)}
                    placeholder={input.placeholder || ''}
                    min={input.min}
                    max={input.max}
                    step={input.step || 'any'}
                    required
                    class={`w-full ${input.prefix ? 'pl-9' : ''} ${input.suffix ? 'pr-9' : ''}`}
                  />
                )}

                {input.suffix && (
                  <span class="absolute right-4 text-slate-400 font-semibold text-sm">{input.suffix}</span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Buttons Controls */}
        <div class="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-50">
          <button
            type="submit"
            disabled={isCalculating}
            class="btn-primary flex-grow sm:flex-grow-0"
          >
            <Calculator class="h-4.5 w-4.5" /> 
            {isCalculating ? 'Calculating...' : 'Calculate'}
          </button>
          
          <button
            type="button"
            onClick={handleReset}
            class="btn-secondary"
            title="Reset calculator inputs"
          >
            <RotateCcw class="h-4 w-4" /> Reset
          </button>
        </div>
      </form>

      {/* Results Outputs Container */}
      {results && (
        <div class="bg-brand-50/50 border border-brand-100/50 rounded-card p-6 mt-6 space-y-6 animate-fade-in-up">
          <div class="flex items-center justify-between pb-3 border-b border-brand-100/30">
            <span class="text-xs font-bold text-brand-800 uppercase tracking-wider">Calculation Results</span>
            
            {/* Auxiliary actions */}
            <div class="flex items-center gap-1">
              <button
                onClick={handleCopy}
                class="p-2 text-brand-700 hover:bg-brand-100 rounded-full transition-colors relative"
                title="Copy Results"
              >
                {copied ? <Check class="h-4 w-4 text-emerald-600" /> : <Copy class="h-4 w-4" />}
              </button>
              <button
                onClick={handleShare}
                class="p-2 text-brand-700 hover:bg-brand-100 rounded-full transition-colors"
                title="Share tool"
              >
                <Share2 class="h-4 w-4" />
              </button>
              <button
                onClick={handlePrint}
                class="p-2 text-brand-700 hover:bg-brand-100 rounded-full transition-colors"
                title="Print results page"
              >
                <Printer class="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Outputs values list */}
          <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {tool.outputs && tool.outputs.map((out) => {
              const val = results[out.id];
              return (
                <div key={out.id} class="space-y-1">
                  <span class="text-xs text-slate-500 font-medium block leading-tight">{out.label}</span>
                  <span class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight block">
                    {formatOutputValue(val, out.type, out.suffix)}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Temporarily visible Copy Toast indicator */}
          {copied && (
            <div class="bg-emerald-600 text-white text-xs font-bold px-4 py-2 rounded-card w-fit mx-auto mt-2 text-center transition-all animate-fade-in-up shadow-premium">
              Copied result to clipboard!
            </div>
          )}
        </div>
      )}

    </div>
  );
}

export default DynamicCalculator;
