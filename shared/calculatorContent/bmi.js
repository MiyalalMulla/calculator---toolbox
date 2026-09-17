export default {
  title: "Body Mass Index (BMI) Reference Guide",
  disclaimer: "This calculator provides general informational estimates and is not a medical diagnosis. Consult a qualified healthcare professional for medical advice.",
  lastUpdated: "August 2026",
  sections: [
    {
      type: "intro",
      title: "What is BMI?",
      content: "Body Mass Index (BMI) is a simple numerical calculation of a person's weight relative to their height. It is widely used by healthcare providers, sports professionals, and individuals as a quick screening tool to categorize body weight status and assess potential risk factors associated with underweight, overweight, or obesity."
    },
    {
      type: "formula",
      title: "BMI Calculation Formulas",
      formula: "Metric: BMI = Weight (kg) / [Height (m)]²\nImperial: BMI = (Weight (lbs) / [Height (in)]²) * 703",
      variables: [
        "Weight: Measured in kilograms (metric) or pounds (imperial).",
        "Height: Measured in meters (metric) or inches (imperial).",
        "703: A conversion scaling factor used to translate imperial units to metric equivalents."
      ]
    },
    {
      type: "table",
      title: "WHO Adult BMI Categories & Ranges",
      headers: ["Classification", "BMI Range (kg/m²)", "Health Risk Category"],
      rows: [
        ["Severe Thinness", "< 16.0", "Increased nutritional deficiency risk"],
        ["Moderate Thinness", "16.0 – 16.9", "Moderate health risk"],
        ["Mild Thinness", "17.0 – 18.4", "Mild health risk"],
        ["Normal Weight", "18.5 – 24.9", "Minimal risk / Ideal range"],
        ["Overweight", "25.0 – 29.9", "Increased cardiovascular risk"],
        ["Obese Class I (Moderate)", "30.0 – 34.9", "High health risk"],
        ["Obese Class II (Severe)", "35.0 – 39.9", "Very high health risk"],
        ["Obese Class III (Morbid)", ">= 40.0", "Extremely high health risk"]
      ]
    },
    {
      type: "example",
      title: "Step-by-Step BMI Calculation Example",
      inputs: { "Weight": "70 kg", "Height": "175 cm (1.75 m)" },
      steps: [
        "Convert height to meters: 175 cm = 1.75 meters.",
        "Square the height value: 1.75 * 1.75 = 3.0625 m².",
        "Divide weight by squared height: 70 / 3.0625 = 22.86 kg/m²."
      ],
      result: "BMI ≈ 22.9 (Normal Weight category)"
    },
    {
      type: "text",
      title: "BMI for Children and Teenagers",
      paragraphs: [
        "While adult BMI classifications rely on static ranges, children and teenagers (ages 2 to 19) must be evaluated using growth percentiles relative to other children of the same age and sex.",
        "A child's body fat composition changes dynamically as they grow, and rates of growth vary significantly between boys and girls. For this reason, percentiles are used: underweight (< 5th percentile), healthy weight (5th to 85th percentile), overweight (85th to 95th percentile), and obese (>= 95th percentile)."
      ]
    },
    {
      type: "text",
      title: "Key Limitations of BMI Measurements",
      paragraphs: [
        "1. Muscular Individuals / Athletes: BMI cannot differentiate between skeletal muscle weight and fat tissue. Muscle is denser than fat, meaning highly fit athletes or bodybuilders may register as 'overweight' or 'obese' despite having low body fat percentages.",
        "2. Aging Populations: Older adults naturally lose bone density and muscle mass over time (sarcopenia), replacing it with fat. They might show a 'normal' BMI even if their overall body fat percentage is elevated.",
        "3. Pregnant and Lactating Women: Weight fluctuations due to pregnancy make BMI calculations inaccurate for tracking personal body composition status during these periods."
      ]
    },
    {
      type: "sources",
      title: "Authoritative Medical References",
      items: [
        { name: "World Health Organization (WHO) BMI Classifications", url: "https://www.who.int/data/gho/data/themes/topics/topic-details/gho/body-mass-index" },
        { name: "Centers for Disease Control and Prevention (CDC) Healthy Weight Indicators", url: "https://www.cdc.gov/healthyweight/assessing/bmi/index.html" }
      ]
    }
  ]
};
