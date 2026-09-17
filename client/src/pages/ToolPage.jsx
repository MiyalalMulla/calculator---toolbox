import React, { lazy, Suspense, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronRight, HelpCircle, BookOpen, AlertCircle, Landmark } from 'lucide-react';
import { allTools, categoriesMeta } from '../registry/index.js';
import NotFound from './NotFound.jsx';
import SchemaMarkup from '../components/seo/SchemaMarkup.jsx';
import AdSlot from '../components/ads/AdSlot.jsx';
import AffiliateBlock from '../components/ads/AffiliateBlock.jsx';
import FinanceAffiliateSection from '../components/finance/FinanceAffiliateSection.jsx';
import CalculatorEducationalContent from '../components/calculator/CalculatorEducationalContent.jsx';

// Import Generic Engines UI
import DynamicCalculator from '../components/calculator/DynamicCalculator.jsx';
import DynamicConverter from '../components/converter/DynamicConverter.jsx';

// Specialized Custom Components Lazy Loading Mapping
const customComponents = {
  // Calculators
  ScientificCalculator: lazy(() => import('../calculators/ScientificCalculator.jsx')),
  EMICalculator: lazy(() => import('../components/tools/finance/EMICalculator.jsx')),
  UnifiedFinanceCalculator: lazy(() => import('../calculators/finance/UnifiedFinanceCalculator.jsx')),
  UnifiedFitnessCalculator: lazy(() => import('../calculators/fitness/UnifiedFitnessCalculator.jsx')),
  
  // Student
  GPACalculator: lazy(() => import('../components/tools/student/GPACalculator.jsx')),
  PomodoroTimer: lazy(() => import('../components/tools/student/PomodoroTimer.jsx')),
  StudyTimer: lazy(() => import('../components/tools/student/StudyTimer.jsx')),
  MathTools: lazy(() => import('../components/tools/student/MathTools.jsx')),
  
  // PDF Tools
  PDFMerge: lazy(() => import('../components/tools/pdf/PDFMerge.jsx')),
  PDFSplit: lazy(() => import('../components/tools/pdf/PDFSplit.jsx')),
  PDFCompress: lazy(() => import('../components/tools/pdf/PDFCompress.jsx')),
  PDFToJPG: lazy(() => import('../components/tools/pdf/PDFToJPG.jsx')),
  JPGToPDF: lazy(() => import('../components/tools/pdf/JPGToPDF.jsx')),
  PDFRotate: lazy(() => import('../components/tools/pdf/PDFRotate.jsx')),

  // Image Tools
  ImageCompressor: lazy(() => import('../components/tools/image/ImageCompressor.jsx')),
  ImageResizer: lazy(() => import('../components/tools/image/ImageResizer.jsx')),
  ImageCropper: lazy(() => import('../components/tools/image/ImageCropper.jsx')),
  JPGToPNG: lazy(() => import('../components/tools/image/JPGToPNG.jsx')),
  PNGToJPG: lazy(() => import('../components/tools/image/PNGToJPG.jsx')),

  // Games
  MathGame: lazy(() => import('../components/tools/games/MathGame.jsx')),
  MultiplicationGame: lazy(() => import('../components/tools/games/MultiplicationGame.jsx')),
  TypingGame: lazy(() => import('../components/tools/games/TypingGame.jsx'))
};

