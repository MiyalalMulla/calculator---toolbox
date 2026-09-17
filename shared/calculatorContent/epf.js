export default {
  title: "Employees' Provident Fund (EPF) Reference Guide",
  disclaimer: "EPF rates, salary ceilings, and pension splits are defined by the Employees' Provident Fund Organisation (EPFO). Calculations represent general estimates.",
  lastUpdated: "August 2026",
  sections: [
    {
      type: "intro",
      title: "What is EPF?",
      content: "The Employees' Provident Fund (EPF) is a mandatory savings scheme managed by the EPFO. It requires fixed monthly contributions from both salaried employees and their employers, building a significant corpus for retirement or emergency withdrawals."
    },
    {
      type: "table",
      title: "EPF Contribution Split Structure",
      headers: ["Contributor", "EPF Account Share", "EPS (Pension) Share", "Total Share"],
      rows: [
        ["Employee", "12.0% of Basic Salary + DA", "0.0%", "12.0%"],
        ["Employer", "3.67% of Basic Salary + DA", "8.33% (capped at ₹1,250/mo)", "12.0%"]
      ]
    },
    {
      type: "formula",
      title: "EPF Interest Calculation",
      formula: "Monthly Interest = Outstanding Balance * (Annual Interest Rate / 12)",
      variables: [
        "Outstanding Balance: Running balance of employee and employer EPF contributions.",
        "Annual Interest Rate: Set annually by EPFO (e.g. 8.25% p.a. for FY 24-25)."
      ]
    },
    {
      type: "example",
      title: "Worked EPF Monthly Example",
      inputs: { "Basic Salary + DA": "₹30,000", "EPF Interest Rate": "8.25% p.a." },
      steps: [
        "Employee EPF Contribution: 30,000 * 12% = ₹3,600.",
        "Employer EPS Contribution: Capped at 8.33% of ₹15,000 = ₹1,250.",
        "Employer EPF Contribution: (30,000 * 12%) - 1,250 = ₹2,350.",
        "Total Monthly EPF Addition: 3,600 + 2,350 = ₹5,950."
      ],
      result: "Monthly EPF Credit = ₹5,950. Employer EPS Pension Credit = ₹1,250."
    },
    {
      type: "sources",
      title: "Official EPFO Sources",
      items: [
        { name: "Employees' Provident Fund Organisation (EPFO) India Portal", url: "https://www.epfindia.gov.in" }
      ]
    }
  ]
};
