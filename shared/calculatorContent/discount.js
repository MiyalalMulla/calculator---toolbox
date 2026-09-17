export default {
  title: "Discount Calculations Reference Guide",
  disclaimer: "Calculations are for informational and educational purposes only.",
  lastUpdated: "August 2026",
  sections: [
    {
      type: "intro",
      title: "How Discounts are Calculated",
      content: "A discount represents a reduction in the original price of a product or service. This calculator helps determine the final retail cost after applying discount percentages and adding sales taxes."
    },
    {
      type: "formula",
      title: "Discount & Tax Formula",
      formula: "Discounted Price = Original Price * (1 - Discount% / 100)\nFinal Price = Discounted Price * (1 + Tax% / 100)",
      variables: [
        "Original Price: Base price before promotional discounts.",
        "Discount%: Percentage reduction.",
        "Tax%: Sales tax applied to the net discounted price."
      ]
    },
    {
      type: "example",
      title: "Worked Discount Example",
      inputs: { "Original Price": "₹1,000", "Discount": "20%", "Sales Tax": "8%" },
      steps: [
        "Calculate discount: 1,000 * 20% = ₹200.",
        "Calculate discounted price: 1,000 - 200 = ₹800.",
        "Calculate tax: 800 * 8% = ₹64.",
        "Final retail price: 800 + 64 = ₹864."
      ],
      result: "Final Price = ₹864. Savings = ₹200."
    }
  ]
};
