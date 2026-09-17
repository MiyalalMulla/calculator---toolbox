import bmi from './bmi.js';
import emi from './emi.js';
import homeLoan from './homeLoan.js';
import carLoan from './carLoan.js';
import personalLoan from './personalLoan.js';
import loan from './loan.js';
import loanPrepayment from './loanPrepayment.js';
import sip from './sip.js';
import compoundInterest from './compoundInterest.js';
import simpleInterest from './simpleInterest.js';
import fd from './fd.js';
import rd from './rd.js';
import ppf from './ppf.js';
import nps from './nps.js';
import epf from './epf.js';
import gratuity from './gratuity.js';
import salary from './salary.js';
import incomeTax from './incomeTax.js';
import gst from './gst.js';
import retirement from './retirement.js';
import investment from './investment.js';
import percentage from './percentage.js';
import age from './age.js';
import date from './date.js';
import time from './time.js';
import discount from './discount.js';
import gpa from './gpa.js';
import scientific from './scientific.js';

export const calculatorContentMap = {
  'bmi-calculator': bmi,
  'emi-calculator': emi,
  'home-loan-calculator': homeLoan,
  'car-loan-calculator': carLoan,
  'personal-loan-calculator': personalLoan,
  'loan-calculator': loan,
  'loan-prepayment-calculator': loanPrepayment,
  'sip-calculator': sip,
  'compound-interest-calculator': compoundInterest,
  'simple-interest-calculator': simpleInterest,
  'fd-calculator': fd,
  'rd-calculator': rd,
  'ppf-calculator': ppf,
  'nps-calculator': nps,
  'epf-calculator': epf,
  'gratuity-calculator': gratuity,
  'salary-calculator': salary,
  'income-tax-calculator': incomeTax,
  'gst-calculator': gst,
  'retirement-calculator': retirement,
  'investment-calculator': investment,
  'percentage-calculator': percentage,
  'age-calculator': age,
  'date-calculator': date,
  'time-calculator': time,
  'discount-calculator': discount,
  'gpa-calculator': gpa,
  'scientific-calculator': scientific
};

export const getCalculatorContent = (slug) => {
  return calculatorContentMap[slug] || null;
};
