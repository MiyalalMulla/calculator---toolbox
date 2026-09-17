export const studentTools = [
  {
    id: "gpa",
    slug: "gpa-calculator",
    name: "GPA Calculator",
    category: "student",
    description: "Calculate your semester or cumulative Grade Point Average (GPA) based on class credits and letter grades.",
    searchTerms: ["gpa", "gpa calculator", "grades", "college gpa", "high school gpa", "grade point average"],
    seoTitle: "GPA Calculator — Semester & Cumulative GPA | ToolBox",
    seoDescription: "Calculate semester or cumulative Grade Point Average (GPA). Customizable letter grades scales and class credit hours.",
    customComponent: "GPACalculator",
    educationalContent: [{ title: "How is GPA Calculated?", paragraphs: ["GPA is calculated by dividing the total number of grade points earned by the total number of credit hours attempted. Each letter grade corresponds to a numeric value (e.g. A = 4.0, B = 3.0, C = 2.0)."] }],
    faqs: []
  },
  {
    id: "grade",
    slug: "grade-calculator",
    name: "Grade Calculator",
    category: "student",
    description: "Determine what score you need on your final exam to achieve a target overall class grade.",
    searchTerms: ["grade", "grade calculator", "final grade", "test grade", "final exam weight"],
    seoTitle: "Grade Calculator — Final Exam Grade Calculator | ToolBox",
    seoDescription: "Find out what score you need on your final exam to pass or achieve a target class grade, based on current term grades and final weight.",
    inputs: [
      { id: "currentGrade", label: "Current Class Grade (%)", type: "number", defaultValue: 80, min: 0, max: 150, suffix: "%" },
      { id: "targetGrade", label: "Target Class Grade (%)", type: "number", defaultValue: 85, min: 0, max: 150, suffix: "%" },
      { id: "finalWeight", label: "Final Exam Weight (%)", type: "number", defaultValue: 20, min: 1, max: 100, suffix: "%" }
    ],
    outputs: [
      { id: "requiredScore", label: "Required Final Exam Score", type: "percentage" }
    ],
    educationalContent: [{ title: "Final Grade Formula", paragraphs: ["Required Final Grade = [Target Grade - Current Grade * (1 - Weight / 100)] / (Weight / 100)"] }],
    faqs: []
  },
  {
    id: "pomodoro",
    slug: "pomodoro-timer",
    name: "Pomodoro Timer",
    category: "student",
    description: "A time-management tool utilizing 25-minute study intervals separated by short 5-minute breaks.",
    searchTerms: ["pomodoro", "study timer", "focus time", "productivity", "break timer"],
    seoTitle: "Pomodoro Timer — Study Timer Online | ToolBox",
    seoDescription: "Increase productivity using the Pomodoro study timer. Custom focus, short break, and long break intervals.",
    customComponent: "PomodoroTimer",
    educationalContent: [{ title: "The Pomodoro Technique", paragraphs: ["Developed by Francesco Cirillo in the late 1980s, the technique uses a timer to break work down into intervals, traditionally 25 minutes in length, separated by short breaks. These intervals are named pomodoros, the Italian word for tomato, after the tomato-shaped kitchen timer Cirillo used."] }],
    faqs: []
  },
  {
    id: "study-timer",
    slug: "study-timer",
    name: "Study Timer",
    category: "student",
    description: "Custom stopwatch and timer to track study sessions and intervals.",
    searchTerms: ["study timer", "stopwatch", "session tracker", "study helper"],
    seoTitle: "Study Timer — Track Study Hours Online | ToolBox",
    seoDescription: "Track your study hours with a simple stop clock or set countdown alerts for exam preparation sessions.",
    customComponent: "StudyTimer",
    educationalContent: [],
    faqs: []
  },
  {
    id: "math-tools",
    slug: "math-tools",
    name: "Math Tools",
    category: "student",
    description: "Explore quick math references and tools including primary factors, GCD, LCM, and equation solvers.",
    searchTerms: ["math tools", "gcd", "lcm", "prime factors", "algebra math"],
    seoTitle: "Math Tools — GCD, LCM & Prime Factors | ToolBox",
    seoDescription: "Solve simple math problems online. Calculate Least Common Multiple (LCM), Greatest Common Divisor (GCD), and prime factors.",
    customComponent: "MathTools",
    educationalContent: [],
    faqs: []
  }
];
