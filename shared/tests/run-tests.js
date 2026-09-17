/**
 * ToolBox Main Test Suite
 * Zero-dependency unit testing script verifying accuracy of calculators, finance formulas, and unit converters.
 */

import { calculatorRegistryMath } from '../../client/src/utils/calculatorEngine.js';
import { convertUnits } from '../../client/src/utils/converterEngine.js';
import { calculateFitness } from '../../client/src/utils/fitnessEngine.js';
import { calculateFinance } from '../../client/src/utils/financeEngine.js';

let passedTests = 0;
let failedTests = 0;

const assert = (name, condition, errorDetails = '') => {
  if (condition) {
    passedTests++;
    console.log(`\x1b[32m[PASS]\x1b[0m ${name}`);
  } else {
    failedTests++;
    console.error(`\x1b[31m[FAIL]\x1b[0m ${name}`);
    if (errorDetails) {
      console.error(`       Details: ${errorDetails}`);
    }
  }
};

const runAllTests = () => {
  console.log('\n=======================================');
  console.log('       RUNNING TOOLBOX UNIT TESTS      ');
  console.log('=======================================\n');

  // ==========================================
  // 1. GENERAL CALCULATORS TESTS
  // ==========================================
  console.log('--- General Calculators ---');
  
  // Percentage
  const pct1 = calculatorRegistryMath.percentage({ type: 'of', x: 20, y: 500 });
  assert('Percentage (20% of 500 = 100)', pct1.result === 100, `Got ${pct1.result}`);
  
  const pct2 = calculatorRegistryMath.percentage({ type: 'percent', x: 50, y: 200 });
  assert('Percentage (50 is what % of 200 = 25%)', pct2.result === 25, `Got ${pct2.result}`);

  // BMI
  const bmi1 = calculatorRegistryMath.bmi({ unit: 'metric', weight: 70, height: 175 });
  const expectedBmi = 70 / (1.75 * 1.75);
  assert('BMI Metric calculation matches', Math.abs(bmi1.bmi - expectedBmi) < 0.01 && bmi1.status === 'Normal Weight', `Got ${bmi1.bmi} (${bmi1.status})`);

  // Discount
  const disc1 = calculatorRegistryMath.discount({ price: 100, discount: 20, tax: 8 });
  assert('Discount (Original $100, 20% Off, 8% Tax = $86.40)', Math.abs(disc1.finalPrice - 86.4) < 0.01, `Got ${disc1.finalPrice}`);

  // Tip
  const tip1 = calculatorRegistryMath.tip({ bill: 100, tipPercent: 15, people: 2 });
  assert('Tip Split (Bill $100, 15% Tip, 2 People = $7.50 tip/person)', Math.abs(tip1.tipPerPerson - 7.50) < 0.01, `Got ${tip1.tipPerPerson}`);

  // Fraction
  const frac1 = calculatorRegistryMath.fraction({ num1: 1, den1: 2, op: 'add', num2: 1, den2: 3 });
  assert('Fraction Add (1/2 + 1/3 = 5/6)', frac1.fractionResult === '5/6' && Math.abs(frac1.decimalResult - 0.833) < 0.01, `Got ${frac1.fractionResult}`);

  // Statistics & Average
  const stats1 = calculatorRegistryMath.statistics({ data: '10, 20, 30' });
  assert('Statistics SD (Sample SD of 10,20,30 = 10)', Math.abs(stats1.sd - 10) < 0.01, `Got SD ${stats1.sd}`);

  // Hours Clock
  const hrs1 = calculatorRegistryMath.hours({ start: '09:00 AM', end: '05:00 PM', break: 60 });
  assert('Hours Worked (9:00 AM to 5:00 PM minus 60m break = 7.0 hours)', hrs1.totalHours === 7, `Got ${hrs1.totalHours}`);


  // ==========================================
  // 2. FINANCIAL CALCULATORS TESTS
  // ==========================================
  console.log('\n--- Financial Calculators ---');

  // --- AGGRESSIVE EMI CALCULATOR TESTS ---
  console.log('   Running Aggressive EMI Verification Suite...');

  // 1. ₹1,00,000 / 8% / 10 years
  const emiTest1 = calculateFinance('emi-calculator', { loanAmount: 100000, interestRate: 8, tenure: 10 });
  assert('EMI (₹1,00,000 / 8% / 10 years = ₹1,213.28 Monthly)', Math.abs(emiTest1.monthlyEmi - 1213.28) < 0.1, `Got EMI: ${emiTest1.monthlyEmi}`);

  // 2. ₹10,00,000 / 8.5% / 20 years
  const emiTest2 = calculateFinance('emi-calculator', { loanAmount: 1000000, interestRate: 8.5, tenure: 20 });
  assert('EMI (₹10,00,000 / 8.5% / 20 years = ₹8,678.23 Monthly)', Math.abs(emiTest2.monthlyEmi - 8678.23) < 0.1, `Got EMI: ${emiTest2.monthlyEmi}`);

  // 3. ₹30,00,000 / 9% / 15 years
  const emiTest3 = calculateFinance('emi-calculator', { loanAmount: 3000000, interestRate: 9, tenure: 15 });
  assert('EMI (₹30,00,000 / 9% / 15 years = ₹30,428.08 Monthly)', Math.abs(emiTest3.monthlyEmi - 30428.08) < 0.1, `Got EMI: ${emiTest3.monthlyEmi}`);

  // 4. 0% interest
  const emiTest0 = calculateFinance('emi-calculator', { loanAmount: 120000, interestRate: 0, tenure: 1 });
  assert('EMI (0% interest = ₹10,000 Monthly)', emiTest0.monthlyEmi === 10000, `Got EMI: ${emiTest0.monthlyEmi}`);

  // 5. Minimum loan (e.g. ₹10,000)
  const emiTestMin = calculateFinance('emi-calculator', { loanAmount: 10000, interestRate: 10, tenure: 1 });
  assert('EMI (Minimum Loan ₹10,000 = ₹879.16)', Math.abs(emiTestMin.monthlyEmi - 879.16) < 0.1, `Got EMI: ${emiTestMin.monthlyEmi}`);

  // 6. Maximum loan (e.g. ₹100 Crores)
  const emiTestMax = calculateFinance('emi-calculator', { loanAmount: 1000000000, interestRate: 10, tenure: 30 });
  assert('EMI (Maximum Loan ₹100 Cr = ₹87,75,715.70)', Math.abs(emiTestMax.monthlyEmi - 8775715.70) < 1.0, `Got EMI: ${emiTestMax.monthlyEmi}`);

  // 7. Decimal rates (e.g. 8.25%)
  const emiTestDec = calculateFinance('emi-calculator', { loanAmount: 1000000, interestRate: 8.25, tenure: 20 });
  assert('EMI (Decimal Rate 8.25% = ₹8,520.66)', Math.abs(emiTestDec.monthlyEmi - 8520.66) < 0.1, `Got EMI: ${emiTestDec.monthlyEmi}`);

  // 8. Decimal tenure (e.g. 1.5 years = 18 months)
  const emiTestTen = calculateFinance('emi-calculator', { loanAmount: 100000, interestRate: 12, tenure: 1.5 });
  assert('EMI (Decimal Tenure 1.5 years = ₹6,098.20)', Math.abs(emiTestTen.monthlyEmi - 6098.20) < 0.1, `Got EMI: ${emiTestTen.monthlyEmi}`);

  // 9. Invalid input handling
  const emiTestInv = calculateFinance('emi-calculator', { loanAmount: -500000, interestRate: 'invalid', tenure: -5 });
  assert('EMI (Invalid/Negative Inputs handled safely)', emiTestInv.monthlyEmi === 0 && emiTestInv.totalInterest === 0, `Got EMI: ${emiTestInv.monthlyEmi}`);

  // 10. Amortization Sum Agreement
  let sumAmortizedPrincipal = 0;
  emiTest2.schedule.forEach(yr => {
    sumAmortizedPrincipal += yr.principal;
  });
  assert('Amortization agreement (Sum of principal in schedule equals initial loan amount)', Math.abs(sumAmortizedPrincipal - 1000000) < 1.0, `Principal Sum: ${sumAmortizedPrincipal}`);

  // 11. Prepayment Tenure & Interest Agreement
  const prepayTest = calculateFinance('loan-prepayment-calculator', { loanAmount: 1000000, interestRate: 8.5, tenure: 15, prepaymentAmount: 100000, prepaymentType: 'once', prepaymentMonth: 12 });
  const interestDiff = prepayTest.totalInterestWithoutPrepayment - prepayTest.totalInterestWithPrepayment;
  assert('Prepayment agreement (Interest saved matches total interest difference)', Math.abs(prepayTest.interestSaved - interestDiff) < 0.1, `Interest Saved: ${prepayTest.interestSaved}, Diff: ${interestDiff}`);

  // Simple vs Compound Interest
  const simInt = calculatorRegistryMath['simple-interest']({ principal: 10000, rate: 10, tenure: 3 });
  assert('Simple Interest ($10k principal, 10% rate, 3 yrs = $3,000 interest)', simInt.interest === 3000, `Got ${simInt.interest}`);

  const compInt = calculatorRegistryMath['compound-interest']({ principal: 10000, rate: 10, tenure: 3, frequency: 1 });
  // A = 10000 * (1.10)^3 = 13310. Interest = 3310
  assert('Compound Interest Annually ($10k, 10% rate, 3 yrs = $3,310 interest)', Math.abs(compInt.interestEarned - 3310) < 0.01, `Got ${compInt.interestEarned}`);

  // GST
  const gst1 = calculatorRegistryMath.gst({ amount: 118, gstRate: 18, action: 'remove' });
  assert('GST Removal ($118 inclusive of 18% GST = $100 base)', Math.abs(gst1.netAmount - 100) < 0.01, `Got base ${gst1.netAmount}`);

  // Progressive Tax Bracket
  const tax1 = calculatorRegistryMath['income-tax']({ income: 800000, taxYear: '2025-26', regime: 'new' });
  assert('Progressive Income Tax (Income ₹800,000 under FY 25-26 New Regime = ₹0 Tax due)', tax1.taxDue === 0, `Got tax due ${tax1.taxDue}`);

  const tax2 = calculatorRegistryMath['income-tax']({ income: 1400000, taxYear: '2025-26', regime: 'new' });
  // Taxable: 14L - 1L SD = 13L. Slabs basic: 4L@0% + 4L@5% (20k) + 4L@10% (40k) + 1L@15% (15k) = 75k + 4% cess (3k) = 78k
  assert('Progressive Income Tax (Income ₹1,400,000 under FY 25-26 New Regime = ₹78,000 Tax due)', Math.abs(tax2.taxDue - 78000) < 0.1, `Got tax due ${tax2.taxDue}`);

  // HRA Exemption
  const hraRes = calculateFinance('hra-calculator', { basicSalary: 50000, dearnessAllowance: 0, hraReceived: 20000, actualRentPaid: 15000, isMetro: 'yes' });
  assert('HRA Exemption (Basic 50k, HRA 20k, Rent 15k, Metro = 10k exempt)', hraRes.exemptedHra === 10000 && hraRes.taxableHra === 10000, `Got exempt ${hraRes.exemptedHra}, taxable ${hraRes.taxableHra}`);

  // EPF Calculation
  const epfRes = calculateFinance('epf-calculator', { monthlySalary: 30000, interestRate: 8.25, tenure: 1, salaryGrowth: 0 });
  assert('EPF Maturity (Salary 30k, 8.25% interest, 1 year, 0% growth)', Math.round(epfRes.totalAccumulation) > 56412, `Got corpus ${epfRes.totalAccumulation}`);


  // ==========================================
  // 3. CONVERTER ENGINE TESTS
  // ==========================================
  console.log('\n--- Unit Converters ---');

  // KG / LBS
  const conv1 = convertUnits(10, 'kg', 'lbs', 'weight');
  assert('Weight (10 KG = 22.0462 LBS)', Math.abs(conv1 - 22.04622) < 0.01, `Got ${conv1}`);

  // Temperature (F to C)
  const temp1 = convertUnits(32, 'f', 'c', 'temperature');
  assert('Temperature (32°F = 0°C)', temp1 === 0, `Got ${temp1}°C`);
  
  const temp2 = convertUnits(100, 'c', 'f', 'temperature');
  assert('Temperature (100°C = 212°F)', temp2 === 212, `Got ${temp2}°F`);

  // Data Size Base 1024
  const data1 = convertUnits(1, 'gb', 'mb', 'data', { base: '1024' });
  assert('Data Storage Binary (1 GB = 1024 MB)', data1 === 1024, `Got ${data1}`);

  const data2 = convertUnits(1, 'gb', 'mb', 'data', { base: '1000' });
  assert('Data Storage Decimal (1 GB = 1000 MB)', data2 === 1000, `Got ${data2}`);


  // ==========================================
  // 4. FITNESS ENGINE TESTS
  // ==========================================
  console.log('\n--- Fitness Calculators ---');

  // BMI Check
  const fitBmi = calculateFitness('bmi-calculator', { height: 170, heightUnit: 'cm', weight: 70, weightUnit: 'kg', age: 25, gender: 'male' });
  assert('Fitness BMI (70 kg, 170 cm = 24.2)', Math.abs(fitBmi.bmi - 24.22) < 0.05 && fitBmi.status === 'Normal weight', `Got BMI ${fitBmi.bmi} (${fitBmi.status})`);

  // BMR Check (Mifflin-St Jeor)
  // Male BMR = 10*70 + 6.25*170 - 5*25 + 5 = 1642.5
  const fitBmr = calculateFitness('bmr-calculator', { height: 170, heightUnit: 'cm', weight: 70, weightUnit: 'kg', age: 25, gender: 'male' });
  assert('Fitness BMR (70 kg, 170 cm, 25 y, Male = 1642.5 kcal)', Math.abs(fitBmr.bmr - 1642.5) < 0.1, `Got BMR ${fitBmr.bmr}`);

  // Water Hydration Check
  // Base = 70 * 35 = 2450 ml (2.45L)
  const fitWater = calculateFitness('water-intake-calculator', { weight: 70, weightUnit: 'kg', activity: 'sedentary' });
  assert('Fitness Water Intake (70 kg, Sedentary = 2.45 Liters)', Math.abs(fitWater.waterLiters - 2.45) < 0.01, `Got ${fitWater.waterLiters}`);


  // ==========================================
  // SUMMARY REPORT
  // ==========================================
  console.log('\n=======================================');
  console.log('             TESTS SUMMARY             ');
  console.log('=======================================');
  console.log(`Passed: \x1b[32m${passedTests}\x1b[0m`);
  console.log(`Failed: \x1b[31m${failedTests}\x1b[0m`);
  console.log('=======================================\n');

  if (failedTests > 0) {
    process.exit(1);
  } else {
    process.exit(0);
  }
};

runAllTests();
