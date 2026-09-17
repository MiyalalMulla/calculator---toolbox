import { allTools } from '../registry/index.js';

export const getDropdownData = (categoryId) => {
  // Combine pdf and image categories under the unified "tools" navbar section
  const filterCat = categoryId === 'tools' ? ['pdf', 'image'] : [categoryId];
  const categoryTools = allTools.filter(t => filterCat.includes(t.category));

  const mapping = {
    calculators: {
      popular: ["percentage-calculator", "age-calculator", "bmi-calculator", "date-calculator", "time-calculator", "gpa-calculator"],
      additional: ["average-calculator", "ratio-calculator", "fraction-calculator", "discount-calculator", "random-number-generator", "scientific-calculator"]
    },
    finance: {
      popular: ["emi-calculator", "sip-calculator", "loan-calculator", "home-loan-calculator", "car-loan-calculator", "fd-calculator", "simple-interest-calculator", "salary-calculator", "gst-calculator", "income-tax-calculator"],
      additional: ["rd-calculator", "ppf-calculator", "nps-calculator", "gratuity-calculator", "roi-calculator", "mortgage-calculator", "ltv-calculator", "bike-loan-calculator"]
    },
    fitness: {
      popular: ["bmi-calculator", "calorie-calculator", "bmr-calculator", "tdee-calculator", "ideal-weight-calculator", "body-fat-calculator", "macro-calculator", "protein-intake-calculator", "water-intake-calculator", "healthy-weight-calculator"],
      additional: ["army-body-fat-calculator", "lean-body-mass-calculator", "pace-calculator", "running-calorie-calculator", "weight-loss-calculator", "weight-gain-calculator", "pregnancy-weight-gain-calculator"]
    },
    converters: {
      popular: ["kg-to-lbs", "cm-to-inches", "celsius-to-fahrenheit", "km-to-miles", "liters-to-gallons", "hours-to-minutes"],
      additional: ["length-converter", "weight-converter", "temperature-converter", "area-converter", "volume-converter", "speed-converter", "time-converter", "data-converter", "currency-converter"]
    },
    construction: {
      popular: ["concrete-calculator", "brick-calculator", "cement-calculator", "sand-calculator", "paint-calculator", "tile-calculator"],
      additional: ["flooring-calculator", "roofing-calculator", "gravel-calculator", "mulch-calculator", "deck-calculator", "construction-cost-calculator", "wallpaper-calculator", "soil-calculator"]
    },
    games: {
      popular: ["math-game", "multiplication-game", "typing-game"],
      additional: []
    },
    tools: {
      popular: ["pdf-compress", "image-resizer", "image-compressor", "pdf-merge", "pdf-split"],
      additional: ["pdf-to-jpg", "jpg-to-pdf", "pdf-rotate", "image-cropper", "jpg-to-png", "png-to-jpg"]
    }
  };

  const catMap = mapping[categoryId];
  if (!catMap) return { popular: [], additional: [] };

  const resolveTool = (slug) => {
    // Search within current category tools first
    let tool = categoryTools.find(t => t.slug === slug);
    
    // Fallback: search general tools registry
    if (!tool) {
      tool = allTools.find(t => t.slug === slug);
    }

    if (tool) {
      // Settle correct dynamic path names
      const path = tool.category === 'fitness'
        ? `/fitness/${tool.slug}`
        : `/${tool.slug}`;

      // Set clean display name & truncated description
      let desc = tool.description || "";
      if (desc.includes('.')) {
        desc = desc.split('.')[0] + '.';
      }
      if (desc.length > 55) {
        desc = desc.substring(0, 52) + '...';
      }

      return {
        name: tool.name,
        path: path,
        desc: desc
      };
    }
    return null;
  };

  const popular = catMap.popular.map(resolveTool).filter(Boolean);
  const additional = catMap.additional.map(resolveTool).filter(Boolean);

  // If additional is empty, populate with all category tools not in popular list
  if (additional.length === 0) {
    categoryTools.forEach(t => {
      const isPopular = catMap.popular.includes(t.slug);
      if (!isPopular) {
        const path = t.category === 'fitness' ? `/fitness/${t.slug}` : `/${t.slug}`;
        let desc = t.description || "";
        if (desc.includes('.')) {
          desc = desc.split('.')[0] + '.';
        }
        additional.push({
          name: t.name,
          path: path,
          desc: desc
        });
      }
    });
  }

  return { popular, additional };
};

export const navigationCategories = [
  { id: 'calculators', label: 'Calculators', path: '/calculators' },
  { id: 'finance', label: 'Finance', path: '/finance' },
  { id: 'fitness', label: 'Fitness', path: '/fitness' },
  { id: 'converters', label: 'Converters', path: '/converters' },
  { id: 'construction', label: 'Construction', path: '/construction' },
  { id: 'games', label: 'Games', path: '/games' },
  { id: 'tools', label: 'Tools', path: '/tools' }
];
