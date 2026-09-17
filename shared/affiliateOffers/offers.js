export const affiliateOffers = {
  finance: [
    {
      id: "fin_partner_refi",
      title: "Lowest Balance Transfer Rates",
      description: "Tired of high EMIs? Switch your loan to leading public sector banks and save up to ₹3,500/month in interest payouts.",
      url: "https://example.com/partners/refinance",
      cta: "Refinance Now"
    },
    {
      id: "fin_partner_credit",
      title: "Premium Cashback Credit Card",
      description: "Get 5% unlimited cashback on utility bills, groceries, and dining. Pre-approved for ToolBox users with zero joining fees.",
      url: "https://example.com/partners/creditcard",
      cta: "Apply Free"
    }
  ],
  fitness: [
    {
      id: "fit_partner_nutrition",
      title: "Personalized Weight Loss Diet",
      description: "Scale your fitness goals with certified Indian dietitians. Custom plans matched specifically to your BMI calculations.",
      url: "https://example.com/partners/dietplan",
      cta: "Get Customized Plan"
    },
    {
      id: "fit_partner_gear",
      title: "Premium Exercise Accessories",
      description: "Flat 15% discount on home workout equipment, resistance bands, and fitness trackers. Use code FITBOX15.",
      url: "https://example.com/partners/fitnessgear",
      cta: "Claim Discount"
    }
  ],
  calculators: [
    {
      id: "calc_partner_learning",
      title: "Online Coding Bootcamps",
      description: "Master full-stack JavaScript development. Interactive project-based modules with direct 1-on-1 industry mentorship.",
      url: "https://example.com/partners/bootcamp",
      cta: "Explore Courses"
    }
  ]
};

export const getOffersByCategory = (category) => {
  return affiliateOffers[category] || [];
};

export default { affiliateOffers, getOffersByCategory };
