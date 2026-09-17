export default {
  title: "Gratuity Reference Guide",
  disclaimer: "Gratuity eligibility and calculations are defined under the Payment of Gratuity Act, 1972. Tax exemptions are subject to Ministry of Finance guidelines.",
  lastUpdated: "August 2026",
  sections: [
    {
      type: "intro",
      title: "What is Gratuity?",
      content: "Gratuity is a monetary reward given by an employer to an employee in appreciation of their continuous services. Under the Payment of Gratuity Act, 1972, employees are eligible for gratuity upon completing a minimum of 5 years of continuous service with an establishment containing 10 or more employees."
    },
    {
      type: "formula",
      title: "Gratuity Calculation Formula",
      formula: "Gratuity = (15 * Last Drawn Salary * Tenure) / 26",
      variables: [
        "Last Drawn Salary: Includes Basic Salary + Dearness Allowance (DA).",
        "Tenure: Rounded to the nearest year (if working 6 months or more in the final year, it rounds up).",
        "26: Represents working days in a month (excluding 4 Sundays)."
      ]
    },
    {
      type: "example",
      title: "Worked Gratuity Example",
      inputs: { "Last Drawn Salary": "₹50,000", "Continuous Service": "10 Years 7 Months (rounds to 11)" },
      steps: [
        "Round tenure to nearest year: 10 years 7 months rounds to 11 years.",
        "Apply formula: Gratuity = (15 * 50000 * 11) / 26.",
        "Calculate result: 8,250,000 / 26 = ₹3,17,308."
      ],
      result: "Total Gratuity Payable = ₹3,17,308. Max tax-free limit: ₹20 Lakhs."
    },
    {
      type: "sources",
      title: "Statutory References",
      items: [
        { name: "Ministry of Labour and Employment — Payment of Gratuity Act 1972 Rules", url: "https://labour.gov.in" }
      ]
    }
  ]
};
