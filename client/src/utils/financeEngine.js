/**
 * ToolBox Reusable Finance Engine
 * Contains all client-side math calculations for the 23 financial calculators.
 */

import { taxConfig } from '../../../shared/finance/taxConfig.js';

// Safe parser helper
const parseNum = (val, fallback = 0) => {
  if (val === undefined || val === null || val === '') return fallback;
  const num = parseFloat(val);
  return isNaN(num) ? fallback : num;
};

// 1. EMI Calculator
export const calculateEMI = (inputs) => {
  const P = parseNum(inputs.loanAmount);
  const annualRate = parseNum(inputs.interestRate);
  const tenure = parseNum(inputs.tenure);
  const tenureUnit = inputs.tenureUnit || 'years';
  const interestType = inputs.interestType || 'reducing';
  const processingFee = parseNum(inputs.processingFee);

  const n = tenureUnit === 'years' ? tenure * 12 : tenure;
  const r = annualRate / 12 / 100;

  let emi = 0;
  let totalInterest = 0;

  if (P > 0 && n > 0) {
    if (interestType === 'reducing') {
      if (r > 0) {
        emi = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      } else {
        emi = P / n;
      }
      totalInterest = (emi * n) - P;
    } else {
      // Flat rate formula
      totalInterest = P * (annualRate / 100) * (n / 12);
      emi = (P + totalInterest) / n;
    }
  }

  const totalPayment = P + totalInterest;

  // Generate schedule
  const schedule = [];
  let remainingPrincipal = P;
  const monthlyRate = interestType === 'reducing' ? r : 0;
  const years = Math.ceil(n / 12);

  for (let y = 1; y <= years; y++) {
    let pPaidYear = 0;
    let iPaidYear = 0;
    const monthsInThisYear = Math.min(12, n - (y - 1) * 12);

    for (let m = 1; m <= monthsInThisYear; m++) {
      if (interestType === 'reducing') {
        const interestMonth = remainingPrincipal * monthlyRate;
        const principalMonth = emi - interestMonth;
        iPaidYear += interestMonth;
        pPaidYear += principalMonth;
        remainingPrincipal = Math.max(0, remainingPrincipal - principalMonth);
      } else {
        const principalMonth = P / n;
        const interestMonth = totalInterest / n;
        pPaidYear += principalMonth;
        iPaidYear += interestMonth;
        remainingPrincipal = Math.max(0, remainingPrincipal - principalMonth);
      }
    }

    schedule.push({
      period: `Year ${y}`,
      openingBalance: remainingPrincipal + pPaidYear,
      principal: pPaidYear,
      interest: iPaidYear,
      emi: pPaidYear + iPaidYear,
      closingBalance: remainingPrincipal
    });
  }

  return {
    monthlyEmi: emi,
    principalAmount: P,
    totalInterest: Math.max(0, totalInterest),
    totalPayment: totalPayment + processingFee,
    schedule
  };
};

// 2. Generic Loan Calculator
export const calculateLoan = (inputs) => {
  return calculateEMI({
    loanAmount: inputs.loanAmount,
    interestRate: inputs.interestRate,
    tenure: inputs.tenure,
    tenureUnit: 'years',
    interestType: 'reducing'
  });
};

// 3. Home Loan Calculator
export const calculateHomeLoan = (inputs) => {
  const homeValue = parseNum(inputs.homeValue);
  const rawDownPayment = parseNum(inputs.downPayment);
  const downPayment = Math.min(homeValue, Math.max(0, rawDownPayment));
  const loanAmount = homeValue - downPayment;
  
  const res = calculateEMI({
    loanAmount,
    interestRate: inputs.interestRate,
    tenure: inputs.tenure,
    tenureUnit: 'years',
    interestType: 'reducing'
  });

  const ltv = homeValue > 0 ? (loanAmount / homeValue) * 100 : 0;

  return {
    monthlyPayment: res.monthlyEmi,
    loanAmount: loanAmount,
    totalInterest: res.totalInterest,
    totalPayment: res.totalPayment,
    ltvRatio: ltv,
    schedule: res.schedule
  };
};

// 4. Car Loan Calculator
export const calculateCarLoan = (inputs) => {
  const carPrice = parseNum(inputs.carPrice);
  const rawDownPayment = parseNum(inputs.downPayment);
  const downPayment = Math.min(carPrice, Math.max(0, rawDownPayment));
  const loanAmount = carPrice - downPayment;

  const res = calculateEMI({
    loanAmount,
    interestRate: inputs.interestRate,
    tenure: inputs.tenure,
    tenureUnit: 'years',
    interestType: 'reducing'
  });

  return {
    monthlyPayment: res.monthlyEmi,
    loanAmount,
    totalInterest: res.totalInterest,
    totalPayment: res.totalPayment,
    schedule: res.schedule
  };
};

// 5. Personal Loan Calculator
export const calculatePersonalLoan = (inputs) => {
  return calculateEMI({
    loanAmount: inputs.loanAmount,
    interestRate: inputs.interestRate,
    tenure: inputs.tenure,
    tenureUnit: 'years',
    interestType: 'reducing'
  });
};

// 6. Loan Comparison Calculator
export const calculateLoanComparison = (inputs) => {
  const resA = calculateEMI({
    loanAmount: inputs.loanAmountA,
    interestRate: inputs.interestRateA,
    tenure: inputs.tenureA,
    tenureUnit: 'years',
    interestType: 'reducing'
  });

  const resB = calculateEMI({
    loanAmount: inputs.loanAmountB,
    interestRate: inputs.interestRateB,
    tenure: inputs.tenureB,
    tenureUnit: 'years',
    interestType: 'reducing'
  });

  return {
    emiDiff: resA.monthlyEmi - resB.monthlyEmi,
    interestDiff: resA.totalInterest - resB.totalInterest,
    totalDiff: resA.totalPayment - resB.totalPayment,
    optionA: resA,
    optionB: resB
  };
};

