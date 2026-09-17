export default {
  title: "Compound Interest Reference Guide",
  disclaimer: "Calculations are for informational and educational purposes only. Actual rates, fees, taxes, eligibility, and terms may vary by lender, institution, government rules, or individual circumstances.",
  lastUpdated: "August 2026",
  sections: [
    {
      type: "intro",
      title: "What is Compound Interest?",
      content: "Compound interest is the interest calculated on the initial principal of a deposit or loan, plus all accumulated interest from previous periods. Widely described as 'interest on interest,' it allows wealth to grow exponentially over time compared to simple interest."
    },
    {
      type: "formula",
      title: "Compound Interest Formula",
      formula: "A = P * (1 + r/n)^(n*t)\nCI = A - P",
      variables: [
        "A = Future value of the investment/loan including accrued interest.",
        "P = Principal investment amount.",
        "r = Annual nominal interest rate (decimal).",
        "n = Number of times interest is compounded per year (e.g. 12 for monthly, 4 for quarterly).",
        "t = Total time period in years."
      ]
    },
    {
      type: "example",
      title: "Worked Compound Interest Example",
      inputs: { "Principal (P)": "₹10,000", "Annual Rate (r)": "10% (0.10)", "Tenure (t)": "3 Years", "Compounding Frequency (n)": "Quarterly (4 times/yr)" },
      steps: [
        "Compute base rate per term (r/n): 0.10 / 4 = 0.025.",
        "Compute total compounding terms (n*t): 4 * 3 = 12 terms.",
        "Apply compounding factor: (1.025)^12 = 1.3448888.",
        "Compute final amount (A): 10000 * 1.3448888 = ₹13,449.",
        "Subtract principal: 13,449 - 10,000 = ₹3,449 interest."
      ],
      result: "Accumulated Future Value = ₹13,449. Total Interest Accrued = ₹3,449."
    }
  ]
};
