/**
 * ToolBox Calculator Engine
 * Core library for input parsing, validation, safe math, and locale formatting.
 */

import { taxConfig } from '../../../shared/toolDefinitions/taxConfig.js';

// Parse input string/number safely into a float
export const parseInput = (val, defaultValue = 0) => {
  if (val === undefined || val === null || val === '') return defaultValue;
  const num = parseFloat(val);
  return isNaN(num) ? defaultValue : num;
};

// Math division helper protecting against division by zero or infinity
export const safeDivide = (num, den, fallback = 0) => {
  const numerator = parseInput(num);
  const denominator = parseInput(den);
  if (denominator === 0) return fallback;
  const result = numerator / denominator;
  return isFinite(result) ? result : fallback;
};

// Formats number to specified decimals with options to add commas
export const formatNumber = (val, decimals = 2, addCommas = true) => {
  const num = parseInput(val);
  if (!isFinite(num)) return '0';
  
  if (addCommas) {
    return new Intl.NumberFormat('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    }).format(num);
  }
  
  return num.toFixed(decimals);
};

// Formats number as local currency
export const formatCurrency = (val, currencyCode = 'USD', locale = 'en-US') => {
  const num = parseInput(val);
  if (!isFinite(num)) return '$0.00';
  
  // Custom INR formatting (Lakhs/Crores)
  if (currencyCode === 'INR') {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(num);
  }

  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currencyCode,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(num);
};

// Formats decimal value to percentage text
export const formatPercentage = (val, decimals = 2) => {
  const num = parseInput(val);
  return `${formatNumber(num, decimals, false)}%`;
};

// Core calculations functions mapping (the math implementations)
export const calculatorRegistryMath = {
  percentage: (inputs) => {
    const { type, x, y } = inputs;
    const numX = parseInput(x);
    const numY = parseInput(y);
    let result = 0;

    if (type === 'of') {
      result = (numX / 100) * numY;
    } else if (type === 'percent') {
      result = safeDivide(numX, numY) * 100;
    } else if (type === 'change') {
      result = safeDivide(numY - numX, numX) * 100;
    }

    return { result };
  },

  age: (inputs) => {
    const dobStr = inputs.dob;
    const targetStr = inputs.targetDate || new Date().toISOString().split('T')[0];
    
    if (!dobStr) return { years: 0, months: 0, days: 0, nextBirthday: 0 };
    
    const dob = new Date(dobStr);
    const target = new Date(targetStr);
    
    if (isNaN(dob.getTime()) || isNaN(target.getTime()) || dob > target) {
      return { years: 0, months: 0, days: 0, nextBirthday: 0 };
    }

    let years = target.getFullYear() - dob.getFullYear();
    let months = target.getMonth() - dob.getMonth();
    let days = target.getDate() - dob.getDate();

    if (days < 0) {
      months--;
      // Find days in previous month
      const prevMonth = new Date(target.getFullYear(), target.getMonth(), 0);
      days += prevMonth.getDate();
    }

    if (months < 0) {
      years--;
      months += 12;
    }

    // Days until next birthday
    const nextBday = new Date(target.getFullYear(), dob.getMonth(), dob.getDate());
    if (nextBday < target) {
      nextBday.setFullYear(target.getFullYear() + 1);
    }
    const diffTime = Math.abs(nextBday - target);
    const nextBirthday = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) % 365;

    return { years, months, days, nextBirthday };
  },

  bmi: (inputs) => {
    const { unit, weight, height } = inputs;
    const w = parseInput(weight);
    const h = parseInput(height);
    let bmiValue = 0;

    if (unit === 'metric') {
      // cm to meters
      const hM = h / 100;
      bmiValue = safeDivide(w, hM * hM);
    } else {
      bmiValue = safeDivide(w, h * h) * 703;
    }

    let status = 'Normal Weight';
    if (bmiValue < 18.5) status = 'Underweight';
    else if (bmiValue >= 18.5 && bmiValue < 25) status = 'Normal Weight';
    else if (bmiValue >= 25 && bmiValue < 30) status = 'Overweight';
    else status = 'Obese';

    return { bmi: bmiValue, status };
  },

  date: (inputs) => {
    const { mode, startDate, endDate, days, operation } = inputs;
    if (!startDate) return { result: 'Invalid Start Date' };

    const start = new Date(startDate);
    if (isNaN(start.getTime())) return { result: 'Invalid Start Date' };

    if (mode === 'difference') {
      if (!endDate) return { result: 'Invalid End Date' };
      const end = new Date(endDate);
      if (isNaN(end.getTime())) return { result: 'Invalid End Date' };
      
      const diffTime = end - start;
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return { result: `${diffDays} days` };
    } else {
      const numDays = parseInput(days);
      const target = new Date(start);
      if (operation === 'add') {
        target.setDate(target.getDate() + numDays);
      } else {
        target.setDate(target.getDate() - numDays);
      }
      return { result: target.toISOString().split('T')[0] };
    }
  },

  time: (inputs) => {
    const { mode, time1, time2, operation } = inputs;
    
    const timeToSeconds = (str) => {
      const parts = (str || '').split(':');
      const h = parseInput(parts[0]);
      const m = parseInput(parts[1]);
      const s = parseInput(parts[2]);
      return h * 3600 + m * 60 + s;
    };

    const secondsToTime = (totalSecs) => {
      const sign = totalSecs < 0 ? '-' : '';
      const absSecs = Math.abs(totalSecs);
      const h = Math.floor(absSecs / 3600);
      const m = Math.floor((absSecs % 3600) / 60);
      const s = absSecs % 60;
      return `${sign}${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    };

    const s1 = timeToSeconds(time1);
    const s2 = timeToSeconds(time2);
    let secondsResult = 0;

    if (mode === 'add_sub') {
      secondsResult = operation === 'add' ? s1 + s2 : s1 - s2;
    } else {
      secondsResult = s2 - s1; // Duration between time1 and time2
    }

    return { result: secondsToTime(secondsResult) };
  },

  discount: (inputs) => {
    const price = parseInput(inputs.price);
    const discount = parseInput(inputs.discount);
    const tax = parseInput(inputs.tax);

    const savings = price * (discount / 100);
    const salePrice = price - savings;
    const taxAmt = salePrice * (tax / 100);
    const finalPrice = salePrice + taxAmt;

    return { salePrice, savings, finalPrice };
  },

  tip: (inputs) => {
    const bill = parseInput(inputs.bill);
    const percent = parseInput(inputs.tipPercent);
    const people = Math.max(1, parseInt(inputs.people) || 1);

    const tipAmount = bill * (percent / 100);
    const totalAmount = bill + tipAmount;
    const tipPerPerson = tipAmount / people;
    const totalPerPerson = totalAmount / people;

    return { tipAmount, totalAmount, tipPerPerson, totalPerPerson };
  },

  fraction: (inputs) => {
    const n1 = parseInput(inputs.num1);
    const d1 = parseInput(inputs.den1) || 1;
    const n2 = parseInput(inputs.num2);
    const d2 = parseInput(inputs.den2) || 1;
    const op = inputs.op;

    let resNum = 0;
    let resDen = 1;

    if (op === 'add') {
      resNum = n1 * d2 + n2 * d1;
      resDen = d1 * d2;
    } else if (op === 'sub') {
      resNum = n1 * d2 - n2 * d1;
      resDen = d1 * d2;
    } else if (op === 'mul') {
      resNum = n1 * n2;
      resDen = d1 * d2;
    } else if (op === 'div') {
      resNum = n1 * d2;
      resDen = d1 * n2;
    }

    if (resDen === 0) return { fractionResult: 'Error (Div by 0)', decimalResult: 0 };

    // Simplify fraction using GCD
    const gcd = (a, b) => b === 0 ? Math.abs(a) : gcd(b, a % b);
    const divisor = gcd(resNum, resDen);
    const finalNum = resNum / divisor;
    const finalDen = resDen / divisor;

    const fractionResult = finalDen === 1 ? `${finalNum}` : `${finalNum}/${finalDen}`;
    const decimalResult = finalNum / finalDen;

    return { fractionResult, decimalResult };
  },

  statistics: (inputs) => {
    const dataStr = inputs.data || '';
    const arr = dataStr.split(',')
      .map(v => parseFloat(v.trim()))
      .filter(v => !isNaN(v));

    if (arr.length === 0) {
      return { count: 0, mean: 0, median: 0, mode: 'N/A', range: 0, variance: 0, sd: 0 };
    }

    const count = arr.length;
    const sum = arr.reduce((a, b) => a + b, 0);
    const mean = sum / count;

    // Median
    const sorted = [...arr].sort((a, b) => a - b);
    let median = 0;
    if (count % 2 === 0) {
      median = (sorted[count / 2 - 1] + sorted[count / 2]) / 2;
    } else {
      median = sorted[Math.floor(count / 2)];
    }

    // Mode
    const freq = {};
    let maxFreq = 0;
    arr.forEach(val => {
      freq[val] = (freq[val] || 0) + 1;
      if (freq[val] > maxFreq) maxFreq = freq[val];
    });
    const modes = [];
    Object.keys(freq).forEach(key => {
      if (freq[key] === maxFreq && maxFreq > 1) {
        modes.push(key);
      }
    });
    const mode = modes.length > 0 ? modes.join(', ') : 'No unique mode';

    // Range
    const range = sorted[count - 1] - sorted[0];

    // Variance & SD
    let sumSqDiff = 0;
    arr.forEach(val => {
      sumSqDiff += (val - mean) ** 2;
    });
    const variance = count > 1 ? sumSqDiff / (count - 1) : 0;
    const sd = Math.sqrt(variance);

    return { count, mean, median, mode, range, variance, sd };
  },

  average: (inputs) => {
    const dataStr = inputs.data || '';
    const arr = dataStr.split(',')
      .map(v => parseFloat(v.trim()))
      .filter(v => !isNaN(v));

    if (arr.length === 0) return { average: 0, sum: 0 };
    const sum = arr.reduce((a, b) => a + b, 0);
    return { average: sum / arr.length, sum };
  },

  ratio: (inputs) => {
    const { mode, a, b, c, d } = inputs;
    const valA = parseInput(a);
    const valB = parseInput(b);
    const valC = parseInput(c);
    const valD = parseInput(d);

    if (mode === 'simplify') {
      if (valA === 0 || valB === 0) return { result: '0:0' };
      const gcd = (x, y) => y === 0 ? Math.abs(x) : gcd(y, x % y);
      const divisor = gcd(valA, valB);
      return { result: `${valA / divisor}:${valB / divisor}` };
    } else {
      // Solve A:B = C:D for missing parameter (d = 0 or blank)
      // d = B * C / A
      if (valA === 0) return { result: 'Error: A cannot be 0' };
      const solvedD = (valB * valC) / valA;
      return { result: `D = ${formatNumber(solvedD, 4)} (Equivalent Ratio ${valA}:${valB} = ${valC}:${formatNumber(solvedD, 2)})` };
    }
  },

  probability: (inputs) => {
    const fav = parseInput(inputs.favorable);
    const total = parseInput(inputs.total);

    if (total <= 0) return { probability: 0, decimal: 0, odds: 'Error' };
    const p = fav / total;
    const odds = `${fav} to ${total - fav}`;
    return { probability: p * 100, decimal: p, odds };
  },

  hours: (inputs) => {
    const { start, end, break: breakMin } = inputs;
    
    const timeToDecimal = (str) => {
      if (!str) return 0;
      let hours = 0;
      let minutes = 0;
      
      const clean = str.trim().toUpperCase();
      const match = clean.match(/^(\d+):(\d+)\s*(AM|PM)?$/) || clean.match(/^(\d+)\s*(AM|PM)?$/);
      
      if (!match) return 0;
      
      hours = parseInt(match[1]);
      minutes = match[2] && !isNaN(parseInt(match[2])) ? parseInt(match[2]) : 0;
      const period = match[3] || (match[2] === 'AM' || match[2] === 'PM' ? match[2] : null);

      if (period === 'PM' && hours < 12) hours += 12;
      if (period === 'AM' && hours === 12) hours = 0;

      return hours * 60 + minutes;
    };

    const t1 = timeToDecimal(start);
    let t2 = timeToDecimal(end);
    
    if (t2 < t1) {
      t2 += 24 * 60; // Next day wrap-around support
    }

    const elapsed = t2 - t1 - parseInput(breakMin);
    const finalHours = Math.max(0, elapsed / 60);
    
    const formatDur = (hrs) => {
      const h = Math.floor(hrs);
      const m = Math.round((hrs - h) * 60);
      return `${h}h ${m}m`;
    };

    return { totalHours: finalHours, formattedResult: formatDur(finalHours) };
  },

  // === FINANCE CALCULATIONS ===
  emi: (inputs) => {
    const P = parseInput(inputs.loanAmount);
    const annualRate = parseInput(inputs.interestRate);
    const N = parseInput(inputs.tenure) * 12; // months

    const r = annualRate / 12 / 100;
    
    let emiAmt = 0;
    if (r > 0) {
      emiAmt = P * r * Math.pow(1 + r, N) / (Math.pow(1 + r, N) - 1);
    } else {
      emiAmt = P / N;
    }

    const totalPayment = emiAmt * N;
    const totalInterest = totalPayment - P;

    return {
      monthlyEmi: emiAmt,
      totalInterest: Math.max(0, totalInterest),
      totalPayment
    };
  },

  loan: (inputs) => {
    return calculatorRegistryMath.emi({
      loanAmount: inputs.loanAmount,
      interestRate: inputs.interestRate,
      tenure: inputs.tenure
    });
  },

  'home-loan': (inputs) => {
    const val = parseInput(inputs.homeValue);
    const down = parseInput(inputs.downPayment);
    const loanAmount = Math.max(0, val - down);
    
    const res = calculatorRegistryMath.emi({
      loanAmount,
      interestRate: inputs.interestRate,
      tenure: inputs.tenure
    });

    return {
      loanAmount,
      monthlyPayment: res.monthlyEmi,
      totalInterest: res.totalInterest,
      totalPayment: res.totalPayment
    };
  },

  'car-loan': (inputs) => {
    const val = parseInput(inputs.carPrice);
    const down = parseInput(inputs.downPayment);
    const loanAmount = Math.max(0, val - down);
    const tenureMonths = parseInput(inputs.tenure); // inputs in months

    const r = parseInput(inputs.interestRate) / 12 / 100;
    let emiAmt = 0;
    if (r > 0) {
      emiAmt = loanAmount * r * Math.pow(1 + r, tenureMonths) / (Math.pow(1 + r, tenureMonths) - 1);
    } else {
      emiAmt = loanAmount / tenureMonths;
    }

    const totalPayment = emiAmt * tenureMonths;
    const totalInterest = totalPayment - loanAmount;

    return {
      loanAmount,
      monthlyEmi: emiAmt,
      totalInterest: Math.max(0, totalInterest),
      totalPayment
    };
  },

  'personal-loan': (inputs) => {
    const P = parseInput(inputs.amount);
    const R = parseInput(inputs.rate);
    const Y = parseInput(inputs.tenure);

    const res = calculatorRegistryMath.emi({
      loanAmount: P,
      interestRate: R,
      tenure: Y
    });

    return {
      monthlyEmi: res.monthlyEmi,
      totalInterest: res.totalInterest
    };
  },

  sip: (inputs) => {
    const P = parseInput(inputs.monthlyInvestment);
    const annualRate = parseInput(inputs.expectedReturn);
    const Y = parseInput(inputs.tenure);
    const n = Y * 12; // months

    const i = annualRate / 12 / 100;
    
    let futureValue = 0;
    if (i > 0) {
      futureValue = P * ((Math.pow(1 + i, n) - 1) / i) * (1 + i);
    } else {
      futureValue = P * n;
    }

    const totalInvested = P * n;
    const estimatedReturns = futureValue - totalInvested;

    return {
      totalInvested,
      estimatedReturns: Math.max(0, estimatedReturns),
      futureValue
    };
  },

  'sip-return': (inputs) => {
    const target = parseInput(inputs.targetValue);
    const annualRate = parseInput(inputs.expectedReturn);
    const Y = parseInput(inputs.tenure);
    const n = Y * 12;

    const i = annualRate / 12 / 100;

    let reqMonthly = 0;
    if (i > 0) {
      reqMonthly = target / (((Math.pow(1 + i, n) - 1) / i) * (1 + i));
    } else {
      reqMonthly = target / n;
    }

    const totalInvested = reqMonthly * n;
    return {
      requiredMonthly: reqMonthly,
      totalInvested
    };
  },

  'compound-interest': (inputs) => {
    const P = parseInput(inputs.principal);
    const r = parseInput(inputs.rate) / 100;
    const t = parseInput(inputs.tenure);
    const n = parseInput(inputs.frequency) || 12; // compounds per year

    const futureValue = P * Math.pow(1 + r / n, n * t);
    const interestEarned = futureValue - P;

    return {
      principalAmount: P,
      interestEarned,
      futureValue
    };
  },

  'simple-interest': (inputs) => {
    const P = parseInput(inputs.principal);
    const R = parseInput(inputs.rate);
    const T = parseInput(inputs.tenure);

    const interest = (P * R * T) / 100;
    return {
      interest,
      totalValue: P + interest
    };
  },

  fd: (inputs) => {
    // FDs are typically compounded quarterly (n = 4)
    const res = calculatorRegistryMath['compound-interest']({
      principal: inputs.principal,
      rate: inputs.rate,
      tenure: inputs.tenure,
      frequency: 4
    });

    return {
      invested: res.principalAmount,
      interest: res.interestEarned,
      maturityValue: res.futureValue
    };
  },

  rd: (inputs) => {
    // Recurring deposit calculations use compounding formulas defined by banks
    // M = P * [ (1+i)^n - 1 ] / [ 1 - (1+i)^(-1/3) ] (using quarterly rates)
    const P = parseInput(inputs.monthlyDeposit);
    const R = parseInput(inputs.rate);
    const Y = parseInput(inputs.tenure);
    const n = Y * 12; // total months

    const i = R / 4 / 100; // quarterly rate
    let maturityValue = 0;
    const quarters = n / 3;

    // Standard bank formula for RD maturity:
    // Maturity = Sum of compounding interest on monthly deposits
    for (let m = 1; m <= n; m++) {
      // Each deposit compounds for (n - m + 1) months
      const monthsComp = n - m + 1;
      const compoundFactor = Math.pow(1 + i, monthsComp / 3);
      maturityValue += P * compoundFactor;
    }

    const totalInvested = P * n;
    const interest = maturityValue - totalInvested;

    return {
      invested: totalInvested,
      interest: Math.max(0, interest),
      maturityValue
    };
  },

  salary: (inputs) => {
    const amt = parseInput(inputs.amount);
    const period = inputs.period;

    let annual = 0;
    if (period === 'hour') annual = amt * 40 * 52;
    else if (period === 'day') annual = amt * 5 * 52;
    else if (period === 'week') annual = amt * 52;
    else if (period === 'biweek') annual = amt * 26;
    else if (period === 'month') annual = amt * 12;
    else annual = amt;

    const hourly = annual / 2080;
    const daily = annual / 260;
    const weekly = annual / 52;
    const monthly = annual / 12;

    return { hourly, daily, weekly, monthly, annual };
  },

  'take-home-salary': (inputs) => {
    const gross = parseInput(inputs.grossSalary);
    const deduct = parseInput(inputs.deductions);
    const taxRate = parseInput(inputs.taxRate);

    const taxable = Math.max(0, gross - deduct);
    const taxDue = taxable * (taxRate / 100);
    const annualNet = taxable - taxDue;

    return {
      taxableSalary: taxable,
      annualTakeHome: annualNet,
      monthlyTakeHome: annualNet / 12
    };
  },

  gst: (inputs) => {
    const amt = parseInput(inputs.amount);
    const rate = parseInput(inputs.gstRate);
    const act = inputs.action;

    let netAmount = 0;
    let gstAmount = 0;
    let totalAmount = 0;

    if (act === 'add') {
      netAmount = amt;
      gstAmount = amt * (rate / 100);
      totalAmount = amt + gstAmount;
    } else {
      totalAmount = amt;
      netAmount = amt / (1 + rate / 100);
      gstAmount = amt - netAmount;
    }

    return { netAmount, gstAmount, totalAmount };
  },

  'income-tax': (inputs) => {
    const income = parseInput(inputs.income);
    const taxYear = inputs.taxYear || '2025-26'; // FY 2025-26
    const regime = inputs.regime || 'new';       // new or old

    // Resolve slabs from taxConfig
    const yearConfig = taxConfig.years[taxYear] || taxConfig.years['2025-26'];
    const regimeConfig = yearConfig.regimes[regime] || yearConfig.regimes['new'];
    
    // Standard deduction
    const standardDeduction = regimeConfig.standardDeduction || 0;
    const taxableIncome = Math.max(0, income - standardDeduction);
    
    let taxDue = 0;
    let prevLimit = 0;
    let remaining = taxableIncome;

    for (let s of regimeConfig.slabs) {
      const slabCapacity = s.limit - prevLimit;
      if (remaining > slabCapacity) {
        taxDue += slabCapacity * s.rate;
        remaining -= slabCapacity;
        prevLimit = s.limit;
      } else {
        taxDue += remaining * s.rate;
        remaining = 0;
        break;
      }
    }

    // Rebate u/s 87A: If taxable income is below rebate limit, tax is Nil (100% rebate)
    if (taxableIncome <= regimeConfig.rebateLimit) {
      taxDue = 0;
    }

    // Apply Health & Education Cess (4%)
    const cess = taxDue * (regimeConfig.cessRate || 0.04);
    const totalTax = taxDue + cess;

    const effective = income > 0 ? (totalTax / income) * 100 : 0;

    return {
      taxDue: totalTax,
      effectiveRate: effective,
      netIncome: income - totalTax
    };
  },

  inflation: (inputs) => {
    const amt = parseInput(inputs.amount);
    const rate = parseInput(inputs.inflationRate);
    const years = parseInput(inputs.years);

    const fCost = amt * Math.pow(1 + rate / 100, years);
    const pPower = amt * Math.pow(1 - rate / 100, years); // Purchasing power decline

    return {
      futureCost: fCost,
      purchasingPower: pPower
    };
  },

  retirement: (inputs) => {
    const age = parseInput(inputs.age);
    const rAge = parseInput(inputs.retireAge);
    const exp = parseInput(inputs.expenses);
    const inf = parseInput(inputs.inflation);

    const yearsTo = Math.max(0, rAge - age);
    // Inflated monthly expenses at retirement: FV = PV * (1+inf)^years
    const inflatedExp = exp * Math.pow(1 + inf / 100, yearsTo);
    const annualExp = inflatedExp * 12;
    // 25x corpus rule (standard Safe Withdrawal Rate model)
    const corpus = annualExp * 25;

    return {
      yearsToRetire: yearsTo,
      inflatedExpenses: inflatedExp,
      targetCorpus: corpus
    };
  },

  investment: (inputs) => {
    const start = parseInput(inputs.startAmount);
    const monthly = parseInput(inputs.monthlyAdd);
    const rate = parseInput(inputs.rate);
    const Y = parseInput(inputs.tenure);

    // Initial sum compounding + regular additions compounding
    // M = Start * (1+i)^n + Monthly * [ (1+i)^n - 1 ] / i
    const i = rate / 12 / 100;
    const n = Y * 12;

    const principalComp = start * Math.pow(1 + i, n);
    let additionsComp = 0;
    if (i > 0) {
      additionsComp = monthly * ((Math.pow(1 + i, n) - 1) / i);
    } else {
      additionsComp = monthly * n;
    }

    const futureValue = principalComp + additionsComp;
    const totalContributed = start + monthly * n;
    const interest = futureValue - totalContributed;

    return {
      totalContributions: totalContributed,
      interestEarned: Math.max(0, interest),
      futureValue
    };
  },

  // === CONSTRUCTION CALCULATIONS ===
  paint: (inputs) => {
    const l = parseInput(inputs.length);
    const w = parseInput(inputs.width);
    const h = parseInput(inputs.height);
    const doors = parseInput(inputs.doors);
    const windows = parseInput(inputs.windows);
    const coats = parseInput(inputs.coats);
    const cov = parseInput(inputs.coverage);

    const wallArea = 2 * (l + w) * h;
    const deductions = doors * 21 + windows * 15; // Average sq ft sizes
    const paintArea = Math.max(0, wallArea - deductions) * coats;
    const gallons = safeDivide(paintArea, cov);

    return { totalArea: wallArea, paintArea, gallons };
  },

  tile: (inputs) => {
    const l = parseInput(inputs.areaLength);
    const w = parseInput(inputs.areaWidth);
    const tileL = parseInput(inputs.tileLength);
    const tileW = parseInput(inputs.tileWidth);
    const waste = parseInput(inputs.waste);

    const roomArea = l * w;
    const tileArea = (tileL * tileW) / 144; // sq ft
    const tilesBase = safeDivide(roomArea, tileArea);
    const tilesNeeded = tilesBase * (1 + waste / 100);

    return { totalArea: roomArea, tileArea, tilesNeeded: Math.ceil(tilesNeeded) };
  },

  flooring: (inputs) => {
    const l = parseInput(inputs.length);
    const w = parseInput(inputs.width);
    const boxSize = parseInput(inputs.boxSize) || 1;
    const waste = parseInput(inputs.waste);

    const netArea = l * w;
    const grossArea = netArea * (1 + waste / 100);
    const boxes = safeDivide(grossArea, boxSize);

    return { netArea, boxesNeeded: Math.ceil(boxes) };
  },

  concrete: (inputs) => {
    const l = parseInput(inputs.length);
    const w = parseInput(inputs.width);
    const t = parseInput(inputs.thickness);
    const bagSize = inputs.bagSize;

    const volCuFt = l * w * (t / 12);
    const volCuYd = volCuFt / 27;

    // 80lb bag covers 0.6 cu ft. 60lb covers 0.45 cu ft
    const coverage = bagSize === '80' ? 0.6 : 0.45;
    const bags = safeDivide(volCuFt, coverage);

    return { volumeCuFt: volCuFt, volumeCuYd: volCuYd, bags: Math.ceil(bags) };
  },

  roofing: (inputs) => {
    const groundArea = parseInput(inputs.roofArea);
    const pitchFactor = parseInput(inputs.pitch) || 1.054;
    const waste = parseInput(inputs.waste);

    const actualArea = groundArea * pitchFactor;
    const finalArea = actualArea * (1 + waste / 100);
    const squares = finalArea / 100;
    const bundles = squares * 3;

    return {
      actualArea,
      squares,
      bundles: Math.ceil(bundles)
    };
  },

  'square-footage': (inputs) => {
    const l = parseInput(inputs.length);
    const w = parseInput(inputs.width);
    return { sqFt: l * w };
  },

  area: (inputs) => {
    const shape = inputs.shape;
    const v1 = parseInput(inputs.val1);
    const v2 = parseInput(inputs.val2);
    let area = 0;

    if (shape === 'rectangle') {
      area = v1 * v2;
    } else if (shape === 'circle') {
      area = Math.PI * v1 * v1;
    } else if (shape === 'triangle') {
      area = 0.5 * v1 * v2;
    }

    return { area };
  },

  wallpaper: (inputs) => {
    const wWidth = parseInput(inputs.wallWidth);
    const wHeight = parseInput(inputs.wallHeight);
    const cov = parseInput(inputs.rollCoverage) || 1;
    const waste = parseInput(inputs.waste);

    const wallArea = wWidth * wHeight;
    const grossArea = wallArea * (1 + waste / 100);
    const rolls = safeDivide(grossArea, cov);

    return { wallArea, rollsNeeded: Math.ceil(rolls) };
  },

  gravel: (inputs) => {
    const l = parseInput(inputs.length);
    const w = parseInput(inputs.width);
    const d = parseInput(inputs.depth);

    const volCuFt = l * w * (d / 12);
    const volCuYd = volCuFt / 27;
    // Gravel average density is ~1.4 tons per cubic yard
    const tons = volCuYd * 1.4;

    return { volumeYds: volCuYd, tons };
  },

  mulch: (inputs) => {
    const l = parseInput(inputs.length);
    const w = parseInput(inputs.width);
    const d = parseInput(inputs.depth);
    const bSize = parseInput(inputs.bagSize) || 2;

    const volCuFt = l * w * (d / 12);
    const volCuYd = volCuFt / 27;
    const bags = safeDivide(volCuFt, bSize);

    return { volumeYds: volCuYd, bags: Math.ceil(bags) };
  },

  soil: (inputs) => {
    const l = parseInput(inputs.length);
    const w = parseInput(inputs.width);
    const d = parseInput(inputs.depth);

    const volCuFt = l * w * (d / 12);
    const volCuYd = volCuFt / 27;
    // Standard retail soil bag is 1 cu ft
    const bags = volCuFt;

    return { volumeCuFt: volCuFt, volumeCuYd: volCuYd, bags: Math.ceil(bags) };
  },

  // === STUDENT TOOLS ===
  grade: (inputs) => {
    const current = parseInput(inputs.currentGrade);
    const target = parseInput(inputs.targetGrade);
    const weight = parseInput(inputs.finalWeight);

    if (weight <= 0 || weight > 100) return { requiredScore: 0 };
    // Target = Current * (1 - w) + Required * w
    const req = (target - current * (1 - weight / 100)) / (weight / 100);
    return { requiredScore: Math.max(0, req) };
  }
};
