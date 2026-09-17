/**
 * ToolBox Unit Converter Engine
 * Contains conversion factors, reciprocal converters, offsets, and lookup table builders.
 */

// Core unit definitions and factors relative to a base unit in each category
export const unitRegistry = {
  weight: {
    base: 'kg',
    units: {
      kg: { name: 'Kilograms', factor: 1 },
      lbs: { name: 'Pounds', factor: 2.2046226218 },
      g: { name: 'Grams', factor: 1000 },
      oz: { name: 'Ounces', factor: 35.27396195 },
    }
  },
  length: {
    base: 'm',
    units: {
      m: { name: 'Meters', factor: 1 },
      cm: { name: 'Centimeters', factor: 100 },
      in: { name: 'Inches', factor: 39.37007874 },
      ft: { name: 'Feet', factor: 3.280839895 },
      km: { name: 'Kilometers', factor: 0.001 },
      mi: { name: 'Miles', factor: 0.000621371192 },
    }
  },
  volume: {
    base: 'l',
    units: {
      l: { name: 'Liters', factor: 1 },
      ml: { name: 'Milliliters', factor: 1000 },
      gal: { name: 'US Gallons', factor: 0.2641720524 },
      qt: { name: 'US Quarts', factor: 1.0566882094 },
    }
  },
  data: {
    base: 'kb',
    units: {
      b: { name: 'Bytes', factor: 1024, isDivision: true }, // b = kb * 1024
      kb: { name: 'Kilobytes', factor: 1 },
      mb: { name: 'Megabytes', factor: 1024, isDivision: false }, // mb = kb / 1024
      gb: { name: 'Gigabytes', factor: 1024 * 1024, isDivision: false }, // gb = kb / (1024*1024)
    }
  },
  time: {
    base: 'min',
    units: {
      sec: { name: 'Seconds', factor: 60, isDivision: true },
      min: { name: 'Minutes', factor: 1 },
      hr: { name: 'Hours', factor: 60, isDivision: false },
      day: { name: 'Days', factor: 1440, isDivision: false },
    }
  }
};

// Main converter function
export const convertUnits = (value, fromUnit, toUnit, type, options = {}) => {
  const val = parseFloat(value);
  if (isNaN(val)) return 0;
  
  const base1024 = options.base === '1000' ? 1000 : 1024;

  // Temperature requires custom offset equations
  if (type === 'temperature') {
    if (fromUnit === 'c' && toUnit === 'f') {
      return (val * 9) / 5 + 32;
    }
    if (fromUnit === 'f' && toUnit === 'c') {
      return ((val - 32) * 5) / 9;
    }
    return val; // C to C or F to F
  }

  const category = unitRegistry[type];
  if (!category) return val;

  // Custom data handling to support Base 1000 (standard hardware sizing) vs Base 1024 (OS storage)
  if (type === 'data') {
    // Standardize to Kilobytes first
    let valInKb = val;
    if (fromUnit === 'b') valInKb = val / base1024;
    else if (fromUnit === 'mb') valInKb = val * base1024;
    else if (fromUnit === 'gb') valInKb = val * base1024 * base1024;

    // Convert from Kilobytes to target
    if (toUnit === 'b') return valInKb * base1024;
    if (toUnit === 'kb') return valInKb;
    if (toUnit === 'mb') return valInKb / base1024;
    if (toUnit === 'gb') return valInKb / (base1024 * base1024);
    return val;
  }

  const fromDef = category.units[fromUnit];
  const toDef = category.units[toUnit];
  if (!fromDef || !toDef) return val;

  // Standard conversions relative to base
  // 1. Convert to base unit
  let baseVal = val;
  if (fromDef.isDivision) {
    baseVal = val / fromDef.factor;
  } else {
    baseVal = val / fromDef.factor;
  }

  // If base unit is kg/m/l/min:
  // Convert fromUnit to base:
  let inBase = 0;
  if (fromUnit === category.base) {
    inBase = val;
  } else {
    // If factor is multiplication: base = val / factor
    inBase = val / fromDef.factor;
  }

  // Convert base to toUnit:
  let finalVal = 0;
  if (toUnit === category.base) {
    finalVal = inBase;
  } else {
    finalVal = inBase * toDef.factor;
  }

  // Simple override patch for weight, length, volume, time factors
  // To avoid float issues, direct mapping ratios:
  if (type === 'weight') {
    if (fromUnit === 'kg' && toUnit === 'lbs') return val * 2.20462262;
    if (fromUnit === 'lbs' && toUnit === 'kg') return val * 0.45359237;
  }
  if (type === 'length') {
    if (fromUnit === 'cm' && toUnit === 'in') return val / 2.54;
    if (fromUnit === 'in' && toUnit === 'cm') return val * 2.54;
    if (fromUnit === 'feet' || fromUnit === 'ft') {
      if (toUnit === 'cm') return val * 30.48;
      if (toUnit === 'm') return val * 0.3048;
    }
    if (fromUnit === 'cm' && toUnit === 'ft') return val / 30.48;
    if (fromUnit === 'm' && toUnit === 'ft') return val * 3.2808399;
    if (fromUnit === 'km' && toUnit === 'mi') return val * 0.62137119;
    if (fromUnit === 'mi' && toUnit === 'km') return val * 1.609344;
  }
  if (type === 'volume') {
    if (fromUnit === 'l' && toUnit === 'gal') return val * 0.26417205;
    if (fromUnit === 'gal' && toUnit === 'l') return val * 3.78541178;
  }
  if (type === 'time') {
    if (fromUnit === 'min' && toUnit === 'hr') return val / 60;
    if (fromUnit === 'hr' && toUnit === 'min') return val * 60;
    if (fromUnit === 'day' && toUnit === 'hr') return val * 24;
  }

  return finalVal;
};

// Generates an array of standard conversion listings
export const getConversionTable = (fromUnit, toUnit, type, options = {}) => {
  const steps = [1, 5, 10, 20, 50, 100, 250, 500, 1000];
  return steps.map(val => ({
    from: `${val} ${fromUnit.toUpperCase()}`,
    to: `${convertUnits(val, fromUnit, toUnit, type, options).toFixed(4)} ${toUnit.toUpperCase()}`
  }));
};