// 7. SIP Calculator
export const calculateSIP = (inputs) => {
  const P = parseNum(inputs.monthlyInvestment);
  const annualReturn = parseNum(inputs.expectedReturn);
  const Y = parseNum(inputs.tenure);
  
  const n = Y * 12;
  const r = annualReturn / 12 / 100;

  let futureValue = 0;
  if (P > 0 && n > 0) {
    if (r > 0) {
      futureValue = P * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
    } else {
      futureValue = P * n;
    }
  }

  const totalInvested = P * n;
  const estimatedReturns = Math.max(0, futureValue - totalInvested);

  // Generate annual growth schedule
  const schedule = [];
  let currentVal = 0;
  for (let y = 1; y <= Y; y++) {
    const months = y * 12;
    if (r > 0) {
      currentVal = P * ((Math.pow(1 + r, months) - 1) / r) * (1 + r);
    } else {
      currentVal = P * months;
    }
    const invested = P * months;
    schedule.push({
      period: `Year ${y}`,
      openingBalance: y === 1 ? 0 : P * (y - 1) * 12,
      principal: invested,
      interest: Math.max(0, currentVal - invested),
      emi: P * 12,
      closingBalance: currentVal
    });
  }

  return {
    totalInvested,
    estimatedReturns,
    futureValue,
    schedule
  };
};

// 8. SIP Return Calculator
export const calculateSIPReturn = (inputs) => {
  const target = parseNum(inputs.targetValue);
  const rate = parseNum(inputs.expectedReturn);
  const Y = parseNum(inputs.tenure);
  const n = Y * 12;
  const r = rate / 12 / 100;

  let reqMonthly = 0;
  if (target > 0 && n > 0) {
    if (r > 0) {
      reqMonthly = target / (((Math.pow(1 + r, n) - 1) / r) * (1 + r));
    } else {
      reqMonthly = target / n;
    }
  }

  const totalInvested = reqMonthly * n;
  return {
    requiredMonthly: reqMonthly,
    totalInvested
  };
};

// 9. Lump Sum Investment Calculator
export const calculateLumpSum = (inputs) => {
  const P = parseNum(inputs.principal);
  const rate = parseNum(inputs.expectedReturn) / 100;
  const Y = parseNum(inputs.tenure);

  const futureValue = P * Math.pow(1 + rate, Y);
  const estimatedReturns = Math.max(0, futureValue - P);

  // Schedule
  const schedule = [];
  for (let y = 1; y <= Y; y++) {
    const currentVal = P * Math.pow(1 + rate, y);
    schedule.push({
      period: `Year ${y}`,
      openingBalance: P * Math.pow(1 + rate, y - 1),
      principal: P,
      interest: Math.max(0, currentVal - P),
      emi: 0,
      closingBalance: currentVal
    });
  }

  return {
    totalInvested: P,
    estimatedReturns,
    futureValue,
    schedule
  };
};

// 10. SWP Calculator
export const calculateSWP = (inputs) => {
  const initial = parseNum(inputs.initialCorpus);
  const withdrawal = parseNum(inputs.withdrawal);
  const rate = parseNum(inputs.expectedReturn) / 100;
  const Y = parseNum(inputs.tenure);

  let remaining = initial;
  const monthlyRate = rate / 12;
  let totalWithdrawn = 0;
  const schedule = [];

  for (let y = 1; y <= Y; y++) {
    let yearlyWithdrawal = 0;
    const startBalance = remaining;

    for (let m = 1; m <= 12; m++) {
      if (remaining > 0) {
        remaining = remaining * (1 + monthlyRate) - withdrawal;
        yearlyWithdrawal += withdrawal;
        if (remaining < 0) remaining = 0;
      }
    }

    totalWithdrawn += yearlyWithdrawal;
    schedule.push({
      period: `Year ${y}`,
      openingBalance: startBalance,
      principal: totalWithdrawn,
      interest: 0,
      emi: yearlyWithdrawal,
      closingBalance: remaining
    });
  }

  return {
    totalWithdrawn,
    estimatedGrowth: Math.max(0, remaining + totalWithdrawn - initial),
    remainingCorpus: remaining,
    schedule
  };
};

// 11. CAGR Calculator
export const calculateCAGR = (inputs) => {
  const start = parseNum(inputs.initialValue);
  const end = parseNum(inputs.finalValue);
  const Y = parseNum(inputs.tenure);

  let cagr = 0;
  if (start > 0 && end > 0 && Y > 0) {
    cagr = (Math.pow(end / start, 1 / Y) - 1) * 100;
  }
  const absoluteReturn = start > 0 ? ((end - start) / start) * 100 : 0;

  return {
    cagr,
    totalReturn: absoluteReturn
  };
};

