export default {
  title: "Age Calculations Reference Guide",
  disclaimer: "Calculations are for informational and educational purposes only. Mathematical calculations based on Gregorian calendar rules are exact.",
  lastUpdated: "August 2026",
  sections: [
    {
      type: "intro",
      title: "How Age is Calculated",
      content: "An age calculator determines the exact duration between a birth date and a target date. It expresses the result in years, months, and days, taking into account varying month lengths and leap year adjustments."
    },
    {
      type: "text",
      title: "Handling Month Boundaries and Leap Years",
      paragraphs: [
        "Months have varying lengths (28, 29, 30, or 31 days). When subtracting dates, the calculator borrows days from the preceding month based on its specific length.",
        "Leap years add a 29th day to February every 4 years. This calculator automatically adjusts for leap years when computing exact elapsed days over multiple decades."
      ]
    },
    {
      type: "example",
      title: "Worked Age Example",
      inputs: { "Birth Date": "15 May 1995", "Target Date": "20 August 2026" },
      steps: [
        "Calculate years: 2026 - 1995 = 31 years.",
        "Calculate months: May to August is 3 months.",
        "Calculate days: 20 - 15 = 5 days."
      ],
      result: "Exact Age = 31 Years, 3 Months, and 5 Days."
    }
  ]
};
