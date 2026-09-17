export default {
  title: "Personal Loan Reference Guide",
  disclaimer: "Calculations are for informational and educational purposes only. Actual rates, fees, taxes, eligibility, and terms may vary by lender, institution, government rules, or individual circumstances.",
  lastUpdated: "August 2026",
  sections: [
    {
      type: "intro",
      title: "What is a Personal Loan?",
      content: "A personal loan is an unsecured loan offered by financial institutions without collateral. Because it is unsecured, interest rates are typically higher than home or vehicle loans, and tenures are shorter (usually 1 to 5 years)."
    },
    {
      type: "formula",
      title: "Total Cost of Borrowing Formula",
      formula: "Total Cost = (EMI * n) + Processing Fees - Loan Principal",
      variables: [
        "EMI = Monthly repayment installment.",
        "n = Total tenure in months.",
        "Processing Fees = Upfront fee charged by the lender (often 1-3% of principal)."
      ]
    },
    {
      type: "example",
      title: "Worked Personal Loan Example (₹3 Lakh Loan)",
      inputs: { "Loan Amount": "₹3,00,000", "Processing Fee (2%)": "₹6,000", "Interest Rate": "12% p.a.", "Tenure": "3 Years" },
      steps: [
        "Financed Principal: ₹3,00,000.",
        "Calculated Monthly Personal EMI: ₹9,964.",
        "Accrued Interest over 36 months: ₹58,705."
      ],
      result: "Monthly EMI = ₹9,964. Net Interest = ₹58,705. Total cost of borrowing (including fees) = ₹64,705."
    }
  ]
};
