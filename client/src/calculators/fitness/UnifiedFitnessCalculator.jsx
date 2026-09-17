import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import { calculateFitness } from '../../utils/fitnessEngine.js';
import { RotateCcw, Share2, Printer, Copy, Check, BarChart2, X, Activity } from 'lucide-react';
import RelatedOffers from '../../components/calculator/RelatedOffers.jsx';
import SaveExportResult from '../../components/calculator/SaveExportResult.jsx';

export function UnifiedFitnessCalculator({ tool }) {
  // Initialize default form values
  const defaultValues = useMemo(() => {
    const vals = {};
    tool.inputs.forEach(input => {
      vals[input.id] = input.defaultValue;
    });
    return vals;
  }, [tool]);

  const [formValues, setFormValues] = useState(defaultValues);
  const [errors, setErrors] = useState({});
  const [copied, setCopied] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const inputRefs = useRef({});

  // Reset values when tool shifts
  useEffect(() => {
    setFormValues(defaultValues);
    setErrors({});
    setShowAdvanced(false);
  }, [tool, defaultValues]);

  // Handle value change
  const handleInputChange = (id, rawValue) => {
    const inputConfig = tool.inputs.find(inp => inp.id === id);
    let parsedVal = rawValue;

    if (inputConfig.type === 'number') {
      parsedVal = parseFloat(rawValue);
      if (isNaN(parsedVal)) parsedVal = '';
    }

    const updatedValues = { ...formValues, [id]: parsedVal };

    // Dynamic checks
    if (id === 'heightUnit' && rawValue === 'ft-in') {
      // If converting to feet/inches, convert cm to total inches
      if (formValues.height > 100) {
        updatedValues.height = Math.round(formValues.height / 2.54);
      }
    } else if (id === 'heightUnit' && rawValue === 'cm') {
      // If converting back to cm, convert inches to cm
      if (formValues.height < 100) {
        updatedValues.height = Math.round(formValues.height * 2.54);
      }
    }

    if (id === 'weightUnit' && rawValue === 'lbs') {
      if (formValues.weight < 150) {
        updatedValues.weight = Math.round(formValues.weight / 0.45359237);
      }
      if (updatedValues.targetWeight !== undefined && formValues.targetWeight < 150) {
        updatedValues.targetWeight = Math.round(formValues.targetWeight / 0.45359237);
      }
    } else if (id === 'weightUnit' && rawValue === 'kg') {
      if (formValues.weight > 150) {
        updatedValues.weight = Math.round(formValues.weight * 0.45359237);
      }
      if (updatedValues.targetWeight !== undefined && formValues.targetWeight > 150) {
        updatedValues.targetWeight = Math.round(formValues.targetWeight * 0.45359237);
      }
    }

    // Body fat circumferences cap validation
    if (id === 'waist' || id === 'neck' || id === 'hip') {
      if (parsedVal < 0) updatedValues[id] = 0;
    }

    setFormValues(updatedValues);

    // Basic Validation
    let errorMsg = '';
    if (inputConfig.type === 'number') {
      if (parsedVal <= 0 && id !== 'hours' && id !== 'seconds' && id !== 'hip') {
        errorMsg = 'Value must be positive';
      }
      if (inputConfig.min !== undefined && parsedVal < inputConfig.min) {
        errorMsg = `Min allowed is ${inputConfig.min}`;
      }
      if (inputConfig.max !== undefined && parsedVal > inputConfig.max) {
        errorMsg = `Max allowed is ${inputConfig.max}`;
      }
    }
    setErrors(prev => ({ ...prev, [id]: errorMsg }));
  };

  const handleReset = () => {
    setFormValues(defaultValues);
    setErrors({});
    setShowAdvanced(false);
  };

  // Perform Calculations
  const results = useMemo(() => {
    const hasErrors = Object.values(errors).some(err => err !== "");
    if (hasErrors) return null;

    try {
      return calculateFitness(tool.slug, formValues);
    } catch (err) {
      console.error("Fitness computation failed:", err);
      return null;
    }
  }, [tool.slug, formValues, errors]);

  const handleCopy = () => {
    try {
      const titleText = `${tool.name} Results`;
      const dataText = Object.keys(results || {})
        .filter(key => key !== 'schedule')
        .map(key => `${key.toUpperCase()}: ${results[key]}`)
        .join('\n');
      navigator.clipboard.writeText(`${titleText}\n\n${dataText}\n\nCalculated on ToolBox.`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Clipboard copy failed:", err);
    }
  };

  // Form rendering helpers
  const standardInputs = useMemo(() => tool.inputs.filter(i => !i.isAdvanced), [tool.inputs]);
  const advancedInputs = useMemo(() => tool.inputs.filter(i => i.isAdvanced), [tool.inputs]);

  const getPresets = (input) => {
    const u = formValues.weightUnit || 'kg';
    const hu = formValues.heightUnit || 'cm';

    if (input.id === 'weight') {
      return u === 'kg' 
        ? [{ l: "50kg", v: 50 }, { l: "60kg", v: 60 }, { l: "70kg", v: 70 }, { l: "80kg", v: 80 }, { l: "90kg", v: 90 }]
        : [{ l: "110lb", v: 110 }, { l: "130lb", v: 130 }, { l: "150lb", v: 150 }, { l: "175lb", v: 175 }, { l: "200lb", v: 200 }];
    }
    if (input.id === 'height') {
      return hu === 'cm'
        ? [{ l: "155cm", v: 155 }, { l: "165cm", v: 165 }, { l: "175cm", v: 175 }, { l: "185cm", v: 185 }]
        : [{ l: "5'0\"", v: 60 }, { l: "5'6\"", v: 66 }, { l: "5'11\"", v: 71 }, { l: "6'2\"", v: 74 }];
    }
    if (input.id === 'age') {
      return [{ l: "20", v: 20 }, { l: "30", v: 30 }, { l: "40", v: 40 }, { l: "50", v: 50 }];
    }
    if (input.id === 'distance') {
      return [{ l: "5K", v: 5 }, { l: "10K", v: 10 }, { l: "Half Marathon", v: 21.1 }, { l: "Marathon", v: 42.2 }];
    }
    return [];
  };

  const renderField = (input) => {
    const val = formValues[input.id] !== undefined ? formValues[input.id] : input.defaultValue;
    const err = errors[input.id] || "";
    const presets = getPresets(input);

    if (input.type === 'select') {
      return (
        <div key={input.id} class="w-full">
          <label htmlFor={input.id} class="text-[11px] font-bold text-[#64748B] uppercase tracking-wider block mb-1 select-none">
            {input.label}
          </label>
          <div class="relative flex items-center border border-[#CBD5E1] rounded-[8px] overflow-hidden bg-white h-[42px] px-2.5">
            <select
              id={input.id}
              value={val}
              onChange={(e) => handleInputChange(input.id, e.target.value)}
              class="w-full border-0 p-0 text-[#102A43] font-semibold text-[15px] focus:ring-0 bg-transparent focus:outline-none cursor-pointer"
            >
              {input.options.map(opt => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      );
    }

    // Overwrite min/max dynamically based on units
    let sliderMin = input.min !== undefined ? input.min : 0;
    let sliderMax = input.max !== undefined ? input.max : 100;
    let step = input.step !== undefined ? input.step : 1;

    if (input.id === 'height') {
      const hu = formValues.heightUnit || 'cm';
      sliderMin = hu === 'cm' ? 100 : 36;
      sliderMax = hu === 'cm' ? 220 : 96;
    } else if (input.id === 'weight') {
      const wu = formValues.weightUnit || 'kg';
      sliderMin = wu === 'kg' ? 30 : 60;
      sliderMax = wu === 'kg' ? 180 : 400;
    }

    // Render numerical input with slider
    const percentage = sliderMax - sliderMin > 0 ? ((val - sliderMin) / (sliderMax - sliderMin)) * 100 : 0;

    return (
      <div key={input.id} class="space-y-2">
        <div class="w-full">
          <label htmlFor={input.id} class="text-[11px] font-bold text-[#64748B] uppercase tracking-wider block mb-1 select-none">
            {input.label}
          </label>
          <div class="relative flex items-center border border-[#CBD5E1] focus-within:border-[#0F9D91] focus-within:ring-2 focus-within:ring-[#0F9D91]/10 rounded-[8px] bg-white transition-all h-[42px] px-2.5">
            <input
              id={input.id}
              type="number"
              value={val}
              onChange={(e) => handleInputChange(input.id, e.target.value)}
              class="border-0 p-0 text-[#102A43] font-semibold text-[16px] focus:ring-0 w-full bg-transparent placeholder-slate-300 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
            />
            {input.id === 'height' && (
              <span class="text-[#64748B] font-bold text-xs select-none pl-1">
                {formValues.heightUnit === 'ft-in' ? 'inches' : 'cm'}
              </span>
            )}
            {input.id === 'weight' && (
              <span class="text-[#64748B] font-bold text-xs select-none pl-1">
                {formValues.weightUnit || 'kg'}
              </span>
            )}
          </div>
          {err && (
            <span class="text-[10px] font-bold text-rose-500 block mt-0.5 ml-0.5 animate-fade-in-up">
              {err}
            </span>
          )}
        </div>

        {/* Dynamic Slider */}
        {!input.noSlider && (
          <div class="mt-1.5 mb-1 select-none">
            <input
              type="range"
              min={sliderMin}
              max={sliderMax}
              step={step}
              value={val || 0}
              onChange={(e) => handleInputChange(input.id, e.target.value)}
              style={{
                background: `linear-gradient(to right, #0F9D91 0%, #0F9D91 ${percentage}%, #AEBBC8 ${percentage}%, #AEBBC8 100%)`,
                height: '4px'
              }}
              class="w-full rounded-full appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#0F9D91]/10 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#0F9D91] [&::-webkit-slider-thumb]:shadow-[0_2px_6px_rgba(0,0,0,0.15)] [&::-webkit-slider-thumb]:transition-transform [&::-webkit-slider-thumb]:duration-150 hover:[&::-webkit-slider-thumb]:scale-110 [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-[#0F9D91] [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:shadow-[0_2px_6px_rgba(0,0,0,0.15)] [&::-moz-range-thumb]:transition-transform [&::-moz-range-thumb]:duration-150 hover:[&::-moz-range-thumb]:scale-110"
            />
            <div class="flex justify-between text-[10px] text-[#8A9AAF] font-semibold mt-1">
              <span>{sliderMin}</span>
              <span>{sliderMax}</span>
            </div>
          </div>
        )}

        {/* Preset quick buttons */}
        {presets.length > 0 && (
          <div class="flex flex-wrap gap-1 mt-1.5 select-none">
            {presets.map((p, idx) => {
              const isSelected = Math.round(val) === Math.round(p.v);
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleInputChange(input.id, p.v)}
                  class={`h-[30px] px-2.5 text-[11px] font-semibold rounded-[5px] border transition-all flex items-center justify-center ${
                    isSelected
                      ? 'border-[#0F9D91] bg-[#F0FAF8] text-[#0F9D91]'
                      : 'border-[#D5DFEA] text-[#64748B] bg-white hover:bg-slate-50'
                  }`}
                >
                  {p.l}
                </button>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  // Compile Primary Results displays
  const getPrimaryValue = () => {
    if (!results) return "0";

    switch (tool.slug) {
      case 'bmi-calculator':
        return `${results.bmi.toFixed(1)}`;
      case 'calorie-calculator':
      case 'weight-loss-calculator':
      case 'weight-gain-calculator':
        return `${Math.round(results.dailyCalories)} kcal`;
      case 'bmr-calculator':
        return `${Math.round(results.bmr)} kcal`;
      case 'tdee-calculator':
        return `${Math.round(results.tdee)} kcal`;
      case 'ideal-weight-calculator':
        return `${results.averageIdealWeight.toFixed(1)} ${formValues.weightUnit || 'kg'}`;
      case 'body-fat-calculator':
      case 'army-body-fat-calculator':
        return `${results.bodyFatPercentage.toFixed(1)}%`;
      case 'lean-body-mass-calculator':
        return `${results.leanBodyMass.toFixed(1)} ${formValues.weightUnit || 'kg'}`;
      case 'pace-calculator':
        return `${results.paceMinPerUnit} /unit`;
      case 'running-calorie-calculator':
        return `${Math.round(results.caloriesBurned)} kcal`;
      case 'pregnancy-weight-gain-calculator':
        return `${results.currentRecommendedGainMin.toFixed(1)} - ${results.currentRecommendedGainMax.toFixed(1)} ${formValues.weightUnit || 'kg'}`;
      case 'healthy-weight-calculator':
        return `${results.minWeight.toFixed(1)} - ${results.maxWeight.toFixed(1)} ${formValues.weightUnit || 'kg'}`;
      default:
        return results[Object.keys(results)[0]] || "0";
    }
  };

  const getPrimaryLabel = () => {
    switch (tool.slug) {
      case 'bmi-calculator': return "Your BMI Value";
      case 'calorie-calculator': return "Daily Calorie Target";
      case 'bmr-calculator': return "Basal Metabolic Rate (BMR)";
      case 'tdee-calculator': return "Maintenance Energy (TDEE)";
      case 'ideal-weight-calculator': return "Average Ideal Weight";
      case 'body-fat-calculator': return "Estimated Body Fat";
      case 'macro-calculator': return "Macro Calories Baseline";
      case 'protein-intake-calculator': return "Recommended Daily Protein";
      case 'water-intake-calculator': return "Daily Hydration Target";
      case 'pregnancy-weight-gain-calculator': return "Recommended Gain to Week";
      case 'healthy-weight-calculator': return "Healthy weight range";
      default: return "Calculated Result";
    }
  };

  const getPrimarySublabel = () => {
    if (!results) return "";
    if (tool.slug === 'bmi-calculator') {
      return `Category: ${results.status}`;
    }
    if (tool.slug === 'calorie-calculator') {
      const goalStr = formValues.goal === 'lose' ? 'Calorie Deficit' : (formValues.goal === 'gain' ? 'Calorie Surplus' : 'Maintenance');
      return `Target Mode: ${goalStr}`;
    }
    if (tool.slug === 'army-body-fat-calculator') {
      return `US Army Standard: ${results.status}`;
    }
    return "Estimated values";
  };

  // Compile Dynamic Result Summaries lists
  const renderSummaryItems = () => {
    if (!results) return null;

    const list = [];
    const wu = formValues.weightUnit || 'kg';

    if (tool.slug === 'bmi-calculator') {
      list.push({ label: "BMI Value", value: results.bmi.toFixed(2), highlight: true });
      list.push({ label: "Weight Category", value: results.status });
      list.push({ label: "Healthy BMI Range", value: results.healthyRange });
      list.push({ label: `Healthy Weight Range`, value: `${results.minHealthyWeight.toFixed(1)} - ${results.maxHealthyWeight.toFixed(1)} ${wu}` });
    } else if (tool.slug === 'calorie-calculator' || tool.slug === 'weight-loss-calculator' || tool.slug === 'weight-gain-calculator') {
      list.push({ label: "Daily Target", value: `${Math.round(results.dailyCalories)} kcal/day`, highlight: true });
      list.push({ label: "Basal Metabolism (BMR)", value: `${Math.round(results.bmr)} kcal/day` });
      list.push({ label: "Active Maintenance (TDEE)", value: `${Math.round(results.tdee)} kcal/day` });
    } else if (tool.slug === 'ideal-weight-calculator') {
      list.push({ label: "Devine Equation", value: `${results.devine.toFixed(1)} ${wu}` });
      list.push({ label: "Robinson Equation", value: `${results.robinson.toFixed(1)} ${wu}` });
      list.push({ label: "Miller Equation", value: `${results.miller.toFixed(1)} ${wu}` });
      list.push({ label: "Hamwi Equation", value: `${results.hamwi.toFixed(1)} ${wu}` });
      list.push({ label: "Average Ideal Weight", value: `${results.averageIdealWeight.toFixed(1)} ${wu}`, highlight: true });
    } else if (tool.slug === 'body-fat-calculator' || tool.slug === 'army-body-fat-calculator') {
      list.push({ label: "Body Fat Percentage", value: `${results.bodyFatPercentage.toFixed(1)}%`, highlight: true });
      list.push({ label: "Fat Free Mass (Lean)", value: `${results.leanBodyMass.toFixed(1)} ${wu}` });
      list.push({ label: "Fat Mass Weight", value: `${results.fatMass.toFixed(1)} ${wu}` });
      if (tool.slug === 'army-body-fat-calculator') {
        list.push({ label: "Army Max Threshold", value: `${results.armyThreshold}%` });
        list.push({ label: "Recruitment Status", value: results.status });
      }
    } else if (tool.slug === 'macro-calculator') {
      list.push({ label: "Daily Calories", value: `${Math.round(results.dailyCalories)} kcal`, highlight: true });
      list.push({ label: "Protein Target", value: `${Math.round(results.proteinGrams)}g (${results.proteinPct}%)` });
      list.push({ label: "Carbohydrates Target", value: `${Math.round(results.carbGrams)}g (${results.carbPct}%)` });
      list.push({ label: "Fats Target", value: `${Math.round(results.fatGrams)}g (${results.fatPct}%)` });
    } else if (tool.slug === 'protein-intake-calculator') {
      list.push({ label: "Recommended Intake", value: `${Math.round(results.recommendedProtein)} g/day`, highlight: true });
      list.push({ label: "Lower Target Bound", value: `${Math.round(results.lowerTarget)} g/day` });
      list.push({ label: "Upper Target Bound", value: `${Math.round(results.upperTarget)} g/day` });
    } else if (tool.slug === 'water-intake-calculator') {
      list.push({ label: "Water target", value: `${results.waterLiters.toFixed(2)} Liters/day`, highlight: true });
      list.push({ label: "Hydration ml", value: `${Math.round(results.waterMl)} ml/day` });
      list.push({ label: "Standard Glasses (250ml)", value: `${results.waterGlasses.toFixed(1)} glasses` });
    } else if (tool.slug === 'pregnancy-weight-gain-calculator') {
      list.push({ label: "Pre-pregnancy BMI", value: results.prePregnancyBmi.toFixed(1) });
      list.push({ label: "Current Recommended Gain", value: `${results.currentRecommendedGainMin.toFixed(1)} - ${results.currentRecommendedGainMax.toFixed(1)} ${wu}`, highlight: true });
      list.push({ label: "Recommended Total Term Gain", value: `${results.recommendedTotalGainMin.toFixed(1)} - ${results.recommendedTotalGainMax.toFixed(1)} ${wu}` });
    } else {
      // Catch all listing outputs
      tool.outputs.forEach(out => {
        list.push({ label: out.label, value: results[out.id] });
      });
    }

    return (
      <div class="space-y-1.5 animate-fade-in-up select-none">
        {list.map((item, idx) => (
          <div
            key={idx}
            class={`flex justify-between items-center py-1.5 ${
              item.highlight
                ? 'pt-2.5 border-t border-[#D7E0EA] text-[#102A43] text-[14px] font-bold'
                : 'text-[#64748B] text-[13px] font-medium border-b border-slate-50'
            }`}
          >
            <span>{item.label}</span>
            <span class={item.highlight ? 'text-[#0F9D91]' : 'text-[#102A43] font-semibold'}>
              {item.value}
            </span>
          </div>
        ))}
      </div>
    );
  };

  // Render inline SVG donut/visual representations
  const renderVisualScale = () => {
    if (!results) return null;

    // Macro Chart (Donut with 3 parts)
    if (tool.slug === 'macro-calculator') {
      const p = results.proteinPct;
      const c = results.carbPct;
      const f = results.fatPct;

      return (
        <div class="relative h-[135px] w-[135px] mx-auto flex items-center justify-center shrink-0">
          <svg viewBox="0 0 36 36" class="w-full h-full transform -rotate-90">
            <circle cx="18" cy="18" r="15.915" fill="none" stroke="#EEF2F6" strokeWidth="4" />
            {/* Protein: 30% (Teal: #0F9D91) */}
            <circle
              cx="18" cy="18" r="15.915" fill="none"
              stroke="#0F9D91" strokeWidth="4"
              strokeDasharray={`${p} ${100 - p}`}
              strokeDashoffset="0"
            />
            {/* Carbs: 40% (Amber/Orange: #F59E0B) */}
            <circle
              cx="18" cy="18" r="15.915" fill="none"
              stroke="#F59E0B" strokeWidth="4"
              strokeDasharray={`${c} ${100 - c}`}
              strokeDashoffset={`-${p}`}
            />
            {/* Fat: 30% (Indigo/Red: #EF4444) */}
            <circle
              cx="18" cy="18" r="15.915" fill="none"
              stroke="#EF4444" strokeWidth="4"
              strokeDasharray={`${f} ${100 - f}`}
              strokeDashoffset={`-${p + c}`}
            />
          </svg>
          <div class="absolute text-center space-y-0.5">
            <span class="text-[9px] font-bold text-[#64748B] uppercase">Macros</span>
            <span class="text-xs font-bold text-[#102A43]">Split</span>
          </div>
        </div>
      );
    }

    // BMI Gauge Bar Scale
    if (tool.slug === 'bmi-calculator') {
      const val = results.bmi;
      // Map BMI value [15, 35] to 0-100% position
      const pos = Math.min(100, Math.max(0, ((val - 15) / 20) * 100));

      return (
        <div class="w-full space-y-2 select-none shrink-0 pt-2 pb-2">
          <div class="relative w-full h-3 bg-gradient-to-r from-blue-300 via-green-300 to-red-400 rounded-full overflow-visible">
            {/* Indication marker */}
            <div 
              style={{ left: `${pos}%` }} 
              class="absolute top-1/2 -translate-y-1/2 h-5 w-5 bg-white border-2 border-[#0F9D91] rounded-full shadow-md -ml-2.5 transition-all duration-300"
            />
          </div>
          <div class="flex justify-between text-[9px] text-slate-400 font-bold uppercase">
            <span>Under (&lt;18.5)</span>
            <span>Normal (18.5-25)</span>
            <span>Over (&gt;25)</span>
          </div>
        </div>
      );
    }

    // Body Composition Donut (Fat vs Lean mass)
    if (tool.slug === 'body-fat-calculator' || tool.slug === 'army-body-fat-calculator') {
      const fat = results.bodyFatPercentage;
      const lean = 100 - fat;

      return (
        <div class="relative h-[135px] w-[135px] mx-auto flex items-center justify-center shrink-0">
          <svg viewBox="0 0 36 36" class="w-full h-full transform -rotate-90">
            <circle cx="18" cy="18" r="15.915" fill="none" stroke="#EEF2F6" strokeWidth="4" />
            {/* Lean Mass (Teal: #0F9D91) */}
            <circle
              cx="18" cy="18" r="15.915" fill="none"
              stroke="#0F9D91" strokeWidth="4"
              strokeDasharray={`${lean} ${100 - lean}`}
              strokeDashoffset="0"
            />
            {/* Fat Mass (Orange: #F59E0B) */}
            <circle
              cx="18" cy="18" r="15.915" fill="none"
              stroke="#F59E0B" strokeWidth="4"
              strokeDasharray={`${fat} ${100 - fat}`}
              strokeDashoffset={`-${lean}`}
            />
          </svg>
          <div class="absolute text-center space-y-0.5">
            <span class="text-[9px] font-bold text-[#64748B] uppercase">Fat %</span>
            <span class="text-xs font-bold text-[#102A43]">{Math.round(fat)}%</span>
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <div class="max-w-[820px] mx-auto p-3 sm:p-4 space-y-6 font-sans">
      
      {/* Widget Wrapper */}
      <div class="bg-white border border-[#D5DFEA] rounded-[10px] shadow-[0_2px_12px_rgba(23,43,77,0.05)] overflow-hidden">
        
        {/* Header bar row */}
        <div class="h-12 px-4 border-b border-[#D5DFEA] flex items-center justify-between bg-slate-50 select-none">
          <span class="text-xs font-bold text-[#102A43] uppercase tracking-wide flex items-center gap-1.5">
            <Activity class="h-4 w-4 text-[#0F9D91]" /> {tool.name}
          </span>
          <Link
            to="/fitness"
            class="text-[11px] font-bold text-[#64748B] hover:text-[#0F9D91] flex items-center gap-1 transition-colors duration-150"
          >
            Close <X class="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Left / Right Symmetrical Columns (50/50 Split) */}
        <div class="grid grid-cols-1 md:grid-cols-2 gap-0">
          
          {/* Left Inputs (50% Width) */}
          <div class="p-5 bg-white md:border-r border-[#D5DFEA] md:h-[580px] md:overflow-y-auto space-y-5 [scrollbar-width:thin] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:bg-slate-200 [&::-webkit-scrollbar-thumb]:rounded-full">
            <div class="space-y-4">
              {standardInputs.map(renderField)}
            </div>

            {/* Advanced Options Toggler */}
            {advancedInputs.length > 0 && (
              <div class="pt-2 border-t border-slate-50">
                <button
                  type="button"
                  onClick={() => setShowAdvanced(!showAdvanced)}
                  class="w-full text-left py-2 px-3 bg-slate-50 border border-slate-200 rounded-[6px] flex items-center justify-between text-xs font-bold text-slate-500 hover:bg-slate-100 transition-all select-none"
                >
                  <span>{showAdvanced ? 'Hide Advanced Options ▲' : 'Show Advanced Options ▼'}</span>
                </button>

                {showAdvanced && (
                  <div class="mt-4 space-y-4 border-l-2 border-[#0F9D91]/30 pl-3.5 pt-1 animate-fade-in-up">
                    {advancedInputs.map(renderField)}
                  </div>
                )}
              </div>
            )}

            {/* Reset Actions */}
            <div class="pt-3 border-t border-[#D7E0EA]">
              <button
                onClick={handleReset}
                class="flex items-center gap-1.5 text-[11px] font-semibold text-[#8293A8] hover:text-[#0F9D91] transition-colors duration-150 uppercase tracking-wider select-none"
              >
                <RotateCcw class="h-3.5 w-3.5" /> Reset Inputs
              </button>
            </div>
          </div>

          {/* Right Results (50% Width) */}
          <div class="p-5 bg-white md:h-[580px] md:overflow-y-auto flex flex-col justify-between space-y-5 [scrollbar-width:thin] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:bg-slate-200 [&::-webkit-scrollbar-thumb]:rounded-full">
            
            <div class="space-y-5">
              
              {/* Primary Value Display */}
              <div class="text-center pb-4 border-b border-[#D7E0EA] select-none">
                <span class="text-[11px] font-bold text-[#64748B] uppercase tracking-wider block">
                  {getPrimaryLabel()}
                </span>
                <span class="text-[32px] font-bold text-[#102A43] tracking-tight block mt-1 leading-none font-sans">
                  {getPrimaryValue()}
                </span>
                <span class="text-[10px] font-bold text-[#8A9AAF] block mt-1.5 uppercase tracking-widest">
                  {getPrimarySublabel()}
                </span>
              </div>

              {/* Side-by-Side result details & visual SVG scale/charts */}
              <div class="space-y-4">
                {tool.chartType === 'donut' ? (
                  <div class="flex flex-col sm:flex-row items-center gap-4 justify-between w-full">
                    {renderVisualScale()}
                    <div class="flex-grow w-full">
                      {renderSummaryItems()}
                    </div>
                  </div>
                ) : (
                  <div class="space-y-4">
                    {renderVisualScale()}
                    {renderSummaryItems()}
                  </div>
                )}
              </div>

            </div>

            {/* Action Toolbar buttons (44px CTA copy) */}
            <div class="pt-4 border-t border-[#D7E0EA] space-y-2 print:hidden select-none">
              <button
                onClick={handleCopy}
                class="h-11 w-full bg-[#0F9D91] hover:bg-[#0d8c81] text-white font-bold rounded-[6px] text-xs transition-all duration-150 flex items-center justify-center gap-2"
              >
                {copied ? (
                  <>
                    <Check class="h-4 w-4 text-emerald-100" /> Copied Results!
                  </>
                ) : (
                  <>
                    <Copy class="h-4 w-4 text-emerald-100" /> Copy Report
                  </>
                )}
              </button>
              
              <div class="flex gap-2">
                <button
                  onClick={() => window.print()}
                  class="h-8 flex-1 text-[11px] font-semibold text-[#64748B] border border-[#D5DFEA] hover:border-[#0F9D91] hover:text-[#0F9D91] bg-white rounded-[6px] transition-all flex items-center justify-center gap-1.5"
                >
                  <Printer class="h-3.5 w-3.5" /> Print
                </button>
                
                <button
                  onClick={() => {
                    if (navigator.share) {
                      navigator.share({
                        title: tool.name,
                        text: tool.description,
                        url: window.location.href
                      }).catch(console.error);
                    } else {
                      handleCopy();
                    }
                  }}
                  class="h-8 flex-1 text-[11px] font-semibold text-[#64748B] border border-[#D5DFEA] hover:border-[#0F9D91] hover:text-[#0F9D91] bg-white rounded-[6px] transition-all flex items-center justify-center gap-1.5"
                >
                  <Share2 class="h-3.5 w-3.5" /> Share
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>
      {results && (
        <>
          <SaveExportResult tool={tool} formValues={formValues} results={results} />
          <RelatedOffers category={tool.category} />
        </>
      )}
    </div>
  );
}

export default UnifiedFitnessCalculator;
