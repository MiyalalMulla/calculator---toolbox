export default {
  title: "National Pension System (NPS) Reference Guide",
  disclaimer: "NPS is a market-linked pension scheme. Projections are estimates of potential retirement corpora and annuity rates based on selected allocation assumptions.",
  lastUpdated: "August 2026",
  sections: [
    {
      type: "intro",
      title: "What is the National Pension System (NPS)?",
      content: "The National Pension System (NPS) is a voluntary, long-term retirement savings scheme designed to enable systematic savings during working years. It is regulated by the Pension Fund Regulatory and Development Authority (PFRDA) in India."
    },
    {
      type: "text",
      title: "Maturity Withdrawal & Mandatory Annuity Rules",
      paragraphs: [
        "Upon reaching age 60, NPS subscribers are subject to mandatory allocation rules:",
        "1. Lump-Sum Withdrawal: Up to 60% of the accumulated corpus can be withdrawn tax-free as a lump sum.",
        "2. Mandatory Annuity: A minimum of 40% of the corpus must be used to purchase a monthly annuity scheme from an IRDAI-registered insurance partner, which provides a regular lifetime pension."
      ]
    },
    {
      type: "example",
      title: "Worked NPS Example",
      inputs: { "Monthly Contribution": "₹10,000", "Expected Growth": "10% p.a.", "Subscriber Age": "30 Years", "Retirement Age": "60 Years" },
      steps: [
        "Investment tenure: 30 Years (360 months).",
        "Total contributed principal: ₹36,00,000.",
        "Accumulated corpus at age 60: ₹2,27,93,253 (assuming 10% returns).",
        "Mandatory 40% Annuity: ₹91,17,301. Tax-free 60% Lump Sum: ₹1,36,75,952."
      ],
      result: "Total Corpus = ₹2.28 Crores. Lump-sum cash out = ₹1.37 Crores. Annuity pension value = ₹91.17 Lakhs."
    },
    {
      type: "sources",
      title: "Regulatory Authorities",
      items: [
        { name: "Pension Fund Regulatory and Development Authority (PFRDA) Portal", url: "https://www.pfrda.org.in" }
      ]
    }
  ]
};
