export default {
  title: "Time Calculations Reference Guide",
  disclaimer: "Calculations are for informational and educational purposes only.",
  lastUpdated: "August 2026",
  sections: [
    {
      type: "intro",
      title: "How Time Calculations Work",
      content: "This calculator adds or subtracts hours, minutes, and seconds. It is useful for tracking working times, timesheet management, sports timing, and media playback timelines."
    },
    {
      type: "formula",
      title: "Time Base Conversion Formula",
      formula: "Total Seconds = (Hours * 3600) + (Minutes * 60) + Seconds",
      variables: [
        "Hours/Minutes/Seconds: Standard units of time in the sexagesimal (base-60) numbering system."
      ]
    },
    {
      type: "example",
      title: "Worked Time Example",
      inputs: { "Start Time": "09:30:00", "Duration Added": "2 Hours 45 Minutes" },
      steps: [
        "Convert hours to minutes: 2 * 60 = 120 minutes.",
        "Add minutes: 120 + 45 = 165 minutes.",
        "Add to base: 9:30 + 165 minutes = 12:15."
      ],
      result: "Target Time = 12:15:00."
    }
  ]
};
