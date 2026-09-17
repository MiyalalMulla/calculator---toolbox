export default {
  title: "Home Loan & Mortgage Reference Guide",
  disclaimer: "Calculations are for informational and educational purposes only. Actual rates, fees, taxes, eligibility, and terms may vary by lender, institution, government rules, or individual circumstances.",
  lastUpdated: "August 2026",
  sections: [
    {
      type: "intro",
      title: "What is a Home Loan?",
      content: "A home loan (or mortgage) is a long-term borrowing agreement specifically used to buy residential property. The property acts as collateral for the lender during the tenure, which typically ranges from 15 to 30 years."
    },
    {
      type: "formula",
      title: "Mortgage LTV Ratio Formula",
      formula: "LTV Ratio = (Loan Amount / Property Value) * 100",
      variables: [
        "Loan Amount: Property Purchase Price minus Down Payment.",
        "Property Value: Value assessed by the financial institution.",
        "LTV Ratio: Loan-to-Value percentage. Lower LTV ratios lower interest rates and risk."
      ]
    },
    {
      type: "example",
      title: "Worked Home Loan Example (₹50 Lakh Property)",
      inputs: { "Property Price": "₹50,000,000", "Down Payment (20%)": "₹10,000,000", "Annual Interest": "8.5%", "Tenure": "20 Years" },
      steps: [
        "Net Financed Principal: ₹40,00,000.",
        "Compounded monthly reducing payments over 240 months.",
        "Calculated Monthly Mortgage EMI: ₹34,713."
      ],
      result: "Monthly EMI = ₹34,713. Total Interest = ₹43,31,108. Total Cost = ₹83,31,108."
    },
    {
      type: "sources",
      title: "Official Regulatory References",
      items: [
        { name: "Reserve Bank of India (RBI) LTV & Mortgage Guidelines", url: "https://www.rbi.org.in" }
      ]
    }
  ]
};