// 12. Investment Calculator
export const calculateInvestment = (inputs) => {
  const start = parseNum(inputs.startAmount);
  const monthly = parseNum(inputs.monthlyAdd);
  const rate = parseNum(inputs.rate) / 100;
  const Y = parseNum(inputs.tenure);

  const monthlyRate = rate / 12;
  const n = Y * 12;

  let futureValue = start * Math.pow(1 + monthlyRate, n);
  if (monthlyRate > 0) {
    futureValue += monthly * ((Math.pow(1 + monthlyRate, n) - 1) / monthlyRate) * (1 + monthlyRate);
  } else {
    futureValue += monthly * n;
  }

  const totalContributions = start + (monthly * n);
  const estimatedReturns = Math.max(0, futureValue - totalContributions);

  // Generate annual schedule
  const schedule = [];
  for (let y = 1; y <= Y; y++) {
    const months = y * 12;
    let currentVal = start * Math.pow(1 + monthlyRate, months);
    if (monthlyRate > 0) {
      currentVal += monthly * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate);
    } else {
      currentVal += monthly * months;
    }
    const invested = start + (monthly * months);
    schedule.push({
      period: `Year ${y}`,
      openingBalance: y === 1 ? start : start + (monthly * (y - 1) * 12),
      principal: invested,
      interest: Math.max(0, currentVal - invested),
      emi: monthly * 12,
      closingBalance: currentVal
    });
  }

  return {
    totalContributions,
    interestEarned: estimatedReturns,
    futureValue,
    schedule
  };
};

// 13. Fixed Deposit (FD) Calculator
export const calculateFD = (inputs) => {
  const P = parseNum(inputs.principal);
  const r = parseNum(inputs.interestRate) / 100;
  const t = parseNum(inputs.tenure);
  const f = parseNum(inputs.frequency) || 4; // defaults to quarterly

  const maturityAmount = P * Math.pow(1 + r / f, f * t);
  const interest = maturityAmount - P;

  const schedule = [];
  for (let y = 1; y <= t; y++) {
    const currentVal = P * Math.pow(1 + r / f, f * y);
    schedule.push({
      period: `Year ${y}`,
      openingBalance: P * Math.pow(1 + r / f, f * (y - 1)),
      principal: P,
      interest: Math.max(0, currentVal - P),
      emi: 0,
      closingBalance: currentVal
    });
  }

  return {
    principalAmount: P,
    interestEarned: interest,
    futureValue: maturityAmount,
    schedule
  };
};

// 14. Recurring Deposit (RD) Calculator
export const calculateRD = (inputs) => {
  const P = parseNum(inputs.monthlyDeposit);
  const rate = parseNum(inputs.interestRate);
  const Y = parseNum(inputs.tenure);
  const n = Y * 12;

  // Standard quarterly compounded RD formula used by commercial banks
  const i = rate / 4 / 100; // quarterly rate
  let maturityValue = 0;

  for (let m = 1; m <= n; m++) {
    const monthsComp = n - m + 1;
    const compoundFactor = Math.pow(1 + i, monthsComp / 3);
    maturityValue += P * compoundFactor;
  }

  const totalDeposits = P * n;
  const interest = maturityValue - totalDeposits;

  // Generate schedule
  const schedule = [];
  for (let y = 1; y <= Y; y++) {
    const months = y * 12;
    let currentVal = 0;
    for (let m = 1; m <= months; m++) {
      const monthsComp = months - m + 1;
      const compoundFactor = Math.pow(1 + i, monthsComp / 3);
      currentVal += P * compoundFactor;
    }
    const invested = P * months;
    schedule.push({
      period: `Year ${y}`,
      openingBalance: y === 1 ? 0 : P * (y - 1) * 12,
      principal: invested,
      interest: Math.max(0, currentVal - invested),
      emi: P * 12,
      closingBalance: currentVal
    });
  }

  return {
    totalDeposits,
    interestEarned: Math.max(0, interest),
    futureValue: maturityValue,
    schedule
  };
};

// 15. Simple Interest Calculator
export const calculateSimpleInterest = (inputs) => {
  const P = parseNum(inputs.principal);
  const R = parseNum(inputs.interestRate);
  const T = parseNum(inputs.tenure);

  const interest = (P * R * T) / 100;
  const total = P + interest;

  const schedule = [];
  for (let y = 1; y <= T; y++) {
    const interestYear = (P * R * y) / 100;
    schedule.push({
      period: `Year ${y}`,
      openingBalance: P + (P * R * (y - 1) / 100),
      principal: P,
      interest: interestYear,
      emi: 0,
      closingBalance: P + interestYear
    });
  }

  return {
    interestEarned: interest,
    futureValue: total,
    schedule
  };
};

// 16. Compound Interest Calculator
export const calculateCompoundInterest = (inputs) => {
  const P = parseNum(inputs.principal);
  const r = parseNum(inputs.interestRate) / 100;
  const t = parseNum(inputs.tenure);
  const f = parseNum(inputs.frequency) || 12; // monthly default

  const futureValue = P * Math.pow(1 + r / f, f * t);
  const interestEarned = futureValue - P;

  const schedule = [];
  for (let y = 1; y <= t; y++) {
    const currentVal = P * Math.pow(1 + r / f, f * y);
    schedule.push({
      period: `Year ${y}`,
      openingBalance: P * Math.pow(1 + r / f, f * (y - 1)),
      principal: P,
      interest: Math.max(0, currentVal - P),
      emi: 0,
      closingBalance: currentVal
    });
  }

  return {
    principalAmount: P,
    interestEarned,
    futureValue,
    schedule
  };
};

// 17. Salary Calculator
export const calculateSalary = (inputs) => {
  const amt = parseNum(inputs.amount);
  const period = inputs.period || 'year';
  const hours = parseNum(inputs.workingHours, 8);
  const days = parseNum(inputs.workingDays, 5);

  let annual = 0;
  const hoursPerWeek = hours * days;
  const annualHours = hoursPerWeek * 52;

  if (period === 'hour') annual = amt * annualHours;
  else if (period === 'day') annual = amt * days * 52;
  else if (period === 'week') annual = amt * 52;
  else if (period === 'month') annual = amt * 12;
  else annual = amt;

  const hourly = annual / annualHours;
  const daily = annual / (days * 52);
  const weekly = annual / 52;
  const monthly = annual / 12;

  return {
    hourly,
    daily,
    weekly,
    monthly,
    annual
  };
};

