export const generalCalculators = [
  {
    id: "percentage",
    slug: "percentage-calculator",
    name: "Percentage Calculator",
    category: "calculators",
    description: "Calculate percentages, percentage increases, decreases, and fractions quickly and accurately.",
    searchTerms: ["percentage", "percent", "increase", "decrease", "ratio"],
    seoTitle: "Percentage Calculator — Calculate Percentages Online | ToolBox",
    seoDescription: "Free online percentage calculator. Calculate percentage difference, find what percent a number is of another, percentage increase/decrease, and fractions.",
    inputs: [
      { id: "type", label: "Calculation Type", type: "select", defaultValue: "of", options: [
        { label: "What is X% of Y?", value: "of" },
        { label: "X is what percent of Y?", value: "percent" },
        { label: "Percentage increase/decrease from X to Y", value: "change" }
      ]},
      { id: "x", label: "Value X", type: "number", defaultValue: 10, min: 0 },
      { id: "y", label: "Value Y", type: "number", defaultValue: 100, min: 0 }
    ],
    outputs: [
      { id: "result", label: "Result", type: "number" }
    ],
    educationalContent: [
      { title: "What is a Percentage?", paragraphs: ["A percentage represents a number or ratio expressed as a fraction of 100. It is denoted using the percent sign '%'. Percentages are widely used in daily life to represent discounts, interest rates, tax rates, changes in value, and comparative proportions."] },
      { title: "How to Calculate Percentages", paragraphs: [
        "1. What is X% of Y: Formula: (X / 100) * Y",
        "2. X is what percent of Y: Formula: (X / Y) * 100",
        "3. Percentage Change from X to Y: Formula: ((Y - X) / X) * 100"
      ]}
    ],
    faqs: [
      { question: "How do I calculate a percentage increase?", answer: "To calculate percentage increase, subtract the original value from the new value, divide by the original value, and multiply by 100." },
      { question: "Can a percentage exceed 100%?", answer: "Yes, a percentage can exceed 100% when the comparative value is larger than the original value, representing growth of more than double." }
    ]
  },
  {
    id: "age",
    slug: "age-calculator",
    name: "Age Calculator",
    category: "calculators",
    description: "Calculate your exact age in years, months, days, hours, and minutes based on your date of birth.",
    searchTerms: ["age", "birthday", "birth date", "exact age", "how old am i"],
    seoTitle: "Age Calculator — Calculate Exact Age | ToolBox",
    seoDescription: "Find your exact age in years, months, weeks, days, hours, and minutes since birth. Get countdown to your next birthday.",
    inputs: [
      { id: "dob", label: "Date of Birth", type: "date", defaultValue: "1990-01-01" },
      { id: "targetDate", label: "Age at Date", type: "date", defaultValue: "" } // Defaults to today dynamically
    ],
    outputs: [
      { id: "years", label: "Years", type: "number" },
      { id: "months", label: "Months", type: "number" },
      { id: "days", label: "Days", type: "number" },
      { id: "nextBirthday", label: "Days until next Birthday", type: "number" }
    ],
    educationalContent: [
      { title: "How Age is Calculated", paragraphs: ["Age is typically calculated as the time elapsed from a person's birth date to a target date. Due to varying days in months (28, 29, 30, 31) and leap years, calculating exact elapsed days requires keeping track of calendar month boundaries."] }
    ],
    faqs: [
      { question: "Does the age calculator account for leap years?", answer: "Yes, our age calculator accurately calculates the correct number of years and days by adjusting for leap years." }
    ]
  },
  {
    id: "bmi",
    slug: "bmi-calculator",
    name: "BMI Calculator",
    category: "calculators",
    description: "Calculate Body Mass Index (BMI) for adults based on weight and height in metric or imperial units.",
    searchTerms: ["bmi", "body mass index", "weight status", "obesity", "health status"],
    seoTitle: "BMI Calculator — Calculate Body Mass Index Online | ToolBox",
    seoDescription: "Calculate your Body Mass Index (BMI) easily. Supports metric and imperial units. Check your weight status category instantly.",
    inputs: [
      { id: "unit", label: "Unit System", type: "select", defaultValue: "metric", options: [
        { label: "Metric (kg, cm)", value: "metric" },
        { label: "Imperial (lbs, inches)", value: "imperial" }
      ]},
      { id: "weight", label: "Weight", type: "number", defaultValue: 70, min: 1 },
      { id: "height", label: "Height", type: "number", defaultValue: 175, min: 1 }
    ],
    outputs: [
      { id: "bmi", label: "BMI Value", type: "number" },
      { id: "status", label: "Weight Status", type: "text" }
    ],
    educationalContent: [
      { title: "What is BMI?", paragraphs: ["Body Mass Index (BMI) is a simple measurement of a person's weight relative to their height. It is a widely used screening tool to categorize individuals as underweight, normal weight, overweight, or obese."] },
      { title: "BMI Formulas", paragraphs: [
        "Metric Formula: BMI = Weight (kg) / [Height (m)]²",
        "Imperial Formula: BMI = (Weight (lbs) / [Height (in)]²) * 703"
      ]}
    ],
    faqs: [
      { question: "What is a healthy BMI range?", answer: "According to the World Health Organization (WHO), a healthy BMI range for adults is between 18.5 and 24.9." },
      { question: "Does BMI apply to muscle builders?", answer: "No, BMI does not distinguish between muscle mass and fat tissue. Muscle builders or athletes may have high BMIs but low body fat percentages." }
    ]
  },
  {
    id: "date",
    slug: "date-calculator",
    name: "Date Calculator",
    category: "calculators",
    description: "Add or subtract days, weeks, months, or years from a date, or calculate the difference between two dates.",
    searchTerms: ["date", "calendar", "days between", "add days", "subtract days", "date difference"],
    seoTitle: "Date Calculator — Days Between Dates | ToolBox",
    seoDescription: "Calculate the exact number of days, weeks, months, and years between two dates, or add/subtract time from a given date.",
    inputs: [
      { id: "mode", label: "Mode", type: "select", defaultValue: "difference", options: [
        { label: "Difference between two dates", value: "difference" },
        { label: "Add/Subtract days from date", value: "add_sub" }
      ]},
      { id: "startDate", label: "Start Date", type: "date", defaultValue: "2026-01-01" },
      { id: "endDate", label: "End Date", type: "date", defaultValue: "2026-12-31" },
      { id: "days", label: "Days to Add/Subtract", type: "number", defaultValue: 30 },
      { id: "operation", label: "Operation", type: "select", defaultValue: "add", options: [
        { label: "Add (+)", value: "add" },
        { label: "Subtract (-)", value: "sub" }
      ]}
    ],
    outputs: [
      { id: "result", label: "Result", type: "text" }
    ],
    educationalContent: [
      { title: "Days Between Dates", paragraphs: ["This tool calculates the days or time spans between two calendar dates, counting all leap days and differing month lengths, which is useful for tracking project timelines, contracts, or planning schedules."] }
    ],
    faqs: [
      { question: "Is the start date included in the calculation?", answer: "By default, the date calculator counts the elapsed duration between two dates (excluding the start day itself, so start date to start date + 1 is 1 day). You can manually add 1 day to the result if you wish to include both start and end days." }
    ]
  },
  {
    id: "time",
    slug: "time-calculator",
    name: "Time Calculator",
    category: "calculators",
    description: "Add or subtract time values (hours, minutes, seconds) or calculate time differences.",
    searchTerms: ["time", "hours", "minutes", "seconds", "duration", "time diff"],
    seoTitle: "Time Calculator — Add & Subtract Time | ToolBox",
    seoDescription: "Easily add or subtract hours, minutes, and seconds, or compute the elapsed time duration between two time stamps.",
    inputs: [
      { id: "mode", label: "Mode", type: "select", defaultValue: "add_sub", options: [
        { label: "Add/Subtract time blocks", value: "add_sub" },
        { label: "Duration between two times", value: "duration" }
      ]},
      { id: "time1", label: "Time 1", type: "text", defaultValue: "05:30:00", placeholder: "hh:mm:ss" },
      { id: "time2", label: "Time 2", type: "text", defaultValue: "02:15:00", placeholder: "hh:mm:ss" },
      { id: "operation", label: "Operation", type: "select", defaultValue: "add", options: [
        { label: "Add (+)", value: "add" },
        { label: "Subtract (-)", value: "sub" }
      ]}
    ],
    outputs: [
      { id: "result", label: "Resulting Duration", type: "text" }
    ],
    educationalContent: [
      { title: "Calculating Time Durations", paragraphs: ["Calculations on time must account for the base-60 system (60 seconds = 1 minute, 60 minutes = 1 hour). When adding or subtracting, values carry over or borrow from the larger time unit accordingly."] }
    ],
    faqs: [
      { question: "How do I input time?", answer: "Use the format HH:MM:SS (Hours:Minutes:Seconds) or decimal hours depending on the calculation mode selected." }
    ]
  },
  {
    id: "discount",
    slug: "discount-calculator",
    name: "Discount Calculator",
    category: "calculators",
    description: "Find the final price of an item after applying discounts, percentage off, and sales tax.",
    searchTerms: ["discount", "sale", "percent off", "price cut", "shopping", "savings"],
    seoTitle: "Discount Calculator — Calculate Sale Price Online | ToolBox",
    seoDescription: "Find out how much money you save on sale items. Estimate final price after discount percentage, multiple discounts, and sales tax.",
    inputs: [
      { id: "price", label: "Original Price", type: "number", defaultValue: 100, min: 0, prefix: "$" },
      { id: "discount", label: "Discount (%)", type: "number", defaultValue: 20, min: 0, max: 100, suffix: "%" },
      { id: "tax", label: "Sales Tax (%)", type: "number", defaultValue: 8, min: 0, suffix: "%" }
    ],
    outputs: [
      { id: "salePrice", label: "Sale Price (Before Tax)", type: "currency" },
      { id: "savings", label: "You Save", type: "currency" },
      { id: "finalPrice", label: "Final Price (With Tax)", type: "currency" }
    ],
    educationalContent: [
      { title: "How to Calculate Discounts", paragraphs: [
        "1. Calculate savings: Savings = Original Price * (Discount / 100)",
        "2. Calculate sale price: Sale Price = Original Price - Savings",
        "3. Calculate final price with tax: Final Price = Sale Price * (1 + Tax / 100)"
      ]}
    ],
    faqs: [
      { question: "How do I stack discounts?", answer: "Apply the first discount percentage to the original price, then apply the second discount percentage to the resulting sale price." }
    ]
  },
  {
    id: "tip",
    slug: "tip-calculator",
    name: "Tip Calculator",
    category: "calculators",
    description: "Calculate tip amounts for restaurant bills, bar tabs, and split the total cost among multiple people.",
    searchTerms: ["tip", "gratuity", "restaurant bill", "bill split", "split tab"],
    seoTitle: "Tip Calculator — Calculate & Split Bills | ToolBox",
    seoDescription: "Quickly calculate tips and split restaurant bills among friends. Enter bill amount, tip percentage, and number of people.",
    inputs: [
      { id: "bill", label: "Bill Amount", type: "number", defaultValue: 50, min: 0, prefix: "$" },
      { id: "tipPercent", label: "Tip Percentage", type: "number", defaultValue: 15, min: 0, suffix: "%" },
      { id: "people", label: "Number of People", type: "number", defaultValue: 2, min: 1 }
    ],
    outputs: [
      { id: "tipAmount", label: "Total Tip", type: "currency" },
      { id: "totalAmount", label: "Total Bill (With Tip)", type: "currency" },
      { id: "tipPerPerson", label: "Tip Per Person", type: "currency" },
      { id: "totalPerPerson", label: "Total Per Person", type: "currency" }
    ],
    educationalContent: [
      { title: "Tip Calculations", paragraphs: ["Tip Amount = Bill Amount * (Tip Percentage / 100). Total Amount = Bill Amount + Tip Amount. Split calculations simply divide the total tip or overall bill by the number of paying people."] }
    ],
    faqs: [
      { question: "What is a standard tip rate?", answer: "In the United States, a standard tip rate for average table service is 15% to 20% of the pre-tax bill amount." }
    ]
  },
  {
    id: "fraction",
    slug: "fraction-calculator",
    name: "Fraction Calculator",
    category: "calculators",
    description: "Add, subtract, multiply, and divide fractions. Convert fractions to decimals and mixed numbers.",
    searchTerms: ["fraction", "numerator", "denominator", "math fractions", "simplify fraction"],
    seoTitle: "Fraction Calculator — Simplify & Convert Fractions | ToolBox",
    seoDescription: "Perform standard arithmetic operations on fractions. Simplify fractions, add, subtract, multiply, divide, and convert to decimal values.",
    inputs: [
      { id: "num1", label: "Numerator 1", type: "number", defaultValue: 1 },
      { id: "den1", label: "Denominator 1", type: "number", defaultValue: 2 },
      { id: "op", label: "Operation", type: "select", defaultValue: "add", options: [
        { label: "Add (+)", value: "add" },
        { label: "Subtract (-)", value: "sub" },
        { label: "Multiply (×)", value: "mul" },
        { label: "Divide (÷)", value: "div" }
      ]},
      { id: "num2", label: "Numerator 2", type: "number", defaultValue: 1 },
      { id: "den2", label: "Denominator 2", type: "number", defaultValue: 3 }
    ],
    outputs: [
      { id: "fractionResult", label: "Fraction Result", type: "text" },
      { id: "decimalResult", label: "Decimal Result", type: "number" }
    ],
    educationalContent: [
      { title: "Operations on Fractions", paragraphs: ["Fractions consist of a numerator (top) and denominator (bottom). To add or subtract, denonimators must be made common by finding their least common multiple. To multiply, multiply numerators and denominators. To divide, multiply by the reciprocal of the second fraction."] }
    ],
    faqs: [
      { question: "What is a mixed number?", answer: "A mixed number represents a whole number combined with a proper fraction (e.g., 1 1/2)." }
    ]
  },
  {
    id: "scientific",
    slug: "scientific-calculator",
    name: "Scientific Calculator",
    category: "calculators",
    description: "Perform advanced mathematical, trigonometric, and logarithmic calculations using a secure expression parser.",
    searchTerms: ["scientific calculator", "math calculator", "sin cos tan", "square root", "exponent", "algebra"],
    seoTitle: "Scientific Calculator — Free Online Math Calculator | ToolBox",
    seoDescription: "Solve advanced algebra, calculus, and trigonometry equations. Secure expression-based scientific calculator with no unsafe code execution.",
    customComponent: "ScientificCalculator",
    educationalContent: [
      { title: "About Scientific Calculators", paragraphs: ["A scientific calculator handles operations like trignometry, logarithms, exponentials, factorials, and constants (pi, e), following correct operator precedence rules (PEMDAS/BODMAS)."] }
    ],
    faqs: [
      { question: "How does the expression parser work?", answer: "The calculator parses input expressions token by token, building an abstract syntax tree to safely execute mathematical operations without using unsafe functions like eval()." }
    ]
  },
  {
    id: "statistics",
    slug: "statistics-calculator",
    name: "Statistics Calculator",
    category: "calculators",
    description: "Calculate standard statistical measures for a dataset, including mean, median, mode, standard deviation, and variance.",
    searchTerms: ["statistics", "mean", "median", "mode", "standard deviation", "variance", "range"],
    seoTitle: "Statistics Calculator — Calculate Mean, Median & SD | ToolBox",
    seoDescription: "Find statistical markers for any numeric list. Calculate mean, median, mode, sample & population standard deviation, variance, and range.",
    inputs: [
      { id: "data", label: "Enter numbers (separated by commas)", type: "text", defaultValue: "10, 15, 20, 25, 30" }
    ],
    outputs: [
      { id: "count", label: "Count (n)", type: "number" },
      { id: "mean", label: "Mean (Average)", type: "number" },
      { id: "median", label: "Median", type: "number" },
      { id: "mode", label: "Mode", type: "text" },
      { id: "range", label: "Range", type: "number" },
      { id: "variance", label: "Sample Variance", type: "number" },
      { id: "sd", label: "Sample Standard Deviation", type: "number" }
    ],
    educationalContent: [
      { title: "Standard Statistical Measures", paragraphs: [
        "Mean: Sum of all data divided by the total count.",
        "Median: The middle value when values are ordered from smallest to largest.",
        "Standard Deviation: A measure of the dispersion or spread of the data relative to its mean."
      ]}
    ],
    faqs: [
      { question: "What is the difference between sample and population standard deviation?", answer: "Sample SD uses Bessel's correction (dividing by n-1), while Population SD divides by the exact population count (n). This calculator computes the sample SD by default." }
    ]
  },
  {
    id: "average",
    slug: "average-calculator",
    name: "Average Calculator",
    category: "calculators",
    description: "Find the mathematical average (arithmetic mean) of a group of numbers.",
    searchTerms: ["average", "mean", "arithmetic mean", "midpoint"],
    seoTitle: "Average Calculator — Calculate Mathematical Mean | ToolBox",
    seoDescription: "Find the mathematical average of a set of values. Supports standard decimal values, commas, and space separators.",
    inputs: [
      { id: "data", label: "Numbers (separated by commas)", type: "text", defaultValue: "85, 90, 78, 92, 88" }
    ],
    outputs: [
      { id: "average", label: "Average Value", type: "number" },
      { id: "sum", label: "Sum of Values", type: "number" }
    ],
    educationalContent: [
      { title: "Calculating Averages", paragraphs: ["The arithmetic average is the sum of a list of numbers divided by the count of numbers in that list. It represents a central value of the dataset."] }
    ],
    faqs: [
      { question: "Can I enter negative numbers?", answer: "Yes, negative numbers are supported and will be summed into the total properly." }
    ]
  },
  {
    id: "ratio",
    slug: "ratio-calculator",
    name: "Ratio Calculator",
    category: "calculators",
    description: "Simplify ratios, find missing values in equivalent ratios, or divide a quantity by a ratio.",
    searchTerms: ["ratio", "simplify ratio", "proportion", "scaling", "equivalent ratios"],
    seoTitle: "Ratio Calculator — Simplify & Solve Proportions | ToolBox",
    seoDescription: "Simplify ratios to their lowest terms. Find missing ratio variables or scale proportions for recipes, construction, and mapping.",
    inputs: [
      { id: "mode", label: "Mode", type: "select", defaultValue: "simplify", options: [
        { label: "Simplify Ratio (A:B)", value: "simplify" },
        { label: "Find Missing Value (A:B = C:D)", value: "solve" }
      ]},
      { id: "a", label: "Value A", type: "number", defaultValue: 12 },
      { id: "b", label: "Value B", type: "number", defaultValue: 16 },
      { id: "c", label: "Value C", type: "number", defaultValue: 3 },
      { id: "d", label: "Value D (solve for this if blank)", type: "number", defaultValue: 0 }
    ],
    outputs: [
      { id: "result", label: "Result", type: "text" }
    ],
    educationalContent: [
      { title: "Ratios and Proportions", paragraphs: ["A ratio compares two quantities. Simplifying a ratio involves dividing both terms by their greatest common divisor (GCD). A proportion states that two ratios are equal."] }
    ],
    faqs: [
      { question: "What does scaling a ratio mean?", answer: "Scaling means multiplying or dividing all numbers in the ratio by the same factor, keeping the relationship identical." }
    ]
  },
  {
    id: "probability",
    slug: "probability-calculator",
    name: "Probability Calculator",
    category: "calculators",
    description: "Calculate the probability of single, multiple independent, and dependent events.",
    searchTerms: ["probability", "odds", "chance", "statistics", "likelihood"],
    seoTitle: "Probability Calculator — Calculate Odds & Chance | ToolBox",
    seoDescription: "Calculate the mathematical probability of event occurrences. Analyze odds, single events, and compound event probabilities.",
    inputs: [
      { id: "favorable", label: "Favorable Outcomes (A)", type: "number", defaultValue: 1, min: 0 },
      { id: "total", label: "Total Possible Outcomes (B)", type: "number", defaultValue: 6, min: 1 }
    ],
    outputs: [
      { id: "probability", label: "Probability P(A)", type: "percentage" },
      { id: "decimal", label: "Decimal Value", type: "number" },
      { id: "odds", label: "Odds", type: "text" }
    ],
    educationalContent: [
      { title: "How Probability is Calculated", paragraphs: ["Probability of an event A is given by: P(A) = Favorable Outcomes / Total Outcomes. The value always ranges between 0 (impossible) and 1 (certain)."] }
    ],
    faqs: [
      { question: "What are odds?", answer: "Odds express the ratio of favorable outcomes to unfavorable outcomes (e.g. 1 to 5 for a six-sided die roll of a specific number)." }
    ]
  },
  {
    id: "hours",
    slug: "hours-calculator",
    name: "Hours Calculator",
    category: "calculators",
    description: "Calculate total hours worked based on start times, end times, and lunch breaks for timesheet tracking.",
    searchTerms: ["hours", "timesheet", "work hours", "timecard", "clock in", "salary hours"],
    seoTitle: "Hours Calculator — Timesheet Hours Worked Calculator | ToolBox",
    seoDescription: "Calculate total hours and minutes worked between clock-in and clock-out times. Subtract breaks automatically for timesheets.",
    inputs: [
      { id: "start", label: "Start Time", type: "text", defaultValue: "09:00 AM", placeholder: "e.g., 9:00 AM or 09:00" },
      { id: "end", label: "End Time", type: "text", defaultValue: "05:00 PM", placeholder: "e.g., 5:00 PM or 17:00" },
      { id: "break", label: "Break Duration (Minutes)", type: "number", defaultValue: 60, min: 0 }
    ],
    outputs: [
      { id: "totalHours", label: "Total Hours", type: "number" },
      { id: "formattedResult", label: "Work Duration", type: "text" }
    ],
    educationalContent: [
      { title: "Timesheet Calculation", paragraphs: ["Calculate the elapsed hours from start to end time, convert to total minutes, subtract break minutes, and convert back to decimal hours (e.g., 7 hours 30 mins = 7.5 hours)."] }
    ],
    faqs: [
      { question: "How do I input PM times?", answer: "Use AM/PM notation (e.g., 5:00 PM) or 24-hour time formatting (e.g., 17:00)." }
    ]
  }
];
