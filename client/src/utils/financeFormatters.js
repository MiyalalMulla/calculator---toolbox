/**
 * ToolBox Finance Formatters
 * Formats numbers into Indian Lakhs/Crores representations and formats percentages.
 */

// Formats number to Indian currency format (e.g. 150000 -> ₹1,50,000)
export const formatIndianCurrency = (num) => {
  const val = Math.round(num);
  if (isNaN(val) || !isFinite(val)) return '₹0';
  
  // Use Intl.NumberFormat for clean, localization-compliant formatting
  const formatter = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  });

  return formatter.format(val);
};

// Formats percentage (e.g. 12.25 -> 12.25%)
export const formatPercentage = (num) => {
  const val = parseFloat(num);
  if (isNaN(val) || !isFinite(val)) return '0%';
  return `${val.toFixed(2)}%`;
};

// Safe number parser (cleans string commas)
export const parseRawNumber = (str) => {
  if (typeof str === 'number') return str;
  const clean = str.replace(/[^0-9.-]/g, '');
  const parsed = parseFloat(clean);
  return isNaN(parsed) ? 0 : parsed;
};
