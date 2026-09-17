import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Shield, CheckCircle, AlertTriangle, Info, FileText } from 'lucide-react';

export function LegalPage({ type }) {
  
  const renderContent = () => {
    switch (type) {
      case 'about':
        return (
          <div class="space-y-6">
            <h1 class="text-3xl font-bold text-slate-900 flex items-center gap-2">
              <Info class="h-8 w-8 text-brand-500" /> About ToolBox
            </h1>
            <p class="text-sm text-slate-600 leading-relaxed">
              Welcome to <strong>ToolBox</strong>, your comprehensive digital utility belt. We host a massive registry of over 80+ online calculators, unit converters, structural calculators, timers, and specialized files editor tools designed for quick, day-to-day calculations.
            </p>
            <h2 class="text-xl font-bold text-slate-800 pt-4">Our Core Philosophy</h2>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div class="bg-slate-50 p-5 rounded-card border border-slate-100 space-y-2">
                <h3 class="font-bold text-slate-800 text-sm">Privacy-First Coding</h3>
                <p class="text-xs text-slate-500 leading-relaxed">We believe in security. Your documents and values never leave your device. All converters, calculators, PDF operations, and image processing run client-side in browser memory.</p>
              </div>
              <div class="bg-slate-50 p-5 rounded-card border border-slate-100 space-y-2">
                <h3 class="font-bold text-slate-800 text-sm">Speed & Simplicity</h3>
                <p class="text-xs text-slate-500 leading-relaxed">By avoiding backend API roundtrips for calculations and minimizing heavy assets loading, our pages load instantly. No accounts, no paywalls, just instant answers.</p>
              </div>
            </div>
            <p class="text-sm text-slate-600 leading-relaxed">
              ToolBox is built for the web. We optimize our Core Web Vitals to guarantee the smallest client bundles and cleanest Cumulative Layout Shifts (CLS) for a smooth user experience.
            </p>
          </div>
        );

      case 'contact':
        return (
          <div class="space-y-6">
            <h1 class="text-3xl font-bold text-slate-900 flex items-center gap-2">
              <Mail class="h-8 w-8 text-brand-500" /> Contact ToolBox
            </h1>
            <p class="text-sm text-slate-600 leading-relaxed">
              Have feedback, bug reports, or feature requests? We would love to hear from you. Since we prioritize privacy and do not run complex database storage for users, we do not require account sign-ups to reach out.
            </p>
            
            <div class="bg-slate-50 p-6 rounded-card border border-slate-100 max-w-md space-y-4">
              <h2 class="font-bold text-slate-800 text-base">Send Us an Email</h2>
              <p class="text-xs text-slate-500 leading-relaxed">
                Click the button below to compose a direct email. We typically respond within 24-48 hours.
              </p>
              <a
                href="mailto:contact@toolbox.com?subject=ToolBox%20Feedback"
                class="btn-primary w-fit mt-2"
              >
                <Mail class="h-4.5 w-4.5" /> Email contact@toolbox.com
              </a>
            </div>

            <div class="text-xs text-slate-400 max-w-lg leading-relaxed pt-4 border-t border-slate-100">
              Note: To protect your data, please do not attach sensitive personal credentials, bank details, or passwords to your email. ToolBox representatives will never ask you for passwords or credit card numbers.
            </div>
          </div>
        );

      case 'privacy-policy':
        return (
          <div class="space-y-6">
            <h1 class="text-3xl font-bold text-slate-900 flex items-center gap-2">
              <Shield class="h-8 w-8 text-brand-500" /> Privacy Policy
            </h1>
            <p class="text-xs text-slate-400">Last updated: August 18, 2026</p>
            
            <h2 class="text-lg font-bold text-slate-800 mt-6">1. Local Processing Commitment</h2>
            <p class="text-sm text-slate-600 leading-relaxed">
              Our core calculators, unit converters, PDF editors (Merge, Split, Rotate), and image compressors operate entirely client-side using JavaScript. Files you select in the browser memory are processed locally inside your computer RAM and are <strong>never uploaded to our servers</strong>.
            </p>

            <h2 class="text-lg font-bold text-slate-800 mt-6">2. Cookies and Advertisements</h2>
            <p class="text-sm text-slate-600 leading-relaxed">
              When Google AdSense is enabled, third-party vendors, including Google, use cookies to serve ads based on your prior visits to this website or other sites. Google's use of advertising cookies enables it and its partners to serve ads to you based on your visit. You may opt out of personalized advertising by visiting Ad Settings or your browser preferences.
            </p>

            <h2 class="text-lg font-bold text-slate-800 mt-6">3. Local Storage</h2>
            <p class="text-sm text-slate-600 leading-relaxed">
              We use standard browser localStorage to hold your non-sensitive configurations (like recent search queries or local unit preferences). We do not store, compile, or transmit any numeric inputs (such as salaries, loan values, or tax parameters) entered inside calculators.
            </p>

            <h2 class="text-lg font-bold text-slate-800 mt-6">4. Contacting Us</h2>
            <p class="text-sm text-slate-600 leading-relaxed">
              If you email us at our contact address, we collect only your email address and message contents to respond. We do not sell, rent, or distribute this address.
            </p>
          </div>
        );

      case 'terms':
        return (
          <div class="space-y-6">
            <h1 class="text-3xl font-bold text-slate-900 flex items-center gap-2">
              <CheckCircle class="h-8 w-8 text-brand-500" /> Terms of Service
            </h1>
            <p class="text-xs text-slate-400">Last updated: August 18, 2026</p>

            <h2 class="text-lg font-bold text-slate-800">1. Acceptance of Terms</h2>
            <p class="text-sm text-slate-600 leading-relaxed">
              By accessing ToolBox, you agree to comply with and be bound by these terms. If you do not agree to these terms, please do not use the utilities.
            </p>

            <h2 class="text-lg font-bold text-slate-800">2. Disclaimer of Warranties</h2>
            <p class="text-sm text-slate-600 leading-relaxed">
              The calculations, conversions, and tool outputs provided by ToolBox are estimates generated programmatically for informational purposes only. Every tool is provided &quot;as is&quot; without warranties of accuracy, completeness, or suitability.
            </p>

            <h2 class="text-lg font-bold text-slate-800">3. Limit of Liability</h2>
            <p class="text-sm text-slate-600 leading-relaxed">
              In no event shall ToolBox or its operators be liable for any damages (including financial losses, data loss, or business interruption) arising out of the use or inability to use the calculators, even if notified of the possibility of such damages.
            </p>
          </div>
        );

      case 'disclaimer':
        return (
          <div class="space-y-6">
            <h1 class="text-3xl font-bold text-slate-900 flex items-center gap-2">
              <AlertTriangle class="h-8 w-8 text-brand-500" /> Financial & General Disclaimer
            </h1>
            <div class="p-4 bg-amber-50 border border-amber-200 text-amber-900 rounded-card text-sm flex gap-3">
              <AlertTriangle class="h-6 w-6 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <strong>Important Warning:</strong> The tools on this website are designed for educational and planning estimates. They do not constitute certified professional financial, tax, engineering, or legal advice.
              </div>
            </div>
            
            <h2 class="text-lg font-bold text-slate-800">Financial Calculations</h2>
            <p class="text-sm text-slate-600 leading-relaxed">
              EMI, SIP, FD/RD, and tax calculations are model approximations based on standard formulas. Real-world compounding rules, banking margins, lender processing fees, tax slab updates, or regional deductions may result in different figures. Always consult with a licensed financial advisor or accountant before taking out loans or committing to investments.
            </p>

            <h2 class="text-lg font-bold text-slate-800">Construction Estimates</h2>
            <p class="text-sm text-slate-600 leading-relaxed">
              Paint, concrete, tile, and flooring estimates are material projections. Physical wall textures, roll alignments, diagonal tiles patterns wastage, or batch inconsistencies might require larger material reserves than standard mathematical templates predict.
            </p>

            <h2 class="text-lg font-bold text-slate-800">No Professional Relationship</h2>
            <p class="text-sm text-slate-600 leading-relaxed">
              Using the calculators does not create an attorney-client, advisor-client, or professional relationship of any kind. Always perform individual calculations or consult certified practitioners to verify critical measurements.
            </p>
          </div>
        );

      default:
        return <p>Page not found.</p>;
    }
  };

  return (
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div class="bg-white border border-slate-100 rounded-section shadow-premium p-6 sm:p-10">
        
        {/* Navigation Breadcrumb */}
        <nav class="flex items-center gap-1.5 text-xs font-semibold text-slate-400 mb-6">
          <Link to="/" class="hover:text-brand-500 transition-colors">Home</Link>
          <span class="text-slate-300">/</span>
          <span class="text-slate-600 font-bold uppercase">{type.replace('-', ' ')}</span>
        </nav>

        {/* Content render */}
        {renderContent()}

      </div>
    </div>
  );
}

export default LegalPage;
