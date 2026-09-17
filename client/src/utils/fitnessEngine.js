/**
 * ToolBox Reusable Fitness Engine
 * Contains all client-side math calculations for the 17 fitness calculators.
 */

// Safe parser helper
const parseNum = (val, fallback = 0) => {
  if (val === undefined || val === null || val === '') return fallback;
  const num = parseFloat(val);
  return isNaN(num) ? fallback : num;
};

// Convert height & weight to standard metric values
export const convertToMetric = (height, heightUnit, weight, weightUnit) => {
  let hCm = parseNum(height);
  let wKg = parseNum(weight);
  
  if (heightUnit === 'ft-in') {
    // Treat as total inches
    hCm = hCm * 2.54;
  }
  
  if (weightUnit === 'lbs') {
    wKg = wKg * 0.45359237;
  }
  
  return { hCm, wKg };
};

// 1. BMI Calculator
export const calculateBMI = (inputs) => {
  const age = parseNum(inputs.age, 30);
  const gender = inputs.gender || 'male';
  const height = parseNum(inputs.height, 170);
  const heightUnit = inputs.heightUnit || 'cm';
  const weight = parseNum(inputs.weight, 70);
  const weightUnit = inputs.weightUnit || 'kg';

  const { hCm, wKg } = convertToMetric(height, heightUnit, weight, weightUnit);
  const hM = hCm / 100;
  
  let bmi = 0;
  if (hM > 0) {
    bmi = wKg / (hM * hM);
  }

  let status = "Normal weight";
  if (bmi < 18.5) status = "Underweight";
  else if (bmi >= 18.5 && bmi < 25) status = "Normal weight";
  else if (bmi >= 25 && bmi < 30) status = "Overweight";
  else if (bmi >= 30) status = "Obesity";

  // Healthy range corresponds to BMI 18.5 - 24.9
  const minHealthyWeightKg = 18.5 * (hM * hM);
  const maxHealthyWeightKg = 24.9 * (hM * hM);

  const displayMinWeight = weightUnit === 'lbs' ? minHealthyWeightKg / 0.45359237 : minHealthyWeightKg;
  const displayMaxWeight = weightUnit === 'lbs' ? maxHealthyWeightKg / 0.45359237 : maxHealthyWeightKg;

  return {
    bmi: bmi,
    status: status,
    minHealthyWeight: displayMinWeight,
    maxHealthyWeight: displayMaxWeight,
    healthyRange: `18.5 - 24.9`
  };
};

// Helper BMR Calculator (Mifflin-St Jeor)
export const calculateBMRRaw = (age, gender, hCm, wKg) => {
  if (wKg <= 0 || hCm <= 0 || age <= 0) return 0;
  if (gender === 'male') {
    return 10 * wKg + 6.25 * hCm - 5 * age + 5;
  } else {
    return 10 * wKg + 6.25 * hCm - 5 * age - 161;
  }
};

// Helper TDEE Multiplier
const getActivityMultiplier = (level) => {
  switch (level) {
    case 'sedentary': return 1.2;
    case 'light': return 1.375;
    case 'moderate': return 1.55;
    case 'active': return 1.725;
    case 'extreme': return 1.9;
    default: return 1.2;
  }
};

// 2. Calorie Calculator
export const calculateCalories = (inputs) => {
  const age = parseNum(inputs.age, 30);
  const gender = inputs.gender || 'male';
  const height = parseNum(inputs.height, 170);
  const heightUnit = inputs.heightUnit || 'cm';
  const weight = parseNum(inputs.weight, 70);
  const weightUnit = inputs.weightUnit || 'kg';
  const activity = inputs.activity || 'sedentary';
  const goal = inputs.goal || 'maintain';

  const { hCm, wKg } = convertToMetric(height, heightUnit, weight, weightUnit);
  const bmr = calculateBMRRaw(age, gender, hCm, wKg);
  const multiplier = getActivityMultiplier(activity);
  const tdee = bmr * multiplier;

  let dailyTarget = tdee;
  if (goal === 'lose') {
    dailyTarget = Math.max(1200, tdee - 500); // 1200 kcal baseline safety cap
  } else if (goal === 'gain') {
    dailyTarget = tdee + 500;
  }

  return {
    bmr: bmr,
    tdee: tdee,
    dailyCalories: dailyTarget
  };
};

