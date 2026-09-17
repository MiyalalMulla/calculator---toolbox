import React, { useState, useEffect } from 'react';
import { Download, Printer, Landmark, PieChart, Calendar, ChevronDown, ChevronUp } from 'lucide-react';

export function EMICalculator() {
  const [activeTab, setActiveTab] = useState('standard'); // standard, instant
  
  // Inputs
  const [assetPrice, setAssetPrice] = useState(158257); // Default vehicle/asset price
  const [downPayment, setDownPayment] = useState(7912); // Default down payment
  const [tenureYears, setTenureYears] = useState(3);     // Default 3 years
  const [interestRate, setInterestRate] = useState(10);   // Default 10%
  const [interestType, setInterestType] = useState('reducing'); // reducing, flat

  const [viewMode, setViewMode] = useState('graph'); // graph, schedule
  const [isExpanded, setIsExpanded] = useState(true); // Toggle down payment drawer

  // Calculations
  const [loanAmount, setLoanAmount] = useState(0);
  const [emi, setEmi] = useState(0);
  const [totalInterest, setTotalInterest] = useState(0);
  const [totalPayable, setTotalPayable] = useState(0);
  const [amortizationSchedule, setAmortizationSchedule] = useState([]);

  // Indian format helper: 150000 -> 1,50,000
  const formatIndianCurrency = (num) => {
    const val = Math.round(num);
    const str = val.toString();
    if (str.length <= 3) return str;
    const lastThree = str.substring(str.length - 3);
    const otherNumbers = str.substring(0, str.length - 3);
    const res = otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + "," + lastThree;
    return res;
  };

  useEffect(() => {
    // 1. Calculate Loan Amount
    const calculatedLoan = Math.max(0, assetPrice - downPayment);
    setLoanAmount(calculatedLoan);

    // 2. Calculate EMI & Totals
    const r = interestRate / 12 / 100;
    const n = tenureYears * 12;

    let calculatedEmi = 0;
    let calculatedInterest = 0;

    if (calculatedLoan > 0 && n > 0) {
      if (interestType === 'reducing') {
        // Reducing balance rate formula
        if (r > 0) {
          calculatedEmi = (calculatedLoan * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
        } else {
          calculatedEmi = calculatedLoan / n;
        }
        calculatedInterest = (calculatedEmi * n) - calculatedLoan;
      } else {
        // Flat rate formula: Interest calculated on full principal for entire term
        calculatedInterest = calculatedLoan * (interestRate / 100) * tenureYears;
        calculatedEmi = (calculatedLoan + calculatedInterest) / n;
      }
    }

    setEmi(calculatedEmi);
    setTotalInterest(calculatedInterest);
    setTotalPayable(calculatedLoan + calculatedInterest);

    // 3. Generate Amortization Schedule (Annualized)
    const schedule = [];
    let remainingPrincipal = calculatedLoan;
    const monthlyRate = interestType === 'reducing' ? r : 0;
    
    for (let year = 1; year <= tenureYears; year++) {
      let principalPaidYear = 0;
      let interestPaidYear = 0;

      if (interestType === 'reducing') {
        for (let month = 1; month <= 12; month++) {
          const interestMonth = remainingPrincipal * monthlyRate;
          const principalMonth = calculatedEmi - interestMonth;
          
          interestPaidYear += interestMonth;
          principalPaidYear += principalMonth;
          remainingPrincipal = Math.max(0, remainingPrincipal - principalMonth);
        }
      } else {
        // Flat rate simple amortization split
        principalPaidYear = calculatedLoan / tenureYears;
        interestPaidYear = calculatedInterest / tenureYears;
        remainingPrincipal = Math.max(0, remainingPrincipal - principalPaidYear);
      }

      schedule.push({
        year,
        principalPaid: principalPaidYear,
        interestPaid: interestPaidYear,
        totalPaid: principalPaidYear + interestPaidYear,
        balance: remainingPrincipal
      });
    }

    setAmortizationSchedule(schedule);
  }, [assetPrice, downPayment, tenureYears, interestRate, interestType]);

  const handleAssetPriceChange = (val) => {
    const num = Math.max(0, parseInt(val) || 0);
    setAssetPrice(num);
    // Adjust down payment ceiling if it exceeds new asset price
    if (downPayment > num) {
      setDownPayment(num);
    }
  };

  const handleDownPaymentChange = (val) => {
    const num = Math.max(0, parseInt(val) || 0);
    setDownPayment(Math.min(num, assetPrice));
  };

  const handlePrint = () => {
    window.print();
  };

  // Pie chart calculation
  const totalAmount = loanAmount + totalInterest;
  const principalPercentage = totalAmount > 0 ? (loanAmount / totalAmount) * 100 : 100;
  const interestPercentage = totalAmount > 0 ? (totalInterest / totalAmount) * 100 : 0;

  return (
    <div class="space-y-6">
      
      {/* Top Slider Navigation Tabs */}
      <div class="flex border-b border-slate-100">
        <button
          onClick={() => setActiveTab('standard')}
          class={`py-3 px-6 text-sm font-bold border-b-2 transition-all ${
            activeTab === 'standard' 
              ? 'border-teal-500 text-teal-600 font-extrabold' 
              : 'border-transparent text-slate-400 hover:text-slate-600'
          }`}
        >
          Standard Loan
        </button>
        <button
          onClick={() => setActiveTab('instant')}
          class={`py-3 px-6 text-sm font-bold border-b-2 transition-all ${
            activeTab === 'instant' 
              ? 'border-teal-500 text-teal-600 font-extrabold' 
              : 'border-transparent text-slate-400 hover:text-slate-600'
          }`}
        >
          Instant Loan Approval
        </button>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Inputs Section (8 cols) */}
        <div class="lg:col-span-7 space-y-6">
          
          {/* Asset price Config */}
          <div class="space-y-2">
            <label class="text-xs font-bold text-slate-500 uppercase tracking-wide">Vehicle / Asset Price (₹)</label>
            <input
              type="number"
              value={assetPrice}
              onChange={(e) => handleAssetPriceChange(e.target.value)}
              class="w-full text-base font-bold text-slate-800"
            />
          </div>

          {/* Down Payment Card */}
          <div class="border border-slate-150 rounded-card overflow-hidden bg-slate-50/30">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              class="w-full p-4 flex justify-between items-center text-xs font-bold text-slate-600 hover:bg-slate-50/50 border-b border-slate-100 transition-colors"
            >
              <span>DOWN PAYMENT : ₹ {formatIndianCurrency(downPayment)}</span>
              {isExpanded ? <ChevronUp class="h-4 w-4 text-slate-400" /> : <ChevronDown class="h-4 w-4 text-slate-400" />}
            </button>

            {isExpanded && (
              <div class="p-4 space-y-4 animate-fade-in-up">
                {/* Down Payment Slider */}
                <input
                  type="range"
                  min="0"
                  max={assetPrice}
                  value={downPayment}
                  onChange={(e) => handleDownPaymentChange(e.target.value)}
                  class="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-teal-600"
                />
                <div class="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-wide">
                  <span>₹ 0</span>
                  <span>₹ {formatIndianCurrency(assetPrice)}</span>
                </div>

                {/* Down Payment Numeric Input */}
                <div class="flex items-center border border-slate-200 rounded-card bg-white px-3 py-1">
                  <span class="text-slate-500 font-bold text-sm pr-2">₹</span>
                  <input
                    type="number"
                    value={downPayment}
                    onChange={(e) => handleDownPaymentChange(e.target.value)}
                    max={assetPrice}
                    class="border-0 p-1 font-bold text-slate-800 text-sm focus:ring-0 w-full"
                  />
                </div>

                <div class="text-xs font-semibold text-teal-600 mt-2">
                  Your loan amount will be: <span class="font-bold">₹ {formatIndianCurrency(loanAmount)}</span>
                </div>
              </div>
            )}
          </div>

          {/* Tenure Slider Grid */}
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Tenure parameter */}
            <div class="bg-white border border-slate-150 p-4 rounded-card space-y-3">
              <span class="text-xs font-bold text-slate-500 uppercase tracking-wide block">Tenure (Years)</span>
              
              {/* Slider */}
              <input
                type="range"
                min="1"
                max="7"
                value={tenureYears}
                onChange={(e) => setTenureYears(parseInt(e.target.value))}
                class="w-full h-1.5 bg-slate-150 rounded appearance-none cursor-pointer accent-teal-600"
              />
              <div class="flex justify-between text-[10px] text-slate-400 font-bold">
                <span>1 Year</span>
                <span>7 Years</span>
              </div>

              {/* Box */}
              <div class="border border-slate-200 rounded-card p-2 flex justify-between items-center bg-slate-50/50">
                <span class="font-extrabold text-slate-700 text-base">{tenureYears}</span>
                <span class="text-xs text-slate-400 font-bold">{tenureYears * 12} Months</span>
              </div>
            </div>

            {/* Interest parameter */}
            <div class="bg-white border border-slate-150 p-4 rounded-card space-y-3">
              <div class="flex justify-between items-center">
                <span class="text-xs font-bold text-slate-500 uppercase tracking-wide">Interest Rate (%)</span>
                
                {/* Interest Calculation Method Switcher */}
                <select
                  value={interestType}
                  onChange={(e) => setInterestType(e.target.value)}
                  class="py-0.5 px-2 text-[10px] font-bold border border-slate-200 rounded bg-white text-slate-600"
                >
                  <option value="reducing">Reducing Rate</option>
                  <option value="flat">Flat Rate</option>
                </select>
              </div>

              {/* Slider */}
              <input
                type="range"
                min="5"
                max="20"
                step="0.1"
                value={interestRate}
                onChange={(e) => setInterestRate(parseFloat(e.target.value))}
                class="w-full h-1.5 bg-slate-150 rounded appearance-none cursor-pointer accent-teal-600"
              />
              <div class="flex justify-between text-[10px] text-slate-400 font-bold">
                <span>5%</span>
                <span>20%</span>
              </div>

              {/* Box */}
              <div class="border border-slate-200 rounded-card p-2 flex justify-between items-center bg-slate-50/50">
                <span class="font-extrabold text-slate-700 text-base">{interestRate}%</span>
                <span class="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Per Annum</span>
              </div>
            </div>

          </div>

        </div>

        {/* Right Output Section (5 cols) */}
        <div class="lg:col-span-5 border border-slate-150 rounded-card p-6 bg-slate-50/50 space-y-6">
          
          {/* Large EMI display banner */}
          <div class="text-center py-4 border-b border-slate-100">
            <span class="text-3xl font-black text-slate-800 font-sans block">
              ₹ {formatIndianCurrency(emi)}
            </span>
            <span class="text-xs font-bold text-slate-400 block mt-1 uppercase tracking-wide">
              EMI For {tenureYears} Years ({tenureYears * 12} Months)
            </span>
          </div>

          {/* Graph | Schedule Selector Switch */}
          <div class="flex justify-center">
            <div class="bg-white border border-slate-200 rounded-full p-1 flex items-center gap-1 shadow-sm">
              <button
                type="button"
                onClick={() => setViewMode('graph')}
                class={`flex items-center gap-1.5 py-1 px-4 text-xs font-bold rounded-full transition-all ${
                  viewMode === 'graph' 
                    ? 'bg-teal-600 text-white shadow-sm' 
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <PieChart class="h-3.5 w-3.5" /> Graph
              </button>
              <button
                type="button"
                onClick={() => setViewMode('schedule')}
                class={`flex items-center gap-1.5 py-1 px-4 text-xs font-bold rounded-full transition-all ${
                  viewMode === 'schedule' 
                    ? 'bg-teal-600 text-white shadow-sm' 
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <Calendar class="h-3.5 w-3.5" /> Schedule
              </button>
            </div>
          </div>

          {/* Toggle content views */}
          {viewMode === 'graph' ? (
            <div class="space-y-6">
              
              {/* Circular donut graph */}
              <div class="relative h-32 w-32 mx-auto flex items-center justify-center">
                <svg viewBox="0 0 36 36" class="w-full h-full transform -rotate-90">
                  {/* Background grey ring */}
                  <circle cx="18" cy="18" r="15.915" fill="none" stroke="#f1f5f9" strokeWidth="4.2" />
                  
                  {/* Principal green ring */}
                  <circle 
                    cx="18" cy="18" r="15.915" fill="none" 
                    stroke="#14b8a6" strokeWidth="4.2" 
                    strokeDasharray={`${principalPercentage} ${100 - principalPercentage}`}
                    strokeDashoffset="0"
                  />
                  
                  {/* Interest orange ring */}
                  <circle 
                    cx="18" cy="18" r="15.915" fill="none" 
                    stroke="#f97316" strokeWidth="4.2" 
                    strokeDasharray={`${interestPercentage} ${100 - interestPercentage}`}
                    strokeDashoffset={`${-principalPercentage}`}
                  />
                </svg>
                <div class="absolute text-center space-y-0.5">
                  <span class="text-[9px] font-bold text-slate-400 block uppercase tracking-wider">Interest</span>
                  <span class="text-sm font-extrabold text-slate-700 block">{Math.round(interestPercentage)}%</span>
                </div>
              </div>

              {/* Data list rows */}
              <div class="space-y-2.5 text-xs">
                <div class="flex justify-between items-center">
                  <div class="flex items-center gap-2 font-semibold text-slate-600">
                    <span class="h-3 w-3 rounded-full bg-teal-500 block shrink-0" />
                    Principal Loan Amount
                  </div>
                  <span class="font-bold text-slate-800">₹ {formatIndianCurrency(loanAmount)}</span>
                </div>

                <div class="flex justify-between items-center">
                  <div class="flex items-center gap-2 font-semibold text-slate-600">
                    <span class="h-3 w-3 rounded-full bg-orange-500 block shrink-0" />
                    Total Interest Payable
                  </div>
                  <span class="font-bold text-slate-800">₹ {formatIndianCurrency(totalInterest)}</span>
                </div>

                <div class="flex justify-between items-center p-3 bg-white border border-slate-100 rounded-card font-extrabold text-slate-800">
                  <span>Total Amount Payable</span>
                  <span>₹ {formatIndianCurrency(totalPayable)}</span>
                </div>
              </div>

            </div>
          ) : (
            <div class="space-y-4 animate-fade-in-up">
              {/* Annual Schedule Table */}
              <div class="max-h-56 overflow-y-auto pr-1 border border-slate-100 rounded-card bg-white">
                <table class="w-full text-left border-collapse text-[10px]">
                  <thead>
                    <tr class="bg-slate-50 border-b border-slate-100 text-slate-400 font-bold uppercase tracking-wider">
                      <th class="p-2">Year</th>
                      <th class="p-2">Principal (₹)</th>
                      <th class="p-2">Interest (₹)</th>
                      <th class="p-2">Balance (₹)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {amortizationSchedule.map((row) => (
                      <tr key={row.year} class="border-b border-slate-50 text-slate-700 hover:bg-slate-50/50">
                        <td class="p-2 font-bold text-slate-800">Year {row.year}</td>
                        <td class="p-2">{formatIndianCurrency(row.principalPaid)}</td>
                        <td class="p-2">{formatIndianCurrency(row.interestPaid)}</td>
                        <td class="p-2 font-semibold">{formatIndianCurrency(row.balance)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Action triggers */}
          <div class="flex gap-2">
            <button
              onClick={handlePrint}
              class="flex-grow btn-primary bg-teal-600 hover:bg-teal-700 font-extrabold py-2.5 text-xs flex items-center justify-center gap-1.5 rounded-card"
            >
              <Printer class="h-4.5 w-4.5" /> Print Payment Schedule
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}

export default EMICalculator;
