export default {
  title: "Public Provident Fund (PPF) Reference Guide",
  disclaimer: "PPF rules, interest rates, and tax limits are subject to change by the Ministry of Finance, Government of India. Calculations represent general estimates.",
  lastUpdated: "August 2026",
  sections: [
    {
      type: "intro",
      title: "What is a Public Provident Fund (PPF)?",
      content: "The Public Provident Fund (PPF) is a popular long-term savings-cum-investment scheme introduced by the Ministry of Finance in India. It offers guaranteed tax-free returns, sovereign safety, and tax benefits under Section 80C, making it a cornerstone of conservative retirement planning."
    },
    {
      type: "formula",
      title: "PPF Interest Compounding Formula",
      formula: "F = P * [ ( (1 + r)^t - 1 ) / r ]",
      variables: [
        "F = Final maturity amount.",
        "P = Annual contribution amount.",
        "r = Annual interest rate (currently 7.1% p.a., compounded annually).",
        "t = Total maturity period (15 years minimum)."
      ]
    },
    {
      type: "example",
      title: "Worked PPF Example",
      inputs: { "Annual Contribution": "₹1,50,000", "Annual Interest": "7.1% p.a.", "Tenure": "15 Years" },
      steps: [
        "PPF compounding happens annually at the end of each fiscal year.",
        "Invested amount: ₹1,50,000 yearly for 15 years = ₹22,50,000.",
        "Accumulated interest accrued: ₹18,18,209."
      ],
      result: "Total Invested = ₹22,50,000. Interest Earned = ₹18,18,209. Maturity Value = ₹40,68,209."
    },
    {
      type: "text",
      title: "EEE Tax Category Status",
      paragraphs: [
        "PPF belongs to the Exempt-Exempt-Exempt (EEE) tax category under Indian tax laws:",
        "1. Contributions: Annual contributions up to ₹1,50,000 are deductible from taxable income under Section 80C.",
        "2. Interest Accrued: Annual interest earned is fully exempt from wealth and income tax.",
        "3. Maturity Value: The entire corpus withdrawn at maturity after 15 years is 100% tax-free."
      ]
    },
    {
      type: "sources",
      title: "Official Government Portals",
      items: [
        { name: "Ministry of Finance — National Savings Institute PPF Rates", url: "https://www.nsiindia.gov.in" }
      ]
    }
  ]
};
