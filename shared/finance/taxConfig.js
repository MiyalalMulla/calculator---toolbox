/**
 * ToolBox Income Tax Config (Shared Module)
 * Defines slabs, standard deductions, Section 87A rebates, and cess rates for tax years.
 */

export const taxConfig = {
  activeFinancialYear: "FY 2025-26 (AY 2026-27)",
  disclaimer: "Tax and salary results are estimates based on the selected assumptions and financial year. Actual tax liability may vary.",
  
  years: {
    "2025-26": {
      financialYear: "FY 2025-26",
      assessmentYear: "AY 2026-27",
      regimes: {
        new: {
          name: "New Tax Regime (Default)",
          standardDeduction: 100000, 
          rebateLimit: 1200000,      
          cessRate: 0.04,            
          slabs: [
            { limit: 400000, rate: 0.00 },
            { limit: 800000, rate: 0.05 },
            { limit: 1200000, rate: 0.10 },
            { limit: 1600000, rate: 0.15 },
            { limit: 2000000, rate: 0.20 },
            { limit: Infinity, rate: 0.30 }
          ]
        },
        old: {
          name: "Old Tax Regime",
          standardDeduction: 50000,
          rebateLimit: 500000,
          cessRate: 0.04,
          slabs: [
            { limit: 250000, rate: 0.00 },
            { limit: 500000, rate: 0.05 },
            { limit: 1000000, rate: 0.20 },
            { limit: Infinity, rate: 0.30 }
          ]
        }
      }
    },
    "2024-25": {
      financialYear: "FY 2024-25",
      assessmentYear: "AY 2025-26",
      regimes: {
        new: {
          name: "New Tax Regime",
          standardDeduction: 75000,
          rebateLimit: 700000,
          cessRate: 0.04,
          slabs: [
            { limit: 300000, rate: 0.00 },
            { limit: 700000, rate: 0.05 },
            { limit: 1000000, rate: 0.10 },
            { limit: 1200000, rate: 0.15 },
            { limit: 1500000, rate: 0.20 },
            { limit: Infinity, rate: 0.30 }
          ]
        },
        old: {
          name: "Old Tax Regime",
          standardDeduction: 50000,
          rebateLimit: 500000,
          cessRate: 0.04,
          slabs: [
            { limit: 250000, rate: 0.00 },
            { limit: 500000, rate: 0.05 },
            { limit: 1000000, rate: 0.20 },
            { limit: Infinity, rate: 0.30 }
          ]
        }
      }
    }
  }
};

export default taxConfig;
