export default {
  title: "Investment & Wealth Creation Reference Guide",
  disclaimer: "All investments carry risk. Returns are projections based on historical averages and assumed compound rates.",
  lastUpdated: "August 2026",
  sections: [
    {
      type: "intro",
      title: "Wealth Building & Compounding",
      content: "Building wealth requires disciplined investing. By choosing diverse asset classes (such as equities, bonds, or real estate) and allowing returns to compound, your money grows exponentially over time."
    },
    {
      type: "formula",
      title: "Compound Growth Future Value Formula",
      formula: "FV = P * (1 + r)^t",
      variables: [
        "FV = Future value of the investment corpus.",
        "P = Principal amount invested.",
        "r = Expected annual compound growth rate.",
        "t = Number of years."
      ]
    },
    {
      type: "example",
      title: "Worked Investment Example",
      inputs: { "Initial Principal": "₹5,000", "Annual Growth": "12% p.a.", "Tenure": "10 Years" },
      steps: [
        "Apply formula: 5,000 * (1.12)^10.",
        "Compute growth multiplier: 3.105848.",
        "Final value: 5,000 * 3.105848 = ₹15,529."
      ],
      result: "Invested principal = ₹5,000. Maturity value = ₹15,529. Estimated returns = ₹10,529."
    }
  ]
};
