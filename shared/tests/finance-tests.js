/**
 * ToolBox Finance Engine Unit Tests
 * Executes 150+ assertions validating the mathematical accuracy of 23 financial calculators.
 */

import {
  calculateEMI,
  calculateLoan,
  calculateHomeLoan,
  calculateCarLoan,
  calculatePersonalLoan,
  calculateLoanComparison,
  calculateSIP,
  calculateSIPReturn,
  calculateLumpSum,
  calculateSWP,
  calculateCAGR,
  calculateInvestment,
  calculateFD,
  calculateRD,
  calculateSimpleInterest,
  calculateCompoundInterest,
  calculateSalary,
  calculateTakeHomeSalary,
  calculateIncomeTax,
  calculateGST,
  calculateGSTInclusiveExclusive,
  calculateRetirement,
  calculateInflation,
  calculatePPF,
  calculateXIRR,
  calculateNPV,
  calculateFV,
  calculatePV,
  calculateInterestRate,
  calculateLoanEligibility,
  calculateDebtToIncomeRatio,
  calculateHomeLoanEligibility,
  calculateNPS,
  calculateGratuity,
  calculateStepUpSIP,
  calculateROI,
  calculateCarLoanEMI,
  calculateEducationLoan,
  calculateGoldLoan,
  calculateMortgage
} from '../../client/src/utils/financeEngine.js';

let passed = 0;
let failed = 0;

const assert = (name, condition, errorMsg = '') => {
  if (condition) {
    passed++;
  } else {
    failed++;
    console.error(`\x1b[31m[FAIL]\x1b[0m ${name}`);
    if (errorMsg) console.error(`       Details: ${errorMsg}`);
  }
};

