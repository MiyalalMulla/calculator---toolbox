export default {
  title: "Scientific Calculator Reference Guide",
  disclaimer: "Calculations are mathematically exact based on standard IEEE 754 floating point arithmetic rules.",
  lastUpdated: "August 2026",
  sections: [
    {
      type: "intro",
      title: "Order of Mathematical Operations",
      content: "Scientific calculators evaluate mathematical expressions according to the order of operations, commonly abbreviated as PEMDAS (Parentheses, Exponents, Multiplication & Division, Addition & Subtraction) or BODMAS."
    },
    {
      type: "text",
      title: "Trigonometric and Logarithmic Functions",
      paragraphs: [
        "1. Trigonometry: Functions like Sine (sin), Cosine (cos), and Tangent (tan) are calculated in degrees or radians. Ensure your mode matches your equation.",
        "2. Logarithms: Common logarithm (log) uses base-10, whereas natural logarithm (ln) uses base-e (Euler's number, approximately 2.71828)."
      ]
    },
    {
      type: "example",
      title: "Order of Operations Example",
      inputs: { "Expression": "3 + 5 * 2^3" },
      steps: [
        "Evaluate exponent: 2^3 = 8. Expression becomes: 3 + 5 * 8.",
        "Evaluate multiplication: 5 * 8 = 40. Expression becomes: 3 + 40.",
        "Evaluate addition: 3 + 40 = 43."
      ],
      result: "Computed Result = 43."
    }
  ]
};
