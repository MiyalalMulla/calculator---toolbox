export default {
  title: "Retirement & Pension Wealth Reference Guide",
  disclaimer: "Retirement projections are estimates. Investment returns are not guaranteed. Keep inflation changes in mind.",
  lastUpdated: "August 2026",
  sections: [
    {
      type: "intro",
      title: "Why Calculate Your Retirement Corpus?",
      content: "Retirement planning involves estimating your future expenses by adjusting current living costs for inflation. A proper calculation helps ensure you accumulate a large enough nest egg (corpus) to sustain your lifestyle after your salary stops."
    },
    {
      type: "formula",
      title: "Inflation-Adjusted Expense Formula",
      formula: "FV = PV * (1 + r)^n",
      variables: [
        "PV = Present value of monthly expenses.",
        "r = Projected annual inflation rate (typically assumed around 5-7%).",
        "n = Number of years until retirement."
      ]
    },
    {
      type: "example",
      title: "Worked Retirement Calculation Example",
      inputs: { "Current Expense": "₹30,000/mo", "Subscriber Age": "30 Years", "Retirement Age": "60 Years", "Inflation": "6% p.a." },
      steps: [
        "Time until retirement: 30 Years.",
        "Compounded monthly expense at age 60: 30,000 * (1.06)^30 = ₹1,72,305.",
        "To sustain this for 20 years post-retirement (assuming 8% return on corpus and 6% inflation): the required corpus is roughly ₹4.1 Crores."
      ],
      result: "Future Monthly Expense = ₹1,72,305. Required Corpus = ₹4.1 Crores."
    }
  ]
};
