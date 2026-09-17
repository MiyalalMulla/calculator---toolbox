export default {
  title: "Income Tax Slabs & Regime Reference Guide",
  disclaimer: "Tax slabs, exemptions, and rebates are governed by the Income Tax Department, Government of India. Slabs below reflect the New Tax Regime rules.",
  lastUpdated: "August 2026",
  sections: [
    {
      type: "intro",
      title: "New Tax Regime vs. Old Tax Regime",
      content: "India offers two income tax regimes. The Old Tax Regime allows claiming tax deductions (under Sections 80C, 80D, HRA, etc.) but has higher slab rates. The New Tax Regime (default) has lower slab rates and a higher rebate limit, but eliminates most deductions except standard deductions."
    },
    {
      type: "table",
      title: "New Tax Regime Slabs (FY 2025-26 / AY 2026-27)",
      headers: ["Income Range", "Tax Rate", "Rebate Applicability"],
      rows: [
        ["Up to ₹4,00,000", "0% (Nil)", "No tax due"],
        ["₹4,00,001 – ₹8,00,000", "5%", "Eligible for Section 87A rebate"],
        ["₹8,00,001 – ₹12,00,000", "10%", "Rebate eliminates tax up to ₹12 Lakhs net"],
        ["₹12,00,001 – ₹16,00,000", "15%", "Tax payable"],
        ["₹16,00,001 – ₹20,00,000", "20%", "Tax payable"],
        ["Above ₹20,00,000", "30%", "Tax payable"]
      ]
    },
    {
      type: "text",
      title: "Standard Deduction & Surcharge",
      paragraphs: [
        "1. Standard Deduction: Salaried individuals are entitled to a flat deduction of ₹75,000 from their gross taxable income under the New Tax Regime (raised from ₹50,000).",
        "2. Health & Education Cess: A mandatory 4% cess is added to the computed tax liability across all regimes.",
        "3. Section 87A Rebate: Under the New Tax Regime, individuals with taxable incomes up to ₹12,00,000 pay zero net tax due to rebates."
      ]
    },
    {
      type: "sources",
      title: "Official Government Portals",
      items: [
        { name: "Income Tax Department of India Portal", url: "https://www.incometax.gov.in" }
      ]
    }
  ]
};
