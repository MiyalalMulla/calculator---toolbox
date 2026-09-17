export default {
  title: "Goods & Services Tax (GST) Reference Guide",
  disclaimer: "GST rates and rules are governed by the GST Council of India. Calculations represent general estimates.",
  lastUpdated: "August 2026",
  sections: [
    {
      type: "intro",
      title: "What is Goods & Services Tax (GST)?",
      content: "Goods & Services Tax (GST) is an indirect tax levied on the supply of goods and services. It replaced multiple indirect taxes in India, simplifying the tax regime into a single multi-stage, destination-based tax."
    },
    {
      type: "formula",
      title: "GST Inclusion & Exclusion Formulas",
      formula: "To Add GST: GST Amount = (Original Price * GST%) / 100\nTo Remove GST: GST Amount = Price - [Price * (100 / (100 + GST%))]",
      variables: [
        "Original Price: Base price of the product/service before taxes.",
        "GST%: Tax rate slab (standard rates: 5%, 12%, 18%, 28%).",
        "Price: Final retail price inclusive of GST."
      ]
    },
    {
      type: "example",
      title: "Worked GST Example (₹10,000 Inclusive of 18% GST)",
      inputs: { "Total Price (Inclusive)": "₹10,000", "GST Rate": "18%" },
      steps: [
        "Calculate base price: 10,000 * (100 / 118) = 10,000 * 0.847457 = ₹8,475.",
        "Calculate tax amount: 10,000 - 8,475 = ₹1,525.",
        "Split taxes: CGST (9%) = ₹762.50, SGST (9%) = ₹762.50."
      ],
      result: "Base Ex-Tax Price = ₹8,475. Total GST Tax = ₹1,525. CGST = ₹762.50. SGST = ₹762.50."
    },
    {
      type: "text",
      title: "CGST, SGST & IGST Splits",
      paragraphs: [
        "1. CGST (Central GST) & SGST (State GST): Charged on intra-state supplies. The collected tax is shared equally (50-50 split) between the central and state governments.",
        "2. IGST (Integrated GST): Charged on inter-state supplies. The tax is collected by the central government and distributed to the destination consumer state."
      ]
    },
    {
      type: "sources",
      title: "Official GST Council",
      items: [
        { name: "Central Board of Indirect Taxes and Customs (CBIC) Portal", url: "https://www.cbic.gov.in" }
      ]
    }
  ]
};
