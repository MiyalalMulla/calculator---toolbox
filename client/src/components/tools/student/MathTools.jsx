import React, { useState } from 'react';
import { HelpCircle, Calculator } from 'lucide-react';

export function MathTools() {
  const [dataInput, setDataInput] = useState('12, 18, 30');
  const [results, setResults] = useState(null);

  const calculateMath = (e) => {
    if (e) e.preventDefault();
    const arr = dataInput.split(',')
      .map(v => parseInt(v.trim()))
      .filter(v => !isNaN(v) && v > 0);

    if (arr.length === 0) {
      setResults(null);
      return;
    }

    // 1. Greatest Common Divisor helper (Euclid's)
    const gcd2 = (a, b) => b === 0 ? a : gcd2(b, a % b);
    const gcd = arr.reduce((acc, val) => gcd2(acc, val), arr[0]);

    // 2. Least Common Multiple helper
    const lcm2 = (a, b) => (a * b) / gcd2(a, b);
    const lcm = arr.reduce((acc, val) => lcm2(acc, val), arr[0]);

    // 3. Prime factors generator helper
    const getPrimeFactors = (num) => {
      let n = num;
      const factors = [];
      // 2s
      while (n % 2 === 0) {
        factors.push(2);
        n = n / 2;
      }
      // Odds
      for (let i = 3; i <= Math.sqrt(n); i += 2) {
        while (n % i === 0) {
          factors.push(i);
          n = n / i;
        }
      }
      if (n > 2) {
        factors.push(n);
      }

      // Group factors (e.g. 2^2 * 3)
      const counts = {};
      factors.forEach(x => { counts[x] = (counts[x] || 0) + 1; });
      return Object.keys(counts)
        .map(key => counts[key] > 1 ? `${key}^${counts[key]}` : `${key}`)
        .join(' \u00d7 ');
    };

    const factorizations = arr.map(val => ({
      number: val,
      factors: getPrimeFactors(val) || 'Prime'
    }));

    setResults({ gcd, lcm, factorizations });
  };

  return (
    <div class="space-y-6">
      
      {/* Form inputs */}
      <form onSubmit={calculateMath} class="space-y-4">
        <div class="space-y-1">
          <label class="text-xs font-bold text-slate-500 uppercase tracking-wide">Enter numbers (comma-separated)</label>
          <input
            type="text"
            value={dataInput}
            onChange={(e) => setDataInput(e.target.value)}
            placeholder="e.g. 12, 18, 30"
          />
        </div>
        
        <button
          type="submit"
          class="btn-primary"
        >
          <Calculator class="h-4.5 w-4.5" /> Calculate GCD & LCM
        </button>
      </form>

      {/* Results panel */}
      {results && (
        <div class="bg-brand-50/50 border border-brand-100/50 rounded-card p-5 space-y-6 animate-fade-in-up">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 border-b border-brand-100/30 pb-4">
            <div class="space-y-1">
              <span class="text-xs text-slate-500 font-bold block uppercase tracking-wider">Greatest Common Divisor (GCD)</span>
              <span class="text-2xl font-extrabold text-slate-900 block">{results.gcd}</span>
            </div>
            <div class="space-y-1 border-l sm:border-l border-slate-200 sm:pl-4">
              <span class="text-xs text-slate-500 font-bold block uppercase tracking-wider">Least Common Multiple (LCM)</span>
              <span class="text-2xl font-extrabold text-slate-900 block">{results.lcm}</span>
            </div>
          </div>

          {/* Factorization tables */}
          <div class="space-y-3">
            <h4 class="text-xs font-bold text-slate-500 uppercase tracking-wider">Prime Factorization</h4>
            <div class="space-y-2">
              {results.factorizations.map((item, idx) => (
                <div key={idx} class="flex justify-between items-center text-xs p-2 bg-white border border-slate-100 rounded-card">
                  <span class="font-bold text-slate-700">{item.number}</span>
                  <span class="font-bold text-brand-600 font-mono">{item.factors}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <div class="p-3 bg-slate-50 text-[10px] text-slate-400 rounded-card flex gap-1.5 leading-relaxed">
        <HelpCircle class="h-3.5 w-3.5 text-slate-400 shrink-0 mt-0.5" />
        <div>
          This tool finds calculations for whole numbers greater than 0. Decimals, negative numbers, and zeroes are automatically ignored.
        </div>
      </div>

    </div>
  );
}

export default MathTools;
