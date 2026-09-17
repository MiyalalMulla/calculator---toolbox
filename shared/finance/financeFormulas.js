/**
 * ToolBox Finance Formulas & Explanations
 */

export const financeFormulas = {
  emi: {
    title: "EMI Calculation Formula",
    formula: "EMI = P × r × (1+r)^n / ((1+r)^n - 1)",
    description: "Where: P = Loan Principal, r = Monthly Interest Rate (Annual Rate / 12 / 100), n = Tenure in Months (Years * 12). If Interest Rate is 0%, EMI = P / n."
  },
  sip: {
    title: "SIP Future Value Formula",
    formula: "FV = P × [((1+r)^n - 1) / r] × (1+r)",
    description: "Where: P = Monthly SIP Investment, r = Monthly Interest Rate (Expected Return / 12 / 100), n = Tenure in Months. If rate is 0%, FV = P × n."
  },
  lumpsum: {
    title: "Compound Growth Formula",
    formula: "FV = PV × (1 + r)^n",
    description: "Where: PV = Present Value (Lump Sum), r = Expected Annual Return Rate (decimal), n = Period in Years."
  },
  fd: {
    title: "Fixed Deposit Compound Formula",
    formula: "A = P × (1 + r / f)^(f × t)",
    description: "Where: P = Deposit Principal, r = Interest Rate (Annual decimal), f = Compounding Frequency per year, t = Term in Years."
  },
  rd: {
    title: "RD Maturity Formula",
    formula: "M = Sum of P × (1 + r / f)^(f × (n - m + 1) / 12)",
    description: "Each monthly deposit is compounded quarterly for its respective remaining period."
  },
  simple_interest: {
    title: "Simple Interest Formula",
    formula: "SI = (P × R × T) / 100",
    description: "Where: P = Principal amount, R = Annual rate of interest, T = Time in years."
  },
  compound_interest: {
    title: "Compound Interest Formula",
    formula: "A = P × (1 + r / f)^(f × t)",
    description: "Where: P = Principal, r = Annual rate, f = Compounding frequency per year, t = Term in years."
  },
  cagr: {
    title: "Compound Annual Growth Rate Formula",
    formula: "CAGR = (FV / PV)^(1 / t) - 1",
    description: "Where: FV = Final Value, PV = Initial Value, t = Investment duration in years."
  },
  inflation: {
    title: "Inflation Equivalence Formula",
    formula: "FV = PV × (1 + i)^t",
    description: "Where: PV = Present cash amount, i = Annual inflation rate, t = Period in years. Reverse formula: PV = FV / (1 + i)^t."
  }
};

export default financeFormulas;