// 18. Take Home Salary Calculator
export const calculateTakeHomeSalary = (inputs) => {
  const gross = parseNum(inputs.grossSalary);
  const deduct = parseNum(inputs.deductions);
  const year = inputs.taxYear || '2025-26';
  const regime = inputs.regime || 'new';

  const taxDetails = calculateIncomeTax({
    income: gross,
    deductions: deduct,
    taxYear: year,
    regime
  });

  const deductionsTotal = deduct;
  const annualNet = Math.max(0, gross - deductionsTotal - taxDetails.taxDue);

  return {
    grossMonthly: gross / 12,
    estimatedTax: taxDetails.taxDue,
    annualTakeHome: annualNet,
    monthlyTakeHome: annualNet / 12
  };
};

// 19. Income Tax Calculator
export const calculateIncomeTax = (inputs) => {
  const gross = parseNum(inputs.income);
  const deduct = parseNum(inputs.deductions);
  const year = inputs.taxYear || '2025-26';
  const regime = inputs.regime || 'new';

  const yearConfig = taxConfig.years[year] || taxConfig.years['2025-26'];
  const regimeConfig = yearConfig.regimes[regime] || yearConfig.regimes['new'];

  const standardDeduction = regimeConfig.standardDeduction || 0;
  const taxable = Math.max(0, gross - standardDeduction - deduct);

  let taxDue = 0;
  let prevLimit = 0;
  let remaining = taxable;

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

  // Section 87A rebate checks
  if (taxable <= regimeConfig.rebateLimit) {
    taxDue = 0;
  }

  const cess = taxDue * (regimeConfig.cessRate || 0.04);
  const totalTax = taxDue + cess;
  const effective = gross > 0 ? (totalTax / gross) * 100 : 0;

  return {
    taxDue: totalTax,
    effectiveRate: effective,
    netIncome: gross - totalTax
  };
};

// 20. GST Calculator
export const calculateGST = (inputs) => {
  const amt = parseNum(inputs.amount);
  const rate = parseNum(inputs.gstRate);
  const action = inputs.action || 'add';

  let net = 0;
  let tax = 0;
  let total = 0;

  if (action === 'add') {
    net = amt;
    tax = amt * (rate / 100);
    total = amt + tax;
  } else {
    total = amt;
    net = amt / (1 + rate / 100);
    tax = amt - net;
  }

  return {
    netAmount: net,
    gstAmount: tax,
    cgst: tax / 2,
    sgst: tax / 2,
    totalAmount: total
  };
};

// 21. GST Inclusive/Exclusive Calculator
export const calculateGSTInclusiveExclusive = (inputs) => {
  return calculateGST(inputs);
};

// 22. Retirement Calculator
export const calculateRetirement = (inputs) => {
  const age = parseNum(inputs.age);
  const retireAge = parseNum(inputs.retireAge);
  const savings = parseNum(inputs.currentSavings);
  const monthly = parseNum(inputs.monthlyContribution);
  const returnRate = parseNum(inputs.expectedReturn) / 100;
  const inflation = parseNum(inputs.inflation) / 100;
  const retireExpense = parseNum(inputs.expenses);
  const expectancy = parseNum(inputs.expectancy, 80);

  const yearsToRetire = Math.max(0, retireAge - age);
  const retirementMonths = yearsToRetire * 12;
  const returnMonthly = returnRate / 12;

  // 1. Inflated Expenses at retirement time
  const monthlyExpenseAtRetirement = retireExpense * Math.pow(1 + inflation, yearsToRetire);
  
  // 2. Required retirement corpus (25x rule based on retirement year expenses)
  const requiredCorpus = monthlyExpenseAtRetirement * 12 * 25;

  // 3. Projected corpus from current savings + future contributions
  let projectedSavings = savings * Math.pow(1 + returnRate, yearsToRetire);
  if (returnMonthly > 0) {
    projectedSavings += monthly * ((Math.pow(1 + returnMonthly, retirementMonths) - 1) / returnMonthly) * (1 + returnMonthly);
  } else {
    projectedSavings += monthly * retirementMonths;
  }

  const shortfall = requiredCorpus - projectedSavings;

  // Generate corpus growth timeline
  const schedule = [];
  for (let y = 1; y <= yearsToRetire; y++) {
    const months = y * 12;
    let balance = savings * Math.pow(1 + returnRate, y);
    if (returnMonthly > 0) {
      balance += monthly * ((Math.pow(1 + returnMonthly, months) - 1) / returnMonthly) * (1 + returnMonthly);
    } else {
      balance += monthly * months;
    }
    const target = monthlyExpenseAtRetirement * 12 * 25 * (y / yearsToRetire);

    schedule.push({
      period: `Age ${age + y}`,
      openingBalance: y === 1 ? savings : 0,
      principal: savings + (monthly * months),
      interest: Math.max(0, balance - (savings + (monthly * months))),
      emi: target,
      closingBalance: balance
    });
  }

  return {
    yearsToRetire,
    inflatedExpenses: monthlyExpenseAtRetirement,
    targetCorpus: requiredCorpus,
    projectedCorpus: projectedSavings,
    netDifference: shortfall,
    schedule
  };
};

