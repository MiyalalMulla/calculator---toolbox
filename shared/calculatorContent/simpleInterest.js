export default {
  title: "Simple Interest Reference Guide",
  disclaimer: "Calculations are for informational and educational purposes only. Actual rates, fees, taxes, eligibility, and terms may vary by lender, institution, government rules, or individual circumstances.",
  lastUpdated: "August 2026",
  sections: [
    {
      type: "intro",
      title: "What is Simple Interest?",
      content: "Simple interest is a quick, basic method of calculating the interest charge on a loan or deposit. It is determined solely by multiplying the daily or annual interest rate by the original principal amount, without compounding accrued interest over time."
    },
    {
      type: "formula",
      title: "Simple Interest Formula",
      formula: "SI = (P * R * T) / 100\nA = P + SI",
      variables: [
        "SI = Simple Interest amount.",
        "P = Principal loan or deposit amount.",
        "R = Annual interest rate (percentage).",
        "T = Time period measured in years."
      ]
    },
    {
      type: "example",
      title: "Worked Simple Interest Example",
      inputs: { "Principal (P)": "₹10,000", "Annual Rate (R)": "8% p.a.", "Tenure (T)": "3 Years" },
      steps: [
        "Multiply variables: 10000 * 8 * 3 = 240,000.",
        "Divide by 100: 240,000 / 100 = ₹2,400 simple interest.",
        "Calculate final value (A): 10,000 + 2,400 = ₹12,400."
      ],
      result: "Total Simple Interest = ₹2,400. Total Maturity Amount = ₹12,400."
    }
  ]
};