// 3. BMR Calculator
export const calculateBMR = (inputs) => {
  const age = parseNum(inputs.age, 30);
  const gender = inputs.gender || 'male';
  const height = parseNum(inputs.height, 170);
  const heightUnit = inputs.heightUnit || 'cm';
  const weight = parseNum(inputs.weight, 70);
  const weightUnit = inputs.weightUnit || 'kg';

  const { hCm, wKg } = convertToMetric(height, heightUnit, weight, weightUnit);
  const bmr = calculateBMRRaw(age, gender, hCm, wKg);

  return {
    bmr: bmr,
    formula: "Mifflin-St Jeor Equation",
    explanation: gender === 'male' 
      ? `10 × weight(kg) + 6.25 × height(cm) - 5 × age(y) + 5`
      : `10 × weight(kg) + 6.25 × height(cm) - 5 × age(y) - 161`
  };
};

// 4. TDEE Calculator
export const calculateTDEE = (inputs) => {
  const age = parseNum(inputs.age, 30);
  const gender = inputs.gender || 'male';
  const height = parseNum(inputs.height, 170);
  const heightUnit = inputs.heightUnit || 'cm';
  const weight = parseNum(inputs.weight, 70);
  const weightUnit = inputs.weightUnit || 'kg';
  const activity = inputs.activity || 'sedentary';

  const { hCm, wKg } = convertToMetric(height, heightUnit, weight, weightUnit);
  const bmr = calculateBMRRaw(age, gender, hCm, wKg);
  const multiplier = getActivityMultiplier(activity);
  const tdee = bmr * multiplier;

  return {
    bmr,
    multiplier,
    tdee,
    maintenance: tdee,
    rangeLoss: Math.max(1200, tdee - 500),
    rangeGain: tdee + 500
  };
};

// 5. Ideal Weight Calculator
export const calculateIdealWeight = (inputs) => {
  const gender = inputs.gender || 'male';
  const height = parseNum(inputs.height, 170);
  const heightUnit = inputs.heightUnit || 'cm';
  const weightUnit = inputs.weightUnit || 'kg';

  let hCm = height;
  if (heightUnit === 'ft-in') {
    hCm = height * 2.54;
  }

  const heightInches = hCm / 2.54;
  const inchesOver60 = Math.max(0, heightInches - 60);

  // Formulas
  let devine = 0;
  let robinson = 0;
  let miller = 0;
  let hamwi = 0;

  if (gender === 'male') {
    devine = 50.0 + 2.3 * inchesOver60;
    robinson = 52.0 + 1.9 * inchesOver60;
    miller = 56.2 + 1.41 * inchesOver60;
    hamwi = 48.0 + 2.7 * inchesOver60;
  } else {
    devine = 45.5 + 2.3 * inchesOver60;
    robinson = 49.0 + 1.9 * inchesOver60;
    miller = 53.1 + 1.41 * inchesOver60;
    hamwi = 45.5 + 2.2 * inchesOver60;
  }

  const avgKg = (devine + robinson + miller + hamwi) / 4;

  const toUnit = (val) => {
    return weightUnit === 'lbs' ? val / 0.45359237 : val;
  };

  return {
    devine: toUnit(devine),
    robinson: toUnit(robinson),
    miller: toUnit(miller),
    hamwi: toUnit(hamwi),
    averageIdealWeight: toUnit(avgKg)
  };
};

// 6. Body Fat Calculator (US Navy Formula)
export const calculateBodyFat = (inputs) => {
  const gender = inputs.gender || 'male';
  const age = parseNum(inputs.age, 30);
  const height = parseNum(inputs.height, 170);
  const heightUnit = inputs.heightUnit || 'cm';
  const weight = parseNum(inputs.weight, 70);
  const weightUnit = inputs.weightUnit || 'kg';
  const waist = parseNum(inputs.waist, 80);
  const neck = parseNum(inputs.neck, 38);
  const hip = parseNum(inputs.hip, 90);

  const { hCm, wKg } = convertToMetric(height, heightUnit, weight, weightUnit);

  let bodyFat = 0;
  if (gender === 'male') {
    if (waist > neck) {
      bodyFat = 495 / (1.0324 - 0.19077 * Math.log10(waist - neck) + 0.15456 * Math.log10(hCm)) - 450;
    }
  } else {
    if (waist + hip > neck) {
      bodyFat = 495 / (1.29579 - 0.35004 * Math.log10(waist + hip - neck) + 0.22100 * Math.log10(hCm)) - 450;
    }
  }

  // Bound body fat logic to standard limits
  bodyFat = Math.min(60, Math.max(2, bodyFat));
  const fatMass = wKg * (bodyFat / 100);
  const leanMass = wKg - fatMass;

  const toWeightUnit = (val) => {
    return weightUnit === 'lbs' ? val / 0.45359237 : val;
  };

  return {
    bodyFatPercentage: bodyFat,
    fatMass: toWeightUnit(fatMass),
    leanBodyMass: toWeightUnit(leanMass)
  };
};

