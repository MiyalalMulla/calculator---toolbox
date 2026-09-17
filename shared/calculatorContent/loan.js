export default {
  title: "Generic Amortization & Loan Reference Guide",
  disclaimer: "Calculations are for informational and educational purposes only. Actual rates, fees, taxes, eligibility, and terms may vary by lender, institution, government rules, or individual circumstances.",
  lastUpdated: "August 2026",
  sections: [
    {
      type: "intro",
      title: "How Loan Payments Work",
      content: "All standard commercial loans are paid back through equated monthly installments based on reducing balances. Each payment is divided into paying off the monthly interest due, and the remaining amount is applied to reduce the principal balance."
    },
    {
      type: "formula",
      title: "Reducing Balance Amortization Formula",
      formula: "Interest Component = Principal Outstanding * (Annual Rate / 12)\nPrincipal Repayment = EMI - Interest Component",
      variables: [
        "Principal Outstanding: The remaining unpaid principal balance at the start of the month.",
        "Annual Rate: Fixed or floating percentage rate per annum."
      ]
    },
    {
      type: "example",
      title: "Worked Example (₹1 Lakh Loan at 10%)",
      inputs: { "Loan Amount": "₹1,00,000", "Interest Rate": "10% p.a.", "Tenure": "1 Year (12 months)" },
      steps: [
        "Calculated Monthly Payment: ₹8,792.",
        "Month 1 Interest: 100,000 * (0.10 / 12) = ₹833. Principal Paid: ₹7,959.",
        "Month 2 Outstanding Principal: ₹92,041. Interest: ₹767. Principal Paid: ₹8,025."
      ],
      result: "Monthly Repayment = ₹8,792. Total Interest = ₹5,499. Total Payment = ₹1,05,499."
    }
  ]
};
