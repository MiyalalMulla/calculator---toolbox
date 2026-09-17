export const fitnessCalculators = [
  {
    id: "bmi-calculator",
    slug: "bmi-calculator",
    name: "BMI Calculator",
    category: "fitness",
    customComponent: "UnifiedFitnessCalculator",
    description: "Calculate your Body Mass Index (BMI) and determine if you are underweight, normal weight, overweight, or obese.",
    searchTerms: ["bmi", "body mass index", "weight status", "obesity", "health index"],
    seoTitle: "BMI Calculator — Calculate Your Body Mass Index | ToolBox",
    seoDescription: "Calculate your BMI using height and weight. Get your BMI value, category, and healthy weight range with our free BMI calculator.",
    keywords: ["BMI calculator", "BMI calculator India", "body mass index", "health weight check"],
    inputs: [
      { id: "age", label: "Age (Years)", type: "number", defaultValue: 25, min: 2, max: 120, step: 1 },
      { id: "gender", label: "Gender", type: "select", defaultValue: "male", options: [
        { label: "Male", value: "male" },
        { label: "Female", value: "female" }
      ]},
      { id: "heightUnit", label: "Height Unit", type: "select", defaultValue: "cm", options: [
        { label: "Centimeters (cm)", value: "cm" },
        { label: "Feet & Inches (inches)", value: "ft-in" }
      ]},
      { id: "height", label: "Height", type: "number", defaultValue: 170, min: 30, max: 300, step: 1 },
      { id: "weightUnit", label: "Weight Unit", type: "select", defaultValue: "kg", options: [
        { label: "Kilograms (kg)", value: "kg" },
        { label: "Pounds (lbs)", value: "lbs" }
      ]},
      { id: "weight", label: "Weight", type: "number", defaultValue: 70, min: 2, max: 500, step: 0.5 }
    ],
    outputs: [
      { id: "bmi", label: "BMI Value", type: "number" },
      { id: "status", label: "Weight Category", type: "text" },
      { id: "minHealthyWeight", label: "Min Healthy Weight", type: "weight" },
      { id: "maxHealthyWeight", label: "Max Healthy Weight", type: "weight" }
    ],
    educationalContent: [
      { title: "What is Body Mass Index (BMI)?", paragraphs: ["BMI is a calculation that estimates body fat by comparing a person's weight and height. It is a general screening indicator for evaluating weight-related health risks.", "Formula: BMI = weight (kg) / height (m)²"] }
    ],
    faqs: [
      { question: "What is a healthy BMI range?", answer: "A healthy BMI range is generally considered to be between 18.5 and 24.9." },
      { question: "Does BMI measure body fat directly?", answer: "No, BMI is an indirect measure. It does not distinguish between weight from fat, muscle, or bone mass." }
    ],
    disclaimer: "Estimated result. This calculator provides general informational estimates. Results may vary based on individual factors.",
    chartType: "donut",
    relatedTools: ["calorie-calculator", "bmr-calculator", "ideal-weight-calculator", "body-fat-calculator"]
  },
  {
    id: "calorie-calculator",
    slug: "calorie-calculator",
    name: "Calorie Calculator",
    category: "fitness",
    customComponent: "UnifiedFitnessCalculator",
    description: "Estimate your daily calorie requirements to maintain, lose, or gain weight based on your physical metrics and daily activity.",
    searchTerms: ["calorie", "daily calorie calculator", "calorie target", "weight loss calories", "diet planner"],
    seoTitle: "Calorie Calculator — Calculate Daily Calorie Needs | ToolBox",
    seoDescription: "Calculate daily calorie requirements. Estimate BMR and maintenance TDEE to plan weight loss, maintenance, or muscle gain targets.",
    keywords: ["calorie calculator", "daily calorie calculator", "calorie burn estimator", "tdee calories"],
    inputs: [
      { id: "age", label: "Age (Years)", type: "number", defaultValue: 25, min: 10, max: 100, step: 1 },
      { id: "gender", label: "Gender", type: "select", defaultValue: "male", options: [
        { label: "Male", value: "male" },
        { label: "Female", value: "female" }
      ]},
      { id: "heightUnit", label: "Height Unit", type: "select", defaultValue: "cm", options: [
        { label: "Centimeters (cm)", value: "cm" },
        { label: "Feet & Inches (inches)", value: "ft-in" }
      ]},
      { id: "height", label: "Height", type: "number", defaultValue: 170, min: 30, max: 300, step: 1 },
      { id: "weightUnit", label: "Weight Unit", type: "select", defaultValue: "kg", options: [
        { label: "Kilograms (kg)", value: "kg" },
        { label: "Pounds (lbs)", value: "lbs" }
      ]},
      { id: "weight", label: "Weight", type: "number", defaultValue: 70, min: 5, max: 500, step: 0.5 },
      { id: "activity", label: "Activity Level", type: "select", defaultValue: "moderate", options: [
        { label: "Sedentary (Little to no exercise)", value: "sedentary" },
        { label: "Light (Exercise 1-3 days/week)", value: "light" },
        { label: "Moderate (Exercise 3-5 days/week)", value: "moderate" },
        { label: "Active (Hard exercise 6-7 days/week)", value: "active" },
        { label: "Extreme (Hard physical job or training)", value: "extreme" }
      ]},
      { id: "goal", label: "Goal", type: "select", defaultValue: "maintain", options: [
        { label: "Maintain Weight", value: "maintain" },
        { label: "Lose Weight (Deficit)", value: "lose" },
        { label: "Gain Weight (Surplus)", value: "gain" }
      ]}
    ],
    outputs: [
      { id: "dailyCalories", label: "Daily Calorie Target (kcal)", type: "number" },
      { id: "bmr", label: "Estimated BMR (kcal)", type: "number" },
      { id: "tdee", label: "Daily Maintenance Calories (TDEE)", type: "number" }
    ],
    educationalContent: [
      { title: "Daily Calories Estimation", paragraphs: ["Your daily calorie target represents the total energy needed to meet your body mass goals. Deficits subtract energy to force fat burning, while surpluses supply building blocks for muscle growth."] }
    ],
    faqs: [
      { question: "What is a calorie deficit?", answer: "A calorie deficit occurs when you consume fewer calories than your body burns, prompting weight loss." }
    ],
    disclaimer: "Estimated result. This calculator provides general informational estimates.",
    chartType: "donut",
    relatedTools: ["bmr-calculator", "tdee-calculator", "macro-calculator"]
  },
  {
    id: "bmr-calculator",
    slug: "bmr-calculator",
    name: "BMR Calculator",
    category: "fitness",
    customComponent: "UnifiedFitnessCalculator",
    description: "Calculate Basal Metabolic Rate (BMR)—the minimum energy expended at rest to maintain vital life functions.",
    searchTerms: ["bmr", "basal metabolic rate", "metabolism", "resting calories"],
    seoTitle: "BMR Calculator — Calculate Basal Metabolic Rate | ToolBox",
    seoDescription: "Calculate your BMR using Mifflin-St Jeor equation. Find calories burned at rest to organize energy expenditure schedules.",
    keywords: ["BMR calculator", "basal metabolic rate", "metabolism speed", "resting metabolism"],
    inputs: [
      { id: "age", label: "Age (Years)", type: "number", defaultValue: 25, min: 10, max: 100, step: 1 },
      { id: "gender", label: "Gender", type: "select", defaultValue: "male", options: [
        { label: "Male", value: "male" },
        { label: "Female", value: "female" }
      ]},
      { id: "heightUnit", label: "Height Unit", type: "select", defaultValue: "cm", options: [
        { label: "Centimeters (cm)", value: "cm" },
        { label: "Feet & Inches (inches)", value: "ft-in" }
      ]},
      { id: "height", label: "Height", type: "number", defaultValue: 170, min: 30, max: 300, step: 1 },
      { id: "weightUnit", label: "Weight Unit", type: "select", defaultValue: "kg", options: [
        { label: "Kilograms (kg)", value: "kg" },
        { label: "Pounds (lbs)", value: "lbs" }
      ]},
      { id: "weight", label: "Weight", type: "number", defaultValue: 70, min: 5, max: 500, step: 0.5 }
    ],
    outputs: [
      { id: "bmr", label: "BMR (Calories/Day)", type: "number" },
      { id: "formula", label: "Formula Used", type: "text" },
      { id: "explanation", label: "Equation Parameters", type: "text" }
    ],
    educationalContent: [
      { title: "Mifflin-St Jeor BMR Formula", paragraphs: ["BMR is calculated using the Mifflin-St Jeor equation, recognized as the most accurate formula for estimating resting metabolism."] }
    ],
    faqs: [
      { question: "What factors affect BMR?", answer: "BMR is influenced by gender, age, height, weight, muscle-to-fat ratio, and genetic factors." }
    ],
    disclaimer: "Estimated result. This calculator provides general informational estimates.",
    chartType: "donut",
    relatedTools: ["calorie-calculator", "tdee-calculator"]
  },
  {
    id: "tdee-calculator",
    slug: "tdee-calculator",
    name: "TDEE Calculator",
    category: "fitness",
    customComponent: "UnifiedFitnessCalculator",
    description: "Determine your Total Daily Energy Expenditure (TDEE) based on activity thresholds and metabolic factors.",
    searchTerms: ["tdee", "total daily energy expenditure", "active burn", "maintenance calories"],
    seoTitle: "TDEE Calculator — Calculate Maintenance Calories | ToolBox",
    seoDescription: "Estimate TDEE and daily maintenance calories. Adjust activity multipliers dynamically to manage weight loss or gain.",
    keywords: ["TDEE calculator", "maintenance calories", "active calorie burn", "metabolic rate"],
    inputs: [
      { id: "age", label: "Age (Years)", type: "number", defaultValue: 25, min: 10, max: 100, step: 1 },
      { id: "gender", label: "Gender", type: "select", defaultValue: "male", options: [
        { label: "Male", value: "male" },
        { label: "Female", value: "female" }
      ]},
      { id: "heightUnit", label: "Height Unit", type: "select", defaultValue: "cm", options: [
        { label: "Centimeters (cm)", value: "cm" },
        { label: "Feet & Inches (inches)", value: "ft-in" }
      ]},
      { id: "height", label: "Height", type: "number", defaultValue: 170, min: 30, max: 300, step: 1 },
      { id: "weightUnit", label: "Weight Unit", type: "select", defaultValue: "kg", options: [
        { label: "Kilograms (kg)", value: "kg" },
        { label: "Pounds (lbs)", value: "lbs" }
      ]},
      { id: "weight", label: "Weight", type: "number", defaultValue: 70, min: 5, max: 500, step: 0.5 },
      { id: "activity", label: "Activity Level", type: "select", defaultValue: "moderate", options: [
        { label: "Sedentary (Little to no exercise)", value: "sedentary" },
        { label: "Light (Exercise 1-3 days/week)", value: "light" },
        { label: "Moderate (Exercise 3-5 days/week)", value: "moderate" },
        { label: "Active (Hard exercise 6-7 days/week)", value: "active" },
        { label: "Extreme (Hard physical job or training)", value: "extreme" }
      ]}
    ],
    outputs: [
      { id: "tdee", label: "TDEE (Calories/Day)", type: "number" },
      { id: "bmr", label: "BMR Baseline (Resting)", type: "number" },
      { id: "multiplier", label: "Activity Multiplier Used", type: "number" }
    ],
    educationalContent: [
      { title: "Understanding TDEE", paragraphs: ["TDEE represents the exact calories you burn in 24 hours. Multiplying BMR by an activity factor yields this number, establishing a baseline to adjust calorie deficits or surpluses."] }
    ],
    faqs: [
      { question: "What is an activity multiplier?", answer: "An activity multiplier is a coefficient from 1.2 to 1.9 that adjusts BMR to account for physical movement." }
    ],
    disclaimer: "Estimated result. This calculator provides general informational estimates.",
    chartType: "donut",
    relatedTools: ["calorie-calculator", "macro-calculator"]
  },
  {
    id: "ideal-weight-calculator",
    slug: "ideal-weight-calculator",
    name: "Ideal Weight Calculator",
    category: "fitness",
    customComponent: "UnifiedFitnessCalculator",
    description: "Compare ideal body weight estimates calculated using the established Devine, Robinson, Miller, and Hamwi equations.",
    searchTerms: ["ideal weight", "ideal weight calculator", "healthy weight target", "body weight standard"],
    seoTitle: "Ideal Weight Calculator — Ideal Weight Range Check | ToolBox",
    seoDescription: "Calculate your ideal body weight range. Compares Devine, Robinson, Miller, and Hamwi equations to find medical guidelines.",
    keywords: ["ideal weight calculator", "ideal body weight", "healthy weight", "devine weight formula"],
    inputs: [
      { id: "gender", label: "Gender", type: "select", defaultValue: "male", options: [
        { label: "Male", value: "male" },
        { label: "Female", value: "female" }
      ]},
      { id: "heightUnit", label: "Height Unit", type: "select", defaultValue: "cm", options: [
        { label: "Centimeters (cm)", value: "cm" },
        { label: "Feet & Inches (inches)", value: "ft-in" }
      ]},
      { id: "height", label: "Height", type: "number", defaultValue: 170, min: 100, max: 250, step: 1 },
      { id: "weightUnit", label: "Weight Unit", type: "select", defaultValue: "kg", options: [
        { label: "Kilograms (kg)", value: "kg" },
        { label: "Pounds (lbs)", value: "lbs" }
      ]}
    ],
    outputs: [
      { id: "averageIdealWeight", label: "Average Ideal Weight", type: "number" },
      { id: "devine", label: "Devine Formula Target", type: "number" },
      { id: "robinson", label: "Robinson Formula Target", type: "number" },
      { id: "miller", label: "Miller Formula Target", type: "number" },
      { id: "hamwi", label: "Hamwi Formula Target", type: "number" }
    ],
    educationalContent: [
      { title: "Ideal Weight Equations", paragraphs: ["Ideal body weight (IBW) was originally developed for drug dosage calculations. These formulas estimate weight boundaries based on height deviations above 5 feet."] }
    ],
    faqs: [
      { question: "Why do formulas yield different targets?", answer: "Each formula uses slightly different scaling factors per inch of height, showing that ideal weight is a range rather than a single number." }
    ],
    disclaimer: "Estimated result. This calculator provides general informational estimates.",
    chartType: "donut",
    relatedTools: ["bmi-calculator", "healthy-weight-calculator"]
  },
  {
    id: "body-fat-calculator",
    slug: "body-fat-calculator",
    name: "Body Fat Calculator",
    category: "fitness",
    customComponent: "UnifiedFitnessCalculator",
    description: "Calculate body fat percentage, lean body mass, and fat mass using the US Navy circumference method.",
    searchTerms: ["body fat", "body fat calculator", "fat percent", "navy body fat method", "lean mass"],
    seoTitle: "Body Fat Calculator — Estimate Body Fat Percentage | ToolBox",
    seoDescription: "Calculate body fat percentage online. Uses US Navy waist, neck, and hip circumference measurements to estimate body composition.",
    keywords: ["body fat calculator", "body fat percentage", "navy body fat", "lean mass checker"],
    inputs: [
      { id: "gender", label: "Gender", type: "select", defaultValue: "male", options: [
        { label: "Male", value: "male" },
        { label: "Female", value: "female" }
      ]},
      { id: "age", label: "Age (Years)", type: "number", defaultValue: 25, min: 10, max: 100, step: 1 },
      { id: "heightUnit", label: "Height Unit", type: "select", defaultValue: "cm", options: [
        { label: "Centimeters (cm)", value: "cm" },
        { label: "Feet & Inches (inches)", value: "ft-in" }
      ]},
      { id: "height", label: "Height", type: "number", defaultValue: 170, min: 30, max: 300, step: 1 },
      { id: "weightUnit", label: "Weight Unit", type: "select", defaultValue: "kg", options: [
        { label: "Kilograms (kg)", value: "kg" },
        { label: "Pounds (lbs)", value: "lbs" }
      ]},
      { id: "weight", label: "Weight", type: "number", defaultValue: 70, min: 5, max: 500, step: 0.5 },
      { id: "waist", label: "Waist Circumference (cm)", type: "number", defaultValue: 80, min: 10, max: 200, step: 0.5 },
      { id: "neck", label: "Neck Circumference (cm)", type: "number", defaultValue: 38, min: 10, max: 100, step: 0.5 },
      { id: "hip", label: "Hip Circumference (cm, female only)", type: "number", defaultValue: 90, min: 10, max: 200, step: 0.5, isAdvanced: true }
    ],
    outputs: [
      { id: "bodyFatPercentage", label: "Body Fat Percentage (%)", type: "number" },
      { id: "fatMass", label: "Total Fat Mass", type: "number" },
      { id: "leanBodyMass", label: "Total Lean Body Mass", type: "number" }
    ],
    educationalContent: [
      { title: "Navy Body Fat Method", paragraphs: ["The US Navy body fat formula estimates body fat using circumferences of the waist, neck, and hips. It is a highly reliable alternative to expensive calipers or DEXA scans."] }
    ],
    faqs: [
      { question: "How accurate is the Navy body fat formula?", answer: "It is generally accurate within 2% to 4% for most individuals, provided measurements are taken consistently at the correct landmarks." }
    ],
    disclaimer: "Estimated result. This calculator provides general informational estimates.",
    chartType: "donut",
    relatedTools: ["army-body-fat-calculator", "lean-body-mass-calculator"]
  },
  {
    id: "macro-calculator",
    slug: "macro-calculator",
    name: "Macro Calculator",
    category: "fitness",
    customComponent: "UnifiedFitnessCalculator",
    description: "Determine your ideal daily macronutrient split (protein, carbs, and fats) based on goals and calorie targets.",
    searchTerms: ["macro", "macro calculator", "macronutrient ratios", "protein carbs fat ratio"],
    seoTitle: "Macro Calculator — Calculate Daily Macronutrients | ToolBox",
    seoDescription: "Calculate daily protein, carbohydrate, and fat macros. Adjust ratios dynamically for weight loss, maintenance, or muscle gain.",
    keywords: ["macro calculator", "macronutrient split", "protein carbs fat", "diet macros"],
    inputs: [
      { id: "age", label: "Age (Years)", type: "number", defaultValue: 25, min: 10, max: 100, step: 1 },
      { id: "gender", label: "Gender", type: "select", defaultValue: "male", options: [
        { label: "Male", value: "male" },
        { label: "Female", value: "female" }
      ]},
      { id: "heightUnit", label: "Height Unit", type: "select", defaultValue: "cm", options: [
        { label: "Centimeters (cm)", value: "cm" },
        { label: "Feet & Inches (inches)", value: "ft-in" }
      ]},
      { id: "height", label: "Height", type: "number", defaultValue: 170, min: 30, max: 300, step: 1 },
      { id: "weightUnit", label: "Weight Unit", type: "select", defaultValue: "kg", options: [
        { label: "Kilograms (kg)", value: "kg" },
        { label: "Pounds (lbs)", value: "lbs" }
      ]},
      { id: "weight", label: "Weight", type: "number", defaultValue: 70, min: 5, max: 500, step: 0.5 },
      { id: "activity", label: "Activity Level", type: "select", defaultValue: "moderate", options: [
        { label: "Sedentary (Little to no exercise)", value: "sedentary" },
        { label: "Light (Exercise 1-3 days/week)", value: "light" },
        { label: "Moderate (Exercise 3-5 days/week)", value: "moderate" },
        { label: "Active (Hard exercise 6-7 days/week)", value: "active" },
        { label: "Extreme (Hard physical job or training)", value: "extreme" }
      ]},
      { id: "goal", label: "Goal", type: "select", defaultValue: "maintain", options: [
        { label: "Maintain Weight", value: "maintain" },
        { label: "Lose Weight", value: "lose" },
        { label: "Gain Weight", value: "gain" }
      ]}
    ],
    outputs: [
      { id: "dailyCalories", label: "Total Calories (kcal)", type: "number" },
      { id: "proteinGrams", label: "Protein (Grams/Day)", type: "number" },
      { id: "carbGrams", label: "Carbohydrates (Grams/Day)", type: "number" },
      { id: "fatGrams", label: "Fats (Grams/Day)", type: "number" }
    ],
    educationalContent: [
      { title: "Macronutrient Ratios", paragraphs: ["Macros are the major nutrient groups required by the body: protein (4 kcal/g), carbohydrates (4 kcal/g), and fats (9 kcal/g). Standard splits balance energy and structural repair needs."] }
    ],
    faqs: [
      { question: "How are macro targets calculated?", answer: "Calorie targets are split into macronutrient ratios (e.g., 30% Protein, 40% Carbs, 30% Fat) and converted to grams based on nutrient energy values." }
    ],
    disclaimer: "Estimated result. This calculator provides general informational estimates.",
    chartType: "donut",
    relatedTools: ["calorie-calculator", "protein-intake-calculator"]
  },
  {
    id: "protein-intake-calculator",
    slug: "protein-intake-calculator",
    name: "Protein Intake Calculator",
    category: "fitness",
    customComponent: "UnifiedFitnessCalculator",
    description: "Determine your recommended daily protein intake range based on physical activity and fitness goals.",
    searchTerms: ["protein", "protein calculator", "protein intake", "daily protein requirement"],
    seoTitle: "Protein Intake Calculator — Daily Protein Targets | ToolBox",
    seoDescription: "Calculate daily protein requirements. Find lower and upper protein targets in grams/day to meet activity or muscle gain goals.",
    keywords: ["protein calculator", "daily protein requirement", "protein intake", "protein range"],
    inputs: [
      { id: "weightUnit", label: "Weight Unit", type: "select", defaultValue: "kg", options: [
        { label: "Kilograms (kg)", value: "kg" },
        { label: "Pounds (lbs)", value: "lbs" }
      ]},
      { id: "weight", label: "Weight", type: "number", defaultValue: 70, min: 5, max: 500, step: 0.5 },
      { id: "activity", label: "Activity Level", type: "select", defaultValue: "moderate", options: [
        { label: "Sedentary (No exercise)", value: "sedentary" },
        { label: "Moderate (Active/gym 3-5 days)", value: "moderate" },
        { label: "Active (Hard athlete/extreme training)", value: "active" }
      ]},
      { id: "goal", label: "Goal", type: "select", defaultValue: "maintain", options: [
        { label: "Maintain Weight", value: "maintain" },
        { label: "Build Muscle/Lose Fat", value: "gain" }
      ]}
    ],
    outputs: [
      { id: "recommendedProtein", label: "Recommended Protein (g/day)", type: "number" },
      { id: "lowerTarget", label: "Minimum Target (g/day)", type: "number" },
      { id: "upperTarget", label: "Maximum Target (g/day)", type: "number" }
    ],
    educationalContent: [
      { title: "Protein Guidelines", paragraphs: ["Protein is essential for muscle repair and enzymatic actions. Standard baselines start at 0.8g per kg, scaling up to 2.2g per kg for resistance athletes."] }
    ],
    faqs: [
      { question: "Is high protein consumption safe?", answer: "For individuals with healthy kidneys, high protein diets are safe and support muscle preservation and satiety during calorie restrictions." }
    ],
    disclaimer: "Estimated result. This calculator provides general informational estimates rather than medical advice.",
    chartType: "donut",
    relatedTools: ["macro-calculator", "calorie-calculator"]
  },
  {
    id: "water-intake-calculator",
    slug: "water-intake-calculator",
    name: "Water Intake Calculator",
    category: "fitness",
    customComponent: "UnifiedFitnessCalculator",
    description: "Estimate your recommended daily water intake based on body weight and activity levels.",
    searchTerms: ["water", "water intake", "daily hydration", "hydration calculator", "glasses of water"],
    seoTitle: "Water Intake Calculator — Daily Hydration Targets | ToolBox",
    seoDescription: "Calculate recommended daily water intake. Get hydration targets in liters, ml, and glasses based on activity levels.",
    keywords: ["water intake calculator", "daily hydration target", "water intake ml", "hydration check"],
    inputs: [
      { id: "weightUnit", label: "Weight Unit", type: "select", defaultValue: "kg", options: [
        { label: "Kilograms (kg)", value: "kg" },
        { label: "Pounds (lbs)", value: "lbs" }
      ]},
      { id: "weight", label: "Weight", type: "number", defaultValue: 70, min: 5, max: 500, step: 0.5 },
      { id: "activity", label: "Activity Level", type: "select", defaultValue: "moderate", options: [
        { label: "Sedentary (No exercise)", value: "sedentary" },
        { label: "Moderate (Moderate exercise)", value: "moderate" },
        { label: "Active (Hard exercise)", value: "active" },
        { label: "Extreme (Heavy labor/pro training)", value: "extreme" }
      ]}
    ],
    outputs: [
      { id: "waterLiters", label: "Hydration Target (Liters/day)", type: "number" },
      { id: "waterMl", label: "Hydration Target (ml/day)", type: "number" },
      { id: "waterGlasses", label: "Approximate Glasses/day", type: "number" }
    ],
    educationalContent: [
      { title: "Hydration Factors", paragraphs: ["Proper hydration supports blood volume, joint lubrication, waste removal, and body temperature regulation. Exercise raises target volumes to replace sweat loss."] }
    ],
    faqs: [
      { question: "How large is a standard glass of water?", answer: "Hydration targets assume a standard glass volume of 250 milliliters (ml)." }
    ],
    disclaimer: "Estimated result. This calculator provides general informational estimates.",
    chartType: "donut",
    relatedTools: ["calorie-calculator", "bmi-calculator"]
  },
  {
    id: "healthy-weight-calculator",
    slug: "healthy-weight-calculator",
    name: "Healthy Weight Range Calculator",
    category: "fitness",
    customComponent: "UnifiedFitnessCalculator",
    description: "Determine the healthy weight range corresponding to standard healthy BMI boundaries (18.5 - 24.9).",
    searchTerms: ["healthy weight", "healthy weight calculator", "weight range", "bmi range limits"],
    seoTitle: "Healthy Weight Range Calculator — Weight Bounds | ToolBox",
    seoDescription: "Calculate your healthy weight range. Enter your height to find the upper and lower weight limits corresponding to a healthy BMI.",
    keywords: ["healthy weight calculator", "weight range limits", "bmi weight target", "weight height ratio"],
    inputs: [
      { id: "heightUnit", label: "Height Unit", type: "select", defaultValue: "cm", options: [
        { label: "Centimeters (cm)", value: "cm" },
        { label: "Feet & Inches (inches)", value: "ft-in" }
      ]},
      { id: "height", label: "Height", type: "number", defaultValue: 170, min: 100, max: 250, step: 1 },
      { id: "weightUnit", label: "Weight Unit", type: "select", defaultValue: "kg", options: [
        { label: "Kilograms (kg)", value: "kg" },
        { label: "Pounds (lbs)", value: "lbs" }
      ]}
    ],
    outputs: [
      { id: "minWeight", label: "Minimum Healthy Weight", type: "number" },
      { id: "maxWeight", label: "Maximum Healthy Weight", type: "number" }
    ],
    educationalContent: [
      { title: "Healthy Weight Bounds", paragraphs: ["A healthy weight range is computed by reverse-calculating weights for BMI boundaries of 18.5 and 24.9 using your height. This shows weight flexibility relative to frame size."] }
    ],
    faqs: [
      { question: "Does frame size affect healthy weights?", answer: "Yes, individuals with larger bone frames or significant muscle mass may sit safely near the upper boundary of the healthy weight scale." }
    ],
    disclaimer: "Estimated result. This calculator provides general informational estimates.",
    chartType: "donut",
    relatedTools: ["bmi-calculator", "ideal-weight-calculator"]
  },
  {
    id: "army-body-fat-calculator",
    slug: "army-body-fat-calculator",
    name: "Army Body Fat Calculator",
    category: "fitness",
    customComponent: "UnifiedFitnessCalculator",
    description: "Compare body fat percentages against US Army recruitment standards and limits based on age brackets.",
    searchTerms: ["army body fat", "army body fat calculator", "military fat standards", "army test"],
    seoTitle: "Army Body Fat Calculator — US Army Standard Check | ToolBox",
    seoDescription: "Calculate body fat percentage against US Army recruitment standards. Verify eligibility targets using waist and neck measurements.",
    keywords: ["army body fat calculator", "military body fat", "army fat test", "fitness limits"],
    inputs: [
      { id: "gender", label: "Gender", type: "select", defaultValue: "male", options: [
        { label: "Male", value: "male" },
        { label: "Female", value: "female" }
      ]},
      { id: "age", label: "Age (Years)", type: "number", defaultValue: 25, min: 17, max: 80, step: 1 },
      { id: "heightUnit", label: "Height Unit", type: "select", defaultValue: "cm", options: [
        { label: "Centimeters (cm)", value: "cm" },
        { label: "Feet & Inches (inches)", value: "ft-in" }
      ]},
      { id: "height", label: "Height", type: "number", defaultValue: 170, min: 30, max: 300, step: 1 },
      { id: "weightUnit", label: "Weight Unit", type: "select", defaultValue: "kg", options: [
        { label: "Kilograms (kg)", value: "kg" },
        { label: "Pounds (lbs)", value: "lbs" }
      ]},
      { id: "weight", label: "Weight", type: "number", defaultValue: 70, min: 5, max: 500, step: 0.5 },
      { id: "waist", label: "Waist Circumference (cm)", type: "number", defaultValue: 80, min: 10, max: 200, step: 0.5 },
      { id: "neck", label: "Neck Circumference (cm)", type: "number", defaultValue: 38, min: 10, max: 100, step: 0.5 },
      { id: "hip", label: "Hip Circumference (cm, female only)", type: "number", defaultValue: 90, min: 10, max: 200, step: 0.5, isAdvanced: true }
    ],
    outputs: [
      { id: "bodyFatPercentage", label: "Body Fat Percentage (%)", type: "number" },
      { id: "status", label: "Standard Status", type: "text" },
      { id: "armyThreshold", label: "Age-bracket Limit (%)", type: "number" }
    ],
    educationalContent: [
      { title: "Army Fat Screening", paragraphs: ["The US Army body fat calculator applies age-specific body fat percentage limits to check recruitment eligibility. Measurements are taken at waist, neck, and hips."] }
    ],
    faqs: [
      { question: "What is the maximum body fat for a 25-year old male?", answer: "Under current guidelines, the standard limit for males aged 21-27 is 22% body fat." }
    ],
    disclaimer: "Estimated result. This calculator provides general informational estimates.",
    chartType: "donut",
    relatedTools: ["body-fat-calculator", "lean-body-mass-calculator"]
  },
  {
    id: "lean-body-mass-calculator",
    slug: "lean-body-mass-calculator",
    name: "Lean Body Mass Calculator",
    category: "fitness",
    customComponent: "UnifiedFitnessCalculator",
    description: "Calculate lean body mass (LBM) and body fat mass using Boer's mathematical formulas.",
    searchTerms: ["lean mass", "lean body mass calculator", "lbm", "boer formula lbm", "fat free mass"],
    seoTitle: "Lean Body Mass Calculator — LBM & Fat Free Mass | ToolBox",
    seoDescription: "Calculate lean body mass (LBM) and fat-free mass using Boer's formulas. Discover lean weight percentages online.",
    keywords: ["lean body mass calculator", "LBM calculator", "fat free mass", "boer formula"],
    inputs: [
      { id: "gender", label: "Gender", type: "select", defaultValue: "male", options: [
        { label: "Male", value: "male" },
        { label: "Female", value: "female" }
      ]},
      { id: "heightUnit", label: "Height Unit", type: "select", defaultValue: "cm", options: [
        { label: "Centimeters (cm)", value: "cm" },
        { label: "Feet & Inches (inches)", value: "ft-in" }
      ]},
      { id: "height", label: "Height", type: "number", defaultValue: 170, min: 30, max: 300, step: 1 },
      { id: "weightUnit", label: "Weight Unit", type: "select", defaultValue: "kg", options: [
        { label: "Kilograms (kg)", value: "kg" },
        { label: "Pounds (lbs)", value: "lbs" }
      ]},
      { id: "weight", label: "Weight", type: "number", defaultValue: 70, min: 5, max: 500, step: 0.5 }
    ],
    outputs: [
      { id: "leanBodyMass", label: "Lean Body Mass (Weight)", type: "number" },
      { id: "fatMass", label: "Fat Mass (Weight)", type: "number" },
      { id: "leanBodyMassPercentage", label: "Lean Body Mass Percentage (%)", type: "number" }
    ],
    educationalContent: [
      { title: "Boer's LBM Formulas", paragraphs: ["Lean Body Mass (LBM) represents total weight excluding fat tissue. Boer's formula scales LBM using mathematical models of body surface area and density configurations."] }
    ],
    faqs: [
      { question: "Why is LBM important?", answer: "Knowing LBM helps in calculating metabolic rates, planning nutrition splits, and setting target weights during bodybuilding or fat loss." }
    ],
    disclaimer: "Estimated result. This calculator provides general informational estimates.",
    chartType: "donut",
    relatedTools: ["body-fat-calculator", "ideal-weight-calculator"]
  },
  {
    id: "pace-calculator",
    slug: "pace-calculator",
    name: "Pace Calculator",
    category: "fitness",
    customComponent: "UnifiedFitnessCalculator",
    description: "Calculate running pace per unit distance (min/km or min/mile) based on total time and distance covered.",
    searchTerms: ["pace", "pace calculator", "running speed", "marathon pace", "split calculator"],
    seoTitle: "Pace Calculator — Calculate Running Speed & Split | ToolBox",
    seoDescription: "Calculate running pace and speed online. Convert time and distance into minutes per kilometer or mile splits easily.",
    keywords: ["pace calculator", "running pace", "marathon split", "speed checker"],
    inputs: [
      { id: "distance", label: "Distance Covered (km/miles)", type: "number", defaultValue: 5, min: 0.1, max: 1000, step: 0.1 },
      { id: "hours", label: "Hours", type: "number", defaultValue: 0, min: 0, max: 100, step: 1 },
      { id: "minutes", label: "Minutes", type: "number", defaultValue: 25, min: 0, max: 59, step: 1 },
      { id: "seconds", label: "Seconds", type: "number", defaultValue: 0, min: 0, max: 59, step: 1 }
    ],
    outputs: [
      { id: "paceMinPerUnit", label: "Required Pace (min/unit)", type: "text" },
      { id: "speedPerHour", label: "Average Speed (units/hour)", type: "number" }
    ],
    educationalContent: [
      { title: "Running Pace Math", paragraphs: ["Pace is expressed as time divided by distance (e.g. min/km). Splitting total seconds by distance and converting remainders back to clock formats yields this metric."] }
    ],
    faqs: [
      { question: "What is a good 5k running pace?", answer: "For recreational runners, a running pace between 5:00 and 7:00 minutes per kilometer is common." }
    ],
    disclaimer: "Estimated result. Calculations assume uniform speed across the duration.",
    chartType: "donut",
    relatedTools: ["running-calorie-calculator"]
  },
  {
    id: "running-calorie-calculator",
    slug: "running-calorie-calculator",
    name: "Running Calorie Calculator",
    category: "fitness",
    customComponent: "UnifiedFitnessCalculator",
    description: "Estimate total active calorie burn during jogging and running based on weight and distance covered.",
    searchTerms: ["running calorie", "running calorie calculator", "burn runner", "jogging cost"],
    seoTitle: "Running Calorie Calculator — Calories Burned Running | ToolBox",
    seoDescription: "Calculate active calories burned during running. Plan your jogging and racing energy expenditure online.",
    keywords: ["running calorie calculator", "calories burned running", "jogging burn check", "run cost"],
    inputs: [
      { id: "weightUnit", label: "Weight Unit", type: "select", defaultValue: "kg", options: [
        { label: "Kilograms (kg)", value: "kg" },
        { label: "Pounds (lbs)", value: "lbs" }
      ]},
      { id: "weight", label: "Weight", type: "number", defaultValue: 70, min: 5, max: 500, step: 0.5 },
      { id: "distanceUnit", label: "Distance Unit", type: "select", defaultValue: "km", options: [
        { label: "Kilometers (km)", value: "km" },
        { label: "Miles (miles)", value: "miles" }
      ]},
      { id: "distance", label: "Distance Covered", type: "number", defaultValue: 5, min: 0.1, max: 1000, step: 0.1 }
    ],
    outputs: [
      { id: "caloriesBurned", label: "Active Calories Burned (kcal)", type: "number" }
    ],
    educationalContent: [
      { title: "Running Energy Costs", paragraphs: ["Running requires significant energy. Studies show that running burns approximately 1.03 kcal per kilogram of body weight per kilometer covered, regardless of speed."] }
    ],
    faqs: [
      { question: "Does running speed affect calorie burn?", answer: "Speed changes the rate of burn (calories per minute), but the total calories burned per unit distance remains remarkably stable." }
    ],
    disclaimer: "Estimated result. Individual metabolic rates and running efficiencies will introduce variations.",
    chartType: "donut",
    relatedTools: ["pace-calculator", "calorie-calculator"]
  },
  {
    id: "weight-loss-calculator",
    slug: "weight-loss-calculator",
    name: "Weight Loss Calculator",
    category: "fitness",
    customComponent: "UnifiedFitnessCalculator",
    description: "Calculate daily calorie deficit targets and timelines to safely reach your goal weight.",
    searchTerms: ["weight loss", "weight loss calculator", "diet deficit plan", "safe weight loss"],
    seoTitle: "Weight Loss Calculator — Calorie Deficit Planner | ToolBox",
    seoDescription: "Calculate the calorie deficit needed to reach your target weight. Get safe daily intake targets and weekly projections.",
    keywords: ["weight loss calculator", "calorie deficit planner", "diet weight calculator", "weight planner"],
    inputs: [
      { id: "age", label: "Age (Years)", type: "number", defaultValue: 25, min: 10, max: 100, step: 1 },
      { id: "gender", label: "Gender", type: "select", defaultValue: "male", options: [
        { label: "Male", value: "male" },
        { label: "Female", value: "female" }
      ]},
      { id: "heightUnit", label: "Height Unit", type: "select", defaultValue: "cm", options: [
        { label: "Centimeters (cm)", value: "cm" },
        { label: "Feet & Inches (inches)", value: "ft-in" }
      ]},
      { id: "height", label: "Height", type: "number", defaultValue: 170, min: 30, max: 300, step: 1 },
      { id: "weightUnit", label: "Weight Unit", type: "select", defaultValue: "kg", options: [
        { label: "Kilograms (kg)", value: "kg" },
        { label: "Pounds (lbs)", value: "lbs" }
      ]},
      { id: "weight", label: "Current Weight", type: "number", defaultValue: 80, min: 10, max: 500, step: 0.5 },
      { id: "targetWeight", label: "Goal Weight", type: "number", defaultValue: 70, min: 10, max: 500, step: 0.5 },
      { id: "timeframe", label: "Timeframe (Weeks)", type: "number", defaultValue: 10, min: 1, max: 100, step: 1 },
      { id: "activity", label: "Activity Level", type: "select", defaultValue: "moderate", options: [
        { label: "Sedentary (No exercise)", value: "sedentary" },
        { label: "Light (Light exercise)", value: "light" },
        { label: "Moderate (Moderate exercise)", value: "moderate" },
        { label: "Active (Hard exercise)", value: "active" }
      ]}
    ],
    outputs: [
      { id: "targetDailyCalories", label: "Daily Calorie Target (kcal)", type: "number" },
      { id: "tdee", label: "Maintenance Baseline (TDEE)", type: "number" },
      { id: "deficitNeededPerDay", label: "Required Daily Deficit (kcal)", type: "number" }
    ],
    educationalContent: [
      { title: "Safe Weight Loss Rates", paragraphs: ["Losing 0.5 to 1.0 kg per week is considered medically safe. A daily deficit of 500 to 1000 kcal burns fat reserves without causing metabolic slowing."] }
    ],
    faqs: [
      { question: "What is the minimum safe daily calorie limit?", answer: "Most health guidelines recommend eating at least 1200 kcal/day for females and 1500 kcal/day for males to ensure vitamin adequacy." }
    ],
    disclaimer: "Estimated result. This calculator provides general informational estimates.",
    chartType: "donut",
    relatedTools: ["weight-gain-calculator", "calorie-calculator"]
  },
  {
    id: "weight-gain-calculator",
    slug: "weight-gain-calculator",
    name: "Weight Gain Calculator",
    category: "fitness",
    customComponent: "UnifiedFitnessCalculator",
    description: "Determine the daily calorie surplus and target intakes required to systematically build muscle and gain weight.",
    searchTerms: ["weight gain", "weight gain calculator", "muscle gain surplus", "bulking plan"],
    seoTitle: "Weight Gain Calculator — Daily Calorie Surplus Planner | ToolBox",
    seoDescription: "Calculate the calorie surplus needed to gain weight. Enter target weight and timeframe to find safe daily targets.",
    keywords: ["weight gain calculator", "bulking calorie planner", "surplus calories", "lean gain check"],
    inputs: [
      { id: "age", label: "Age (Years)", type: "number", defaultValue: 25, min: 10, max: 100, step: 1 },
      { id: "gender", label: "Gender", type: "select", defaultValue: "male", options: [
        { label: "Male", value: "male" },
        { label: "Female", value: "female" }
      ]},
      { id: "heightUnit", label: "Height Unit", type: "select", defaultValue: "cm", options: [
        { label: "Centimeters (cm)", value: "cm" },
        { label: "Feet & Inches (inches)", value: "ft-in" }
      ]},
      { id: "height", label: "Height", type: "number", defaultValue: 170, min: 30, max: 300, step: 1 },
      { id: "weightUnit", label: "Weight Unit", type: "select", defaultValue: "kg", options: [
        { label: "Kilograms (kg)", value: "kg" },
        { label: "Pounds (lbs)", value: "lbs" }
      ]},
      { id: "weight", label: "Current Weight", type: "number", defaultValue: 60, min: 10, max: 500, step: 0.5 },
      { id: "targetWeight", label: "Goal Weight", type: "number", defaultValue: 70, min: 10, max: 500, step: 0.5 },
      { id: "timeframe", label: "Timeframe (Weeks)", type: "number", defaultValue: 10, min: 1, max: 100, step: 1 },
      { id: "activity", label: "Activity Level", type: "select", defaultValue: "moderate", options: [
        { label: "Sedentary (No exercise)", value: "sedentary" },
        { label: "Light (Light exercise)", value: "light" },
        { label: "Moderate (Moderate exercise)", value: "moderate" },
        { label: "Active (Hard exercise)", value: "active" }
      ]}
    ],
    outputs: [
      { id: "targetDailyCalories", label: "Daily Calorie Target (kcal)", type: "number" },
      { id: "tdee", label: "Maintenance Baseline (TDEE)", type: "number" },
      { id: "surplusNeededPerDay", label: "Required Daily Surplus (kcal)", type: "number" }
    ],
    educationalContent: [
      { title: "Building Muscle Mass", paragraphs: ["Systematic muscle building requires progressive overload and a daily calorie surplus of 300 to 500 kcal, which supplies building blocks without excessive fat storage."] }
    ],
    faqs: [
      { question: "How fast should I gain weight?", answer: "Gaining 0.25 to 0.5 kg per week is typical for lean bulking, minimizing unnecessary body fat increases." }
    ],
    disclaimer: "Estimated result. This calculator provides general informational estimates.",
    chartType: "donut",
    relatedTools: ["weight-loss-calculator", "calorie-calculator"]
  },
  {
    id: "pregnancy-weight-gain-calculator",
    slug: "pregnancy-weight-gain-calculator",
    name: "Pregnancy Weight Gain Calculator",
    category: "fitness",
    customComponent: "UnifiedFitnessCalculator",
    description: "Track and project recommended pregnancy weight gain limits based on your pre-pregnancy BMI and week of pregnancy.",
    searchTerms: ["pregnancy weight", "pregnancy weight gain calculator", "maternal weight gain", "pregnancy week weight"],
    seoTitle: "Pregnancy Weight Gain Calculator — Track Weekly Gain | ToolBox",
    seoDescription: "Calculate recommended pregnancy weight gain targets. Track weekly limits and totals based on pre-pregnancy BMI.",
    keywords: ["pregnancy weight gain calculator", "maternal weight target", "weekly pregnancy weight", "pregnancy bmi check"],
    inputs: [
      { id: "heightUnit", label: "Height Unit", type: "select", defaultValue: "cm", options: [
        { label: "Centimeters (cm)", value: "cm" },
        { label: "Feet & Inches (inches)", value: "ft-in" }
      ]},
      { id: "height", label: "Pre-pregnancy Height", type: "number", defaultValue: 165, min: 100, max: 250, step: 1 },
      { id: "weightUnit", label: "Weight Unit", type: "select", defaultValue: "kg", options: [
        { label: "Kilograms (kg)", value: "kg" },
        { label: "Pounds (lbs)", value: "lbs" }
      ]},
      { id: "weight", label: "Pre-pregnancy Weight", type: "number", defaultValue: 60, min: 30, max: 300, step: 0.5 },
      { id: "week", label: "Pregnancy Week (1-40)", type: "number", defaultValue: 20, min: 1, max: 40, step: 1 }
    ],
    outputs: [
      { id: "currentRecommendedGainMin", label: "Min Current Recommended Gain", type: "number" },
      { id: "currentRecommendedGainMax", label: "Max Current Recommended Gain", type: "number" },
      { id: "recommendedTotalGainMin", label: "Target Total Gain (Min)", type: "number" },
      { id: "recommendedTotalGainMax", label: "Target Total Gain (Max)", type: "number" }
    ],
    educationalContent: [
      { title: "Pregnancy Weight Guidelines", paragraphs: ["Weight gain guidelines are determined by pre-pregnancy BMI category. Standard gains account for fetal, placenta, amniotic fluid, and maternal tissue growths."] }
    ],
    faqs: [
      { question: "What is the target gain for a normal pre-pregnancy BMI?", answer: "For individuals with a normal pre-pregnancy BMI (18.5 - 24.9), the target total weight gain is between 11.5 and 16 kg (25-35 lbs)." }
    ],
    disclaimer: "Estimated result. Pregnancy calculations are general guidelines. This calculator provides general informational estimates. Always consult your obstetrician for medical guidance.",
    chartType: "donut",
    relatedTools: ["healthy-weight-calculator", "bmi-calculator"]
  }
];
