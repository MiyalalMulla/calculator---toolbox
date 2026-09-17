export default {
  title: "Loan Prepayment & Interest Savings Guide",
  disclaimer: "Calculations are for informational and educational purposes only. Actual rates, fees, taxes, eligibility, and terms may vary by lender, institution, government rules, or individual circumstances.",
  lastUpdated: "August 2026",
  sections: [
    {
      type: "intro",
      title: "What is Loan Prepayment?",
      content: "Loan prepayment refers to making extra lump-sum payments towards your outstanding loan principal balance before the scheduled monthly installments are due. Doing so directly reduces the principal debt, leading to significant interest savings and a shorter repayment tenure."
    },
    {
      type: "formula",
      title: "Loan Prepayment Interest Savings Calculation",
      formula: "Interest Saved = Scheduled Cumulative Interest - Revised Amortized Interest After Prepayment",
      variables: [
        "Scheduled Cumulative Interest: Total interest paid if regular monthly EMIs are made for the full tenure.",
        "Revised Amortized Interest: Total interest payable when outstanding principal is reduced by extra payments."
      ]
    },
    {
      type: "example",
      title: "Worked Prepayment Example (₹20 Lakh Home Loan)",
      inputs: { "Outstanding Principal": "₹20,00,000", "Remaining Tenure": "15 Years", "Interest Rate": "8.5%", "Prepayment Amount": "₹2,00,000" },
      steps: [
        "Original remaining interest: ₹15,45,050.",
        "A ₹2,00,000 lump-sum is paid to principal, reducing it instantly to ₹18,00,000.",
        "Calculated remaining interest falls to ₹12,01,102 (tenure shortened from 180 to ~150 months)."
      ],
      result: "Interest Saved = ₹3,43,948. Tenure Shortened by ~30 months."
    },
    {
      type: "sources",
      title: "Regulatory Source Guidelines",
      items: [
        { name: "Reserve Bank of India (RBI) Regulations on Prepayment Charges Elimination", url: "https://www.rbi.org.in" }
      ]
    }
  ]
};
