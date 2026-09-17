export default {
  title: "Fixed Deposit (FD) Reference Guide",
  disclaimer: "Calculations are for informational and educational purposes only. Actual rates, fees, taxes, eligibility, and terms may vary by lender, institution, government rules, or individual circumstances.",
  lastUpdated: "August 2026",
  sections: [
    {
      type: "intro",
      title: "What is a Fixed Deposit (FD)?",
      content: "A Fixed Deposit (FD) is a secure financial investment tool offered by banks and non-banking financial companies (NBFCs). It allows investors to deposit a lump sum for a specific tenure at a fixed interest rate, which is typically higher than standard savings accounts."
    },
    {
      type: "formula",
      title: "Quarterly Compound Interest Formula for FD",
      formula: "A = P * (1 + r/4)^(4*t)",
      variables: [
        "A = Maturity amount.",
        "P = Principal deposit amount.",
        "r = Annual interest rate (decimal).",
        "t = Total tenure in years."
      ]
    },
    {
      type: "example",
      title: "Worked FD Calculation Example",
      inputs: { "Principal Amount (P)": "₹1,00,000", "Annual Interest Rate": "7% (0.07)", "Tenure (t)": "5 Years" },
      steps: [
        "Divide annual rate by quarterly compounds: 0.07 / 4 = 0.0175.",
        "Calculate compounding periods (4*t): 4 * 5 = 20 quarters.",
        "Compute maturity multiplier: (1.0175)^20 = 1.414778.",
        "Calculate final amount (A): 100000 * 1.414778 = ₹1,41,478."
      ],
      result: "Maturity Amount = ₹1,41,478. Interest Earned = ₹41,478."
    },
    {
      type: "text",
      title: "Income Tax on FD Interest (TDS)",
      paragraphs: [
        "Interest earned on Fixed Deposits is fully taxable under the Income Tax Act as 'Income from Other Sources.'",
        "If your total interest income across all FD accounts in a bank exceeds ₹40,000 per year (₹50,000 for senior citizens), the bank will deduct Tax Deducted at Source (TDS) at a rate of 10%. To avoid TDS when total annual income is below taxable limits, investors must submit Form 15G or 15H."
      ]
    },
    {
      type: "sources",
      title: "Official Banking Sources",
      items: [
        { name: "Income Tax Department of India — TDS Guidelines", url: "https://www.incometax.gov.in" }
      ]
    }
  ]
};
