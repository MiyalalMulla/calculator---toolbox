export default {
  title: "Percentage Calculations Reference Guide",
  disclaimer: "Calculations are for informational and educational purposes only. Mathematical formulas are exact.",
  lastUpdated: "August 2026",
  sections: [
    {
      type: "intro",
      title: "What is a Percentage?",
      content: "A percentage is a number or ratio expressed as a fraction of 100. It is widely used to represent proportional sizes, discounts, growth metrics, and tax values."
    },
    {
      type: "formula",
      title: "Core Percentage Formulas",
      formula: "Find X% of Y: (X / 100) * Y\nPercentage Change: ((New - Old) / Old) * 100\nPercentage Difference: (|A - B| / ((A + B) / 2)) * 100",
      variables: [
        "X/Y: Input values.",
        "New/Old: Values representing growth or contraction timelines.",
        "A/B: Values compared relative to their average value."
      ]
    },
    {
      type: "table",
      title: "Common Fraction to Percentage Conversions",
      headers: ["Fraction", "Decimal Equivalent", "Percentage Equivalent"],
      rows: [
        ["1/2", "0.50", "50%"],
        ["1/3", "0.3333", "33.33%"],
        ["1/4", "0.25", "25%"],
        ["1/5", "0.20", "20%"],
        ["1/8", "0.125", "12.5%"],
        ["1/10", "0.10", "10%"]
      ]
    },
    {
      type: "example",
      title: "Worked Percentage Change Example",
      inputs: { "Old Value": "150", "New Value": "225" },
      steps: [
        "Calculate difference: 225 - 150 = 75.",
        "Divide by old value: 75 / 150 = 0.50.",
        "Multiply by 100: 0.50 * 100 = 50% increase."
      ],
      result: "Percentage Change = 50% Increase."
    }
  ]
};