// 7. Macro Calculator
export const calculateMacros = (inputs) => {
  const cRes = calculateCalories(inputs);
  const calories = cRes.dailyCalories;

  // Ratios (Protein: 30%, Carbs: 40%, Fat: 30%)
  const pCal = calories * 0.30;
  const cCal = calories * 0.40;
  const fCal = calories * 0.30;

  return {
    dailyCalories: calories,
    proteinGrams: pCal / 4,
    carbGrams: cCal / 4,
    fatGrams: fCal / 9,
    proteinPct: 30,
    carbPct: 40,
    fatPct: 30
  };
};

// 8. Protein Intake Calculator
export const calculateProtein = (inputs) => {
  const weight = parseNum(inputs.weight, 70);
  const weightUnit = inputs.weightUnit || 'kg';
  const activity = inputs.activity || 'sedentary';
  const goal = inputs.goal || 'maintain';

  const wKg = weightUnit === 'lbs' ? weight * 0.45359237 : weight;

  let factorMin = 0.8;
  let factorMax = 1.2;

  if (activity === 'moderate') {
    factorMin = 1.2;
    factorMax = 1.6;
  } else if (activity === 'active' || activity === 'extreme') {
    factorMin = 1.6;
    factorMax = 2.2;
  }

  if (goal === 'gain') {
    factorMin += 0.2;
    factorMax += 0.3;
  }

  return {
    recommendedProtein: wKg * factorMin,
    lowerTarget: wKg * factorMin,
    upperTarget: wKg * factorMax
  };
};

// 9. Water Intake Calculator
export const calculateWater = (inputs) => {
  const weight = parseNum(inputs.weight, 70);
  const weightUnit = inputs.weightUnit || 'kg';
  const activity = inputs.activity || 'sedentary';

  const wKg = weightUnit === 'lbs' ? weight * 0.45359237 : weight;
  
  // Base 35ml per kg
  let ml = wKg * 35;

  if (activity === 'moderate') ml += 500;
  else if (activity === 'active') ml += 1000;
  else if (activity === 'extreme') ml += 1500;

  return {
    waterLiters: ml / 1000,
    waterMl: ml,
    waterGlasses: ml / 250
  };
};

// 10. Healthy Weight Range Calculator
export const calculateHealthyWeight = (inputs) => {
  const height = parseNum(inputs.height, 170);
  const heightUnit = inputs.heightUnit || 'cm';
  const weightUnit = inputs.weightUnit || 'kg';

  let hCm = height;
  if (heightUnit === 'ft-in') {
    hCm = height * 2.54;
  }
  const hM = hCm / 100;

  const minKg = 18.5 * (hM * hM);
  const maxKg = 24.9 * (hM * hM);

  const toUnit = (val) => {
    return weightUnit === 'lbs' ? val / 0.45359237 : val;
  };

  return {
    minWeight: toUnit(minKg),
    maxWeight: toUnit(maxKg)
  };
};

// 11. Army Body Fat Calculator (US Army Standards)
export const calculateArmyBodyFat = (inputs) => {
  const res = calculateBodyFat(inputs);
  const gender = inputs.gender || 'male';
  const age = parseNum(inputs.age, 30);

  // Check if passes Army Standard (approx thresholds based on age)
  let passThreshold = 24;
  if (gender === 'male') {
    if (age <= 20) passThreshold = 20;
    else if (age <= 27) passThreshold = 22;
    else if (age <= 39) passThreshold = 24;
    else passThreshold = 26;
  } else {
    if (age <= 20) passThreshold = 30;
    else if (age <= 27) passThreshold = 32;
    else if (age <= 39) passThreshold = 34;
    else passThreshold = 36;
  }

  const passed = res.bodyFatPercentage <= passThreshold;

  return {
    bodyFatPercentage: res.bodyFatPercentage,
    fatMass: res.fatMass,
    leanBodyMass: res.leanBodyMass,
    armyThreshold: passThreshold,
    status: passed ? "PASSED (Meets US Army standards)" : "FAILED (Exceeds US Army limits)"
  };
};

