/**
 * ToolBox Finance Calculator Definitions Registry
 * Declares parameters, default values, min/max/step sizes, and SEO tags for 40 tools.
 */

export const financeDefinitions = [
  {
    slug: "emi-calculator",
    name: "EMI Calculator",
    category: "finance",
    customComponent: "UnifiedFinanceCalculator",
    description: "Calculate Equated Monthly Installments (EMI) for home, car, or personal loans with interest breakdowns and charts.",
    seoTitle: "EMI Calculator — Calculate Monthly Loan EMI | ToolBox",
    seoDescription: "Calculate Equated Monthly Installment (EMI) for home, car, or personal loans. View monthly principal/interest breakdowns and amortization charts.",
    keywords: ["emi", "loan emi", "home loan emi", "car loan emi", "monthly repayment", "mortgage"],
    inputs: [
      { id: "loanAmount", label: "Loan Amount", type: "number", defaultValue: 1000000, min: 10000, max: 100000000, step: 10000, isCurrency: true },
      { id: "interestRate", label: "Interest Rate (% P.A.)", type: "number", defaultValue: 8.5, min: 1, max: 30, step: 0.1, isPercentage: true },
      { id: "tenure", label: "Loan Tenure (Years)", type: "number", defaultValue: 15, min: 1, max: 30, step: 1, isTenure: true },
      { id: "processingFee", label: "Processing Fee", type: "number", defaultValue: 0, min: 0, max: 500000, step: 100, isCurrency: true, isAdvanced: true },
      { id: "interestType", label: "Interest Type", type: "select", defaultValue: "reducing", options: [
        { label: "Reducing Balance", value: "reducing" },
        { label: "Flat Rate", value: "flat" }
      ], isAdvanced: true }
    ],
    outputs: [
      { id: "monthlyEmi", label: "Monthly EMI", type: "currency" },
      { id: "totalInterest", label: "Total Interest Payable", type: "currency" },
      { id: "totalPayment", label: "Total Payment (Principal + Interest)", type: "currency" }
    ],
    educationalContent: [
      { title: "What is EMI?", paragraphs: ["Equated Monthly Installment (EMI) is a fixed payment amount made by a borrower to a lender at a specified date each calendar month. EMIs are applied to both interest and principal each month, so that over a specified number of years, the loan is paid off in full."] },
      { title: "EMI Calculation Formula", paragraphs: ["EMI Formula: E = P * r * (1 + r)^n / ((1 + r)^n - 1)", "Where: E = EMI, P = Principal Loan Amount, r = Monthly Interest Rate (Annual Rate / 12 / 100), n = Loan Tenure in months (Years * 12)"] }
    ],
    faqs: [
      { question: "How does pre-paying a loan affect my EMI?", answer: "Pre-paying reduces the outstanding principal balance. This allows you to either reduce your monthly EMI amount or shorten the remaining loan tenure." },
      { question: "What is the difference between flat interest and reducing balance rates?", answer: "In a reducing balance rate (modeled here), interest is calculated only on the outstanding principal. In a flat rate, interest is calculated on the full original loan amount for the entire tenure, which is much more expensive." }
    ],
    disclaimer: "EMI calculations are estimates. Actual loan terms, fees and interest rates may vary by lender.",
    chartType: "donut",
    scheduleEnabled: true,
    relatedTools: ["loan-calculator", "home-loan-calculator", "car-loan-calculator", "personal-loan-calculator", "compound-interest-calculator"]
  },
  {
    slug: "loan-calculator",
    name: "Loan Calculator",
    category: "finance",
    customComponent: "UnifiedFinanceCalculator",
    description: "Generic loan calculator to estimate payments, total interest, and payoffs.",
    seoTitle: "Loan Calculator — Estimate Payments & Payoffs | ToolBox",
    seoDescription: "Estimate loan payments and schedules. Enter loan amount, annual rate, and terms to see total cost of borrowing.",
    keywords: ["loan", "finance", "repayment", "payoff", "debt"],
    inputs: [
      { id: "loanAmount", label: "Loan Amount", type: "number", defaultValue: 500000, min: 5000, max: 50000000, step: 5000, isCurrency: true },
      { id: "interestRate", label: "Interest Rate (% P.A.)", type: "number", defaultValue: 7.5, min: 1, max: 30, step: 0.1, isPercentage: true },
      { id: "tenure", label: "Tenure (Years)", type: "number", defaultValue: 10, min: 1, max: 30, step: 1 }
    ],
    outputs: [
      { id: "monthlyPayment", label: "Monthly Payment", type: "currency" },
      { id: "totalInterest", label: "Total Interest", type: "currency" },
      { id: "totalPayment", label: "Total Payment", type: "currency" }
    ],
    educationalContent: [{ title: "Loan Calculations", paragraphs: ["This calculator calculates interest on a monthly reducing balance method. Additional costs like fees, insurance, or charges are not factored into these core estimates."] }],
    faqs: [{ question: "Can I use this for any type of loan?", answer: "Yes, this is a generic amortization calculator suitable for personal, car, student, or home loans." }],
    disclaimer: "EMI calculations are estimates. Actual loan terms, fees and interest rates may vary by lender.",
    chartType: "donut",
    scheduleEnabled: true,
    relatedTools: ["emi-calculator", "home-loan-calculator", "car-loan-calculator", "personal-loan-calculator"]
  },
  {
    slug: "home-loan-calculator",
    name: "Home Loan Calculator",
    category: "finance",
    customComponent: "UnifiedFinanceCalculator",
    description: "Detailed calculator for home buyers to estimate monthly mortgage payments, including down payments and loan-to-value ratios.",
    seoTitle: "Home Loan Calculator — Mortgage Payment Calculator | ToolBox",
    seoDescription: "Calculate home loan repayments and mortgage parameters. Account for purchase price, down payment, interest rates, and loan terms.",
    keywords: ["home loan", "mortgage", "house purchase", "down payment", "property"],
    inputs: [
      { id: "homeValue", label: "Property Value", type: "number", defaultValue: 5000000, min: 100000, max: 500000000, step: 50000, isCurrency: true },
      { id: "downPayment", label: "Down Payment", type: "number", defaultValue: 1000000, min: 0, max: 500000000, step: 10000, isCurrency: true },
      { id: "interestRate", label: "Interest Rate (% P.A.)", type: "number", defaultValue: 8.5, min: 1, max: 30, step: 0.1, isPercentage: true },
      { id: "tenure", label: "Tenure (Years)", type: "number", defaultValue: 20, min: 1, max: 30, step: 1 }
    ],
    outputs: [
      { id: "monthlyPayment", label: "Monthly Mortgage EMI", type: "currency" },
      { id: "loanAmount", label: "Net Financed Loan Amount", type: "currency" },
      { id: "totalInterest", label: "Total Interest Payable", type: "currency" },
      { id: "totalPayment", label: "Total Repayment Cost", type: "currency" },
      { id: "ltvRatio", label: "Loan-to-Value (LTV) Ratio", type: "percentage" }
    ],
    educationalContent: [{ title: "Mortgages & Home Loans", paragraphs: ["A home loan is typically a long-term borrowing agreement. Down payments reduce the initial loan balance, which dramatically cuts down on long-term compound interest."] }],
    faqs: [{ question: "What is a typical down payment?", answer: "A typical down payment ranges from 10% to 20% of the home's purchase value." }],
    disclaimer: "This calculator provides estimates for informational purposes and does not constitute financial advice.",
    chartType: "donut",
    scheduleEnabled: true,
    relatedTools: ["emi-calculator", "loan-calculator", "car-loan-calculator", "personal-loan-calculator"]
  },
  {
    slug: "car-loan-calculator",
    name: "Car Loan Calculator",
    category: "finance",
    customComponent: "UnifiedFinanceCalculator",
    description: "Estimate monthly payments for auto loans, including trade-in values, dealer down payments, and total interest cost.",
    seoTitle: "Car Loan Calculator — Auto Loan EMI | ToolBox",
    seoDescription: "Calculate car loan payments. Account for car price, trade-in value, down payment, interest, and terms to see total monthly auto repayments.",
    keywords: ["car loan", "auto loan", "vehicle finance", "car emi", "trade in"],
    inputs: [
      { id: "carPrice", label: "Car Price", type: "number", defaultValue: 800000, min: 10000, max: 20000000, step: 10000, isCurrency: true },
      { id: "downPayment", label: "Down Payment", type: "number", defaultValue: 160000, min: 0, max: 20000000, step: 5000, isCurrency: true },
      { id: "interestRate", label: "Annual Interest Rate (% P.A.)", type: "number", defaultValue: 9.5, min: 1, max: 30, step: 0.1, isPercentage: true },
      { id: "tenure", label: "Tenure (Years)", type: "number", defaultValue: 5, min: 1, max: 7, step: 1 }
    ],
    outputs: [
      { id: "monthlyPayment", label: "Monthly Car EMI", type: "currency" },
      { id: "loanAmount", label: "Net Financed Amount", type: "currency" },
      { id: "totalInterest", label: "Total Interest", type: "currency" },
      { id: "totalPayment", label: "Total Cost", type: "currency" }
    ],
    educationalContent: [{ title: "Auto Loans", paragraphs: ["Car loans are typically short-term reducing balance loans measured in months (e.g. 36, 48, 60, or 72 months). Car depreciation happens quickly, so shorter terms prevent owing more than the car is worth."] }],
    faqs: [{ question: "Is a 7-year auto loan recommended?", answer: "A longer tenure lowers your monthly payment, but you end up paying significantly more in total interest over the life of the loan." }],
    disclaimer: "EMI calculations are estimates. Actual loan terms, fees and interest rates may vary by lender.",
    chartType: "donut",
    scheduleEnabled: true,
    relatedTools: ["emi-calculator", "loan-calculator", "personal-loan-calculator"]
  },
  {
    slug: "personal-loan-calculator",
    name: "Personal Loan Calculator",
    category: "finance",
    customComponent: "UnifiedFinanceCalculator",
    description: "Calculate payments and total interest rates for unsecured personal loans.",
    seoTitle: "Personal Loan Calculator — Unsecured Debt Payment | ToolBox",
    seoDescription: "Calculate personal loan EMIs and total interest payouts. Adjust loan values and interest rates instantly to plan repayments.",
    keywords: ["personal loan", "unsecured loan", "personal emi", "debt consolidation"],
    inputs: [
      { id: "loanAmount", label: "Loan Amount", type: "number", defaultValue: 300000, min: 10000, max: 5000000, step: 5000, isCurrency: true },
      { id: "interestRate", label: "Interest Rate (% P.A.)", type: "number", defaultValue: 12, min: 5, max: 35, step: 0.1, isPercentage: true },
      { id: "tenure", label: "Tenure (Years)", type: "number", defaultValue: 3, min: 1, max: 5, step: 1 }
    ],
    outputs: [
      { id: "monthlyPayment", label: "Monthly EMI", type: "currency" },
      { id: "totalInterest", label: "Total Interest", type: "currency" },
      { id: "totalPayment", label: "Total Amount Payable", type: "currency" }
    ],
    educationalContent: [{ title: "Personal Loans", paragraphs: ["Personal loans are typically unsecured, meaning they do not require collateral. Consequently, interest rates are higher than secured loans like home or car loans."] }],
    faqs: [{ question: "Can I consolidate credit card debt with a personal loan?", answer: "Yes, personal loans are often used to consolidate high-interest credit card debt into a single, lower-interest monthly installment." }],
    disclaimer: "EMI calculations are estimates. Actual loan terms, fees and interest rates may vary by lender.",
    chartType: "donut",
    scheduleEnabled: true,
    relatedTools: ["emi-calculator", "loan-calculator", "loan-comparison-calculator"]
  },
  {
    slug: "loan-comparison-calculator",
    name: "Loan Comparison Calculator",
    category: "finance",
    customComponent: "UnifiedFinanceCalculator",
    description: "Compare two loan schemes side-by-side to choose the lowest EMI and save on total interest payments.",
    seoTitle: "Loan Comparison Calculator — Side-by-Side Comparison | ToolBox",
    seoDescription: "Compare loan options side-by-side. Input principal amounts, rates, and terms to see the monthly savings and interest differences.",
    keywords: ["loan comparison", "compare loans", "emi compare", "loan savings"],
    inputs: [
      { id: "loanAmountA", label: "Principal (Option A)", type: "number", defaultValue: 1000000, min: 10000, max: 100000000, step: 10000, isCurrency: true },
      { id: "interestRateA", label: "Interest Rate A (% P.A.)", type: "number", defaultValue: 8.5, min: 1, max: 30, step: 0.1, isPercentage: true },
      { id: "tenureA", label: "Tenure A (Years)", type: "number", defaultValue: 15, min: 1, max: 30, step: 1 },
      { id: "loanAmountB", label: "Principal (Option B)", type: "number", defaultValue: 1000000, min: 10000, max: 100000000, step: 10000, isCurrency: true },
      { id: "interestRateB", label: "Interest Rate B (% P.A.)", type: "number", defaultValue: 9.0, min: 1, max: 30, step: 0.1, isPercentage: true },
      { id: "tenureB", label: "Tenure B (Years)", type: "number", defaultValue: 15, min: 1, max: 30, step: 1 }
    ],
    outputs: [
      { id: "emiDiff", label: "Monthly EMI Difference", type: "currency" },
      { id: "interestDiff", label: "Total Interest Difference", type: "currency" },
      { id: "totalDiff", label: "Total Cost Difference", type: "currency" }
    ],
    educationalContent: [{ title: "Comparing Loans", paragraphs: ["When comparing loans, don't just look at the monthly EMI. A longer tenure might lower your EMI but increase your overall interest outflow dramatically."] }],
    faqs: [{ question: "Is a lower EMI always better?", answer: "No, a lower EMI usually indicates a longer tenure, which results in more interest paid over the life of the loan." }],
    disclaimer: "EMI calculations are estimates. Actual loan terms, fees and interest rates may vary by lender.",
    chartType: "bar",
    scheduleEnabled: false,
    relatedTools: ["emi-calculator", "loan-calculator", "personal-loan-calculator"]
  },
  {
    slug: "sip-calculator",
    name: "SIP Calculator",
    category: "finance",
    customComponent: "UnifiedFinanceCalculator",
    description: "Calculate expected returns and future value from mutual fund Systematic Investment Plans (SIP) offline.",
    seoTitle: "SIP Calculator — Estimate Mutual Fund SIP Returns | ToolBox",
    seoDescription: "Calculate Systematic Investment Plan (SIP) returns. Enter monthly savings, period, and expected rate of return to project wealth.",
    keywords: ["sip", "sip calculator", "mutual fund", "sip return", "wealth projection"],
    inputs: [
      { id: "monthlyInvestment", label: "Monthly Investment", type: "number", defaultValue: 5000, min: 500, max: 1000000, step: 500, isCurrency: true },
      { id: "expectedReturn", label: "Expected Annual Return (% P.A.)", type: "number", defaultValue: 12, min: 1, max: 30, step: 0.5, isPercentage: true },
      { id: "tenure", label: "Period (Years)", type: "number", defaultValue: 10, min: 1, max: 40, step: 1 }
    ],
    outputs: [
      { id: "totalInvested", label: "Total Invested Amount", type: "currency" },
      { id: "estimatedReturns", label: "Estimated Returns", type: "currency" },
      { id: "futureValue", label: "Estimated Future Value", type: "currency" }
    ],
    educationalContent: [
      { title: "Power of Compounding in SIPs", paragraphs: ["Systematic Investment Plan (SIP) is a method of investing a fixed amount at regular intervals in mutual funds. It allows you to buy more units when prices are low and fewer units when prices are high (rupee cost averaging)."] }
    ],
    faqs: [
      { question: "Are SIP returns guaranteed?", answer: "No, mutual fund investments are subject to market risks and returns are not guaranteed. Actual outcomes depend on market performance." }
    ],
    disclaimer: "Market-linked investments are subject to market risks. Actual returns may vary.",
    chartType: "growth",
    scheduleEnabled: true,
    relatedTools: ["sip-return-calculator", "lumpsum-calculator", "cagr-calculator", "investment-calculator", "retirement-calculator"]
  },
  {
    slug: "sip-return-calculator",
    name: "SIP Return Calculator",
    category: "finance",
    customComponent: "UnifiedFinanceCalculator",
    description: "Calculate SIP annualized yields or expected returns on your regular monthly investments.",
    seoTitle: "SIP Return Calculator — Estimate Annuity Returns | ToolBox",
    seoDescription: "Estimate expected yields and growth parameters for mutual fund Systematic Investment Plans.",
    keywords: ["sip returns", "annualized yield", "xirr", "sip projection"],
    inputs: [
      { id: "targetValue", label: "Desired Future Wealth Target", type: "number", defaultValue: 1000000, min: 10000, max: 100000000, step: 10000, isCurrency: true },
      { id: "expectedReturn", label: "Expected Return Rate (% P.A.)", type: "number", defaultValue: 12, min: 1, max: 30, step: 0.5, isPercentage: true },
      { id: "tenure", label: "Tenure (Years)", type: "number", defaultValue: 10, min: 1, max: 40, step: 1 }
    ],
    outputs: [
      { id: "requiredMonthly", label: "Required Monthly Investment", type: "currency" },
      { id: "totalInvested", label: "Total Capital Invested", type: "currency" }
    ],
    educationalContent: [{ title: "SIP Yield Targets", paragraphs: ["Calculate the exact monthly investment required to reach a specific financial goal based on historical return averages."] }],
    faqs: [{ question: "How does inflation affect my financial target?", answer: "Inflation reduces purchasing power. A ₹10 Lakh target today may buy much less in 10 years, so you should adjust your target higher." }],
    disclaimer: "Market-linked investments are subject to market risks. Actual returns may vary.",
    chartType: "donut",
    scheduleEnabled: false,
    relatedTools: ["sip-calculator", "lumpsum-calculator", "investment-calculator"]
  },
  {
    slug: "lumpsum-calculator",
    name: "Lump Sum Calculator",
    category: "finance",
    customComponent: "UnifiedFinanceCalculator",
    description: "Estimate compound growth for one-time capital investments.",
    seoTitle: "Lump Sum Calculator — One-Time Mutual Fund Return | ToolBox",
    seoDescription: "Calculate the future value of a one-time lump sum investment. View wealth compound returns over time.",
    keywords: ["lump sum", "one time investment", "compound growth", "mutual fund return"],
    inputs: [
      { id: "principal", label: "Initial Investment", type: "number", defaultValue: 100000, min: 1000, max: 50000000, step: 1000, isCurrency: true },
      { id: "expectedReturn", label: "Expected Return (% P.A.)", type: "number", defaultValue: 12, min: 1, max: 30, step: 0.5, isPercentage: true },
      { id: "tenure", label: "Duration (Years)", type: "number", defaultValue: 10, min: 1, max: 40, step: 1 }
    ],
    outputs: [
      { id: "totalInvested", label: "Principal Deposited", type: "currency" },
      { id: "estimatedReturns", label: "Estimated Wealth Growth", type: "currency" },
      { id: "futureValue", label: "Estimated Future Value", type: "currency" }
    ],
    educationalContent: [{ title: "SIP vs Lump Sum", paragraphs: ["A lump sum investment is a one-time cash contribution. It benefits more from compounding returns when markets grow consistently over a long period, but carries more risk than systematic averaging (SIP) during market highs."] }],
    faqs: [{ question: "When is a lump sum investment ideal?", answer: "A lump sum is typically ideal when you receive a windfall, bonus, or when market valuations are low." }],
    disclaimer: "Investment returns shown by this calculator are estimates and are not guaranteed. Actual returns may vary.",
    chartType: "growth",
    scheduleEnabled: true,
    relatedTools: ["sip-calculator", "investment-calculator", "compound-interest-calculator"]
  },
  {
    slug: "swp-calculator",
    name: "SWP Calculator",
    category: "finance",
    customComponent: "UnifiedFinanceCalculator",
    description: "Calculate payouts and final capital corpus balances under a Systematic Withdrawal Plan (SWP).",
    seoTitle: "SWP Calculator — Systematic Withdrawal Plan | ToolBox",
    seoDescription: "Plan regular withdrawals from your investment corpus. Calculate remainder capital and see depletion charts.",
    keywords: ["swp", "withdrawal plan", "monthly payouts", "capital depletion"],
    inputs: [
      { id: "initialCorpus", label: "Initial Corpus", type: "number", defaultValue: 1000000, min: 10000, max: 100000000, step: 10000, isCurrency: true },
      { id: "withdrawal", label: "Monthly Withdrawal", type: "number", defaultValue: 8000, min: 500, max: 500000, step: 500, isCurrency: true },
      { id: "expectedReturn", label: "Expected Return (% P.A.)", type: "number", defaultValue: 8.0, min: 1, max: 25, step: 0.1, isPercentage: true },
      { id: "tenure", label: "Withdrawal Duration (Years)", type: "number", defaultValue: 10, min: 1, max: 40, step: 1 }
    ],
    outputs: [
      { id: "totalWithdrawn", label: "Total Amount Withdrawn", type: "currency" },
      { id: "estimatedGrowth", label: "Capital Appreciation", type: "currency" },
      { id: "remainingCorpus", label: "Final Remaining Corpus", type: "currency" }
    ],
    educationalContent: [{ title: "Systematic Withdrawal Planning", paragraphs: ["Systematic Withdrawal Plan (SWP) allows you to withdraw a fixed amount of money from your mutual fund investments regularly. The remainder balance continues to compound interest."] }],
    faqs: [{ question: "What is capital depletion?", answer: "Capital depletion occurs when your monthly withdrawal amount exceeds the returns generated by the remaining corpus, leading to eventual account exhaustion." }],
    disclaimer: "Retirement projections and SWP outputs are estimates based on assumptions entered and are not guaranteed.",
    chartType: "growth",
    scheduleEnabled: true,
    relatedTools: ["sip-calculator", "retirement-calculator", "lumpsum-calculator"]
  },
  {
    slug: "cagr-calculator",
    name: "CAGR Calculator",
    category: "finance",
    customComponent: "UnifiedFinanceCalculator",
    description: "Compute the Compound Annual Growth Rate (CAGR) of your portfolio returns.",
    seoTitle: "CAGR Calculator — Compound Annual Growth Rate | ToolBox",
    seoDescription: "Calculate the compound annual growth rate of your investment portfolio over time based on start and end values.",
    keywords: ["cagr", "annual growth rate", "portfolio yield", "annual return"],
    inputs: [
      { id: "initialValue", label: "Initial Value", type: "number", defaultValue: 100000, min: 100, max: 500000000, step: 1000, isCurrency: true },
      { id: "finalValue", label: "Final Value", type: "number", defaultValue: 200000, min: 100, max: 500000000, step: 1000, isCurrency: true },
      { id: "tenure", label: "Duration (Years)", type: "number", defaultValue: 5, min: 1, max: 40, step: 1 }
    ],
    outputs: [
      { id: "cagr", label: "CAGR Rate", type: "percentage" },
      { id: "totalReturn", label: "Absolute Return Yield", type: "percentage" }
    ],
    educationalContent: [{ title: "Understanding CAGR", paragraphs: ["Compound Annual Growth Rate (CAGR) is the rate at which an investment would have grown if it had grown at a steady rate over the period, with returns compounded annually."] }],
    faqs: [{ question: "Why is CAGR better than simple returns?", answer: "CAGR accounts for the time factor and compounding effects, providing a more accurate year-on-year performance comparison." }],
    disclaimer: "Investment returns shown by this calculator are estimates and are not guaranteed. Actual returns may vary.",
    chartType: "bar",
    scheduleEnabled: false,
    relatedTools: ["sip-calculator", "lumpsum-calculator", "investment-calculator"]
  },
  {
    slug: "investment-calculator",
    name: "Investment Calculator",
    category: "finance",
    customComponent: "UnifiedFinanceCalculator",
    description: "Estimate portfolio appreciation based on starting capital and recurring monthly additions.",
    seoTitle: "Investment Calculator — Compound Growth Planner | ToolBox",
    seoDescription: "Calculate long-term compound wealth growth. Set initial deposits, monthly savings rates, terms, and interest projections.",
    keywords: ["investment", "savings plan", "growth projection", "wealth calculator"],
    inputs: [
      { id: "startAmount", label: "Starting Capital", type: "number", defaultValue: 10000, min: 0, max: 100000000, step: 1000, isCurrency: true },
      { id: "monthlyAdd", label: "Monthly Addition", type: "number", defaultValue: 2000, min: 0, max: 5000000, step: 100, isCurrency: true },
      { id: "rate", label: "Expected Annual Return (% P.A.)", type: "number", defaultValue: 10.0, min: 1, max: 30, step: 0.1, isPercentage: true },
      { id: "tenure", label: "Duration (Years)", type: "number", defaultValue: 15, min: 1, max: 40, step: 1 }
    ],
    outputs: [
      { id: "totalContributions", label: "Total Contributions", type: "currency" },
      { id: "interestEarned", label: "Estimated Growth Returns", type: "currency" },
      { id: "futureValue", label: "Projected Portfolio Value", type: "currency" }
    ],
    educationalContent: [{ title: "Investment Planning", paragraphs: ["Combining starting capital with recurring contributions leverages compounding returns to create an exponential wealth growth curve over time."] }],
    faqs: [{ question: "Does this factor in tax liabilities?", answer: "No, tax rates and inflation factors are not included in this calculation. Outflows will vary by country and asset class." }],
    disclaimer: "Investment returns shown by this calculator are estimates and are not guaranteed. Actual returns may vary.",
    chartType: "growth",
    scheduleEnabled: true,
    relatedTools: ["sip-calculator", "lumpsum-calculator", "retirement-calculator"]
  },
  {
    slug: "fd-calculator",
    name: "FD Calculator",
    category: "finance",
    customComponent: "UnifiedFinanceCalculator",
    description: "Calculate maturity amount and interest returns for banking Fixed Deposits (FD).",
    seoTitle: "FD Calculator — Calculate Fixed Deposit Interest | ToolBox",
    seoDescription: "Calculate bank Fixed Deposit (FD) maturity values and compound interest returns. Choose compounding frequencies.",
    keywords: ["fd", "fixed deposit", "term deposit", "bank interest", "maturity amount"],
    inputs: [
      { id: "principal", label: "Deposit Principal", type: "number", defaultValue: 100000, min: 1000, max: 100000000, step: 1000, isCurrency: true },
      { id: "interestRate", label: "Annual Rate of Interest", type: "number", defaultValue: 7.0, min: 1, max: 20, step: 0.1, isPercentage: true },
      { id: "tenure", label: "Tenure (Years)", type: "number", defaultValue: 5, min: 1, max: 10, step: 1 },
      { id: "frequency", label: "Compounding Frequency", type: "select", defaultValue: "4", options: [
        { label: "Monthly", value: "12" },
        { label: "Quarterly (Standard)", value: "4" },
        { label: "Half-Yearly", value: "2" },
        { label: "Yearly", value: "1" }
      ], isAdvanced: true }
    ],
    outputs: [
      { id: "principalAmount", label: "Principal Deposited", type: "currency" },
      { id: "interestEarned", label: "Interest Earned", type: "currency" },
      { id: "futureValue", label: "Estimated Maturity Amount", type: "currency" }
    ],
    educationalContent: [{ title: "Fixed Deposit Compound Model", paragraphs: ["Fixed Deposits (FD) are low-risk banking investment products. Most banks compound FD interest quarterly. The maturity formula is: A = P * (1 + r/n)^(n*t)."] }],
    faqs: [{ question: "How does compounding frequency affect my yield?", answer: "Higher compounding frequencies (e.g. monthly instead of yearly) result in slightly higher interest yields because interest is credited to the principal more frequently." }],
    disclaimer: "Maturity amounts shown are estimates. Actual yields depend on specific bank guidelines and tax deductions.",
    chartType: "donut",
    scheduleEnabled: true,
    relatedTools: ["rd-calculator", "compound-interest-calculator", "simple-interest-calculator"]
  },
  {
    slug: "rd-calculator",
    name: "RD Calculator",
    category: "finance",
    customComponent: "UnifiedFinanceCalculator",
    description: "Calculate maturity amount and interest returns for banking Recurring Deposits (RD) with quarterly compounding.",
    seoTitle: "RD Calculator — Calculate Recurring Deposit Maturity | ToolBox",
    seoDescription: "Calculate bank Recurring Deposit (RD) interest yields and maturity amounts. Supports standard Indian banking formulas.",
    keywords: ["rd", "recurring deposit", "bank savings", "rd interest", "maturity calculator"],
    inputs: [
      { id: "monthlyDeposit", label: "Monthly Deposit Amount", type: "number", defaultValue: 5000, min: 100, max: 1000000, step: 100, isCurrency: true },
      { id: "interestRate", label: "Interest Rate (% P.A.)", type: "number", defaultValue: 7.2, min: 1, max: 20, step: 0.1, isPercentage: true },
      { id: "tenure", label: "Duration (Years)", type: "number", defaultValue: 3, min: 1, max: 10, step: 1 }
    ],
    outputs: [
      { id: "totalDeposits", label: "Total Amount Invested", type: "currency" },
      { id: "interestEarned", label: "Interest Earned", type: "currency" },
      { id: "futureValue", label: "Estimated Maturity Amount", type: "currency" }
    ],
    educationalContent: [{ title: "Recurring Deposit Mechanics", paragraphs: ["In Recurring Deposits (RD), a fixed amount is saved monthly. Indian banking RD interest compounding uses a specific quarterly compounding formula: M = P * ((1+i)^n - 1) / (1 - (1+i)^(-1/3)) where i = annual rate / 4."] }],
    faqs: [{ question: "How is RD interest calculated?", answer: "RD interest is calculated on a reducing balance basis using quarterly compounding, so earlier deposits earn interest for a longer period than later ones." }],
    disclaimer: "Maturity amounts shown are estimates. Actual yields depend on specific bank rules and tax deductions.",
    chartType: "donut",
    scheduleEnabled: true,
    relatedTools: ["fd-calculator", "compound-interest-calculator", "simple-interest-calculator"]
  },
  {
    slug: "simple-interest-calculator",
    name: "Simple Interest Calculator",
    category: "finance",
    customComponent: "UnifiedFinanceCalculator",
    description: "Calculate simple interest values and overall yield values.",
    seoTitle: "Simple Interest Calculator — SI Formula & calculation | ToolBox",
    seoDescription: "Calculate simple interest using the SI = P * R * T / 100 formula. View overall interest and capital maturity.",
    keywords: ["simple interest", "si calculator", "si formula", "flat interest"],
    inputs: [
      { id: "principal", label: "Principal Capital", type: "number", defaultValue: 100000, min: 100, max: 100000000, step: 1000, isCurrency: true },
      { id: "interestRate", label: "Interest Rate (% P.A.)", type: "number", defaultValue: 10.0, min: 0.1, max: 50, step: 0.1, isPercentage: true },
      { id: "tenure", label: "Tenure (Years)", type: "number", defaultValue: 3, min: 1, max: 40, step: 1 }
    ],
    outputs: [
      { id: "interestEarned", label: "Simple Interest Earned", type: "currency" },
      { id: "futureValue", label: "Final Total Value", type: "currency" }
    ],
    educationalContent: [{ title: "Simple Interest Calculation", paragraphs: ["Simple Interest (SI) is calculated only on the initial principal capital. It does not compound over time: SI = Principal * Rate * Time / 100."] }],
    faqs: [{ question: "Where is simple interest typically used?", answer: "Simple interest is commonly used for short-term personal lending, flat-rate auto loans, and certificates of deposit." }],
    disclaimer: "Maturity amounts shown are estimates. Actual yields depend on specific contract terms.",
    chartType: "donut",
    scheduleEnabled: true,
    relatedTools: ["compound-interest-calculator", "fd-calculator"]
  },
  {
    slug: "compound-interest-calculator",
    name: "Compound Interest Calculator",
    category: "finance",
    customComponent: "UnifiedFinanceCalculator",
    description: "Calculate compound interest wealth growth across various compounding frequencies.",
    seoTitle: "Compound Interest Calculator — Yearly, Monthly compounding | ToolBox",
    seoDescription: "Calculate compound interest for multiple frequencies (monthly, daily, quarterly). View growth curves and tables.",
    keywords: ["compound interest", "interest compound", "compounding formula", "wealth curve"],
    inputs: [
      { id: "principal", label: "Principal Capital", type: "number", defaultValue: 100000, min: 100, max: 100000000, step: 1000, isCurrency: true },
      { id: "interestRate", label: "Annual Rate of Interest", type: "number", defaultValue: 8.0, min: 0.1, max: 40, step: 0.1, isPercentage: true },
      { id: "tenure", label: "Tenure (Years)", type: "number", defaultValue: 5, min: 1, max: 40, step: 1 },
      { id: "frequency", label: "Compounding Frequency", type: "select", defaultValue: "12", options: [
        { label: "Daily", value: "365" },
        { label: "Monthly", value: "12" },
        { label: "Quarterly", value: "4" },
        { label: "Semi-Annually", value: "2" },
        { label: "Annually", value: "1" }
      ], isAdvanced: true }
    ],
    outputs: [
      { id: "principalAmount", label: "Principal Amount", type: "currency" },
      { id: "interestEarned", label: "Compound Interest Earned", type: "currency" },
      { id: "futureValue", label: "Final Amount (Maturity)", type: "currency" }
    ],
    educationalContent: [{ title: "The Compounding Effect", paragraphs: ["Compound interest calculates interest on both the initial principal and the accumulated interest from previous periods. Einstein famously referred to compounding as the eighth wonder of the world."] }],
    faqs: [{ question: "What is compounding frequency?", answer: "It refers to how often interest is calculated and added to the principal. More frequent compounding (e.g. daily) yields slightly higher returns over time than less frequent compounding (e.g. annually)." }],
    disclaimer: "Maturity amounts shown are estimates. Actual yields depend on specific contract terms.",
    chartType: "growth",
    scheduleEnabled: true,
    relatedTools: ["simple-interest-calculator", "fd-calculator", "investment-calculator"]
  },
  {
    slug: "salary-calculator",
    name: "Salary Calculator",
    category: "finance",
    customComponent: "UnifiedFinanceCalculator",
    description: "Convert gross salary parameters between hourly, weekly, monthly, and annual equivalents.",
    seoTitle: "Salary Calculator — Convert Hourly to Monthly & Annual | ToolBox",
    seoDescription: "Convert salary between hourly rates, daily rates, weekly wages, monthly salaries, and annual CTC parameters.",
    keywords: ["salary convert", "hourly to salary", "wage calculator", "ctc conversion"],
    inputs: [
      { id: "amount", label: "Annual CTC / Gross Salary", type: "number", defaultValue: 600000, min: 100, max: 100000000, step: 1000, isCurrency: true },
      { id: "basic", label: "Basic Salary", type: "number", defaultValue: 300000, min: 0, max: 50000000, step: 1000, isCurrency: true, isAdvanced: true },
      { id: "allowances", label: "Allowances", type: "number", defaultValue: 150000, min: 0, max: 50000000, step: 1000, isCurrency: true, isAdvanced: true },
      { id: "bonus", label: "Bonus Amount", type: "number", defaultValue: 50000, min: 0, max: 50000000, step: 1000, isCurrency: true, isAdvanced: true },
      { id: "pf", label: "Provident Fund (PF)", type: "number", defaultValue: 36000, min: 0, max: 10000000, step: 500, isCurrency: true, isAdvanced: true },
      { id: "pt", label: "Professional Tax (PT)", type: "number", defaultValue: 2500, min: 0, max: 50000, step: 100, isCurrency: true, isAdvanced: true },
      { id: "deductions", label: "Other Deductions", type: "number", defaultValue: 0, min: 0, max: 10000000, step: 500, isCurrency: true, isAdvanced: true }
    ],
    outputs: [
      { id: "grossSalary", label: "Gross Salary", type: "currency" },
      { id: "monthlySalary", label: "Monthly Salary (Gross)", type: "currency" },
      { id: "totalDeductions", label: "Total Deductions", type: "currency" },
      { id: "estimatedTakeHome", label: "Estimated Net Take-home Salary", type: "currency" }
    ],
    educationalContent: [{ title: "Salary Equivalences", paragraphs: ["Converting salary across different periods assumes full-time hours (typically 2080 working hours per year for a standard 40-hour work week). It provides a standard baseline for comparison."] }],
    faqs: [{ question: "How does a standard working year split?", answer: "A standard working year consists of 52 weeks, containing roughly 260 working days (excluding national holidays and paid leave)." }],
    disclaimer: "Salary calculations are estimates based on standard working day counts and do not factor in regional variations.",
    chartType: "donut",
    scheduleEnabled: false,
    relatedTools: ["take-home-salary-calculator", "income-tax-calculator"]
  },
  {
    slug: "take-home-salary-calculator",
    name: "Take Home Salary Calculator",
    category: "finance",
    customComponent: "UnifiedFinanceCalculator",
    description: "Calculate your net take-home salary after standard tax deductions and insurance contributions.",
    seoTitle: "Take Home Salary Calculator — Net Pay Estimator | ToolBox",
    seoDescription: "Calculate your net take-home pay after tax deductions and benefits contributions based on selected financial year tax brackets.",
    keywords: ["take home salary", "net pay", "disposable income", "tax deductions", "take home pay"],
    inputs: [
      { id: "grossSalary", label: "Gross Annual CTC", type: "number", defaultValue: 1200000, min: 10000, max: 100000000, step: 10000, isCurrency: true },
      { id: "deductions", label: "Tax-Exempt Deductions (e.g. 80C)", type: "number", defaultValue: 150000, min: 0, max: 10000000, step: 5000, isCurrency: true },
      { id: "taxYear", label: "Financial Year", type: "select", defaultValue: "2025-26", options: [
        { label: "FY 2025-26 (AY 2026-27)", value: "2025-26" },
        { label: "FY 2024-25 (AY 2025-26)", value: "2024-25" }
      ], isAdvanced: true },
      { id: "regime", label: "Tax Regime", type: "select", defaultValue: "new", options: [
        { label: "New Tax Regime (Section 115BAC)", value: "new" },
        { label: "Old Tax Regime", value: "old" }
      ], isAdvanced: true }
    ],
    outputs: [
      { id: "grossMonthly", label: "Gross Monthly Salary", type: "currency" },
      { id: "estimatedTax", label: "Estimated Annual Income Tax", type: "currency" },
      { id: "annualTakeHome", label: "Annual Net Take-Home", type: "currency" },
      { id: "monthlyTakeHome", label: "Monthly Net Take-Home", type: "currency" }
    ],
    educationalContent: [{ title: "Gross CTC vs Take-Home Salary", paragraphs: ["Cost to Company (CTC) includes gross wages, social security (PF), insurance, and allowances. Net take-home salary is what is credited to your bank account after subtracting these deductions and progressive income taxes."] }],
    faqs: [{ question: "Which regime is better for high-income earners?", answer: "Generally, the New Tax Regime is better due to lower rates, unless you have substantial tax-saving investments (under Section 80C, 80D, HRA, etc.) to claim under the Old Regime." }],
    disclaimer: "Tax and salary results are estimates based on the selected assumptions and financial year. Actual tax liability may vary.",
    chartType: "donut",
    scheduleEnabled: false,
    relatedTools: ["salary-calculator", "income-tax-calculator"]
  },
  {
    slug: "gst-calculator",
    name: "GST Calculator",
    category: "finance",
    customComponent: "UnifiedFinanceCalculator",
    description: "Calculate Goods and Services Tax (GST) by adding or removing tax percentages from gross amounts.",
    seoTitle: "GST Calculator — Add or Remove GST Online | ToolBox",
    seoDescription: "Free online GST calculator. Add GST to cost or calculate original price by removing GST percentages.",
    keywords: ["gst", "vat", "sales tax", "tax add", "tax remove", "gst percentage"],
    inputs: [
      { id: "amount", label: "Base Amount (₹)", type: "number", defaultValue: 10000, min: 1, max: 100000000, step: 10, isCurrency: true },
      { id: "gstRate", label: "GST Rate (%)", type: "select", defaultValue: "18", options: [
        { label: "0% GST", value: "0" },
        { label: "5% GST", value: "5" },
        { label: "12% GST", value: "12" },
        { label: "18% GST (Standard)", value: "18" },
        { label: "28% GST", value: "28" }
      ]},
      { id: "action", label: "Tax Action", type: "select", defaultValue: "add", options: [
        { label: "Add GST (+)", value: "add" },
        { label: "Remove GST (-)", value: "remove" }
      ]}
    ],
    outputs: [
      { id: "netAmount", label: "Net Amount (Before Tax)", type: "currency" },
      { id: "gstAmount", label: "Total GST Amount", type: "currency" },
      { id: "cgst", label: "CGST Portion (Intra-state)", type: "currency" },
      { id: "sgst", label: "SGST Portion (Intra-state)", type: "currency" },
      { id: "totalAmount", label: "Gross Amount (After Tax)", type: "currency" }
    ],
    educationalContent: [
      { title: "GST Calculations", paragraphs: [
        "1. Adding GST: GST Amount = Base Amount * (GST Rate / 100). Total Amount = Base Amount + GST Amount.",
        "2. Removing GST: Original Price = Base Amount / (1 + GST Rate / 100). GST Amount = Base Amount - Original Price."
      ]}
    ],
    faqs: [
      { question: "What are CGST and SGST?", answer: "For intra-state transactions in India, the GST rate is split equally between the Central Government (CGST) and the State Government (SGST)." }
    ],
    disclaimer: "Tax estimates are based on the selected assumptions and inputs. Actual tax treatment can depend on transaction circumstances.",
    chartType: "donut",
    scheduleEnabled: false,
    relatedTools: ["gst-inclusive-exclusive-calculator", "income-tax-calculator"]
  },
  {
    slug: "gst-inclusive-exclusive-calculator",
    name: "GST Inclusive / Exclusive Calculator",
    category: "finance",
    customComponent: "UnifiedFinanceCalculator",
    description: "Verify prices before and after GST taxes. Extract net tax rates from total bills.",
    seoTitle: "GST Inclusive / Exclusive Calculator — Extract GST | ToolBox",
    seoDescription: "Calculate prices inclusive and exclusive of GST. Convert and extract exact tax values instantly.",
    keywords: ["gst inclusive", "gst exclusive", "extract tax", "gst extraction"],
    inputs: [
      { id: "amount", label: "Total Bill Amount (₹)", type: "number", defaultValue: 11800, min: 1, max: 100000000, step: 10, isCurrency: true },
      { id: "gstRate", label: "GST Rate (%)", type: "select", defaultValue: "18", options: [
        { label: "5% GST", value: "5" },
        { label: "12% GST", value: "12" },
        { label: "18% GST (Standard)", value: "18" },
        { label: "28% GST", value: "28" }
      ]},
      { id: "action", label: "Tax Mode", type: "select", defaultValue: "remove", options: [
        { label: "Extract GST (Inclusive to Exclusive)", value: "remove" },
        { label: "Add GST (Exclusive to Inclusive)", value: "add" }
      ]}
    ],
    outputs: [
      { id: "netAmount", label: "Exclusive Price (Net)", type: "currency" },
      { id: "gstAmount", label: "GST Amount", type: "currency" },
      { id: "totalAmount", label: "Inclusive Price (Total)", type: "currency" }
    ],
    educationalContent: [{ title: "Inclusive and Exclusive GST", paragraphs: ["GST Inclusive means the product price includes the GST tax value. GST Exclusive means the price is base cost only, and GST will be added separately at checkout."] }],
    faqs: [{ question: "How do I extract GST from a total bill?", answer: "Base price = Total Bill / (1 + Rate/100). Tax amount = Total Bill - Base price. For example, a ₹118 bill at 18% GST has a base price of ₹100 and tax of ₹18." }],
    disclaimer: "Tax estimates are based on the selected assumptions and inputs. Actual tax treatment can depend on transaction circumstances.",
    chartType: "donut",
    scheduleEnabled: false,
    relatedTools: ["gst-calculator", "income-tax-calculator"]
  },
  {
    slug: "income-tax-calculator",
    name: "Income Tax Calculator",
    category: "finance",
    customComponent: "UnifiedFinanceCalculator",
    description: "Calculate your estimated income tax liability under the New or Old Tax Regimes for FY 2024-25 and FY 2025-26.",
    seoTitle: "Income Tax Calculator — FY 2025-26 & FY 2024-25 | ToolBox",
    seoDescription: "Estimate your progressive income tax liability for FY 2025-26 (AY 2026-27) and FY 2024-25. Compare New and Old tax regimes instantly.",
    keywords: ["income tax", "tax bracket", "tax slab", "income tax calculator", "indian tax", "tax regime"],
    inputs: [
      { id: "income", label: "Gross Annual Income (₹)", type: "number", defaultValue: 800000, min: 0, max: 100000000, step: 10000, isCurrency: true },
      { id: "deductions", label: "Exemptions / Deductions (Old Regime)", type: "number", defaultValue: 0, min: 0, max: 5000000, step: 5000, isCurrency: true, isAdvanced: true },
      { id: "taxYear", label: "Financial Year", type: "select", defaultValue: "2025-26", options: [
        { label: "FY 2025-26 (AY 2026-27)", value: "2025-26" },
        { label: "FY 2024-25 (AY 2025-26)", value: "2024-25" }
      ], isAdvanced: true },
      { id: "regime", label: "Tax Regime", type: "select", defaultValue: "new", options: [
        { label: "New Tax Regime (Section 115BAC)", value: "new" },
        { label: "Old Tax Regime", value: "old" }
      ], isAdvanced: true }
    ],
    outputs: [
      { id: "taxDue", label: "Estimated Tax Payable", type: "currency" },
      { id: "effectiveRate", label: "Effective Tax Rate", type: "percentage" },
      { id: "netIncome", label: "Net Income (Post-Tax)", type: "currency" }
    ],
    educationalContent: [
      { title: "Indian Income Tax Calculation Logic", paragraphs: [
        "In India, income tax is computed based on progressive slabs. The New Tax Regime (Section 115BAC) has been made the default tax option, offering lower tax rates but removing standard exemptions like HRA, LTA, and Section 80C deductions.",
        "Under Budget 2025, the New Tax Regime slabs for FY 2025-26 (AY 2026-27) were revised. The standard deduction for salaried individuals was raised to ₹1,00,000, and the Section 87A tax rebate threshold was adjusted to provide zero tax liability on taxable incomes up to ₹12,0,0,000."
      ]}
    ],
    faqs: [
      { question: "What is the standard deduction?", answer: "The standard deduction is a flat amount deducted from salary income before tax calculations. It is ₹1,00,000 under the new regime and ₹50,000 under the old regime." },
      { question: "Does a 12 Lakh income pay zero tax?", answer: "Yes, under the New Tax Regime for FY 2025-26, after applying the standard deduction of ₹1,00,000, a gross income of ₹12,0,0,000 is reduced to a taxable income of ₹11,0,0,000. Since this is below the ₹12,0,0,000 rebate ceiling, a full rebate u/s 87A is granted, making the net tax due ₹0." }
    ],
    disclaimer: "Tax and salary results are estimates based on the selected assumptions and financial year. Actual tax liability may vary.",
    chartType: "donut",
    scheduleEnabled: false,
    relatedTools: ["take-home-salary-calculator", "salary-calculator"]
  },
  {
    slug: "retirement-calculator",
    name: "Retirement Calculator",
    category: "finance",
    customComponent: "UnifiedFinanceCalculator",
    description: "Plan your retirement savings by checking years left, inflation rates, and target nest egg requirements.",
    seoTitle: "Retirement Calculator — Estimate Nest Egg Target | ToolBox",
    seoDescription: "Plan your retirement savings. Calculate your target retirement corpus and monthly savings needed to maintain your lifestyle.",
    keywords: ["retirement", "nest egg", "pension", "401k", "financial independence"],
    inputs: [
      { id: "age", label: "Current Age", type: "number", defaultValue: 30, min: 18, max: 100, step: 1 },
      { id: "retireAge", label: "Planned Retirement Age", type: "number", defaultValue: 60, min: 25, max: 100, step: 1 },
      { id: "expenses", label: "Current Monthly Expenses", type: "number", defaultValue: 40000, min: 1000, max: 10000000, step: 1000, isCurrency: true },
      { id: "inflation", label: "Expected Inflation Rate (% P.A.)", type: "number", defaultValue: 6.0, min: 1, max: 20, step: 0.1, isPercentage: true, isAdvanced: true },
      { id: "expectedReturn", label: "Investment Return (% P.A.)", type: "number", defaultValue: 10.0, min: 1, max: 30, step: 0.1, isPercentage: true, isAdvanced: true },
      { id: "currentSavings", label: "Current Accumulated Savings", type: "number", defaultValue: 500000, min: 0, max: 100000000, step: 5000, isCurrency: true }
    ],
    outputs: [
      { id: "yearsToRetire", label: "Years Until Retirement", type: "number" },
      { id: "inflatedExpenses", label: "Projected Monthly Expenses", type: "currency" },
      { id: "targetCorpus", label: "Required Corpus (25x Rule)", type: "currency" },
      { id: "projectedCorpus", label: "Projected Corpus from Savings", type: "currency" }
    ],
    educationalContent: [{ title: "Retirement Nest Egg target", paragraphs: ["The '25x rule' suggests that to sustain retirement, you need an accumulated savings corpus equal to 25 times your annual living expenses, allowing you to withdraw 4% annually adjusted for inflation."] }],
    faqs: [{ question: "Why is inflation important in retirement planning?", answer: "Inflation erodes the value of money. If you spend ₹40,000 per month today, in 30 years at 6% inflation, you will need approximately ₹2,30,000 per month to maintain the exact same lifestyle." }],
    disclaimer: "Retirement projections are estimates based on assumptions entered by the user and are not guaranteed.",
    chartType: "growth",
    scheduleEnabled: true,
    relatedTools: ["swp-calculator", "sip-calculator", "inflation-calculator"]
  },
  {
    slug: "inflation-calculator",
    name: "Inflation Calculator",
    category: "finance",
    customComponent: "UnifiedFinanceCalculator",
    description: "Determine past and future equivalence values of money adjusted for average inflation rates.",
    seoTitle: "Inflation Calculator — Purchasing Power & Value of Money | ToolBox",
    seoDescription: "Calculate the impact of average inflation on purchasing power. Find what a sum of money in the past is worth today.",
    keywords: ["inflation", "purchasing power", "cpi", "value of money", "future cost"],
    inputs: [
      { id: "amount", label: "Present Cash Amount", type: "number", defaultValue: 50000, min: 100, max: 100000000, step: 100, isCurrency: true },
      { id: "inflationRate", label: "Average Inflation Rate (% P.A.)", type: "number", defaultValue: 6.0, min: -10, max: 30, step: 0.1, isPercentage: true },
      { id: "years", label: "Period (Years)", type: "number", defaultValue: 10, min: 1, max: 40, step: 1 },
      { id: "action", label: "Calculation Direction", type: "select", defaultValue: "forward", options: [
        { label: "Future Value (Forward inflation)", value: "forward" },
        { label: "Past Value (Reverse purchasing power)", value: "reverse" }
      ], isAdvanced: true }
    ],
    outputs: [
      { id: "futureCost", label: "Adjusted Value of Money", type: "currency" },
      { id: "purchasingPower", label: "Purchasing Power of Initial Amount", type: "currency" }
    ],
    educationalContent: [{ title: "Inflation and Purchasing Power", paragraphs: ["Inflation is the rate at which the general level of prices for goods and services rises, causing purchasing power to fall. The compounding formula is used to estimate future equivalence: FV = PV * (1 + inflation_rate)^n."] }],
    faqs: [{ question: "What is purchasing power?", answer: "Purchasing power is the value of a currency expressed in terms of the amount of goods or services that one unit of money can buy. It declines as prices rise due to inflation." }],
    disclaimer: "Calculations are performed for estimation purposes based on historical rate inputs. Real-world CPI parameters will vary.",
    chartType: "growth",
    scheduleEnabled: true,
    relatedTools: ["retirement-calculator", "compound-interest-calculator"]
  },
  {
    slug: "ppf-calculator",
    name: "PPF Calculator",
    category: "finance",
    customComponent: "UnifiedFinanceCalculator",
    description: "Calculate maturity amount and interest returns for Public Provident Fund (PPF) deposits.",
    seoTitle: "PPF Calculator — Calculate PPF Returns Online | ToolBox",
    seoDescription: "Calculate PPF returns online. Find your maturity values and interest earned for Public Provident Fund contributions.",
    keywords: ["ppf", "public provident fund", "ppf return", "ppf calculation", "post office savings"],
    inputs: [
      { id: "yearlyInvestment", label: "Yearly Investment Amount", type: "number", defaultValue: 150000, min: 500, max: 150000, step: 500, isCurrency: true },
      { id: "interestRate", label: "PPF Interest Rate (% P.A.)", type: "number", defaultValue: 7.1, min: 1, max: 15, step: 0.1, isPercentage: true, isAdvanced: true },
      { id: "tenure", label: "Investment Period (Years)", type: "number", defaultValue: 15, min: 15, max: 50, step: 1, isTenure: true }
    ],
    outputs: [
      { id: "totalInvested", label: "Total Invested Capital", type: "currency" },
      { id: "interestEarned", label: "PPF Interest Earned", type: "currency" },
      { id: "futureValue", label: "Maturity Amount", type: "currency" }
    ],
    educationalContent: [{ title: "PPF Contributions", paragraphs: ["Public Provident Fund (PPF) is a popular tax-free savings scheme in India. It has a mandatory lock-in period of 15 years. Interest is compounded annually."] }],
    faqs: [{ question: "What is the maximum investment limit in PPF?", answer: "The maximum limit is ₹1,50,000 per financial year under current rules." }],
    disclaimer: "PPF calculations are estimates based on current interest rules. Government interest rates change quarterly.",
    chartType: "growth",
    scheduleEnabled: true,
    relatedTools: ["sip-calculator", "fd-calculator", "rd-calculator"]
  },
  {
    slug: "xirr-calculator",
    name: "XIRR Calculator",
    category: "finance",
    customComponent: "UnifiedFinanceCalculator",
    description: "Calculate Extended Internal Rate of Return (XIRR) for irregular transaction cashflows.",
    seoTitle: "XIRR Calculator — Extended Internal Rate of Return | ToolBox",
    seoDescription: "Calculate XIRR for irregular mutual fund transactions. Enter dates and cash inflows/outflows for absolute yield.",
    keywords: ["xirr", "irr", "internal rate of return", "sip xirr", "transaction return"],
    inputs: [
      { id: "initialOutflow", label: "Initial Investment Outflow (₹)", type: "number", defaultValue: 100000, min: 100, max: 100000000, step: 1000, isCurrency: true },
      { id: "cashflowYear1", label: "Cashflow Year 1", type: "number", defaultValue: 25000, min: -100000000, max: 100000000, step: 1000, isCurrency: true },
      { id: "cashflowYear2", label: "Cashflow Year 2", type: "number", defaultValue: 30000, min: -100000000, max: 100000000, step: 1000, isCurrency: true },
      { id: "cashflowYear3", label: "Cashflow Year 3", type: "number", defaultValue: 35000, min: -100000000, max: 100000000, step: 1000, isCurrency: true, isAdvanced: true },
      { id: "cashflowYear4", label: "Cashflow Year 4", type: "number", defaultValue: 40000, min: -100000000, max: 100000000, step: 1000, isCurrency: true, isAdvanced: true }
    ],
    outputs: [
      { id: "xirr", label: "XIRR (Annualized Return)", type: "percentage" }
    ],
    educationalContent: [{ title: "Extended Internal Rate of Return", paragraphs: ["XIRR is used to calculate the annualized rate of return for a series of cash flows occurring at irregular intervals. In this simplified version, we assume cash flows happen at 1-year intervals."] }],
    faqs: [{ question: "When is XIRR better than CAGR?", answer: "CAGR works only for a single purchase and sale. XIRR is required when there are multiple buy and sell transactions (like an ongoing SIP) at different times." }],
    disclaimer: "Calculations are based on model year intervals. Real-world XIRR is date-specific.",
    chartType: "bar",
    scheduleEnabled: false,
    relatedTools: ["cagr-calculator", "sip-calculator", "npv-calculator"]
  },
  {
    slug: "npv-calculator",
    name: "NPV Calculator",
    category: "finance",
    customComponent: "UnifiedFinanceCalculator",
    description: "Calculate the Net Present Value (NPV) of a project based on discount rates and periodic cash inflows.",
    seoTitle: "NPV Calculator — Net Present Value online | ToolBox",
    seoDescription: "Calculate Net Present Value (NPV) for cash flows online. Find if a capital investment project is profitable.",
    keywords: ["npv", "net present value", "capital budgeting", "discount rate", "cash flow"],
    inputs: [
      { id: "initialInvestment", label: "Initial Outflow (Investment)", type: "number", defaultValue: 100000, min: 0, max: 100000000, step: 5000, isCurrency: true },
      { id: "discountRate", label: "Discount Rate / Cost of Capital (%)", type: "number", defaultValue: 10, min: 1, max: 50, step: 0.5, isPercentage: true },
      { id: "cashflowYear1", label: "Cashflow Year 1", type: "number", defaultValue: 30000, min: 0, max: 50000000, step: 1000, isCurrency: true },
      { id: "cashflowYear2", label: "Cashflow Year 2", type: "number", defaultValue: 40000, min: 0, max: 50000000, step: 1000, isCurrency: true },
      { id: "cashflowYear3", label: "Cashflow Year 3", type: "number", defaultValue: 50000, min: 0, max: 50000000, step: 1000, isCurrency: true }
    ],
    outputs: [
      { id: "npv", label: "Net Present Value (NPV)", type: "currency" }
    ],
    educationalContent: [{ title: "Net Present Value Method", paragraphs: ["Net Present Value (NPV) is a capital budgeting tool used to determine the profitability of an investment. It is the sum of present values of incoming cash flows minus the initial investment outflow."] }],
    faqs: [{ question: "What does a positive NPV indicate?", answer: "A positive NPV indicates that the projected earnings generated by a project (in present value terms) exceed the initial capital costs, meaning the project is profitable." }],
    disclaimer: "Calculations depend on accurate discount rate assumptions. Actual project discount factors will vary.",
    chartType: "bar",
    scheduleEnabled: false,
    relatedTools: ["cagr-calculator", "future-value-calculator", "present-value-calculator"]
  },
  {
    slug: "future-value-calculator",
    name: "Future Value Calculator",
    category: "finance",
    customComponent: "UnifiedFinanceCalculator",
    description: "Determine the future value (FV) of a present asset compounding over time.",
    seoTitle: "Future Value Calculator — FV Calculation Online | ToolBox",
    seoDescription: "Calculate the future value of investments online. Factor in compound frequencies, interest rates, and periodic payments.",
    keywords: ["future value", "fv calculator", "wealth compound", "financial math"],
    inputs: [
      { id: "presentValue", label: "Present Value (Initial Asset)", type: "number", defaultValue: 100000, min: 0, max: 100000000, step: 1000, isCurrency: true },
      { id: "periodicPayment", label: "Periodic Payment (PMT)", type: "number", defaultValue: 1000, min: 0, max: 1000000, step: 100, isCurrency: true, isAdvanced: true },
      { id: "interestRate", label: "Interest Rate (% P.A.)", type: "number", defaultValue: 8.0, min: 0.1, max: 30, step: 0.1, isPercentage: true },
      { id: "tenure", label: "Tenure (Years)", type: "number", defaultValue: 10, min: 1, max: 40, step: 1, isTenure: true },
      { id: "frequency", label: "Compounding Frequency", type: "select", defaultValue: "12", options: [
        { label: "Annually", value: "1" },
        { label: "Semi-Annually", value: "2" },
        { label: "Quarterly", value: "4" },
        { label: "Monthly", value: "12" }
      ], isAdvanced: true }
    ],
    outputs: [
      { id: "futureValue", label: "Future Value (FV)", type: "currency" },
      { id: "totalInvested", label: "Total Invested Principal", type: "currency" }
    ],
    educationalContent: [{ title: "Future Value Formula", paragraphs: ["Future Value (FV) calculates what a sum of cash is worth in the future based on constant compound growth. The standard formula is: FV = PV * (1 + r/n)^(n*t)."] }],
    faqs: [{ question: "How does inflation affect future value?", answer: "While the nominal future value is the actual dollar/rupee amount you will have, its purchasing power (real value) will be eroded by inflation over time." }],
    disclaimer: "Maturity estimates are based on consistent annual rates. Market yields will vary.",
    chartType: "growth",
    scheduleEnabled: true,
    relatedTools: ["present-value-calculator", "compound-interest-calculator"]
  },
  {
    slug: "present-value-calculator",
    name: "Present Value Calculator",
    category: "finance",
    customComponent: "UnifiedFinanceCalculator",
    description: "Determine the current value (PV) of a target future cash balance discounted over time.",
    seoTitle: "Present Value Calculator — PV Calculation Online | ToolBox",
    seoDescription: "Calculate the present value of future lump sums. Factor in discount rates and compounding intervals.",
    keywords: ["present value", "pv calculator", "discounting", "future equivalence"],
    inputs: [
      { id: "futureValue", label: "Future Value (Desired Target)", type: "number", defaultValue: 200000, min: 0, max: 100000000, step: 1000, isCurrency: true },
      { id: "periodicPayment", label: "Periodic Payment (PMT)", type: "number", defaultValue: 0, min: 0, max: 1000000, step: 100, isCurrency: true, isAdvanced: true },
      { id: "interestRate", label: "Interest Rate / Discount Rate (%)", type: "number", defaultValue: 8.0, min: 0.1, max: 30, step: 0.1, isPercentage: true },
      { id: "tenure", label: "Tenure (Years)", type: "number", defaultValue: 10, min: 1, max: 40, step: 1, isTenure: true },
      { id: "frequency", label: "Discounting Frequency", type: "select", defaultValue: "12", options: [
        { label: "Annually", value: "1" },
        { label: "Semi-Annually", value: "2" },
        { label: "Quarterly", value: "4" },
        { label: "Monthly", value: "12" }
      ], isAdvanced: true }
    ],
    outputs: [
      { id: "presentValue", label: "Present Value (PV)", type: "currency" }
    ],
    educationalContent: [{ title: "Present Value Discounting", paragraphs: ["Present Value (PV) represents the current worth of a future sum of money. The concept is that a rupee today is worth more than a rupee tomorrow due to investment growth potentials."] }],
    faqs: [{ question: "What is discounting?", answer: "Discounting is the process of converting a future sum of money into its equivalent present value by applying a specific interest discount rate." }],
    disclaimer: "Discount factors are constant estimates. Inflation and interest rate changes will affect real-world outcomes.",
    chartType: "donut",
    scheduleEnabled: false,
    relatedTools: ["future-value-calculator", "npv-calculator"]
  },
  {
    slug: "interest-rate-calculator",
    name: "Interest Rate Calculator",
    category: "finance",
    customComponent: "UnifiedFinanceCalculator",
    description: "Determine the required interest rate needed to grow initial capital to a target future value.",
    seoTitle: "Interest Rate Calculator — Solve for Rate | ToolBox",
    seoDescription: "Calculate the compound interest rate needed to achieve a future value target from present starting capital.",
    keywords: ["interest rate", "solve rate", "investment return rate", "cagr solver"],
    inputs: [
      { id: "presentValue", label: "Initial Capital (PV)", type: "number", defaultValue: 100000, min: 100, max: 100000000, step: 1000, isCurrency: true },
      { id: "futureValue", label: "Future Value Target (FV)", type: "number", defaultValue: 200000, min: 100, max: 100000000, step: 1000, isCurrency: true },
      { id: "tenure", label: "Tenure (Years)", type: "number", defaultValue: 10, min: 1, max: 40, step: 1, isTenure: true }
    ],
    outputs: [
      { id: "interestRate", label: "Required Annual Interest Rate", type: "percentage" }
    ],
    educationalContent: [{ title: "Solving for Interest Rate", paragraphs: ["This calculator solves for the rate of return required to compound a present capital value up to a target future sum over a specified number of years."] }],
    faqs: [{ question: "Is this the same as CAGR?", answer: "Yes, solving for the interest rate under annual compounding is mathematically equivalent to calculating the Compound Annual Growth Rate (CAGR)." }],
    disclaimer: "Returns are calculated assuming constant compounding with no intermediate tax outflows or banking fees.",
    chartType: "bar",
    scheduleEnabled: false,
    relatedTools: ["cagr-calculator", "future-value-calculator"]
  },
  {
    slug: "loan-eligibility-calculator",
    name: "Loan Eligibility Calculator",
    category: "finance",
    customComponent: "UnifiedFinanceCalculator",
    description: "Estimate eligible loan principal amounts based on monthly income parameters and existing debt commitments.",
    seoTitle: "Loan Eligibility Calculator — Check eligible principal | ToolBox",
    seoDescription: "Check your eligible bank loan principal amount. Calculate how much you can borrow based on income and existing EMIs.",
    keywords: ["loan eligibility", "eligible loan", "borrowing capacity", "debt capacity", "foir"],
    inputs: [
      { id: "monthlyIncome", label: "Net Monthly Income (₹)", type: "number", defaultValue: 60000, min: 1000, max: 10000000, step: 1000, isCurrency: true },
      { id: "existingEmi", label: "Existing Monthly EMIs", type: "number", defaultValue: 5000, min: 0, max: 5000000, step: 500, isCurrency: true },
      { id: "interestRate", label: "Expected Interest Rate (% P.A.)", type: "number", defaultValue: 9.0, min: 5, max: 25, step: 0.1, isPercentage: true },
      { id: "tenure", label: "Loan Tenure (Years)", type: "number", defaultValue: 20, min: 1, max: 30, step: 1, isTenure: true },
      { id: "foir", label: "Financial Obligation Ratio (FOIR %)", type: "number", defaultValue: 50, min: 30, max: 80, step: 5, isPercentage: true, isAdvanced: true }
    ],
    outputs: [
      { id: "eligibleLoanAmount", label: "Eligible Loan Principal", type: "currency" },
      { id: "eligibleEmi", label: "Max Eligible Monthly EMI", type: "currency" }
    ],
    educationalContent: [{ title: "Loan Eligibility FOIR Rule", paragraphs: ["Banks utilize the Financial Obligation to Income Ratio (FOIR) to determine borrowing capacity. Usually, banks do not allow total monthly debt repayments (existing EMIs plus new EMI) to exceed 50% of your net monthly wages."] }],
    faqs: [{ question: "How can I increase my loan eligibility?", answer: "You can increase eligibility by paying off existing small debts, choosing a longer loan tenure, or including a co-applicant to pool incomes." }],
    disclaimer: "Calculations are approximations. Actual credit approvals depend on credit score parameters and bank rules.",
    chartType: "donut",
    scheduleEnabled: false,
    relatedTools: ["home-loan-eligibility-calculator", "emi-calculator", "loan-calculator"]
  },
  {
    slug: "debt-to-income-ratio-calculator",
    name: "Debt-to-Income Ratio Calculator",
    category: "finance",
    customComponent: "UnifiedFinanceCalculator",
    description: "Determine your Debt-to-Income (DTI) ratio to check financial leverage stability.",
    seoTitle: "Debt to Income Ratio Calculator — DTI Ratio Check | ToolBox",
    seoDescription: "Calculate your Debt-to-Income (DTI) ratio. Determine your financial leverage health and see what banks evaluate.",
    keywords: ["dti ratio", "debt to income", "leverage check", "financial solvency"],
    inputs: [
      { id: "monthlyIncome", label: "Gross Monthly Income", type: "number", defaultValue: 80000, min: 1000, max: 10000000, step: 1000, isCurrency: true },
      { id: "monthlyRent", label: "Monthly Rent / Housing cost", type: "number", defaultValue: 12000, min: 0, max: 5000000, step: 500, isCurrency: true },
      { id: "monthlyEmi", label: "Monthly Loan EMIs", type: "number", defaultValue: 8000, min: 0, max: 5000000, step: 500, isCurrency: true },
      { id: "otherDebts", label: "Other Credit Card/Short term debts", type: "number", defaultValue: 4000, min: 0, max: 5000000, step: 100, isCurrency: true, isAdvanced: true }
    ],
    outputs: [
      { id: "totalDebt", label: "Total Monthly Debt Payments", type: "currency" },
      { id: "dtiRatio", label: "Debt-to-Income (DTI) Ratio", type: "percentage" }
    ],
    educationalContent: [{ title: "What is DTI Ratio?", paragraphs: ["The Debt-to-Income (DTI) ratio is a personal finance metric that measures the percentage of your gross monthly income that goes to pay monthly debt obligations. A ratio below 36% is considered healthy."] }],
    faqs: [{ question: "Why do lenders look at DTI?", answer: "Lenders look at DTI to evaluate if you can comfortably manage additional loan payments. A high DTI indicates high financial risk." }],
    disclaimer: "Calculations are for educational guidelines. Banks have varied loan underwriting parameters.",
    chartType: "donut",
    scheduleEnabled: false,
    relatedTools: ["loan-eligibility-calculator", "personal-loan-calculator"]
  },
  {
    slug: "home-loan-eligibility-calculator",
    name: "Home Loan Eligibility Calculator",
    category: "finance",
    customComponent: "UnifiedFinanceCalculator",
    description: "Detailed housing eligibility planner customized with housing-specific FOIR limits and tenures.",
    seoTitle: "Home Loan Eligibility Calculator — Housing borrowing limits | ToolBox",
    seoDescription: "Calculate home loan eligibility based on income and existing debt obligations. Optimize housing limits.",
    keywords: ["home loan eligibility", "mortgage eligibility", "house borrowing limit", "housing loan foir"],
    inputs: [
      { id: "monthlyIncome", label: "Net Monthly Income (₹)", type: "number", defaultValue: 80000, min: 1000, max: 10000000, step: 1000, isCurrency: true },
      { id: "existingEmi", label: "Existing Monthly EMIs", type: "number", defaultValue: 10000, min: 0, max: 5000000, step: 500, isCurrency: true },
      { id: "interestRate", label: "Expected Home Loan Rate (%)", type: "number", defaultValue: 8.5, min: 5, max: 20, step: 0.1, isPercentage: true },
      { id: "tenure", label: "Loan Tenure (Years)", type: "number", defaultValue: 25, min: 1, max: 30, step: 1, isTenure: true },
      { id: "foir", label: "Housing FOIR Limit (%)", type: "number", defaultValue: 60, min: 40, max: 80, step: 5, isPercentage: true, isAdvanced: true }
    ],
    outputs: [
      { id: "eligibleLoanAmount", label: "Eligible Housing Loan Amount", type: "currency" },
      { id: "eligibleEmi", label: "Max Eligible Housing EMI", type: "currency" }
    ],
    educationalContent: [{ title: "Home Loan Underwriting FOIR", paragraphs: ["Home loans are secure, long-term borrowings. Lenders are more lenient, often raising the FOIR ceiling to 60% of net income for salary earners. Down payments represent an additional purchase buffer."] }],
    faqs: [{ question: "Does age affect home loan eligibility?", answer: "Yes, lenders verify age to ensure you can fully pay back the loan before retirement. Borrowers closer to retirement are offered shorter tenures and lower principals." }],
    disclaimer: "Eligible principals are bank estimates. Verified approvals require site verification and credit checks.",
    chartType: "donut",
    scheduleEnabled: false,
    relatedTools: ["loan-eligibility-calculator", "home-loan-calculator"]
  },
  {
    slug: "nps-calculator",
    name: "NPS Calculator",
    category: "finance",
    customComponent: "UnifiedFinanceCalculator",
    description: "Calculate expected corpus accumulation and monthly pension annuities under the National Pension System (NPS).",
    seoTitle: "NPS Calculator — Calculate National Pension System Returns | ToolBox",
    seoDescription: "Calculate National Pension Scheme (NPS) maturity values and expected monthly pensions based on contribution schedules.",
    keywords: ["nps", "national pension system", "pension calculator", "nps pension"],
    inputs: [
      { id: "monthlyContribution", label: "Monthly Contribution Amount", type: "number", defaultValue: 5000, min: 500, max: 1000000, step: 500, isCurrency: true },
      { id: "expectedReturn", label: "Expected ROI (% P.A.)", type: "number", defaultValue: 10, min: 5, max: 20, step: 0.1, isPercentage: true },
      { id: "age", label: "Current Age (Years)", type: "number", defaultValue: 30, min: 18, max: 60, step: 1 },
      { id: "retireAge", label: "Retirement Age (Years)", type: "number", defaultValue: 60, min: 60, max: 70, step: 1, isAdvanced: true }
    ],
    outputs: [
      { id: "futureValue", label: "Projected Maturity Corpus", type: "currency" },
      { id: "lumpSum", label: "Tax-Free Lump Sum (60%)", type: "currency" },
      { id: "annuity", label: "Annuity Reinvestment (40%)", type: "currency" }
    ],
    educationalContent: [{ title: "National Pension Scheme Mechanics", paragraphs: ["NPS is a voluntary retirement savings program. At retirement age (typically 60), you can withdraw up to 60% of the corpus as tax-free cash, while the remaining 40% must be reinvested into annuities to yield monthly pensions."] }],
    faqs: [{ question: "Is NPS interest guaranteed?", answer: "No, NPS funds are managed by professional pension fund managers and invested in debt and equity combinations. Returns depend on market performance." }],
    disclaimer: "Retirement and NPS projections are estimates and are not guaranteed.",
    chartType: "donut",
    scheduleEnabled: true,
    relatedTools: ["retirement-calculator", "swp-calculator", "ppf-calculator"]
  },
  {
    slug: "gratuity-calculator",
    name: "Gratuity Calculator",
    category: "finance",
    customComponent: "UnifiedFinanceCalculator",
    description: "Calculate expected gratuity payouts based on salary components and years of service.",
    seoTitle: "Gratuity Calculator — Calculate Gratuity Online | ToolBox",
    seoDescription: "Calculate gratuity payments online using the standard formula. Enter last drawn salary and years of service.",
    keywords: ["gratuity", "gratuity payout", "employee benefits", "retirement gratuity"],
    inputs: [
      { id: "monthlySalary", label: "Basic Salary + Dearness Allowance (DA)", type: "number", defaultValue: 50000, min: 1000, max: 10000000, step: 1000, isCurrency: true },
      { id: "tenure", label: "Years of Service", type: "number", defaultValue: 5, min: 5, max: 50, step: 1, isTenure: true }
    ],
    outputs: [
      { id: "gratuityAmount", label: "Estimated Gratuity Payable", type: "currency" }
    ],
    educationalContent: [{ title: "Gratuity Calculations", paragraphs: ["Gratuity is a defined benefit plan paid by an employer to employees for their services. The calculation uses the formula: Gratuity = (15 * Last Drawn Salary * Years of Service) / 26."] }],
    faqs: [{ question: "Is gratuity paid if I resign before 5 years?", answer: "Under current Indian rules, a minimum of 5 years of continuous service is mandatory to qualify for gratuity payouts, except in cases of death or disablement." }],
    disclaimer: "Gratuity estimates are based on current labor guidelines. Company policies may offer higher payouts.",
    chartType: "bar",
    scheduleEnabled: false,
    relatedTools: ["salary-calculator", "take-home-salary-calculator"]
  },
  {
    slug: "step-up-sip-calculator",
    name: "Step-Up SIP Calculator",
    category: "finance",
    customComponent: "UnifiedFinanceCalculator",
    description: "Calculate expected mutual fund returns factoring in yearly increases in monthly savings contributions.",
    seoTitle: "Step-Up SIP Calculator — Calculate compounding growth | ToolBox",
    seoDescription: "Calculate Step-up SIP values. Project maturity amounts with annual percentage or fixed value increases.",
    keywords: ["step up sip", "sip step up", "incremental investment", "wealth compound"],
    inputs: [
      { id: "monthlyInvestment", label: "Monthly Investment Amount", type: "number", defaultValue: 5000, min: 500, max: 1000000, step: 500, isCurrency: true },
      { id: "expectedReturn", label: "Expected Annual Return (% P.A.)", type: "number", defaultValue: 12, min: 1, max: 30, step: 0.5, isPercentage: true },
      { id: "tenure", label: "Investment Period (Years)", type: "number", defaultValue: 10, min: 1, max: 40, step: 1, isTenure: true },
      { id: "annualStepUp", label: "Annual Step-up Rate (%)", type: "number", defaultValue: 10, min: 1, max: 50, step: 1, isPercentage: true, isAdvanced: true }
    ],
    outputs: [
      { id: "totalInvested", label: "Total Invested Capital", type: "currency" },
      { id: "estimatedReturns", label: "Estimated Wealth Returns", type: "currency" },
      { id: "futureValue", label: "Projected Future Value", type: "currency" }
    ],
    educationalContent: [{ title: "Power of Step-Up SIPs", paragraphs: ["A Step-Up SIP allows you to increase your monthly investment by a fixed percentage annually (e.g. aligning with salary hikes). This accelerates wealth compounding over time."] }],
    faqs: [{ question: "How does a 10% annual step-up affect my final wealth?", answer: "Stepping up contributions by 10% annually can result in up to 50% higher final maturity balances over a 15-year period compared to a flat SIP." }],
    disclaimer: "Market-linked investments are subject to market risks. Actual returns may vary.",
    chartType: "growth",
    scheduleEnabled: true,
    relatedTools: ["sip-calculator", "lumpsum-calculator", "investment-calculator"]
  },
  {
    slug: "roi-calculator",
    name: "ROI Calculator",
    category: "finance",
    customComponent: "UnifiedFinanceCalculator",
    description: "Determine the Return on Investment (ROI) percentages for businesses and stock portfolios.",
    seoTitle: "ROI Calculator — Return on Investment online | ToolBox",
    seoDescription: "Calculate Return on Investment (ROI) percentages online. Find profitability yields from purchase costs and gains.",
    keywords: ["roi", "return on investment", "profitability", "capital gain yield"],
    inputs: [
      { id: "initialInvestment", label: "Initial Investment Cost", type: "number", defaultValue: 100000, min: 1, max: 100000000, step: 1000, isCurrency: true },
      { id: "finalValue", label: "Gain / Current Value of Investment", type: "number", defaultValue: 130000, min: 0, max: 100000000, step: 1000, isCurrency: true }
    ],
    outputs: [
      { id: "absoluteGain", label: "Absolute Financial Gain", type: "currency" },
      { id: "roi", label: "Return on Investment (ROI)", type: "percentage" }
    ],
    educationalContent: [{ title: "ROI Calculation Formula", paragraphs: ["Return on Investment (ROI) is a performance metric used to evaluate the efficiency of an investment. Formula: ROI = ((Current Value - Cost) / Cost) * 100."] }],
    faqs: [{ question: "Does ROI account for time duration?", answer: "No, simple ROI measures absolute efficiency only and does not reflect duration. For annualized returns factoring in time, use CAGR." }],
    disclaimer: "ROI calculations are estimates and do not factor in tax deductions or inflation rates.",
    chartType: "donut",
    scheduleEnabled: false,
    relatedTools: ["cagr-calculator", "npv-calculator"]
  },
  {
    slug: "car-loan-emi-calculator",
    name: "Car Loan EMI Calculator",
    category: "finance",
    customComponent: "UnifiedFinanceCalculator",
    description: "Calculate Equated Monthly Installments specifically for vehicle financing.",
    seoTitle: "Car Loan EMI Calculator — Auto loan payment checker | ToolBox",
    seoDescription: "Check monthly vehicle EMIs, down payments, trade-in buffers, and total borrowing interest costs.",
    keywords: ["car loan emi", "auto emi", "car payment", "vehicle emi"],
    inputs: [
      { id: "carPrice", label: "On-road Vehicle Price", type: "number", defaultValue: 600000, min: 10000, max: 20000000, step: 10000, isCurrency: true },
      { id: "downPayment", label: "Down Payment Amount", type: "number", defaultValue: 120000, min: 0, max: 20000000, step: 5000, isCurrency: true },
      { id: "interestRate", label: "Interest Rate (% P.A.)", type: "number", defaultValue: 9.5, min: 5, max: 25, step: 0.1, isPercentage: true },
      { id: "tenure", label: "Loan Tenure (Years)", type: "number", defaultValue: 5, min: 1, max: 7, step: 1, isTenure: true }
    ],
    outputs: [
      { id: "monthlyPayment", label: "Monthly Car EMI", type: "currency" },
      { id: "loanAmount", label: "Amount Financed", type: "currency" },
      { id: "totalInterest", label: "Total Interest Payable", type: "currency" },
      { id: "totalPayment", label: "Total Payment Cost", type: "currency" }
    ],
    educationalContent: [{ title: "Auto Loan EMIs", paragraphs: ["Car loans use monthly reducing balance calculations. Down payments represent an initial vehicle equity that protects you from depreciation risks."] }],
    faqs: [{ question: "Are vehicle processing fees included?", answer: "This tool calculates core repayment values. Processing fees and bank charges will vary by dealer and lender." }],
    disclaimer: "EMI calculations are estimates. Actual loan terms, fees and interest rates may vary by lender.",
    chartType: "donut",
    scheduleEnabled: true,
    relatedTools: ["car-loan-calculator", "emi-calculator"]
  },
  {
    slug: "education-loan-calculator",
    name: "Education Loan Calculator",
    category: "finance",
    customComponent: "UnifiedFinanceCalculator",
    description: "Calculate repayment parameters for student and higher education loans.",
    seoTitle: "Education Loan Calculator — Student loan repayment | ToolBox",
    seoDescription: "Calculate education loan EMIs. Track compound rates and repayment schedules for student financing.",
    keywords: ["education loan", "student loan", "study emi", "college finance"],
    inputs: [
      { id: "loanAmount", label: "Education Loan Amount (₹)", type: "number", defaultValue: 800000, min: 10000, max: 20000000, step: 10000, isCurrency: true },
      { id: "interestRate", label: "Interest Rate (% P.A.)", type: "number", defaultValue: 10.5, min: 5, max: 25, step: 0.1, isPercentage: true },
      { id: "tenure", label: "Repayment Period (Years)", type: "number", defaultValue: 7, min: 1, max: 15, step: 1, isTenure: true }
    ],
    outputs: [
      { id: "monthlyPayment", label: "Monthly EMI Payment", type: "currency" },
      { id: "totalInterest", label: "Total Interest Payout", type: "currency" },
      { id: "totalPayment", label: "Total Repayment Cost", type: "currency" }
    ],
    educationalContent: [{ title: "Student Borrowing Moratoriums", paragraphs: ["Education loans often have a moratorium period (course duration plus 6-12 months) during which simple interest accumulates before EMIs start."] }],
    faqs: [{ question: "Are education loan interest payments tax-exempt?", answer: "Yes, under Section 80E of the Indian Income Tax Act, the interest paid on education loans is fully deductible with no ceiling limits for up to 8 years." }],
    disclaimer: "Repayment estimates assume regular EMI cycles. Moratorium accumulations will alter calculations.",
    chartType: "donut",
    scheduleEnabled: true,
    relatedTools: ["emi-calculator", "personal-loan-calculator"]
  },
  {
    slug: "gold-loan-calculator",
    name: "Gold Loan Calculator",
    category: "finance",
    customComponent: "UnifiedFinanceCalculator",
    description: "Estimate loan parameters for gold borrowings using weight and market parameters.",
    seoTitle: "Gold Loan Calculator — Gold loan repayment checker | ToolBox",
    seoDescription: "Check gold loan EMIs and eligible principals based on gold weight and interest percentages.",
    keywords: ["gold loan", "gold emi", "pledge loan", "jewelry valuation"],
    inputs: [
      { id: "loanAmount", label: "Required Loan Amount (₹)", type: "number", defaultValue: 200000, min: 10000, max: 10000000, step: 5000, isCurrency: true },
      { id: "interestRate", label: "Gold Loan Interest Rate (% P.A.)", type: "number", defaultValue: 8.5, min: 5, max: 20, step: 0.1, isPercentage: true },
      { id: "tenure", label: "Tenure (Years)", type: "number", defaultValue: 2, min: 1, max: 5, step: 1, isTenure: true }
    ],
    outputs: [
      { id: "monthlyPayment", label: "Monthly EMI", type: "currency" },
      { id: "totalInterest", label: "Total Interest", type: "currency" },
      { id: "totalPayment", label: "Total Repayment", type: "currency" }
    ],
    educationalContent: [{ title: "Gold Loan Parameters", paragraphs: ["Gold loans are secured liabilities where you pledge gold jewelry as collateral. Banks generally finance up to 75% of the gold's valued market weight."] }],
    faqs: [{ question: "Is a gold loan cheaper than a personal loan?", answer: "Yes, gold loans are secured by collateral, so interest rates are usually much lower than unsecured personal debts." }],
    disclaimer: "LTV ratios and gold valuations depend on current market parameters and purity checks.",
    chartType: "donut",
    scheduleEnabled: true,
    relatedTools: ["personal-loan-calculator", "emi-calculator"]
  },
  {
    slug: "mortgage-calculator",
    name: "Mortgage Calculator",
    category: "finance",
    customComponent: "UnifiedFinanceCalculator",
    description: "Calculate monthly payments and amortization grids for long-term home mortgages.",
    seoTitle: "Mortgage Calculator — Calculate Home Mortgage Payments | ToolBox",
    seoDescription: "Calculate mortgage payments online. View principal and interest amortization tables for home borrowing.",
    keywords: ["mortgage", "mortgage calculator", "home mortgage", "property payment"],
    inputs: [
      { id: "propertyValue", label: "Property Purchase Price", type: "number", defaultValue: 3000000, min: 50000, max: 200000000, step: 50000, isCurrency: true },
      { id: "downPayment", label: "Down Payment Amount", type: "number", defaultValue: 600000, min: 0, max: 200000000, step: 10000, isCurrency: true },
      { id: "interestRate", label: "Mortgage Rate (% P.A.)", type: "number", defaultValue: 8.5, min: 1, max: 20, step: 0.1, isPercentage: true },
      { id: "tenure", label: "Mortgage Term (Years)", type: "number", defaultValue: 20, min: 1, max: 30, step: 1, isTenure: true }
    ],
    outputs: [
      { id: "monthlyPayment", label: "Monthly Mortgage payment", type: "currency" },
      { id: "loanAmount", label: "Amount Financed (Net)", type: "currency" },
      { id: "totalInterest", label: "Total Interest cost", type: "currency" },
      { id: "totalPayment", label: "Total Cost of Ownership", type: "currency" }
    ],
    educationalContent: [{ title: "Mortgages Compounding", paragraphs: ["Mortgages compound interest on monthly reducing balance schemes. Earlier payments cover more interest than principal, which shifts over time (amortization)."] }],
    faqs: [{ question: "What is amortization?", answer: "Amortization is the process of spreading out a loan into a series of equal periodic payments. Each payment is split between principal and interest." }],
    disclaimer: "Mortgage estimates are for informational guidelines. Actual rates depend on bank terms and property verifications.",
    chartType: "donut",
    scheduleEnabled: true,
    relatedTools: ["home-loan-calculator", "loan-calculator"]
  },
  {
    slug: "hra-calculator",
    name: "HRA Calculator",
    category: "finance",
    customComponent: "UnifiedFinanceCalculator",
    description: "Calculate House Rent Allowance (HRA) tax exemption under Section 10(13A) of the Income Tax Act.",
    seoTitle: "HRA Calculator — Calculate House Rent Allowance Tax Exemption | ToolBox",
    seoDescription: "Calculate tax-exempt and taxable portions of your House Rent Allowance (HRA) under Section 10(13A) using India-specific tax structures.",
    keywords: ["hra calculator", "house rent allowance", "hra exemption", "hra tax saving", "section 10 13a"],
    inputs: [
      { id: "basicSalary", label: "Monthly Basic Salary (₹)", type: "number", defaultValue: 50000, min: 5000, max: 1000000, step: 1000, isCurrency: true },
      { id: "dearnessAllowance", label: "Monthly Dearness Allowance (DA) (₹)", type: "number", defaultValue: 0, min: 0, max: 1000000, step: 1000, isCurrency: true },
      { id: "hraReceived", label: "Monthly HRA Received (₹)", type: "number", defaultValue: 20000, min: 0, max: 1000000, step: 1000, isCurrency: true },
      { id: "actualRentPaid", label: "Monthly Rent Paid (₹)", type: "number", defaultValue: 15000, min: 0, max: 1000000, step: 1000, isCurrency: true },
      { id: "isMetro", label: "Do you reside in a Metro city?", type: "select", defaultValue: "yes", options: [
        { label: "Yes (Delhi, Mumbai, Kolkata, Chennai - 50%)", value: "yes" },
        { label: "No (Non-Metro City - 40%)", value: "no" }
      ]}
    ],
    outputs: [
      { id: "exemptedHra", label: "Exempted HRA (Tax-Free)", type: "currency" },
      { id: "taxableHra", label: "Taxable HRA (Subject to Tax)", type: "currency" }
    ],
    educationalContent: [
      { title: "HRA Tax Exemption Rule", paragraphs: ["Under Section 10(13A) of the Income Tax Act, HRA tax exemption is computed as the minimum of these three conditions:", "1. Actual HRA received from your employer.", "2. Actual rent paid minus 10% of basic salary plus Dearness Allowance (DA).", "3. 50% of basic salary + DA if residing in a metro city, or 40% for non-metro cities."] }
    ],
    faqs: [
      { question: "What counts as a metro city for HRA calculation?", answer: "Only Delhi, Mumbai, Kolkata, and Chennai qualify for the 50% of basic salary exemption rate. All other cities qualify for 40%." }
    ],
    disclaimer: "HRA exemptions are calculated under Old Tax Regime rules. New Tax Regime generally does not support HRA deductions.",
    chartType: "donut",
    scheduleEnabled: false,
    relatedTools: ["income-tax-calculator", "salary-calculator"]
  },
  {
    slug: "epf-calculator",
    name: "EPF Calculator",
    category: "finance",
    customComponent: "UnifiedFinanceCalculator",
    description: "Calculate your Employee Provident Fund (EPF) accumulation and maturity corpus with salary increments.",
    seoTitle: "EPF Calculator — Employee Provident Fund Maturity Checker | ToolBox",
    seoDescription: "Check your Employee Provident Fund (EPF) maturity corpus, total contributions, and monthly interest accumulation over tenure.",
    keywords: ["epf calculator", "pf calculator", "provident fund", "provident fund calculator", "retirement fund"],
    inputs: [
      { id: "monthlySalary", label: "Monthly Basic Salary + DA (₹)", type: "number", defaultValue: 30000, min: 10000, max: 1000000, step: 1000, isCurrency: true },
      { id: "interestRate", label: "EPF Interest Rate (% P.A.)", type: "number", defaultValue: 8.25, min: 5, max: 15, step: 0.05, isPercentage: true },
      { id: "tenure", label: "Tenure (Years)", type: "number", defaultValue: 25, min: 1, max: 40, step: 1, isTenure: true },
      { id: "salaryGrowth", label: "Expected Annual Salary Growth (%)", type: "number", defaultValue: 5, min: 0, max: 20, step: 0.5, isPercentage: true }
    ],
    outputs: [
      { id: "totalAccumulation", label: "Total EPF Corpus Maturity", type: "currency" },
      { id: "employeeShare", label: "Total Employee Contribution", type: "currency" },
      { id: "employerShare", label: "Total Employer Contribution", type: "currency" },
      { id: "totalInterest", label: "Total Interest Earned", type: "currency" }
    ],
    educationalContent: [
      { title: "Provident Fund Contributions", paragraphs: ["Employees contribute 12% of their basic salary + DA directly to EPF. The employer matches with a 12% contribution, out of which 3.67% goes to EPF and 8.33% is allocated to EPS (Pension scheme)."] }
    ],
    faqs: [
      { question: "What is the current EPF interest rate?", answer: "The government determines the EPF interest rate annually. For FY 2024-25, the rate is set at 8.25%." }
    ],
    disclaimer: "EPF calculations assume standard contribution rules. Actual balances vary based on dearness allowance changes and interest adjustments.",
    chartType: "donut",
    scheduleEnabled: true,
    relatedTools: ["retirement-calculator", "nps-calculator", "ppf-calculator"]
  },
  {
    slug: "loan-prepayment-calculator",
    name: "Loan Prepayment Calculator",
    category: "finance",
    customComponent: "UnifiedFinanceCalculator",
    description: "Calculate interest savings and remaining loan tenure when making extra or prepayments on your loan.",
    seoTitle: "Loan Prepayment Calculator — Calculate Interest Savings | ToolBox",
    seoDescription: "Determine how much interest and tenure you save by making extra one-time, monthly, or annual payments on your loan.",
    keywords: ["prepayment", "prepayment calculator", "loan prepayment", "interest savings", "prepay loan"],
    inputs: [
      { id: "loanAmount", label: "Outstanding Loan Principal (₹)", type: "number", defaultValue: 1000000, min: 10000, max: 100000000, step: 10000, isCurrency: true },
      { id: "interestRate", label: "Interest Rate (% P.A.)", type: "number", defaultValue: 8.5, min: 1, max: 30, step: 0.1, isPercentage: true },
      { id: "tenure", label: "Remaining Tenure (Years)", type: "number", defaultValue: 15, min: 1, max: 30, step: 1, isTenure: true },
      { id: "prepaymentAmount", label: "Prepayment / Extra Payment (₹)", type: "number", defaultValue: 100000, min: 0, max: 50000000, step: 5000, isCurrency: true },
      { id: "prepaymentType", label: "Prepayment Type", type: "select", defaultValue: "once", options: [
        { label: "One-Time Prepayment", value: "once" },
        { label: "Monthly Extra Payment", value: "monthly" },
        { label: "Annual Extra Payment", value: "annual" }
      ]},
      { id: "prepaymentMonth", label: "Prepayment Month (for One-Time)", type: "number", defaultValue: 12, min: 1, max: 360, step: 1 }
    ],
    outputs: [
      { id: "interestSaved", label: "Total Interest Saved", type: "currency" },
      { id: "monthlyEmi", label: "Standard Monthly EMI", type: "currency" },
      { id: "totalInterestWithoutPrepayment", label: "Total Interest (No Prepayment)", type: "currency" },
      { id: "totalInterestWithPrepayment", label: "Total Interest (With Prepayment)", type: "currency" },
      { id: "newTenureMonths", label: "New Remaining Tenure (Months)", type: "number" }
    ],
    educationalContent: [
      { title: "How Prepayment Works", paragraphs: ["Making a prepayment reduces your outstanding loan principal balance directly. Since interest is calculated on a reducing balance, a lower principal dramatically reduces your future interest compounding, helping you pay off your debt much faster."] }
    ],
    faqs: [
      { question: "Is there a penalty for prepaying a loan?", answer: "In India, banks generally do not charge foreclosure or prepayment penalties on floating-rate home loans, but fixed-rate loans may attract charges." }
    ],
    disclaimer: "Prepayment savings are estimates. Actual interest computations and tenure reductions depend on bank rest cycles.",
    chartType: "donut",
    scheduleEnabled: false,
    relatedTools: ["emi-calculator", "home-loan-calculator"]
  },
  {
    slug: "home-loan-prepayment-calculator",
    name: "Home Loan Prepayment Calculator",
    category: "finance",
    customComponent: "UnifiedFinanceCalculator",
    description: "Estimate interest savings and mortgage tenure reductions by making early prepayments on your home loan.",
    seoTitle: "Home Loan Prepayment Calculator — Save Home Loan Interest | ToolBox",
    seoDescription: "Calculate total interest savings and remaining loan tenure when making extra prepayments on your home mortgage in India.",
    keywords: ["home loan prepayment", "mortgage prepayment", "prepay home loan", "interest savings"],
    inputs: [
      { id: "loanAmount", label: "Outstanding Home Loan Principal (₹)", type: "number", defaultValue: 3000000, min: 50000, max: 200000000, step: 50000, isCurrency: true },
      { id: "interestRate", label: "Interest Rate (% P.A.)", type: "number", defaultValue: 8.5, min: 1, max: 30, step: 0.1, isPercentage: true },
      { id: "tenure", label: "Remaining Tenure (Years)", type: "number", defaultValue: 20, min: 1, max: 30, step: 1, isTenure: true },
      { id: "prepaymentAmount", label: "Prepayment / Extra Payment (₹)", type: "number", defaultValue: 300000, min: 0, max: 100000000, step: 10000, isCurrency: true },
      { id: "prepaymentType", label: "Prepayment Type", type: "select", defaultValue: "once", options: [
        { label: "One-Time Prepayment", value: "once" },
        { label: "Monthly Extra Payment", value: "monthly" },
        { label: "Annual Extra Payment", value: "annual" }
      ]},
      { id: "prepaymentMonth", label: "Prepayment Month (for One-Time)", type: "number", defaultValue: 12, min: 1, max: 360, step: 1 }
    ],
    outputs: [
      { id: "interestSaved", label: "Total Interest Saved", type: "currency" },
      { id: "monthlyEmi", label: "Standard Monthly EMI", type: "currency" },
      { id: "totalInterestWithoutPrepayment", label: "Total Interest (No Prepayment)", type: "currency" },
      { id: "totalInterestWithPrepayment", label: "Total Interest (With Prepayment)", type: "currency" },
      { id: "newTenureMonths", label: "New Remaining Tenure (Months)", type: "number" }
    ],
    educationalContent: [
      { title: "Home Loan Prepayment Benefits", paragraphs: ["Because home loans have long tenures (e.g. 20-30 years), the interest component constitutes a huge part of the overall repayment. Prepaying even small amounts during the initial years will yield massive long-term interest savings."] }
    ],
    faqs: [
      { question: "Should I pay off my home loan early?", answer: "Prepaying saves interest cost, but you should balance it against potential tax benefits under Section 24(b) and Section 80C of the Income Tax Act." }
    ],
    disclaimer: "Prepayment savings are estimates. Consult your lending branch to align repayment schedules.",
    chartType: "donut",
    scheduleEnabled: false,
    relatedTools: ["loan-prepayment-calculator", "home-loan-calculator"]
  }
];

export default financeDefinitions;
