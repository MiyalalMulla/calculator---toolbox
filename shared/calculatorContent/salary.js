export default {
  title: "CTC & Take-Home Salary Reference Guide",
  disclaimer: "Salary structures, professional taxes, and provident fund rules vary by employer policy and local state regulations.",
  lastUpdated: "August 2026",
  sections: [
    {
      type: "intro",
      title: "Understanding CTC vs. Gross vs. Net Salary",
      content: "Cost to Company (CTC) is the total annual expenditure an employer incurs on an employee. Gross Salary is the salary package before tax deductions, and Net Salary (or Take-Home Salary) is the actual cash deposited in the employee's bank account after statutory deductions."
    },
    {
      type: "formula",
      title: "Salary Deductions Formulas",
      formula: "Gross Salary = CTC - Employer PF contribution - Group Insurances\nNet (Take-Home) = Gross - Employee PF - Professional Tax - Income Tax (TDS)",
      variables: [
        "Employer PF: 12% of basic salary matched by the company (included in CTC but not in Gross).",
        "Employee PF: 12% deducted from Gross.",
        "Professional Tax (PT): State-level levy (usually capped at ₹200-250/mo)."
      ]
    },
    {
      type: "example",
      title: "Worked Salary Calculation Example",
      inputs: { "Monthly CTC": "₹50,000", "Basic Salary (50%)": "₹25,000" },
      steps: [
        "Employer PF (12% of Basic): 25,000 * 12% = ₹3,000. Gross Salary: 50,000 - 3,000 = ₹47,000.",
        "Employee PF: ₹3,000. Professional Tax: ₹200.",
        "Take-Home Pay: 47,000 - 3,000 - 200 = ₹43,800 (before income tax TDS)."
      ],
      result: "Take-home pay = ₹43,800. Total monthly deductions = ₹6,200."
    }
  ]
};
