import React, { useState, useEffect, useMemo } from 'react';
import { calculateFinance } from '../../utils/financeEngine.js';
import { validateFinanceInput } from '../../utils/financeValidation.js';
import FinanceCalculatorLayout from '../../components/finance/FinanceCalculatorLayout.jsx';
import FinanceInput from '../../components/finance/FinanceInput.jsx';
import FinanceSlider from '../../components/finance/FinanceSlider.jsx';
import FinanceResult from '../../components/finance/FinanceResult.jsx';
import FinanceSummary from '../../components/finance/FinanceSummary.jsx';
import RelatedOffers from '../../components/calculator/RelatedOffers.jsx';
import SaveExportResult from '../../components/calculator/SaveExportResult.jsx';

export function UnifiedFinanceCalculator({ tool }) {
  // Adjust inputs dynamically so that currency/amount inputs default to 0 and have min: 0
  const adjustedInputs = useMemo(() => {
    return tool.inputs.map(input => {
      if (input.isCurrency) {
        return {
          ...input,
          defaultValue: 0,
          min: 0
        };
      }
      return input;
    });
  }, [tool.inputs]);

  // Initialize default form values from tool definition inputs
  const defaultValues = useMemo(() => {
    const vals = {};
    adjustedInputs.forEach(input => {
      vals[input.id] = input.defaultValue;
    });
    return vals;
  }, [adjustedInputs]);

  const [formValues, setFormValues] = useState(defaultValues);
  const [errors, setErrors] = useState({});
  const [showAdvanced, setShowAdvanced] = useState(false);

  // Reset values when tool registry changes
  useEffect(() => {
    setFormValues(defaultValues);
    setErrors({});
    setShowAdvanced(false);
  }, [tool, defaultValues]);

  // Handle individual input changes
  const handleInputChange = (id, rawValue) => {
    const inputConfig = adjustedInputs.find(inp => inp.id === id);
    let parsedVal = rawValue;

    if (inputConfig.type === 'number') {
      parsedVal = parseFloat(rawValue);
      if (isNaN(parsedVal)) parsedVal = '';
    }

    // Update form values
    const updatedValues = { ...formValues, [id]: parsedVal };

    // Dynamic down payment ceilings cap based on asset price edits
    const priceInput = adjustedInputs.find(i => i.id === 'homeValue' || i.id === 'carPrice' || i.id === 'propertyValue');
    if (priceInput) {
      if (id === priceInput.id) {
        if (formValues.downPayment > parsedVal) {
          updatedValues.downPayment = parsedVal;
        }
      }
      if (id === 'downPayment') {
        const maxVal = formValues[priceInput.id] !== undefined ? formValues[priceInput.id] : priceInput.defaultValue;
        if (parsedVal > maxVal) {
          updatedValues.downPayment = maxVal;
        }
      }
    }

    setFormValues(updatedValues);

    // Validate
    const errorMsg = validateFinanceInput(id, parsedVal, inputConfig);
    setErrors(prev => ({ ...prev, [id]: errorMsg }));
  };

  // Perform Calculations
  const results = useMemo(() => {
    // Check for validation errors before running math
    const hasErrors = Object.values(errors).some(err => err !== "");
    if (hasErrors) return null;

    try {
      return calculateFinance(tool.slug, formValues);
    } catch (err) {
      console.error("Calculation execution failed:", err);
      return null;
    }
  }, [tool.slug, formValues, errors]);

  const handleReset = () => {
    setFormValues(defaultValues);
    setErrors({});
    setShowAdvanced(false);
  };

  // Filter standard and advanced inputs
  const standardInputs = useMemo(() => adjustedInputs.filter(i => !i.isAdvanced), [adjustedInputs]);
  const advancedInputs = useMemo(() => adjustedInputs.filter(i => i.isAdvanced), [adjustedInputs]);

  // Render a specific input field
  const renderField = (input) => {
    const val = formValues[input.id] !== undefined ? formValues[input.id] : input.defaultValue;
    const err = errors[input.id] || "";

    if (input.type === 'select') {
      return (
        <div key={input.id} class="space-y-1.5 w-full">
          <label htmlFor={input.id} class="text-xs font-bold text-slate-500 uppercase tracking-wide block">
            {input.label}
          </label>
          <select
            id={input.id}
            value={val}
            onChange={(e) => handleInputChange(input.id, e.target.value)}
            class="w-full h-11 px-3 border border-slate-200 focus:border-teal-500 rounded-card font-semibold text-slate-700 text-xs bg-white focus:ring-0 focus:outline-none"
          >
            {input.options.map(opt => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      );
    }

    // Down payment ceilings must scale dynamically based on asset price
    let maxLimit = input.max;
    if (input.id === 'downPayment') {
      const priceInput = adjustedInputs.find(i => i.id === 'homeValue' || i.id === 'carPrice' || i.id === 'propertyValue');
      if (priceInput) {
        maxLimit = formValues[priceInput.id] !== undefined ? formValues[priceInput.id] : priceInput.defaultValue;
      }
    }

    return (
      <div key={input.id} class="space-y-3">
        <FinanceInput
          id={input.id}
          label={input.label}
          value={val}
          onChange={(v) => handleInputChange(input.id, v)}
          error={err}
          prefix={input.isCurrency ? '₹' : ''}
          suffix={input.isPercentage ? '%' : (input.isTenure ? 'Years' : '')}
        />
        {!input.noSlider && (
          <FinanceSlider
            id={input.id}
            value={typeof val === 'number' ? val : 0}
            onChange={(v) => handleInputChange(input.id, v)}
            min={input.min}
            max={maxLimit}
            step={input.step}
            isCurrency={input.isCurrency}
            isPercentage={input.isPercentage}
            isTenure={input.isTenure}
          />
        )}
      </div>
    );
  };

  // Compile Inputs Node (with collapsible advanced selector)
  const inputsNode = (
    <div class="space-y-5 animate-fade-in-up">
      {/* Standard Inputs */}
      {standardInputs.map(renderField)}

      {/* Advanced Inputs Collapsible Section */}
      {advancedInputs.length > 0 && (
        <div class="pt-2 border-t border-slate-50">
          <button
            type="button"
            onClick={() => setShowAdvanced(!showAdvanced)}
            class="w-full text-left py-2 px-3 bg-slate-50 border border-slate-200 rounded-card flex items-center justify-between text-xs font-bold text-slate-500 hover:bg-slate-100 hover:text-slate-700 transition-all select-none"
          >
            <span>{showAdvanced ? 'Hide Advanced Options ▲' : 'Show Advanced Options ▼'}</span>
          </button>

          {showAdvanced && (
            <div class="mt-4 space-y-5 border-l-2 border-teal-500/30 pl-3.5 pt-1 animate-fade-in-up">
              {advancedInputs.map(renderField)}
            </div>
          )}
        </div>
      )}
    </div>
  );

  // Dynamic priority calculation matching primary results
  const primaryOutput = useMemo(() => {
    const priorityIds = ['futureValue', 'eligibleLoanAmount', 'npv', 'xirr', 'dtiRatio', 'monthlyEmi', 'monthlyPayment', 'monthlyTakeHome', 'totalAmount'];
    for (let id of priorityIds) {
      const matched = tool.outputs.find(o => o.id === id);
      if (matched) return matched;
    }
    return tool.outputs[0];
  }, [tool.outputs]);

  // Compile Outputs Node
  const resultsNode = (
    <FinanceResult
      label={primaryOutput?.label || "Calculated Amount"}
      value={results ? (results[primaryOutput?.id] || 0) : 0}
      subLabel={tool.slug.includes('loan') || tool.slug.includes('emi') ? `Period: ${formValues.tenure} Years` : ''}
    />
  );

  // Compile Summary Breakdowns Node
  const getSummaryItems = () => {
    if (!results) return [];
    
    return tool.outputs.map((out, idx) => {
      // Color indicators for graph matchings
      let color = null;
      if (idx === 0) color = '#0d9488'; // Principal/Invested (Teal)
      if (idx === 1) color = '#ea580c'; // Interest/Returns (Orange)
      
      return {
        label: out.label,
        value: results[out.id] || 0,
        type: out.type,
        color: out.type === 'currency' ? color : null,
        isTotal: idx === tool.outputs.length - 1
      };
    });
  };

  const summaryNode = (
    <FinanceSummary items={getSummaryItems()} />
  );

  // Compile Chart Data format
  const getChartData = () => {
    if (!results) return [];
    
    if (tool.slug === 'hra-calculator') {
      return [
        { label: 'Exempted HRA', value: results.exemptedHra || 0 },
        { label: 'Taxable HRA', value: results.taxableHra || 0 }
      ];
    }
    
    if (tool.chartType === 'donut') {
      const hasDownPayment = adjustedInputs.some(i => i.id === 'downPayment');
      if (hasDownPayment) {
        const dp = formValues.downPayment !== undefined ? parseFloat(formValues.downPayment) : 0;
        const la = results.loanAmount || 0;
        return [
          { label: 'Down Payment', value: dp },
          { label: 'Loan Amount', value: la }
        ];
      }
      const pAmount = results.principalAmount || results.totalInvested || results.totalDeposits || results.netAmount || results.loanAmount || results.eligibleLoanAmount || 0;
      const iAmount = results.totalInterest || results.interestEarned || results.gstAmount || results.estimatedTax || results.totalDebt || 0;
      return [
        { label: 'Principal', value: pAmount },
        { label: 'Interest', value: iAmount }
      ];
    }

    if (tool.chartType === 'growth') {
      return results.schedule || [];
    }

    return [];
  };

  return (
    <div className="space-y-6">
      <FinanceCalculatorLayout
        tool={tool}
        inputsNode={inputsNode}
        resultsNode={resultsNode}
        summaryNode={summaryNode}
        chartType={tool.chartType}
        chartData={getChartData()}
        scheduleData={tool.scheduleEnabled ? (results?.schedule || []) : []}
        disclaimerText={tool.disclaimer}
        onReset={handleReset}
      />
      {results && (
        <>
          <SaveExportResult tool={tool} formValues={formValues} results={results} />
          <RelatedOffers category={tool.category} />
        </>
      )}
    </div>
  );
}

export default UnifiedFinanceCalculator;