const getToolEmoji = (tool) => {
  const categoryEmojis = {
    finance: '💰',
    fitness: '💪',
    calculators: '🧮',
    converters: '🔄',
    construction: '🏗️',
    student: '🎓',
    pdf: '📄',
    image: '🖼️',
    games: '🎮'
  };

  const slugEmojis = {
    'emi-calculator': '🗓️',
    'loan-calculator': '💵',
    'home-loan-calculator': '🏠',
    'car-loan-calculator': '🚗',
    'bike-loan-calculator': '🏍️',
    'personal-loan-calculator': '👤',
    'loan-comparison-calculator': '⚖️',
    'loan-eligibility-calculator': '✅',
    'sip-calculator': '📈',
    'lumpsum-calculator': '🪙',
    'fd-calculator': '🏦',
    'rd-calculator': '🐷',
    'simple-interest-calculator': '📊',
    'compound-interest-calculator': '📈',
    'gst-calculator': '🏷️',
    'income-tax-calculator': '💼',
    'hra-calculator': '🏡',
    'epf-calculator': '💼',
    'retirement-calculator': '🌅',
    'gratuity-calculator': '🎖️',
    'salary-calculator': '💸',
    'percentage-calculator': '％',
    'age-calculator': '🎂',
    'bmi-calculator': '⚖️',
    'scientific-calculator': '🧪',
    'gpa-calculator': '📝',
    'date-calculator': '📅',
    'time-calculator': '⏱️'
  };

  return slugEmojis[tool.slug] || categoryEmojis[tool.category] || '🔧';
};

