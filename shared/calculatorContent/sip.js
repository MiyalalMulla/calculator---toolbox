export default {
  title: "Systematic Investment Plan (SIP) Reference Guide",
  disclaimer: "Investments in mutual funds are subject to market risks. Calculations are estimated projections based on assumed annual growth rates and do not guarantee future returns.",
  lastUpdated: "August 2026",
  sections: [
    {
      type: "intro",
      title: "What is a Systematic Investment Plan (SIP)?",
      content: "A Systematic Investment Plan (SIP) is an investment channel provided by mutual funds allowing investors to contribute fixed monetary amounts regularly (e.g. monthly or quarterly) rather than making single, large lump-sum deposits."
    },
    {
      type: "formula",
      title: "SIP Future Value Compounding Formula",
      formula: "M = P * [ ( (1 + i)^n - 1 ) / i ] * (1 + i)",
      variables: [
        "M = Maturity Future Value.",
        "P = Monthly investment contribution.",
        "i = Monthly rate of interest, calculated as (Expected Annual Return / 12 / 100).",
        "n = Total number of installments (Number of years * 12)."
      ]
    },
    {
      type: "example",
      title: "Worked SIP Calculation Example",
      inputs: { "Monthly Contribution (P)": "₹5,000", "Assumed Return (Annual)": "12% p.a.", "Investment Horizon": "10 Years (120 months)" },
      steps: [
        "Compute monthly interest (i): 12 / 12 / 100 = 0.01.",
        "Compute total months (n): 10 * 12 = 120.",
        "Compute compounding term (1 + i)^n: (1.01)^120 = 3.300387.",
        "Apply formula: M = 5000 * [ (3.300387 - 1) / 0.01 ] * 1.01 = 5000 * 230.0387 * 1.01 = ₹11,61,695."
      ],
      result: "Total Invested = ₹6,00,000. Estimated Returns = ₹5,61,695. Future Maturity Value = ₹11,61,695."
    },
    {
      type: "table",
      title: "Power of Compounding: Tenure Comparison (₹5,000 Monthly at 12%)",
      headers: ["Investment Tenure", "Total Invested Amount", "Estimated Returns", "Projected Future Value"],
      rows: [
        ["5 Years", "₹3,00,000", "₹1,12,432", "₹4,12,432"],
        ["10 Years", "₹6,00,000", "₹5,61,695", "₹11,61,695"],
        ["15 Years", "₹9,00,000", "₹16,22,880", "₹25,22,880"],
        ["20 Years", "₹12,00,000", "₹37,95,740", "₹49,95,740"],
        ["25 Years", "₹15,00,000", "₹79,88,175", "₹94,88,175"],
        ["30 Years", "₹18,00,000", "₹1,58,49,569", "₹1,76,49,569"]
      ]
    },
    {
      type: "sources",
      title: "Official Industry Bodies",
      items: [
        { name: "Association of Mutual Funds in India (AMFI) SIP Publications", url: "https://www.amfiindia.com" }
      ]
    }
  ]
};
