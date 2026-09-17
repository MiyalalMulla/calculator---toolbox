/**
 * ToolBox Income Tax Config
 * Defines slabs, standard deductions, Section 87A rebates, surcharges, and cess parameters.
 * Supports multiple tax years (FY 2024-25 / AY 2025-26 and FY 2025-26 / AY 2026-27).
 */

export const taxConfig = {
  activeFinancialYear: "FY 2025-26 (AY 2026-27)",
  disclaimer: "This calculator provides an estimate for informational purposes. Actual tax liability may differ. Verify important tax calculations using official government guidance or a qualified professional.",
  
  years: {
    "2025-26": {
      financialYear: "FY 2025-26",
      assessmentYear: "AY 2026-27",
      regimes: {
        new: {
          name: "New Tax Regime (Default)",
          standardDeduction: 100000, // Budget 2025 raised standard deduction to 1 Lakh
          rebateLimit: 1200000,      // Rebate under 87A increased up to 12 Lakhs for salaried
          cessRate: 0.04,            // Health & Education Cess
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
