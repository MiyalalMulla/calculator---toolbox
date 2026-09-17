export default {
  title: "Car & Vehicle Loan Reference Guide",
  disclaimer: "Calculations are for informational and educational purposes only. Actual rates, fees, taxes, eligibility, and terms may vary by lender, institution, government rules, or individual circumstances.",
  lastUpdated: "August 2026",
  sections: [
    {
      type: "intro",
      title: "What is a Car Loan?",
      content: "A car loan is a secured loan used to purchase a new or used vehicle. The vehicle itself acts as security for the loan, meaning the lender holds the title (hypothecation) until the principal and interest are paid in full."
    },
    {
      type: "text",
      title: "On-Road Price vs. Ex-Showroom Price",
      paragraphs: [
        "Lenders typically finance a percentage of the car's ex-showroom price (the base cost of the vehicle from the dealer), but borrowers must often cover registration, road tax, and insurance costs out of pocket, which comprise the total on-road price."
      ]
    },
    {
      type: "example",
      title: "Worked Car Loan Example (₹8 Lakh Car)",
      inputs: { "Car Ex-Showroom Price": "₹8,00,000", "Down Payment (15%)": "₹1,20,000", "Interest Rate": "9.5% p.a.", "Tenure": "5 Years" },
      steps: [
        "Net Financed Principal: ₹6,80,000.",
        "Monthly reducing balances over 60 installments.",
        "Calculated Monthly Vehicle EMI: ₹14,292."
      ],
      result: "Monthly EMI = ₹14,292. Total Interest = ₹1,77,506. Total Cost = ₹8,57,506."
    }
  ]
};