// 23. Inflation Calculator
export const calculateInflation = (inputs) => {
  const amt = parseNum(inputs.amount);
  const rate = parseNum(inputs.inflationRate) / 100;
  const Y = parseNum(inputs.years);
  const action = inputs.action || 'forward';

  let adjusted = 0;
  if (action === 'forward') {
    adjusted = amt * Math.pow(1 + rate, Y);
  } else {
    adjusted = amt / Math.pow(1 + rate, Y);
  }

  const difference = Math.abs(adjusted - amt);

  // Growth timeline
  const schedule = [];
  for (let y = 1; y <= Y; y++) {
    const currentVal = action === 'forward' ? amt * Math.pow(1 + rate, y) : amt / Math.pow(1 + rate, y);
    schedule.push({
      period: `Year ${y}`,
      openingBalance: y === 1 ? amt : (action === 'forward' ? amt * Math.pow(1 + rate, y - 1) : amt / Math.pow(1 + rate, y - 1)),
      principal: amt,
      interest: Math.abs(currentVal - amt),
      emi: 0,
      closingBalance: currentVal
    });
  }

  return {
    futureCost: adjusted,
    purchasingPower: difference,
    schedule
  };
};

// 24. PPF Calculator
export const calculatePPF = (inputs) => {
  const P = parseNum(inputs.yearlyInvestment);
  const rate = parseNum(inputs.interestRate) / 100;
  const Y = parseNum(inputs.tenure);

  // PPF compounds interest annually. F = P * [({1+r}^Y - 1) / r] * (1+r)
  let maturityValue = 0;
  if (P > 0 && Y > 0) {
    if (rate > 0) {
      maturityValue = P * ((Math.pow(1 + rate, Y) - 1) / rate) * (1 + rate);
    } else {
      maturityValue = P * Y;
    }
  }

  const totalInvested = P * Y;
  const interest = Math.max(0, maturityValue - totalInvested);

  // Generate annual growth schedule
  const schedule = [];
  for (let y = 1; y <= Y; y++) {
    let balance = 0;
    if (rate > 0) {
      balance = P * ((Math.pow(1 + rate, y) - 1) / rate) * (1 + rate);
    } else {
      balance = P * y;
    }
    const invested = P * y;
    schedule.push({
      period: `Year ${y}`,
      openingBalance: y === 1 ? 0 : P * (y - 1),
      principal: invested,
      interest: Math.max(0, balance - invested),
      emi: P,
      closingBalance: balance
    });
  }

  return {
    totalInvested,
    interestEarned: interest,
    futureValue: maturityValue,
    schedule
  };
};

// 25. XIRR Calculator
export const calculateXIRR = (inputs) => {
  const c0 = parseNum(inputs.initialOutflow);
  const c1 = parseNum(inputs.cashflowYear1);
  const c2 = parseNum(inputs.cashflowYear2);
  const c3 = parseNum(inputs.cashflowYear3);
  const c4 = parseNum(inputs.cashflowYear4);

  // NPV solver assuming 1-year periods
  const solveNPV = (r) => {
    return -c0 + c1 / (1 + r) + c2 / Math.pow(1 + r, 2) + c3 / Math.pow(1 + r, 3) + c4 / Math.pow(1 + r, 4);
  };

  let low = -0.99;
  let high = 5.0;
  let mid = 0;

  for (let i = 0; i < 100; i++) {
    mid = (low + high) / 2;
    const npv = solveNPV(mid);
    if (Math.abs(npv) < 1e-6) break;

    if (npv > 0) {
      low = mid;
    } else {
      high = mid;
    }
  }

  return {
    xirr: mid * 100
  };
};

// 26. NPV Calculator
export const calculateNPV = (inputs) => {
  const I = parseNum(inputs.initialInvestment);
  const r = parseNum(inputs.discountRate) / 100;
  const c1 = parseNum(inputs.cashflowYear1);
  const c2 = parseNum(inputs.cashflowYear2);
  const c3 = parseNum(inputs.cashflowYear3);

  const npvVal = -I + c1 / (1 + r) + c2 / Math.pow(1 + r, 2) + c3 / Math.pow(1 + r, 3);

  return {
    npv: npvVal
  };
};

// 27. Future Value (FV) Calculator
export const calculateFV = (inputs) => {
  const PV = parseNum(inputs.presentValue);
  const PMT = parseNum(inputs.periodicPayment);
  const rate = parseNum(inputs.interestRate) / 100;
  const Y = parseNum(inputs.tenure);
  const f = parseNum(inputs.frequency) || 12;

  const i = rate / f;
  const N = Y * f;

  let fvVal = PV * Math.pow(1 + i, N);
  if (i > 0) {
    fvVal += PMT * ((Math.pow(1 + i, N) - 1) / i);
  } else {
    fvVal += PMT * N;
  }

  const totalInvested = PV + (PMT * N);

  // Yearly schedule
  const schedule = [];
  for (let y = 1; y <= Y; y++) {
    const periods = y * f;
    let balance = PV * Math.pow(1 + i, periods);
    if (i > 0) {
      balance += PMT * ((Math.pow(1 + i, periods) - 1) / i);
    } else {
      balance += PMT * periods;
    }
    const invested = PV + (PMT * periods);
    schedule.push({
      period: `Year ${y}`,
      openingBalance: y === 1 ? PV : PV + (PMT * (y - 1) * f),
      principal: invested,
      interest: Math.max(0, balance - invested),
      emi: PMT * f,
      closingBalance: balance
    });
  }

  return {
    futureValue: fvVal,
    totalInvested,
    schedule
  };
};

