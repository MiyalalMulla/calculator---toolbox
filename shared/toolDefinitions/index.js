import { generalCalculators } from './calculators.js';
import { financeCalculators } from './finance.js';
import { unitConverters } from './converters.js';
import { constructionTools } from './construction.js';
import { studentTools } from './student.js';
import { pdfTools } from './pdf.js';
import { imageTools } from './image.js';
import { gameTools } from './games.js';
import { fitnessCalculators } from './fitness.js';
import { getCalculatorContent } from '../calculatorContent/index.js';

const enrichTools = (tools) => {
  return tools.map(tool => {
    const richContent = getCalculatorContent(tool.slug);
    if (richContent) {
      return {
        ...tool,
        educationalContent: richContent.sections || tool.educationalContent,
        disclaimer: richContent.disclaimer || tool.disclaimer,
        lastUpdated: richContent.lastUpdated || tool.lastUpdated
      };
    }
    return tool;
  });
};

const enrichedGeneral = enrichTools(generalCalculators);
const enrichedFinance = enrichTools(financeCalculators);
const enrichedFitness = enrichTools(fitnessCalculators);
const enrichedConverters = enrichTools(unitConverters);
const enrichedConstruction = enrichTools(constructionTools);
const enrichedStudent = enrichTools(studentTools);
const enrichedPdf = enrichTools(pdfTools);
const enrichedImage = enrichTools(imageTools);
const enrichedGames = enrichTools(gameTools);

export const allTools = [
  ...enrichedGeneral,
  ...enrichedFinance,
  ...enrichedConverters,
  ...enrichedConstruction,
  ...enrichedStudent,
  ...enrichedPdf,
  ...enrichedImage,
  ...enrichedGames,
  ...enrichedFitness
];

export const toolsByCategory = {
  calculators: enrichedGeneral,
  finance: enrichedFinance,
  converters: enrichedConverters,
  construction: enrichedConstruction,
  student: enrichedStudent,
  pdf: enrichedPdf,
  image: enrichedImage,
  games: enrichedGames,
  fitness: enrichedFitness
};

export const categoriesMeta = {
  calculators: {
    name: "Calculators",
    title: "General Calculators",
    slug: "calculators",
    description: "Calculate everyday math problems, dates, age, and health indexes easily.",
    seoTitle: "Free Online Calculators — Math, Date, Age & Health | ToolBox",
    seoDescription: "Browse our collection of free online calculators. Get instant answers for percentage, age, body mass index, date, and math calculations."
  },
  finance: {
    name: "Finance",
    title: "Financial Calculators",
    slug: "finance",
    description: "Calculate loan EMIs, interest compounds, SIP yields, taxes, and inflation.",
    seoTitle: "Financial Calculators — Loans, Investments, GST & Interest | ToolBox",
    seoDescription: "Make smart financial decisions. Calculate loan EMIs, mutual fund SIP yields, compound interest, FD maturity, and taxes online."
  },
  converters: {
    name: "Converters",
    title: "Unit Converters",
    slug: "converters",
    description: "Convert units of weight, length, temperature, volume, data size, and time.",
    seoTitle: "Online Unit Converters — Weight, Length, Volume & Data | ToolBox",
    seoDescription: "Convert metric and imperial units instantly. Fast conversion utilities for KG to LBS, CM to Inches, temperatures, and storage byte volumes."
  },
  construction: {
    name: "Construction",
    title: "Construction Tools",
    slug: "construction",
    description: "Estimate materials like paint, tiles, flooring, roofing, gravel, and concrete.",
    seoTitle: "Construction Calculators — Paint, Tile, Concrete & Roofing | ToolBox",
    seoDescription: "Plan your home DIY or construction projects. Calculate volumes and counts for concrete slabs, wall paint, flooring tiles, and gravel."
  },
  student: {
    name: "Student",
    title: "Student Tools",
    slug: "student",
    description: "Calculate semester GPAs, grade requirements, set study timers, and Pomodoros.",
    seoTitle: "Student Tools — GPA, Grades & Study Timers | ToolBox",
    seoDescription: "Boost your studying efficiency. Calculate semester GPAs, test score targets, and use our interactive Pomodoro focus timers."
  },
  pdf: {
    name: "PDF Tools",
    title: "PDF Utilities",
    slug: "pdf-tools",
    description: "Merge, split, compress, and rotate PDF pages securely in your browser.",
    seoTitle: "PDF Utilities — Merge, Split & Compress PDF Offline | ToolBox",
    seoDescription: "Edit and convert PDF files in your browser. Process files locally with 100% security. No files are uploaded to any server."
  },
  image: {
    name: "Image Tools",
    title: "Image Processors",
    slug: "image-tools",
    description: "Compress, resize, crop, and convert image file extensions client-side.",
    seoTitle: "Image Processing Tools — Compress, Resize & Crop | ToolBox",
    seoDescription: "Edit and convert photos online. Crop avatars, resize dimensions, and compress files into JPEG/PNG formats inside your browser."
  },
  games: {
    name: "Games",
    title: "Educational Games",
    slug: "games",
    description: "Play lightweight typing speed, mental math, and multiplication training games.",
    seoTitle: "Educational Games — Mental Math & Typing Speed Test | ToolBox",
    seoDescription: "Learn while playing. Challenge your fingers on our typing test, or solve speed arithmetic problems in our math games."
  },
  fitness: {
    name: "Fitness",
    title: "Fitness Calculators",
    slug: "fitness",
    description: "Calculate BMI, BMR, TDEE, macros, body fat, ideal weights, and daily water needs easily.",
    seoTitle: "Fitness & Health Calculators — BMI, Calories, BMR & Hydration | ToolBox",
    seoDescription: "Track and optimize your health metrics. Calculate your Body Mass Index (BMI), daily calorie needs, BMR, macros, and body fat percentages online."
  }
};
