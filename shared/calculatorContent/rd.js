export default {
  title: "Recurring Deposit (RD) Reference Guide",
  disclaimer: "Calculations are for informational and educational purposes only. Actual rates, fees, taxes, eligibility, and terms may vary by lender, institution, government rules, or individual circumstances.",
  lastUpdated: "August 2026",
  sections: [
    {
      type: "intro",
      title: "What is a Recurring Deposit (RD)?",
      content: "A Recurring Deposit (RD) is a savings service offered by banks that allows investors to make regular monthly deposits and earn fixed interest rates, similar to Fixed Deposits, helping build a disciplined savings habit."
    },
    {
      type: "formula",
      title: "RD Compound Interest Maturity Formula",
      formula: "M = P * [ ( (1 + i)^n - 1 ) / (1 - (1 + i)^(-1/3)) ]",
      variables: [
        "M = Maturity value.",
        "P = Monthly installment amount.",
        "i = Quarterly rate of interest (Annual Rate / 4 / 100).",
        "n = Number of quarters (Tenure in months / 3)."
      ]
    },
    {
      type: "example",
      title: "Worked RD Calculation Example",
      inputs: { "Monthly Deposit (P)": "₹5,000", "Annual Interest Rate": "7% p.a.", "Tenure": "1 Year (12 months)" },
      steps: [
        "RD calculations in Indian banks apply quarterly compound formulas to monthly installments.",
        "Total invested over 12 months: ₹60,000.",
        "Calculated RD Maturity amount: ₹62,317."
      ],
      result: "Total Invested = ₹60,000. Interest Earned = ₹2,317. Maturity Value = ₹62,317."
    }
  ]
};