// 28. Present Value (PV) Calculator
export const calculatePV = (inputs) => {
  const FV = parseNum(inputs.futureValue);
  const PMT = parseNum(inputs.periodicPayment);
  const rate = parseNum(inputs.interestRate) / 100;
  const Y = parseNum(inputs.tenure);
  const f = parseNum(inputs.frequency) || 12;

  const i = rate / f;
  const N = Y * f;

  let pvVal = 0;
  if (N > 0) {
    const compoundFactor = Math.pow(1 + i, N);
    let pmtValue = 0;
    if (i > 0) {
      pmtValue = PMT * ((compoundFactor - 1) / i);
    } else {
      pmtValue = PMT * N;
    }
    pvVal = (FV - pmtValue) / compoundFactor;
  }

  return {
    presentValue: Math.max(0, pvVal)
  };
};

// 29. Interest Rate Calculator
export const calculateInterestRate = (inputs) => {
  const PV = parseNum(inputs.presentValue);
  const FV = parseNum(inputs.futureValue);
  const Y = parseNum(inputs.tenure);

  let rate = 0;
  if (PV > 0 && FV > 0 && Y > 0) {
    rate = (Math.pow(FV / PV, 1 / Y) - 1) * 100;
  }

  return {
    interestRate: Math.max(0, rate)
  };
};

// 30. Loan Eligibility Calculator
export const calculateLoanEligibility = (inputs) => {
  const income = parseNum(inputs.monthlyIncome);
  const existing = parseNum(inputs.existingEmi);
  const rate = parseNum(inputs.interestRate);
  const Y = parseNum(inputs.tenure);
  const foir = parseNum(inputs.foir) || 50;

  const maxEmi = Math.max(0, (income * (foir / 100)) - existing);
  const r = rate / 12 / 100;
  const n = Y * 12;

  let loanAmount = 0;
  if (maxEmi > 0 && r > 0 && n > 0) {
    loanAmount = maxEmi * ((Math.pow(1 + r, n) - 1) / (r * Math.pow(1 + r, n)));
  } else if (maxEmi > 0 && n > 0) {
    loanAmount = maxEmi * n;
  }

  return {
    eligibleLoanAmount: loanAmount,
    eligibleEmi: maxEmi
  };
};

// 31. Debt-to-Income Ratio Calculator
export const calculateDebtToIncomeRatio = (inputs) => {
  const income = parseNum(inputs.monthlyIncome);
  const rent = parseNum(inputs.monthlyRent);
  const emi = parseNum(inputs.monthlyEmi);
  const other = parseNum(inputs.otherDebts);

  const totalDebt = rent + emi + other;
  const dti = income > 0 ? (totalDebt / income) * 100 : 0;

  return {
    totalDebt,
    dtiRatio: dti
  };
};

// 32. Home Loan Eligibility Calculator
export const calculateHomeLoanEligibility = (inputs) => {
  return calculateLoanEligibility({
    monthlyIncome: inputs.monthlyIncome,
    existingEmi: inputs.existingEmi,
    interestRate: inputs.interestRate,
    tenure: inputs.tenure,
    foir: inputs.foir || 60
  });
};

// 33. NPS Calculator
export const calculateNPS = (inputs) => {
  const P = parseNum(inputs.monthlyContribution);
  const rate = parseNum(inputs.expectedReturn) / 100;
  const age = parseNum(inputs.age);
  const retireAge = parseNum(inputs.retireAge) || 60;

  const Y = Math.max(0, retireAge - age);
  const n = Y * 12;
  const r = rate / 12;

  let maturityValue = 0;
  if (P > 0 && n > 0) {
    if (r > 0) {
      maturityValue = P * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
    } else {
      maturityValue = P * n;
    }
  }

  const totalInvested = P * n;
  const interest = Math.max(0, maturityValue - totalInvested);
  const lumpSum = maturityValue * 0.60;
  const annuity = maturityValue * 0.40;

  // Generate annual growth schedule
  const schedule = [];
  for (let y = 1; y <= Y; y++) {
    const months = y * 12;
    let balance = 0;
    if (r > 0) {
      balance = P * ((Math.pow(1 + r, months) - 1) / r) * (1 + r);
    } else {
      balance = P * months;
    }
    const invested = P * months;
    schedule.push({
      period: `Age ${age + y}`,
      openingBalance: y === 1 ? 0 : P * (y - 1) * 12,
      principal: invested,
      interest: Math.max(0, balance - invested),
      emi: P * 12,
      closingBalance: balance
    });
  }

  return {
    totalInvested,
    interestEarned: interest,
    futureValue: maturityValue,
    lumpSum,
    annuity,
    schedule
  };
};

// 34. Gratuity Calculator
export const calculateGratuity = (inputs) => {
  const salary = parseNum(inputs.monthlySalary);
  const Y = parseNum(inputs.tenure);

  let amount = 0;
  if (Y >= 5) {
    amount = (15 * salary * Y) / 26;
  }

  return {
    gratuityAmount: amount
  };
};