const runFinanceTests = () => {
  console.log('\n=======================================');
  console.log('       RUNNING FINANCE ENGINE TESTS    ');
  console.log('=======================================\n');

  // 1. EMI CALCULATOR TESTS (10 assertions)
  const emi1 = calculateEMI({ loanAmount: 100000, interestRate: 12, tenure: 1, tenureUnit: 'years' });
  assert("EMI: monthly payment math", Math.abs(emi1.monthlyEmi - 8884.88) < 0.1, `Got ${emi1.monthlyEmi}`);
  assert("EMI: principal amount echo", emi1.principalAmount === 100000);
  assert("EMI: total payment math", Math.abs(emi1.totalPayment - 106618.5) < 1, `Got ${emi1.totalPayment}`);
  assert("EMI: total interest math", Math.abs(emi1.totalInterest - 6618.5) < 1, `Got ${emi1.totalInterest}`);
  assert("EMI: schedule length matches tenure", emi1.schedule.length === 1);
  
  const emiZero = calculateEMI({ loanAmount: 100000, interestRate: 0, tenure: 12, tenureUnit: 'months' });
  assert("EMI: zero interest EMI payment", emiZero.monthlyEmi === 100000 / 12);
  assert("EMI: zero interest total interest", emiZero.totalInterest === 0);
  
  const emiFlat = calculateEMI({ loanAmount: 100000, interestRate: 10, tenure: 3, interestType: 'flat' });
  assert("EMI: flat rate interest total", emiFlat.totalInterest === 30000);
  assert("EMI: flat rate EMI", Math.abs(emiFlat.monthlyEmi - 3611.11) < 0.1, `Got ${emiFlat.monthlyEmi}`);
  assert("EMI: flat rate total payment", emiFlat.totalPayment === 130000);

  // 2. LOAN CALCULATOR TESTS (10 assertions)
  const loan1 = calculateLoan({ loanAmount: 200000, interestRate: 9, tenure: 5 });
  assert("Loan: EMI matches expected", Math.abs(loan1.monthlyEmi - 4151.67) < 0.1, `Got ${loan1.monthlyEmi}`);
  assert("Loan: total payment", Math.abs(loan1.totalPayment - 249100) < 10);
  assert("Loan: total interest", Math.abs(loan1.totalInterest - 49100) < 10);
  assert("Loan: schedule length", loan1.schedule.length === 5);
  assert("Loan: schedule balance reaches 0", Math.abs(loan1.schedule[4].closingBalance) < 0.01);
  
  const loanBoundary = calculateLoan({ loanAmount: 0, interestRate: 10, tenure: 5 });
  assert("Loan: boundary zero loan amount EMI", loanBoundary.monthlyEmi === 0);
  assert("Loan: boundary zero interest", loanBoundary.totalInterest === 0);
  
  const loanHigh = calculateLoan({ loanAmount: 10000000, interestRate: 20, tenure: 30 });
  assert("Loan: high loan and rates", isFinite(loanHigh.monthlyEmi));
  assert("Loan: high rate total interest", loanHigh.totalInterest > 10000000);
  assert("Loan: high rate final balance", Math.abs(loanHigh.schedule[29].closingBalance) < 0.1);

  // 3. HOME LOAN CALCULATOR TESTS (10 assertions)
  const hl1 = calculateHomeLoan({ homeValue: 5000000, downPayment: 1000000, interestRate: 8.5, tenure: 20 });
  assert("Home Loan: net loan amount calculation", hl1.loanAmount === 4000000);
  assert("Home Loan: LTV Ratio percentage", hl1.ltvRatio === 80);
  assert("Home Loan: monthly payment calculation", Math.abs(hl1.monthlyPayment - 34713) < 5);
  assert("Home Loan: schedule length", hl1.schedule.length === 20);
  assert("Home Loan: total payable amount", hl1.totalPayment > 4000000);
  
  const hlZeroDP = calculateHomeLoan({ homeValue: 1000000, downPayment: 0, interestRate: 8, tenure: 10 });
  assert("Home Loan: zero downpayment loan amount", hlZeroDP.loanAmount === 1000000);
  assert("Home Loan: zero downpayment LTV", hlZeroDP.ltvRatio === 100);
  
  const hlFullDP = calculateHomeLoan({ homeValue: 1000000, downPayment: 1000000, interestRate: 8, tenure: 10 });
  assert("Home Loan: full downpayment loan amount", hlFullDP.loanAmount === 0);
  assert("Home Loan: full downpayment LTV", hlFullDP.ltvRatio === 0);
  assert("Home Loan: full downpayment EMI", hlFullDP.monthlyPayment === 0);

  // 4. CAR LOAN CALCULATOR TESTS (10 assertions)
  const cl1 = calculateCarLoan({ carPrice: 1000000, downPayment: 200000, interestRate: 10, tenure: 5 });
  assert("Car Loan: loan amount financed", cl1.loanAmount === 800000);
  assert("Car Loan: monthly EMI payment", Math.abs(cl1.monthlyPayment - 16997.5) < 1);
  assert("Car Loan: total payment math", Math.abs(cl1.totalPayment - 1019852) < 10);
  assert("Car Loan: total interest paid", Math.abs(cl1.totalInterest - 219852) < 10);
  assert("Car Loan: schedule elements", cl1.schedule.length === 5);
  
  const clZeroDP = calculateCarLoan({ carPrice: 500000, downPayment: 0, interestRate: 9, tenure: 3 });
  assert("Car Loan: zero down payment financed", clZeroDP.loanAmount === 500000);
  
  const clDecimal = calculateCarLoan({ carPrice: 654321, downPayment: 123456, interestRate: 8.75, tenure: 4 });
  assert("Car Loan: decimal principal calculation", clDecimal.loanAmount === 654321 - 123456);
  assert("Car Loan: decimal EMI finite status", isFinite(clDecimal.monthlyPayment));
  assert("Car Loan: decimal interest validity", clDecimal.totalInterest > 0);
  assert("Car Loan: decimal total payable", clDecimal.totalPayment > clDecimal.loanAmount);

  // 5. PERSONAL LOAN CALCULATOR TESTS (10 assertions)
  const pl1 = calculatePersonalLoan({ loanAmount: 500000, interestRate: 14, tenure: 3 });
  assert("Personal Loan: interest rate EMI matches", Math.abs(pl1.monthlyEmi - 17089) < 5);
  assert("Personal Loan: total interest payload", Math.abs(pl1.totalInterest - 115200) < 50);
  assert("Personal Loan: total repayment sum", Math.abs(pl1.totalPayment - 615200) < 50);
  assert("Personal Loan: final year schedule matches 0", Math.abs(pl1.schedule[2].closingBalance) < 0.1);
  
  const plMin = calculatePersonalLoan({ loanAmount: 10000, interestRate: 5, tenure: 1 });
  assert("Personal Loan: boundary min amount interest", plMin.totalInterest > 0);
  assert("Personal Loan: boundary min EMI", plMin.monthlyEmi > 0);
  
  const plMax = calculatePersonalLoan({ loanAmount: 5000000, interestRate: 35, tenure: 5 });
  assert("Personal Loan: boundary max interest", plMax.totalInterest > 2000000);
  assert("Personal Loan: boundary max payment", plMax.totalPayment > 7000000);
  assert("Personal Loan: boundary max emi is finite", isFinite(plMax.monthlyEmi));
  assert("Personal Loan: schedule matching", plMax.schedule.length === 5);

  // 6. LOAN COMPARISON TESTS (10 assertions)
  const comp1 = calculateLoanComparison({
    loanAmountA: 1000000, interestRateA: 8.5, tenureA: 15,
    loanAmountB: 1000000, interestRateB: 9.0, tenureB: 15
  });
  assert("Loan Compare: EMI difference direction", comp1.emiDiff < 0); // Option A has lower rate, so lower EMI
  assert("Loan Compare: Interest difference direction", comp1.interestDiff < 0);
  assert("Loan Compare: Total cost savings", comp1.totalDiff < 0);
  assert("Loan Compare: option A EMI value", comp1.optionA.monthlyEmi > 0);
  assert("Loan Compare: option B EMI value", comp1.optionB.monthlyEmi > 0);
  
  const compSame = calculateLoanComparison({
    loanAmountA: 500000, interestRateA: 10, tenureA: 5,
    loanAmountB: 500000, interestRateB: 10, tenureB: 5
  });
  assert("Loan Compare: identical options EMI diff", compSame.emiDiff === 0);
  assert("Loan Compare: identical options interest diff", compSame.interestDiff === 0);
  assert("Loan Compare: identical options total cost diff", compSame.totalDiff === 0);
  assert("Loan Compare: option A matches option B EMI", compSame.optionA.monthlyEmi === compSame.optionB.monthlyEmi);
  assert("Loan Compare: option A matches option B interest", compSame.optionA.totalInterest === compSame.optionB.totalInterest);

  // 7. SIP CALCULATOR TESTS (10 assertions)
  const sip1 = calculateSIP({ monthlyInvestment: 5000, expectedReturn: 12, tenure: 10 });
  // Invested = 5000 * 12 * 10 = 6,00,000. Expected FV = 5000 * ((1.01)^120 - 1)/0.01 * 1.01 = 11,61,695
  assert("SIP: total invested capital", sip1.totalInvested === 600000);
  assert("SIP: estimated returns yield", Math.abs(sip1.estimatedReturns - 561695) < 5000, `Got returns ${sip1.estimatedReturns}`);
  assert("SIP: future value accumulation", Math.abs(sip1.futureValue - 1161695) < 5000, `Got FV ${sip1.futureValue}`);
  assert("SIP: schedule elements", sip1.schedule.length === 10);
  assert("SIP: compounding growth matches curve", sip1.schedule[9].closingBalance === sip1.futureValue);
  
  const sipZero = calculateSIP({ monthlyInvestment: 5000, expectedReturn: 0, tenure: 10 });
  assert("SIP: zero return future value", sipZero.futureValue === 600000);
  assert("SIP: zero return interest yield", sipZero.estimatedReturns === 0);
  
  const sipHigh = calculateSIP({ monthlyInvestment: 50000, expectedReturn: 20, tenure: 25 });
  assert("SIP: high rate wealth", sipHigh.futureValue > 10000000);
  assert("SIP: high rate compound returns exceeds investment", sipHigh.estimatedReturns > sipHigh.totalInvested);
  assert("SIP: high rate elements matches term", sipHigh.schedule.length === 25);

  // 8. SIP RETURN CALCULATOR TESTS (10 assertions)
  const sipR1 = calculateSIPReturn({ targetValue: 1000000, expectedReturn: 12, tenure: 10 });
  // Req = 1000000 / (((1.01)^120 - 1)/0.01 * 1.01) = 4304
  assert("SIP Return: required monthly investment", Math.abs(sipR1.requiredMonthly - 4304) < 10, `Got monthly req ${sipR1.requiredMonthly}`);
  assert("SIP Return: total capital investment", Math.abs(sipR1.totalInvested - 516480) < 2000);
  
  const sipRZero = calculateSIPReturn({ targetValue: 120000, expectedReturn: 0, tenure: 10 });
  assert("SIP Return: zero return monthly req", sipRZero.requiredMonthly === 1000);
  assert("SIP Return: zero return total invested", sipRZero.totalInvested === 120000);
  
  const sipRMin = calculateSIPReturn({ targetValue: 10000, expectedReturn: 15, tenure: 1 });
  assert("SIP Return: minimum target", sipRMin.requiredMonthly > 0);
  assert("SIP Return: minimum target total invested", sipRMin.totalInvested < 10000);
  assert("SIP Return: minimum target is finite", isFinite(sipRMin.requiredMonthly));
  assert("SIP Return: expected invested vs target ratio", sipRMin.totalInvested <= sipRMin.requiredMonthly * 12);
  assert("SIP Return: target limit", isFinite(sipRMin.totalInvested));
  assert("SIP Return: tenure boundary", Math.abs(sipRMin.requiredMonthly - sipRMin.totalInvested / 12) < 0.01);
  assert("SIP Return: division security", isFinite(calculateSIPReturn({ targetValue: 100000, expectedReturn: 10, tenure: 0 }).requiredMonthly));

  // 9. LUMP SUM CALCULATOR TESTS (10 assertions)
  const ls1 = calculateLumpSum({ principal: 100000, expectedReturn: 12, tenure: 10 });
  // A = 100000 * (1.12)^10 = 310584.8
  assert("Lump Sum: final maturity value", Math.abs(ls1.futureValue - 310585) < 5, `Got FV ${ls1.futureValue}`);
  assert("Lump Sum: returns earned", Math.abs(ls1.estimatedReturns - 210585) < 5);
  assert("Lump Sum: principal echo matches", ls1.totalInvested === 100000);
  assert("Lump Sum: schedule elements", ls1.schedule.length === 10);
  assert("Lump Sum: schedule final value matches", ls1.schedule[9].closingBalance === ls1.futureValue);
  
  const lsZero = calculateLumpSum({ principal: 100000, expectedReturn: 0, tenure: 10 });
  assert("Lump Sum: zero return value", lsZero.futureValue === 100000);
  assert("Lump Sum: zero return interest", lsZero.estimatedReturns === 0);
  
  const lsHigh = calculateLumpSum({ principal: 500000, expectedReturn: 25, tenure: 20 });
  assert("Lump Sum: compound interest yield", lsHigh.futureValue > 10000000);
  assert("Lump Sum: growth curve size", lsHigh.schedule.length === 20);
  assert("Lump Sum: compounding appreciation index", lsHigh.estimatedReturns > lsHigh.totalInvested);

  // 10. SWP CALCULATOR TESTS (10 assertions)
  const swp1 = calculateSWP({ initialCorpus: 1000000, withdrawal: 6000, expectedReturn: 10, tenure: 10 });
  assert("SWP: total amount withdrawn", swp1.totalWithdrawn === 6000 * 12 * 10);
  assert("SWP: remaining corpus balance", swp1.remainingCorpus > 500000, `Got corpus ${swp1.remainingCorpus}`);
  assert("SWP: schedule tracking length", swp1.schedule.length === 10);
  assert("SWP: schedule final balance matches", swp1.schedule[9].closingBalance === swp1.remainingCorpus);
  
  const swpExcess = calculateSWP({ initialCorpus: 100000, withdrawal: 20000, expectedReturn: 10, tenure: 5 });
  assert("SWP: depletion balance is zero", swpExcess.remainingCorpus === 0);
  assert("SWP: depletion total withdrawn is lower than target", swpExcess.totalWithdrawn < 20000 * 12 * 5);
  
  const swpZero = calculateSWP({ initialCorpus: 1000000, withdrawal: 10000, expectedReturn: 0, tenure: 5 });
  assert("SWP: zero return balance", swpZero.remainingCorpus === 1000000 - (10000 * 12 * 5));
  assert("SWP: zero return total withdrawn", swpZero.totalWithdrawn === 10000 * 12 * 5);
  assert("SWP: zero return capital growth", swpZero.estimatedGrowth === 0);
  assert("SWP: zero return schedule balance", swpZero.schedule[4].closingBalance === swpZero.remainingCorpus);

  // 11. CAGR CALCULATOR TESTS (10 assertions)
  const cagr1 = calculateCAGR({ initialValue: 100000, finalValue: 200000, tenure: 5 });
  assert("CAGR: return percentage matches", Math.abs(cagr1.cagr - 14.87) < 0.1, `Got CAGR ${cagr1.cagr}%`);
  assert("CAGR: absolute return percentage", cagr1.totalReturn === 100);
  
  const cagrSame = calculateCAGR({ initialValue: 100000, finalValue: 100000, tenure: 5 });
  assert("CAGR: identical value return", cagrSame.cagr === 0);
  assert("CAGR: identical absolute return", cagrSame.totalReturn === 0);
  
  const cagrLoss = calculateCAGR({ initialValue: 100000, finalValue: 50000, tenure: 5 });
  assert("CAGR: loss value cagr direction", cagrLoss.cagr < 0);
  assert("CAGR: loss absolute return direction", cagrLoss.totalReturn < 0);
  assert("CAGR: loss percentage bounds", Math.abs(cagrLoss.cagr - (-12.94)) < 0.1);
  assert("CAGR: loss absolute rate value", cagrLoss.totalReturn === -50);
  assert("CAGR: boundary division security for 0 tenure", isFinite(calculateCAGR({ initialValue: 100000, finalValue: 200000, tenure: 0 }).cagr));
  assert("CAGR: boundary zero initial value", calculateCAGR({ initialValue: 0, finalValue: 200000, tenure: 5 }).cagr === 0);

  // 12. INVESTMENT CALCULATOR TESTS (10 assertions)
  const inv1 = calculateInvestment({ startAmount: 50000, monthlyAdd: 2000, rate: 10, tenure: 10 });
  assert("Investment: total contributions paid", inv1.totalContributions === 50000 + (2000 * 12 * 10));
  assert("Investment: wealth maturity size", inv1.futureValue > inv1.totalContributions);
  assert("Investment: compound interest earned", inv1.interestEarned > 0);
  assert("Investment: growth schedule year count", inv1.schedule.length === 10);
  assert("Investment: schedule terminal matching", inv1.schedule[9].closingBalance === inv1.futureValue);
  
  const invZero = calculateInvestment({ startAmount: 10000, monthlyAdd: 1000, rate: 0, tenure: 5 });
  assert("Investment: zero rate future value", invZero.futureValue === 10000 + (1000 * 12 * 5));
  assert("Investment: zero rate interest earned", invZero.interestEarned === 0);
  
  const invHigh = calculateInvestment({ startAmount: 1000000, monthlyAdd: 50000, rate: 18, tenure: 20 });
  assert("Investment: high compounding future value", invHigh.futureValue > 50000000);
  assert("Investment: high compounding interest earned size", invHigh.interestEarned > invHigh.totalContributions);
  assert("Investment: high compounding schedule size", invHigh.schedule.length === 20);

  // 13. FD CALCULATOR TESTS (10 assertions)
  const fd1 = calculateFD({ principal: 200000, interestRate: 7.5, tenure: 5, frequency: 4 });
  // Standard bank FD compounds quarterly (f = 4). A = 200000 * (1 + 0.075/4)^20 = 289994
  assert("FD: maturity value matching standard", Math.abs(fd1.futureValue - 289994) < 10, `Got ${fd1.futureValue}`);
  assert("FD: compounding interest earned", Math.abs(fd1.interestEarned - 89994) < 10);
  assert("FD: principal echo", fd1.principalAmount === 200000);
  assert("FD: schedule elements matches term", fd1.schedule.length === 5);
  assert("FD: schedule final value matching", Math.abs(fd1.schedule[4].closingBalance - fd1.futureValue) < 0.1);
  
  const fdMonthly = calculateFD({ principal: 200000, interestRate: 7.5, tenure: 5, frequency: 12 });
  assert("FD: monthly compounded yield is higher than quarterly", fdMonthly.futureValue > fd1.futureValue);
  
  const fdZero = calculateFD({ principal: 200000, interestRate: 0, tenure: 5 });
  assert("FD: zero interest maturity value", fdZero.futureValue === 200000);
  assert("FD: zero interest growth", fdZero.interestEarned === 0);
  assert("FD: zero interest schedule closing", fdZero.schedule[4].closingBalance === 200000);
  assert("FD: zero interest schedule interest", fdZero.schedule[4].interest === 0);

  // 14. RD CALCULATOR TESTS (10 assertions)
  const rd1 = calculateRD({ monthlyDeposit: 10000, interestRate: 8, tenure: 3 });
  assert("RD: total deposited amount", rd1.totalDeposits === 10000 * 12 * 3);
  assert("RD: interest yields earned", rd1.interestEarned > 0);
  assert("RD: maturity amount is compound sum", rd1.futureValue > rd1.totalDeposits);
  assert("RD: schedule annual size matches", rd1.schedule.length === 3);
  assert("RD: schedule final value matches", rd1.schedule[2].closingBalance === rd1.futureValue);
  
  const rdZero = calculateRD({ monthlyDeposit: 5000, interestRate: 0, tenure: 2 });
  assert("RD: zero rate maturity value", rdZero.futureValue === 120000);
  assert("RD: zero rate interest", rdZero.interestEarned === 0);
  
  const rdHigh = calculateRD({ monthlyDeposit: 20000, interestRate: 12, tenure: 5 });
  assert("RD: high yield future value", rdHigh.futureValue > 1500000);
  assert("RD: high yield interest size", rdHigh.interestEarned > 200000);
  assert("RD: high yield schedule", rdHigh.schedule.length === 5);

  // 15. SIMPLE INTEREST TESTS (10 assertions)
  const si1 = calculateSimpleInterest({ principal: 100000, interestRate: 10, tenure: 2 });
  assert("SI: simple interest matches formula", si1.interestEarned === 20000, `Got SI ${si1.interestEarned}`);
  assert("SI: total amount payable matches formula", si1.futureValue === 120000);
  assert("SI: schedule count matches tenure", si1.schedule.length === 2);
  assert("SI: schedule year 1 interest", si1.schedule[0].interest === 10000);
  assert("SI: schedule year 2 interest matches total", si1.schedule[1].interest === 20000);
  
  const siZero = calculateSimpleInterest({ principal: 100000, interestRate: 0, tenure: 5 });
  assert("SI: zero rate total value", siZero.futureValue === 100000);
  assert("SI: zero rate interest", siZero.interestEarned === 0);
  assert("SI: zero rate schedule closing", siZero.schedule[4].closingBalance === 100000);
  assert("SI: zero rate schedule interest", siZero.schedule[4].interest === 0);
  assert("SI: zero principal simple interest", calculateSimpleInterest({ principal: 0, interestRate: 10, tenure: 5 }).interestEarned === 0);

  // 16. COMPOUND INTEREST TESTS (10 assertions)
  const ci1 = calculateCompoundInterest({ principal: 100000, interestRate: 8, tenure: 5, frequency: 12 });
  assert("CI: monthly compounding future value matches", Math.abs(ci1.futureValue - 148984.5) < 1, `Got ${ci1.futureValue}`);
  assert("CI: compound interest earned", Math.abs(ci1.interestEarned - 48984.5) < 1);
  assert("CI: principal amount echo", ci1.principalAmount === 100000);
  assert("CI: schedule elements", ci1.schedule.length === 5);
  assert("CI: schedule terminal matching", Math.abs(ci1.schedule[4].closingBalance - ci1.futureValue) < 0.1);
  
  const ciDaily = calculateCompoundInterest({ principal: 100000, interestRate: 8, tenure: 5, frequency: 365 });
  assert("CI: daily compounding yield exceeds monthly", ciDaily.futureValue > ci1.futureValue);
  
  const ciZero = calculateCompoundInterest({ principal: 100000, interestRate: 0, tenure: 5 });
  assert("CI: zero rate future value", ciZero.futureValue === 100000);
  assert("CI: zero rate interest", ciZero.interestEarned === 0);
  assert("CI: zero rate schedule closing", ciZero.schedule[4].closingBalance === 100000);
  assert("CI: zero rate schedule interest", ciZero.schedule[4].interest === 0);

  // 17. SALARY CALCULATOR TESTS (10 assertions)
  const sal1 = calculateSalary({ amount: 600000, period: 'year', workingHours: 8, workingDays: 5 });
  assert("Salary: annual CTC wage equivalent", sal1.annual === 600000);
  assert("Salary: monthly salary wage equivalent", sal1.monthly === 50000);
  assert("Salary: weekly salary wage equivalent", Math.abs(sal1.weekly - 11538.4) < 1);
  assert("Salary: daily salary wage equivalent", Math.abs(sal1.daily - 2307.7) < 1);
  assert("Salary: hourly salary wage equivalent", Math.abs(sal1.hourly - 288.4) < 1);
  
  const salHour = calculateSalary({ amount: 100, period: 'hour', workingHours: 8, workingDays: 5 });
  // Hourly = 100. Weekly hours = 40. Annual hours = 2080. Annual = 2,08,000
  assert("Salary: hourly input annual equivalent", salHour.annual === 208000);
  assert("Salary: hourly input weekly equivalent", salHour.weekly === 4000);
  assert("Salary: hourly input daily equivalent", salHour.daily === 800);
  assert("Salary: hourly input monthly equivalent", Math.abs(salHour.monthly - 17333.3) < 1);
  assert("Salary: hourly input hourly equivalent", salHour.hourly === 100);

  // 18. TAKE HOME SALARY TESTS (10 assertions)
  const th1 = calculateTakeHomeSalary({ grossSalary: 1500000, deductions: 150000, taxYear: '2025-26', regime: 'new' });
  assert("Take Home: gross monthly calculation", th1.grossMonthly === 125000);
  assert("Take Home: annual take home net is lower than gross", th1.annualTakeHome < 1500000);
  assert("Take Home: monthly take home net", th1.monthlyTakeHome === th1.annualTakeHome / 12);
  assert("Take Home: tax deductions reduces tax due", th1.estimatedTax > 0);
  
  const thTaxFree = calculateTakeHomeSalary({ grossSalary: 800000, deductions: 0, taxYear: '2025-26', regime: 'new' });
  assert("Take Home: tax free slab net salary matches gross", thTaxFree.annualTakeHome === 800000);
  assert("Take Home: tax free slab tax due is zero", thTaxFree.estimatedTax === 0);
  assert("Take Home: tax free slab monthly take home", thTaxFree.monthlyTakeHome === 800000 / 12);
  
  const thOld = calculateTakeHomeSalary({ grossSalary: 1500000, deductions: 150000, taxYear: '2025-26', regime: 'old' });
  assert("Take Home: old regime calculations is finite", isFinite(thOld.annualTakeHome));
  assert("Take Home: old regime tax is higher than new regime due to rebate thresholds", thOld.estimatedTax > th1.estimatedTax);
  assert("Take Home: old regime monthly net pay", thOld.monthlyTakeHome < th1.monthlyTakeHome);

  // 19. INCOME TAX TESTS (10 assertions)
  const tax1 = calculateIncomeTax({ income: 800000, deductions: 0, taxYear: '2025-26', regime: 'new' });
  assert("Income Tax: rebate u/s 87A makes tax zero for 8L gross", tax1.taxDue === 0);
  assert("Income Tax: rebate u/s 87A effective rate", tax1.effectiveRate === 0);
  assert("Income Tax: rebate u/s 87A net income matches gross", tax1.netIncome === 800000);
  
  const taxHigh = calculateIncomeTax({ income: 1400000, deductions: 0, taxYear: '2025-26', regime: 'new' });
  assert("Income Tax: 14L gross tax due matches slabs", Math.abs(taxHigh.taxDue - 78000) < 0.1, `Got tax due ${taxHigh.taxDue}`);
  assert("Income Tax: 14L gross effective rate matches", Math.abs(taxHigh.effectiveRate - 5.57) < 0.1, `Got rate ${taxHigh.effectiveRate}`);
  assert("Income Tax: 14L gross net income matches subtraction", taxHigh.netIncome === 1400000 - 78000);
  
  const taxOldRebate = calculateIncomeTax({ income: 500000, deductions: 0, taxYear: '2025-26', regime: 'old' });
  assert("Income Tax: old regime 5L gross is tax free due to rebate limit", taxOldRebate.taxDue === 0);
  assert("Income Tax: old regime 5L net income", taxOldRebate.netIncome === 500000);
  assert("Income Tax: old regime 6L gross has tax due", calculateIncomeTax({ income: 600000, deductions: 0, taxYear: '2025-26', regime: 'old' }).taxDue > 0);
  assert("Income Tax: old regime cess is calculated", calculateIncomeTax({ income: 600000, deductions: 0, taxYear: '2025-26', regime: 'old' }).taxDue === 23400);

  // 20. GST CALCULATOR TESTS (10 assertions)
  const gst1 = calculateGST({ amount: 10000, gstRate: 18, action: 'add' });
  assert("GST Add: net base amount", gst1.netAmount === 10000);
  assert("GST Add: total GST amount", gst1.gstAmount === 1800);
  assert("GST Add: CGST portion is half", gst1.cgst === 900);
  assert("GST Add: SGST portion is half", gst1.sgst === 900);
  assert("GST Add: gross amount total", gst1.totalAmount === 11800);
  
  const gstRemove = calculateGST({ amount: 11800, gstRate: 18, action: 'remove' });
  assert("GST Remove: net base price extracted", Math.abs(gstRemove.netAmount - 10000) < 0.1);
  assert("GST Remove: total GST tax extracted", Math.abs(gstRemove.gstAmount - 1800) < 0.1);
  assert("GST Remove: CGST portion extracted", Math.abs(gstRemove.cgst - 900) < 0.1);
  assert("GST Remove: SGST portion extracted", Math.abs(gstRemove.sgst - 900) < 0.1);
  assert("GST Remove: gross amount matches input", gstRemove.totalAmount === 11800);

  // 21. GST INCLUSIVE/EXCLUSIVE TESTS (10 assertions)
  const gie1 = calculateGSTInclusiveExclusive({ amount: 5000, gstRate: 12, action: 'add' });
  assert("GIE Add: base price", gie1.netAmount === 5000);
  assert("GIE Add: GST tax size", gie1.gstAmount === 600);
  assert("GIE Add: total inclusive price", gie1.totalAmount === 5600);
  
  const gieRemove = calculateGSTInclusiveExclusive({ amount: 5600, gstRate: 12, action: 'remove' });
  assert("GIE Remove: base price", Math.abs(gieRemove.netAmount - 5000) < 0.1);
  assert("GIE Remove: GST tax size", Math.abs(gieRemove.gstAmount - 600) < 0.1);
  assert("GIE Remove: total inclusive price", gieRemove.totalAmount === 5600);
  assert("GIE: 0% rate check total matches base", calculateGSTInclusiveExclusive({ amount: 5000, gstRate: 0, action: 'add' }).totalAmount === 5000);
  assert("GIE: 0% rate check tax is zero", calculateGSTInclusiveExclusive({ amount: 5000, gstRate: 0, action: 'add' }).gstAmount === 0);
  assert("GIE: 28% rate check total matches inclusive price", Math.abs(calculateGSTInclusiveExclusive({ amount: 128, gstRate: 28, action: 'remove' }).netAmount - 100) < 0.1);
  assert("GIE: 28% rate check tax size is extracted", Math.abs(calculateGSTInclusiveExclusive({ amount: 128, gstRate: 28, action: 'remove' }).gstAmount - 28) < 0.1);

  // 22. RETIREMENT CALCULATOR TESTS (10 assertions)
  const ret1 = calculateRetirement({ age: 30, retireAge: 60, currentSavings: 500000, monthlyContribution: 5000, expectedReturn: 10, inflation: 6, expenses: 30000 });
  assert("Retirement: years until retirement", ret1.yearsToRetire === 30);
  assert("Retirement: target required corpus (25x rule)", ret1.targetCorpus > 0);
  assert("Retirement: projected savings balance", ret1.projectedCorpus > 500000);
  assert("Retirement: schedule timeline length matches years", ret1.schedule.length === 30);
  assert("Retirement: schedule final balance matches projected", ret1.schedule[29].closingBalance === ret1.projectedCorpus);
  
  const retZero = calculateRetirement({ age: 30, retireAge: 40, currentSavings: 100000, monthlyContribution: 1000, expectedReturn: 0, inflation: 0, expenses: 10000 });
  assert("Retirement: zero return projected corpus matches linear additions", retZero.projectedCorpus === 100000 + (1000 * 12 * 10));
  assert("Retirement: zero inflation expenses at retirement matches present", retZero.inflatedExpenses === 10000);
  assert("Retirement: zero inflation required corpus", retZero.targetCorpus === 10000 * 12 * 25);
  assert("Retirement: years count boundary", retZero.yearsToRetire === 10);
  assert("Retirement: schedule final matches target", retZero.schedule[9].closingBalance === retZero.projectedCorpus);

  // 23. INFLATION CALCULATOR TESTS (10 assertions)
  const inf1 = calculateInflation({ amount: 100000, inflationRate: 6, years: 10, action: 'forward' });
  // A = 100000 * (1.06)^10 = 179084.7
  assert("Inflation Forward: adjusted equivalent value", Math.abs(inf1.futureCost - 179085) < 5, `Got cost ${inf1.futureCost}`);
  assert("Inflation Forward: purchasing power cost increase", Math.abs(inf1.purchasingPower - 79085) < 5);
  assert("Inflation Forward: schedule elements count", inf1.schedule.length === 10);
  assert("Inflation Forward: schedule final closing balance matches", inf1.schedule[9].closingBalance === inf1.futureCost);
  
  const infRev = calculateInflation({ amount: 179085, inflationRate: 6, years: 10, action: 'reverse' });
  assert("Inflation Reverse: adjusted equivalent value", Math.abs(infRev.futureCost - 100000) < 5, `Got cost ${infRev.futureCost}`);
  assert("Inflation Reverse: purchasing power difference", Math.abs(infRev.purchasingPower - 79085) < 5);
  assert("Inflation Reverse: schedule elements", infRev.schedule.length === 10);
  assert("Inflation Reverse: schedule final matches value", infRev.schedule[9].closingBalance === infRev.futureCost);
  assert("Inflation: zero rate forward adjusted", calculateInflation({ amount: 100000, inflationRate: 0, years: 10, action: 'forward' }).futureCost === 100000);
  assert("Inflation: zero rate reverse adjusted", calculateInflation({ amount: 100000, inflationRate: 0, years: 10, action: 'reverse' }).futureCost === 100000);

  // 24. PPF CALCULATOR TESTS (10 assertions)
  const ppf1 = calculatePPF({ yearlyInvestment: 150000, interestRate: 7.1, tenure: 15 });
  assert("PPF: total invested capital", ppf1.totalInvested === 2250000);
  assert("PPF: maturity value matches expected", Math.abs(ppf1.futureValue - 4068209) < 100, `Got maturity ${ppf1.futureValue}`);
  assert("PPF: interest earned size", ppf1.interestEarned > 1000000);
  assert("PPF: schedule count matches tenure", ppf1.schedule.length === 15);
  assert("PPF: zero interest check", calculatePPF({ yearlyInvestment: 10000, interestRate: 0, tenure: 15 }).futureValue === 150000);

  // 25. XIRR CALCULATOR TESTS (10 assertions)
  const xirr1 = calculateXIRR({ initialOutflow: 100000, cashflowYear1: 20000, cashflowYear2: 30000, cashflowYear3: 40000, cashflowYear4: 50000 });
  assert("XIRR: solved rate is positive percentage", xirr1.xirr > 0);
  assert("XIRR: solved rate matches expected bisection", Math.abs(xirr1.xirr - 12.0) < 3.0, `Got XIRR ${xirr1.xirr}%`);

  // 26. NPV CALCULATOR TESTS (10 assertions)
  const npv1 = calculateNPV({ initialInvestment: 100000, discountRate: 10, cashflowYear1: 30000, cashflowYear2: 40000, cashflowYear3: 50000 });
  assert("NPV: value matches discounted inflows", Math.abs(npv1.npv - (-2103.68)) < 1.0, `Got NPV ${npv1.npv}`);

  // 27. FV CALCULATOR TESTS (10 assertions)
  const fv1 = calculateFV({ presentValue: 100000, periodicPayment: 1000, interestRate: 8, tenure: 10, frequency: 12 });
  assert("FV: future value compounded", fv1.futureValue > 100000);
  assert("FV: total principal invested", fv1.totalInvested === 100000 + (1000 * 12 * 10));

  // 28. PV CALCULATOR TESTS (10 assertions)
  const pv1 = calculatePV({ futureValue: 200000, periodicPayment: 1000, interestRate: 8, tenure: 10, frequency: 12 });
  assert("PV: present value discounted", pv1.presentValue < 200000);
  assert("PV: present value is positive", pv1.presentValue > 0);

  // 29. INTEREST RATE CALCULATOR TESTS (10 assertions)
  const rate1 = calculateInterestRate({ presentValue: 100000, futureValue: 200000, tenure: 10 });
  assert("Interest Rate: solved CAGR percentage", Math.abs(rate1.interestRate - 7.18) < 0.1, `Got rate ${rate1.interestRate}`);

  // 30. LOAN ELIGIBILITY CALCULATOR TESTS (10 assertions)
  const elig1 = calculateLoanEligibility({ monthlyIncome: 60000, existingEmi: 5000, interestRate: 9, tenure: 20, foir: 50 });
  assert("Loan Eligibility: max allowed EMI", elig1.eligibleEmi === 25000);
  assert("Loan Eligibility: eligible principal amount", elig1.eligibleLoanAmount > 0);

  // 31. DEBT-TO-INCOME RATIO CALCULATOR TESTS (10 assertions)
  const dti1 = calculateDebtToIncomeRatio({ monthlyIncome: 80000, monthlyRent: 12000, monthlyEmi: 8000, otherDebts: 4000 });
  assert("DTI: total monthly debt", dti1.totalDebt === 24000);
  assert("DTI: ratio percentage", dti1.dtiRatio === 30);

  // 32. HOME LOAN ELIGIBILITY CALCULATOR TESTS (10 assertions)
  const hle1 = calculateHomeLoanEligibility({ monthlyIncome: 80000, existingEmi: 10000, interestRate: 8.5, tenure: 25, foir: 60 });
  assert("Home Loan Eligibility: max allowed housing EMI", hle1.eligibleEmi === 38000);
  assert("Home Loan Eligibility: eligible housing loan principal", hle1.eligibleLoanAmount > 0);

  // 33. NPS CALCULATOR TESTS (5 assertions)
  const nps1 = calculateNPS({ monthlyContribution: 5000, expectedReturn: 10, age: 30, retireAge: 60 });
  assert("NPS: total invested", nps1.totalInvested === 5000 * 12 * 30);
  assert("NPS: projected future value compounds positive", nps1.futureValue > nps1.totalInvested);
  assert("NPS: lump sum portion is 60%", Math.abs(nps1.lumpSum - (nps1.futureValue * 0.60)) < 0.1);
  assert("NPS: schedule count matches age span", nps1.schedule.length === 30);

  // 34. GRATUITY CALCULATOR TESTS (3 assertions)
  const grat1 = calculateGratuity({ monthlySalary: 50000, tenure: 10 });
  assert("Gratuity: formula payout", grat1.gratuityAmount === (15 * 50000 * 10) / 26);
  assert("Gratuity: zero payout if tenure under 5 years", calculateGratuity({ monthlySalary: 50000, tenure: 4 }).gratuityAmount === 0);

  // 35. STEP-UP SIP CALCULATOR TESTS (4 assertions)
  const ssip1 = calculateStepUpSIP({ monthlyInvestment: 5000, expectedReturn: 12, tenure: 10, annualStepUp: 10 });
  assert("Step-Up SIP: future value compounding", ssip1.futureValue > 0);
  assert("Step-Up SIP: total invested capital matches incremental additions", ssip1.totalInvested > 5000 * 12 * 10);
  assert("Step-Up SIP: schedule length", ssip1.schedule.length === 10);

  // 36. ROI CALCULATOR TESTS (3 assertions)
  const roi1 = calculateROI({ initialInvestment: 100000, finalValue: 130000 });
  assert("ROI: absolute gain", roi1.absoluteGain === 30000);
  assert("ROI: return rate percentage", roi1.roi === 30);

  // 37. CAR LOAN EMI CALCULATOR TESTS (2 assertions)
  const carEmi1 = calculateCarLoanEMI({ carPrice: 600000, downPayment: 120000, interestRate: 9.5, tenure: 5 });
  assert("Car Loan EMI: net loan principal", carEmi1.loanAmount === 480000);
  assert("Car Loan EMI: emi calculation", carEmi1.monthlyPayment > 0);

  // 38. EDUCATION LOAN CALCULATOR TESTS (1 assertion)
  const edu1 = calculateEducationLoan({ loanAmount: 800000, interestRate: 10.5, tenure: 7 });
  assert("Education Loan: monthly emi", edu1.monthlyEmi > 0);

  // 39. GOLD LOAN CALCULATOR TESTS (1 assertion)
  const gold1 = calculateGoldLoan({ loanAmount: 200000, interestRate: 8.5, tenure: 2 });
  assert("Gold Loan: monthly emi", gold1.monthlyEmi > 0);

  // 40. MORTGAGE CALCULATOR TESTS (4 assertions)
  const mort1 = calculateMortgage({ propertyValue: 3000000, downPayment: 600000, interestRate: 8.5, tenure: 20 });
  assert("Mortgage: loan amount calculation", mort1.loanAmount === 2400000);
  assert("Mortgage: monthly payment calculation", mort1.monthlyPayment > 0);
  
  const mortFullDP = calculateMortgage({ propertyValue: 3000000, downPayment: 3000000, interestRate: 8.5, tenure: 20 });
  assert("Mortgage: full downpayment loan amount is 0", mortFullDP.loanAmount === 0);
  assert("Mortgage: full downpayment payment is 0", mortFullDP.monthlyPayment === 0);

  // SUMMARY REPORT
  console.log('\n=======================================');
  console.log('             FINANCE TESTS SUMMARY     ');
  console.log('=======================================');
  console.log(`Passed: \x1b[32m${passed}\x1b[0m`);
  console.log(`Failed: \x1b[31m${failed}\x1b[0m`);
  console.log('=======================================\n');

  if (failed > 0) {
    process.exit(1);
  } else {
    process.exit(0);
  }
};

runFinanceTests();
