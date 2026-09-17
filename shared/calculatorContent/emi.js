export default {
  title: "Equated Monthly Installment (EMI) Reference Guide",
  disclaimer: "Calculations are for informational and educational purposes only. Actual rates, fees, taxes, eligibility, and terms may vary by lender, institution, government rules, or individual circumstances.",
  lastUpdated: "August 2026",
  sections: [
    {
      type: "intro",
      title: "What is a Loan EMI?",
      content: "An Equated Monthly Installment (EMI) is a fixed payment amount made by a borrower to a financial lender at a specified calendar date each month. EMIs are structured so that they pay down both the monthly interest accrued and a portion of the original loan principal amount, ensuring the loan is paid off in full over the agreed tenure."
    },
    {
      type: "formula",
      title: "Monthly Reducing Balance EMI Formula",
      formula: "EMI = [P * r * (1 + r)^n] / [(1 + r)^n - 1]",
      variables: [
        "P = Principal loan amount (the original borrowed sum).",
        "r = Monthly interest rate, calculated as (Annual Interest Rate / 12 / 100).",
        "n = Total loan tenure measured in months (Number of years * 12)."
      ]
    },
    {
      type: "example",
      title: "Step-by-Step Worked EMI Example",
      inputs: { "Loan Principal (P)": "₹10,00,000", "Annual Interest Rate": "8.5% p.a.", "Tenure (n)": "15 Years (180 months)" },
      steps: [
        "Calculate monthly rate (r): 8.5 / 12 / 100 = 0.00708333.",
        "Calculate total months (n): 15 * 12 = 180 months.",
        "Compute compounding term (1 + r)^n: (1 + 0.00708333)^180 = 3.565882.",
        "Apply formula: EMI = [1000000 * 0.00708333 * 3.565882] / [3.565882 - 1] = 25262.36 / 2.565882 = ₹9,847."
      ],
      result: "Monthly EMI = ₹9,847. Total Interest Paid = ₹7,72,525. Total Payments = ₹17,72,525."
    },
    {
      type: "table",
      title: "Impact of Tenure on EMI & Total Interest (₹10 Lakh Loan at 8.5%)",
      headers: ["Loan Tenure", "Monthly EMI", "Total Interest Payable", "Total Cost of Loan"],
      rows: [
        ["5 Years (60 months)", "₹20,517", "₹2,31,000", "₹12,31,000"],
        ["10 Years (120 months)", "₹12,399", "₹4,87,838", "₹14,87,838"],
        ["15 Years (180 months)", "₹9,847", "₹7,72,525", "₹17,72,525"],
        ["20 Years (240 months)", "₹8,678", "₹10,82,776", "₹20,82,776"],
        ["25 Years (300 months)", "₹8,052", "₹14,15,684", "₹24,15,684"],
        ["30 Years (360 months)", "₹7,689", "₹17,68,095", "₹27,68,095"]
      ]
    },
    {
      type: "text",
      title: "How Loan Prepayment Affects Your Debt",
      paragraphs: [
        "Prepaying a portion of your outstanding loan balance acts as a direct reduction of your loan principal. Because reducing balance interest is calculated purely on the outstanding principal, making prepayments immediately lowers your future accrued interest.",
        "Borrowers can typically choose between two options upon prepaying: reducing their future monthly EMI (keeping the tenure same) or shortening the loan tenure (keeping the EMI amount same). Shortening the tenure yields significantly higher interest savings over time."
      ]
    },
    {
      type: "text",
      title: "Reducing Balance Rate vs. Flat Interest Rate",
      paragraphs: [
        "In a Reducing Balance Rate (used by almost all commercial banks), interest is calculated on the remaining loan principal. As you pay off principal, the interest component decreases.",
        "In a Flat Interest Rate, interest is calculated on the full original principal for the entire duration of the loan. A flat rate of 8.5% is significantly more expensive in absolute terms than a reducing balance rate of 8.5%."
      ]
    },
    {
      type: "sources",
      title: "Official Financial Sources",
      items: [
        { name: "Reserve Bank of India (RBI) Consumer Credit Interest Rates Portal", url: "https://www.rbi.org.in" },
        { name: "National Housing Bank (NHB) Guidelines on Home Loan Terms", url: "https://nhb.org.in" }
      ]
    }
  ]
};