// 35. Step-Up SIP Calculator
export const calculateStepUpSIP = (inputs) => {
  const P = parseNum(inputs.monthlyInvestment);
  const rate = parseNum(inputs.expectedReturn) / 100;
  const Y = parseNum(inputs.tenure);
  const stepUp = parseNum(inputs.annualStepUp) / 100;

  const r_m = rate / 12;
  let currentMonthly = P;
  let totalInvested = 0;
  let balance = 0;
  const schedule = [];

  for (let y = 1; y <= Y; y++) {
    if (y > 1) {
      currentMonthly = currentMonthly * (1 + stepUp);
    }
    const startBalance = balance;
    let yearlyInvested = 0;

    for (let m = 1; m <= 12; m++) {
      totalInvested += currentMonthly;
      yearlyInvested += currentMonthly;
      balance = (balance + currentMonthly) * (1 + r_m);
    }

    schedule.push({
      period: `Year ${y}`,
      openingBalance: startBalance,
      principal: totalInvested,
      interest: Math.max(0, balance - totalInvested),
      emi: yearlyInvested,
      closingBalance: balance
    });
  }

  return {
    totalInvested,
    estimatedReturns: Math.max(0, balance - totalInvested),
    futureValue: balance,
    schedule
  };
};

// 36. ROI Calculator
export const calculateROI = (inputs) => {
  const cost = parseNum(inputs.initialInvestment);
  const gain = parseNum(inputs.finalValue);

  const profit = gain - cost;
  const roiVal = cost > 0 ? (profit / cost) * 100 : 0;

  return {
    absoluteGain: profit,
    roi: roiVal
  };
};

// 37. Car Loan EMI Calculator
export const calculateCarLoanEMI = (inputs) => {
  return calculateCarLoan(inputs);
};

// 38. Education Loan Calculator
export const calculateEducationLoan = (inputs) => {
  return calculateEMI(inputs);
};

// 39. Gold Loan Calculator
export const calculateGoldLoan = (inputs) => {
  return calculateEMI(inputs);
};

// 40. Mortgage Calculator
export const calculateMortgage = (inputs) => {
  const propertyValue = parseNum(inputs.propertyValue);
  const rawDownPayment = parseNum(inputs.downPayment);
  const downPayment = Math.min(propertyValue, Math.max(0, rawDownPayment));
  const loanAmount = propertyValue - downPayment;
  
  const res = calculateEMI({
    loanAmount,
    interestRate: inputs.interestRate,
    tenure: inputs.tenure,
    tenureUnit: 'years',
    interestType: 'reducing'
  });

  return {
    monthlyPayment: res.monthlyEmi,
    loanAmount,
    totalInterest: res.totalInterest,
    totalPayment: res.totalPayment,
    schedule: res.schedule
  };
};

// Dynamic calculator dispatcher map
export const calculateFinance = (slug, inputs) => {
  switch (slug) {
    case 'emi-calculator':
      return calculateEMI(inputs);
    case 'loan-calculator':
      return calculateLoan(inputs);
    case 'home-loan-calculator':
      return calculateHomeLoan(inputs);
    case 'car-loan-calculator':
      return calculateCarLoan(inputs);
    case 'personal-loan-calculator':
      return calculatePersonalLoan(inputs);
    case 'loan-comparison-calculator':
      return calculateLoanComparison(inputs);
    case 'sip-calculator':
      return calculateSIP(inputs);
    case 'sip-return-calculator':
      return calculateSIPReturn(inputs);
    case 'lumpsum-calculator':
      return calculateLumpSum(inputs);
    case 'swp-calculator':
      return calculateSWP(inputs);
    case 'cagr-calculator':
      return calculateCAGR(inputs);
    case 'investment-calculator':
      return calculateInvestment(inputs);
    case 'fd-calculator':
      return calculateFD(inputs);
    case 'rd-calculator':
      return calculateRD(inputs);
    case 'simple-interest-calculator':
      return calculateSimpleInterest(inputs);
    case 'compound-interest-calculator':
      return calculateCompoundInterest(inputs);
    case 'salary-calculator':
      return calculateSalary(inputs);
    case 'take-home-salary-calculator':
      return calculateTakeHomeSalary(inputs);
    case 'income-tax-calculator':
      return calculateIncomeTax(inputs);
    case 'gst-calculator':
      return calculateGST(inputs);
    case 'gst-inclusive-exclusive-calculator':
      return calculateGSTInclusiveExclusive(inputs);
    case 'retirement-calculator':
      return calculateRetirement(inputs);
    case 'inflation-calculator':
      return calculateInflation(inputs);
    case 'ppf-calculator':
      return calculatePPF(inputs);
    case 'xirr-calculator':
      return calculateXIRR(inputs);
    case 'npv-calculator':
      return calculateNPV(inputs);
    case 'future-value-calculator':
      return calculateFV(inputs);
    case 'present-value-calculator':
      return calculatePV(inputs);
    case 'interest-rate-calculator':
      return calculateInterestRate(inputs);
    case 'loan-eligibility-calculator':
      return calculateLoanEligibility(inputs);
    case 'debt-to-income-ratio-calculator':
      return calculateDebtToIncomeRatio(inputs);
    case 'home-loan-eligibility-calculator':
      return calculateHomeLoanEligibility(inputs);
    case 'nps-calculator':
      return calculateNPS(inputs);
    case 'gratuity-calculator':
      return calculateGratuity(inputs);
    case 'step-up-sip-calculator':
      return calculateStepUpSIP(inputs);
    case 'roi-calculator':
      return calculateROI(inputs);
    case 'car-loan-emi-calculator':
      return calculateCarLoanEMI(inputs);
    case 'education-loan-calculator':
      return calculateEducationLoan(inputs);
    case 'gold-loan-calculator':
      return calculateGoldLoan(inputs);
    case 'mortgage-calculator':
      return calculateMortgage(inputs);
    case 'hra-calculator':
      return calculateHRA(inputs);
    case 'epf-calculator':
      return calculateEPF(inputs);
    case 'loan-prepayment-calculator':
    case 'home-loan-prepayment-calculator':
      return calculatePrepayment(inputs);
    default:
      return null;
  }
};