export function ToolPage() {
  const { slug } = useParams();
  
  // Look up tool metadata from registry
  const tool = allTools.find(t => t.slug === slug);

  // Scroll to top on load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!tool) {
    return <NotFound />;
  }

  const categoryMeta = categoriesMeta[tool.category] || { name: tool.category, path: `/${tool.category}` };
  const catSlug = tool.category === 'pdf' ? '/pdf-tools' : tool.category === 'image' ? '/image-tools' : `/${tool.category}`;

  // Structured schemas
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": window.location.origin
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": categoryMeta.name,
        "item": `${window.location.origin}${catSlug}`
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": tool.name,
        "item": window.location.href
      }
    ]
  };

  const appSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": tool.name,
    "description": tool.description,
    "url": window.location.href,
    "applicationCategory": "BusinessApplication",
    "operatingSystem": "All"
  };

  // Find related tools (limit 5)
  const relatedTools = allTools
    .filter(t => t.category === tool.category && t.slug !== tool.slug)
    .slice(0, 5);

  const renderToolComponent = () => {
    // If tool defines a custom React component, load it lazily
    if (tool.customComponent) {
      const CustomComp = customComponents[tool.customComponent];
      if (CustomComp) {
        return (
          <Suspense fallback={
            <div className="p-12 text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-500 mx-auto"></div>
              <p className="text-xs text-slate-400 mt-2">Loading tool components...</p>
            </div>
          }>
            <CustomComp tool={tool} />
          </Suspense>
        );
      }
    }

    // Default: Check tool type to render generic calculator or converter
    if (tool.fromUnit && tool.toUnit) {
      return <DynamicConverter tool={tool} />;
    }

    return <DynamicCalculator tool={tool} />;
  };

  return (
    <div class={(tool.category === 'finance' || tool.category === 'fitness') ? "max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8" : "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8"}>
      
      {/* Dynamic SEO JSON-LD Schemas */}
      <SchemaMarkup schema={[breadcrumbSchema, appSchema]} />

      {/* Breadcrumbs */}
      <nav className="flex items-center gap-1.5 text-xs font-semibold text-slate-400">
        <Link to="/" className="hover:text-brand-500 transition-colors">Home</Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link to={catSlug} className="hover:text-brand-500 transition-colors">{categoryMeta.name}</Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="text-slate-600 font-bold">{tool.name}</span>
      </nav>

      {/* Title Header */}
      <div className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 leading-tight">
          {tool.name}
        </h1>
        <p className="text-sm text-slate-500 leading-relaxed max-w-3xl">
          {tool.description}
        </p>
      </div>

      {(tool.category === 'finance' || tool.category === 'fitness') ? (
        /* Full-Width Layout for Finance & Fitness Calculators */
        <div className="w-full space-y-8">
          {renderToolComponent()}

          {/* Dynamic Affiliate Section (disabled by default) */}
          <FinanceAffiliateSection tool={tool} />

          {/* Ad Slot #1 */}
          <AdSlot type="horizontal" />

          {/* Educational Content Section */}
          <CalculatorEducationalContent tool={tool} />

          {/* FAQ Accordion */}
          {tool.faqs && tool.faqs.length > 0 && (
            <div className="bg-white border border-slate-100 rounded-section shadow-premium p-6 sm:p-8 space-y-4">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-2">
                <HelpCircle className="h-5 w-5 text-brand-500" /> Frequently Asked Questions
              </h2>
              <div className="space-y-4">
                {tool.faqs.map((faq, idx) => (
                  <div key={idx} className="space-y-1">
                    <h3 className="font-bold text-slate-800 text-xs">{faq.question}</h3>
                    <p className="text-xs text-slate-500 leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Related Tools Card */}
          {relatedTools.length > 0 && (
            <div className="bg-white border border-slate-100 rounded-card shadow-premium p-5 space-y-4">
              <h3 className="font-bold text-slate-800 text-sm border-b border-slate-100 pb-2">Related Tools</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                {relatedTools.map(t => {
                  const toolLink = t.category === 'fitness' ? `/fitness/${t.slug}` : `/${t.slug}`;
                  return (
                    <Link
                      key={t.slug}
                      to={toolLink}
                      className="block p-3 rounded-card border border-slate-50 hover:border-slate-100 hover:bg-slate-50/50 transition-all text-xs font-semibold text-slate-700 hover:text-brand-600 truncate text-center"
                    >
                      {getToolEmoji(t)} {t.name}
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Standard 2-Column Layout for Other Tools (PDF, Image, Conversions, etc.) */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-8">
            
            {/* Main Interface Box */}
            <div className="bg-white border border-slate-100 rounded-section shadow-premium p-6 sm:p-8">
              {renderToolComponent()}
            </div>

            {/* Ad Slot #1 */}
            <AdSlot type="horizontal" />

            {/* Educational Content Section */}
            <CalculatorEducationalContent tool={tool} />

            {/* Context-aware Affiliate blocks */}
            <AffiliateBlock category={tool.category} toolId={tool.id} />

            {/* FAQ Accordion */}
            {tool.faqs && tool.faqs.length > 0 && (
              <div className="bg-white border border-slate-100 rounded-section shadow-premium p-6 sm:p-8 space-y-4">
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2 border-b border-slate-50 pb-2">
                  <HelpCircle className="h-5 w-5 text-brand-500" /> Frequently Asked Questions
                </h2>
                <div className="space-y-4">
                  {tool.faqs.map((faq, idx) => (
                    <div key={idx} className="space-y-1">
                      <h3 className="font-bold text-slate-800 text-xs">{faq.question}</h3>
                      <p className="text-xs text-slate-500 leading-relaxed">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

          {/* Sidebar content (Related Tools & Vertical Ad Space) */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Related Tools Card */}
            <div className="bg-white border border-slate-100 rounded-card shadow-premium p-5 space-y-4">
              <h3 className="font-bold text-slate-800 text-sm border-b border-slate-50 pb-2">Related Tools</h3>
              {relatedTools.length > 0 ? (
                <div className="space-y-2">
                  {relatedTools.map(t => (
                    <Link
                      key={t.slug}
                      to={`/${t.slug}`}
                      className="block p-3 rounded-card border border-slate-50 hover:border-slate-100 hover:bg-slate-50/50 transition-all text-xs font-semibold text-slate-700 hover:text-brand-600 truncate"
                    >
                      {getToolEmoji(t)} {t.name}
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-slate-400">No related tools found in this section.</p>
              )}
            </div>

            {/* CLS-safe Sidebar Ad Slot */}
            <AdSlot type="vertical" className="hidden lg:flex" />

          </div>
        </div>
      )}

      {/* Bottom Ad banner */}
      <AdSlot type="horizontal" />

    </div>
  );
}

export default ToolPage;