// 12. Lean Body Mass Calculator (Boer / James)
export const calculateLeanBodyMass = (inputs) => {
  const gender = inputs.gender || 'male';
  const height = parseNum(inputs.height, 170);
  const heightUnit = inputs.heightUnit || 'cm';
  const weight = parseNum(inputs.weight, 70);
  const weightUnit = inputs.weightUnit || 'kg';

  const { hCm, wKg } = convertToMetric(height, heightUnit, weight, weightUnit);

  let lbm = 0;
  if (gender === 'male') {
    lbm = 0.407 * wKg + 0.267 * hCm - 19.2;
  } else {
    lbm = 0.252 * wKg + 0.473 * hCm - 48.3;
  }

  lbm = Math.min(wKg, Math.max(1, lbm));
  const fat = wKg - lbm;

  const toWeightUnit = (val) => {
    return weightUnit === 'lbs' ? val / 0.45359237 : val;
  };

  return {
    leanBodyMass: toWeightUnit(lbm),
    fatMass: toWeightUnit(fat),
    leanBodyMassPercentage: (lbm / wKg) * 100
  };
};

// 13. Pace Calculator
export const calculatePace = (inputs) => {
  const distance = parseNum(inputs.distance, 5); // in km or miles
  const hours = parseNum(inputs.hours, 0);
  const minutes = parseNum(inputs.minutes, 25);
  const seconds = parseNum(inputs.seconds, 0);

  const totalSeconds = hours * 3600 + minutes * 60 + seconds;
  
  let paceSec = 0;
  if (distance > 0) paceSec = totalSeconds / distance;

  const paceMinPart = Math.floor(paceSec / 60);
  const paceSecPart = Math.round(paceSec % 60);

  const formattedPace = `${paceMinPart}:${paceSecPart.toString().padStart(2, '0')}`;

  return {
    paceMinPerUnit: formattedPace,
    totalDurationSeconds: totalSeconds,
    speedPerHour: distance > 0 ? (distance / (totalSeconds / 3600)) : 0
  };
};

// 14. Running Calorie Calculator
export const calculateRunningCalories = (inputs) => {
  const weight = parseNum(inputs.weight, 70);
  const weightUnit = inputs.weightUnit || 'kg';
  const distance = parseNum(inputs.distance, 5); // km or miles
  const distUnit = inputs.distanceUnit || 'km';

  const wKg = weightUnit === 'lbs' ? weight * 0.45359237 : weight;
  const dKm = distUnit === 'miles' ? distance * 1.609344 : distance;

  // Approx running cost: 1.03 kcal per kg per km
  const burned = wKg * dKm * 1.03;

  return {
    caloriesBurned: burned
  };
};

// 15. Weight Loss Calculator
export const calculateWeightLoss = (inputs) => {
  const currentWeight = parseNum(inputs.weight, 80);
  const targetWeight = parseNum(inputs.targetWeight, 70);
  const timeframe = parseNum(inputs.timeframe, 10); // weeks
  const age = parseNum(inputs.age, 30);
  const gender = inputs.gender || 'male';
  const height = parseNum(inputs.height, 170);
  const heightUnit = inputs.heightUnit || 'cm';
  const weightUnit = inputs.weightUnit || 'kg';
  const activity = inputs.activity || 'sedentary';

  const { hCm, wKg } = convertToMetric(height, heightUnit, currentWeight, weightUnit);
  const bmr = calculateBMRRaw(age, gender, hCm, wKg);
  const tdee = bmr * getActivityMultiplier(activity);

  const diffKg = Math.max(0, currentWeight - targetWeight) * (weightUnit === 'lbs' ? 0.45359237 : 1);
  const totalDeficitNeeded = diffKg * 7700; // 7700 kcal per kg fat
  const days = timeframe * 7;
  const dailyDeficit = days > 0 ? (totalDeficitNeeded / days) : 0;

  const targetCal = Math.max(1200, tdee - dailyDeficit);

  return {
    bmr,
    tdee,
    deficitNeededPerDay: dailyDeficit,
    targetDailyCalories: targetCal
  };
};

