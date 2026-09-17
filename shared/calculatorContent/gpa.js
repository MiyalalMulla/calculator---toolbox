export default {
  title: "GPA & Weighted Grades Reference Guide",
  disclaimer: "Grade weight systems vary by school, college, and university. Check your institution's specific scoring values.",
  lastUpdated: "August 2026",
  sections: [
    {
      type: "intro",
      title: "What is a Grade Point Average (GPA)?",
      content: "Grade Point Average (GPA) is a standard numerical score representing a student's average academic performance across a semester or entire program. Grades (A, B, C, etc.) are converted to numerical points and weighted by class credit hours."
    },
    {
      type: "formula",
      title: "Weighted GPA Formula",
      formula: "GPA = Sum(Grade Points * Course Credits) / Sum(Course Credits)",
      variables: [
        "Grade Points: Values assigned to grades (e.g. A = 4, B = 3, C = 2).",
        "Course Credits: Credit hours representing the course weight in the curriculum."
      ]
    },
    {
      type: "example",
      title: "Worked GPA Calculation Example",
      inputs: { "Course 1": "Grade A (4.0 points), 3 credits", "Course 2": "Grade B (3.0 points), 4 credits" },
      steps: [
        "Calculate grade points: (4.0 * 3) + (3.0 * 4) = 12 + 12 = 24 points.",
        "Calculate total credits: 3 + 4 = 7 credits.",
        "Divide total points by credits: 24 / 7 = 3.43."
      ],
      result: "GPA = 3.43."
    }
  ]
};
