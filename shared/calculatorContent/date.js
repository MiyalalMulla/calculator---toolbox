export default {
  title: "Date Calculations Reference Guide",
  disclaimer: "Calculations are for informational and educational purposes only. Mathematical calculations based on Gregorian calendar rules are exact.",
  lastUpdated: "August 2026",
  sections: [
    {
      type: "intro",
      title: "Adding or Subtracting Days from Dates",
      content: "This calculator helps you add or subtract days, weeks, months, or years from any target date. It is commonly used for calculating invoice due dates, project deadlines, pregnancy timelines, and tracking historical calendars."
    },
    {
      type: "formula",
      title: "Date Difference Algorithm",
      formula: "Elapsed Days = SerialDate(End) - SerialDate(Start)",
      variables: [
        "SerialDate: Conversion of dates into integer values representing elapsed days since a historical epoch (e.g. 1 January 1970)."
      ]
    },
    {
      type: "example",
      title: "Worked Date Calculation Example",
      inputs: { "Start Date": "1 January 2026", "Days to Add": "90 Days" },
      steps: [
        "Add 31 days of January: moves to 1 February.",
        "Add 28 days of February (non-leap year): moves to 1 March.",
        "Add remaining 31 days: moves to 1 April."
      ],
      result: "Target Date = 1 April 2026."
    }
  ]
};
