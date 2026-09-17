/**
 * ToolBox Finance Input Validation Rules
 * Returns user-friendly validation warnings to prevent calculator calculation crashes.
 */

export const validateFinanceInput = (id, value, config) => {
  const num = parseFloat(value);
  if (value === '' || value === undefined || value === null) {
    return "This field is required.";
  }
  
  if (isNaN(num)) {
    return "Please enter a valid number.";
  }

  if (config.min !== undefined && num < config.min) {
    return `Value must be at least ${config.min}.`;
  }

  if (config.max !== undefined && num > config.max) {
    return `Value must not exceed ${config.max}.`;
  }

  // Prevents division by zero in compound interest periods
  if (id === 'tenure' && num <= 0) {
    return "Tenure must be greater than 0.";
  }

  return "";
};

export default validateFinanceInput;