// 16. Weight Gain Calculator
export const calculateWeightGain = (inputs) => {
  const currentWeight = parseNum(inputs.weight, 60);
  const targetWeight = parseNum(inputs.targetWeight, 70);
  const timeframe = parseNum(inputs.timeframe, 10); // weeks
  const age = parseNum(inputs.age, 30);
  const gender = inputs.gender || 'male';
  const height = parseNum(inputs.height, 170);
  const heightUnit = inputs.heightUnit || 'cm';
  const weightUnit = inputs.weightUnit || 'kg';
  const activity = inputs.activity || 'sedentary';

  const { hCm, wKg } = convertToMetric(height, heightUnit, currentWeight, weightUnit);
  const bmr = calculateBMRRaw(age, gender, hCm, wKg);
  const tdee = bmr * getActivityMultiplier(activity);

  const diffKg = Math.max(0, targetWeight - currentWeight) * (weightUnit === 'lbs' ? 0.45359237 : 1);
  const totalSurplusNeeded = diffKg * 7700;
  const days = timeframe * 7;
  const dailySurplus = days > 0 ? (totalSurplusNeeded / days) : 0;

  const targetCal = tdee + dailySurplus;

  return {
    bmr,
    tdee,
    surplusNeededPerDay: dailySurplus,
    targetDailyCalories: targetCal
  };
};

// 17. Pregnancy Weight Gain Calculator
export const calculatePregnancyWeight = (inputs) => {
  const weight = parseNum(inputs.weight, 60); // pre-pregnancy weight
  const weightUnit = inputs.weightUnit || 'kg';
  const height = parseNum(inputs.height, 170);
  const heightUnit = inputs.heightUnit || 'cm';
  const week = parseNum(inputs.week, 20); // week of pregnancy 1-40

  const { hCm, wKg } = convertToMetric(height, heightUnit, weight, weightUnit);
  const bmi = wKg / ((hCm/100) * (hCm/100));

  // Determine weight target guidelines
  let minGain = 11.5;
  let maxGain = 16.0;
  let weeklyGainRate = 0.4; // kg/week in 2nd/3rd trimester

  if (bmi < 18.5) {
    minGain = 12.5;
    maxGain = 18.0;
    weeklyGainRate = 0.5;
  } else if (bmi >= 25 && bmi < 30) {
    minGain = 7.0;
    maxGain = 11.5;
    weeklyGainRate = 0.3;
  } else if (bmi >= 30) {
    minGain = 5.0;
    maxGain = 9.0;
    weeklyGainRate = 0.2;
  }

  // Recommended weight gain calculation based on current week
  let currentMinGain = 0;
  let currentMaxGain = 0;

  if (week <= 12) {
    // 1st trimester gains: 0.5 to 2.0 kg
    const fraction = Math.max(0, week) / 12;
    currentMinGain = 0.5 * fraction;
    currentMaxGain = 2.0 * fraction;
  } else {
    // 2nd/3rd trimester gains
    const weeksInTrimester = week - 12;
    currentMinGain = 1.0 + weeksInTrimester * (weeklyGainRate * 0.8);
    currentMaxGain = 2.0 + weeksInTrimester * (weeklyGainRate * 1.2);
  }

  const toWeightUnit = (val) => {
    return weightUnit === 'lbs' ? val / 0.45359237 : val;
  };

  return {
    prePregnancyBmi: bmi,
    recommendedTotalGainMin: toWeightUnit(minGain),
    recommendedTotalGainMax: toWeightUnit(maxGain),
    currentRecommendedGainMin: toWeightUnit(currentMinGain),
    currentRecommendedGainMax: toWeightUnit(currentMaxGain)
  };
};

// Main Fitness calculator dispatcher map
export const calculateFitness = (slug, inputs) => {
  switch (slug) {
    case 'bmi-calculator':
      return calculateBMI(inputs);
    case 'calorie-calculator':
      return calculateCalories(inputs);
    case 'bmr-calculator':
      return calculateBMR(inputs);
    case 'tdee-calculator':
      return calculateTDEE(inputs);
    case 'ideal-weight-calculator':
      return calculateIdealWeight(inputs);
    case 'body-fat-calculator':
      return calculateBodyFat(inputs);
    case 'macro-calculator':
      return calculateMacros(inputs);
    case 'protein-intake-calculator':
      return calculateProtein(inputs);
    case 'water-intake-calculator':
      return calculateWater(inputs);
    case 'healthy-weight-calculator':
      return calculateHealthyWeight(inputs);
    case 'army-body-fat-calculator':
      return calculateArmyBodyFat(inputs);
    case 'lean-body-mass-calculator':
      return calculateLeanBodyMass(inputs);
    case 'pace-calculator':
      return calculatePace(inputs);
    case 'running-calorie-calculator':
      return calculateRunningCalories(inputs);
    case 'weight-loss-calculator':
      return calculateWeightLoss(inputs);
    case 'weight-gain-calculator':
      return calculateWeightGain(inputs);
    case 'pregnancy-weight-gain-calculator':
      return calculatePregnancyWeight(inputs);
    default:
      return null;
  }
};