// 41. HRA Exemption Calculator
export const calculateHRA = (inputs) => {
  const basic = parseNum(inputs.basicSalary);
  const da = parseNum(inputs.dearnessAllowance);
  const hra = parseNum(inputs.hraReceived);
  const rent = parseNum(inputs.actualRentPaid);
  const isMetro = inputs.isMetro || 'yes';

  const salary = basic + da;

  // Condition 1: Actual HRA received
  const cond1 = hra;

  // Condition 2: Rent paid - 10% of salary
  const cond2 = Math.max(0, rent - (0.10 * salary));

  // Condition 3: 50% of salary (metro) or 40% (non-metro)
  const percentFactor = isMetro === 'yes' ? 0.50 : 0.40;
  const cond3 = salary * percentFactor;

  // Exemption is minimum of the three
  const exemptedHra = Math.min(cond1, cond2, cond3);
  const taxableHra = Math.max(0, hra - exemptedHra);

  return {
    exemptedHra,
    taxableHra
  };
};

// 42. EPF Calculator
export const calculateEPF = (inputs) => {
  const basicSalary = parseNum(inputs.monthlySalary);
  const annualInterest = parseNum(inputs.interestRate);
  const tenure = parseNum(inputs.tenure);
  const salaryGrowth = parseNum(inputs.salaryGrowth);

  let currentSalary = basicSalary;
  let epfBalance = 0;
  let totalEmployeeShare = 0;
  let totalEmployerShare = 0;
  let totalInterest = 0;

  const monthlyInterestRate = (annualInterest / 100) / 12;
  const schedule = [];

  for (let y = 1; y <= tenure; y++) {
    let employeeYearly = 0;
    let employerYearly = 0;
    let interestYearly = 0;

    for (let m = 1; m <= 12; m++) {
      // 12% employee contribution
      const employeeContribution = currentSalary * 0.12;
      // Employer shares 3.67% to EPF (the rest 8.33% goes to EPS pension which is separate)
      const employerContribution = currentSalary * 0.0367;

      const monthlyContribution = employeeContribution + employerContribution;

      employeeYearly += employeeContribution;
      employerYearly += employerContribution;

      // Add to corpus and calculate monthly interest
      epfBalance += monthlyContribution;
      const monthlyInterest = epfBalance * monthlyInterestRate;
      interestYearly += monthlyInterest;
      epfBalance += monthlyInterest;
    }

    totalEmployeeShare += employeeYearly;
    totalEmployerShare += employerYearly;
    totalInterest += interestYearly;

    schedule.push({
      period: `Year ${y}`,
      openingBalance: epfBalance - (employeeYearly + employerYearly + interestYearly),
      principal: employeeYearly + employerYearly,
      interest: interestYearly,
      closingBalance: epfBalance
    });

    // Salary increment at the end of the year
    currentSalary = currentSalary * (1 + (salaryGrowth / 100));
  }

  return {
    totalAccumulation: epfBalance,
    employeeShare: totalEmployeeShare,
    employerShare: totalEmployerShare,
    totalInterest: totalInterest,
    principalAmount: totalEmployeeShare + totalEmployerShare, // For the donut chart
    schedule
  };
};

// 43. Prepayment Calculator
export const calculatePrepayment = (inputs) => {
  const P = parseNum(inputs.loanAmount);
  const annualRate = parseNum(inputs.interestRate);
  const tenure = parseNum(inputs.tenure);
  const prepayAmt = parseNum(inputs.prepaymentAmount);
  const prepayType = inputs.prepaymentType || 'once';
  const prepayMonth = parseNum(inputs.prepaymentMonth, 12);

  const n = tenure * 12;
  const r = annualRate / 12 / 100;

  let emi = 0;
  if (P > 0 && n > 0 && r > 0) {
    emi = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  } else if (P > 0 && n > 0) {
    emi = P / n;
  }

  // Calculate schedule WITHOUT prepayment
  let balanceNoPrep = P;
  let totalInterestNoPrep = 0;
  for (let i = 1; i <= n; i++) {
    const interest = balanceNoPrep * r;
    const principal = emi - interest;
    totalInterestNoPrep += interest;
    balanceNoPrep = Math.max(0, balanceNoPrep - principal);
  }

  // Calculate schedule WITH prepayment
  let balanceWithPrep = P;
  let totalInterestWithPrep = 0;
  let monthsWithPrep = 0;

  for (let i = 1; i <= n; i++) {
    if (balanceWithPrep <= 0) break;

    const interest = balanceWithPrep * r;
    let principal = emi - interest;

    // Apply prepayment
    let extra = 0;
    if (prepayType === 'once' && i === prepayMonth) {
      extra = prepayAmt;
    } else if (prepayType === 'monthly') {
      extra = prepayAmt;
    } else if (prepayType === 'annual' && i % 12 === 0) {
      extra = prepayAmt;
    }

    const totalPaidTowardsPrincipal = principal + extra;
    totalInterestWithPrep += interest;
    balanceWithPrep = Math.max(0, balanceWithPrep - totalPaidTowardsPrincipal);
    monthsWithPrep = i;
  }

  const interestSaved = Math.max(0, totalInterestNoPrep - totalInterestWithPrep);
  const monthsSaved = n - monthsWithPrep;

  return {
    monthlyEmi: emi,
    totalInterestWithoutPrepayment: totalInterestNoPrep,
    totalInterestWithPrepayment: totalInterestWithPrep,
    interestSaved,
    originalTenureMonths: n,
    newTenureMonths: monthsWithPrep,
    monthsSaved,
    principalAmount: P
  };
};
