import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Calculator, Percent, Calendar, Heart, ShieldAlert, Sparkles,
  ArrowRight, Landmark, ArrowLeftRight, Paintbrush, GraduationCap,
  FileText, Image, Gamepad2, Layers, Zap, Clock, Smartphone,
  Dumbbell, Ruler, ShieldCheck, User, Gift
} from 'lucide-react';
import HeroSearch from '../components/search/HeroSearch.jsx';
import AdSlot from '../components/ads/AdSlot.jsx';

export function Home() {
  
  const popularTools = [
    { name: 'EMI Calculator', path: '/emi-calculator', icon: Landmark, color: 'text-emerald-500 bg-emerald-50', desc: 'Calculate home, car, and personal loan payments.' },
    { name: 'Percentage Calculator', path: '/percentage-calculator', icon: Percent, color: 'text-indigo-500 bg-indigo-50', desc: 'Solve math fraction increases and percentages.' },
    { name: 'Age Calculator', path: '/age-calculator', icon: Calendar, color: 'text-blue-500 bg-blue-50', desc: 'Find exact age in years, months, and days.' },
    { name: 'BMI Calculator', path: '/fitness/bmi-calculator', icon: Heart, color: 'text-red-500 bg-red-50', desc: 'Calculate body mass index and health status.' },
    { name: 'SIP Calculator', path: '/sip-calculator', icon: Calculator, color: 'text-amber-500 bg-amber-50', desc: 'Calculate compounding mutual fund investments.' },
    { name: 'KG to LBS', path: '/kg-to-lbs', icon: ArrowLeftRight, color: 'text-violet-500 bg-violet-50', desc: 'Convert weight from kilograms to pounds.' },
    { name: 'GST Calculator', path: '/gst-calculator', icon: Landmark, color: 'text-cyan-500 bg-cyan-50', desc: 'Add or remove GST tax rates instantly.' },
    { name: 'Paint Calculator', path: '/paint-calculator', icon: Paintbrush, color: 'text-rose-500 bg-rose-50', desc: 'Estimate wall paint gallons and coverage.' }
  ];

  const categories = [
    { id: 'calculators', name: 'Calculators', desc: 'Math, Age, Percentage, GPA & more', icon: Calculator, color: 'text-[#2563EB] bg-[#EFF6FF]', count: '35+', path: '/calculators' },
    { id: 'finance', name: 'Finance', desc: 'EMI, Loan, Interest, Investments & more', icon: Landmark, color: 'text-[#10B981] bg-[#ECFDF5]', count: '20+', path: '/finance' },
    { id: 'converters', name: 'Converters', desc: 'Length, Weight, Temp, Time & more', icon: ArrowLeftRight, color: 'text-[#3B82F6] bg-[#EFF6FF]', count: '25+', path: '/converters' },
    { id: 'fitness', name: 'Fitness', desc: 'BMI, Calorie, BMR, Ideal Weight & more', icon: Heart, color: 'text-[#E11D48] bg-[#FFF1F2]', count: '15+', path: '/fitness' },
    { id: 'construction', name: 'Construction', desc: 'Area, Volume, Concrete, Steel Calculators', icon: HardHatFallback, color: 'text-[#D97706] bg-[#FFFBEB]', count: '15+', path: '/construction' },
    { id: 'games', name: 'Games & Fun', desc: 'Games, Riddles, Fun Tools & more', icon: Gamepad2, color: 'text-[#9333EA] bg-[#FAF5FF]', count: '10+', path: '/games' }
  ];

  function HardHatFallback(props) {
    return <Paintbrush {...props} />; // Fallback icon for construction
  }

  const faqs = [
    { q: "Is registration or login required to use these tools?", a: "No. ToolBox is completely free and open. Every single tool—including PDF editors and image compressors—is fully usable immediately without accounts, passwords, or payments." },
    { q: "Are my files or inputs uploaded to a server?", a: "Never. ToolBox operates on a strict browser-first architecture. All calculations, conversions, PDF modifications, and image cropping are executed locally in your browser memory. We do not store or see your files, personal data, or calculations." },
    { q: "Does the website require an internet connection?", a: "Once loaded in your browser tab, the core calculators, converters, and specialized timers will remain functional even if your device goes completely offline." },
    { q: "How do I request a new tool?", a: "You can reach out to us through our Contact Page. We are constantly expanding our registry to include more calculators and converters." }
  ];

  return (
    <div className="space-y-12 pb-16">
      
      {/* Inline styles for slow bounce animations on floating cards */}
      <style>{`
        @keyframes bounceSlow {
          0%, 100% { transform: translateY(0) rotate(var(--tw-rotate, 0deg)); }
          50% { transform: translateY(-8px) rotate(var(--tw-rotate, 0deg)); }
        }
        .animate-bounce-slow {
          animation: bounceSlow 4s ease-in-out infinite;
        }
        .delay-75 { animation-delay: 0.75s; }
        .delay-150 { animation-delay: 1.5s; }
        .delay-200 { animation-delay: 2.25s; }
      `}</style>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-blue-50/40 via-white to-transparent py-16 sm:py-20 overflow-hidden select-none">
        
        {/* Subtle Background Math Floating Accents */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-10 left-[10%] text-6xl font-bold text-slate-400 font-sans">+</div>
          <div className="absolute top-[40%] right-[12%] text-6xl font-bold text-slate-400 font-sans">&divide;</div>
          <div className="absolute bottom-[10%] left-[15%] text-6xl font-bold text-slate-400 font-sans">%</div>
          <div className="absolute top-[70%] left-[8%] text-5xl font-bold text-slate-400 font-sans">&times;</div>
          <div className="absolute bottom-[25%] right-[20%] text-6xl font-bold text-slate-400 font-sans">-</div>
        </div>

        {/* Floating Icons Left */}
        <div style={{'--tw-rotate': '-12deg'}} className="hidden lg:flex absolute left-[12%] top-[12%] transform -rotate-12 bg-white p-3 rounded-2xl shadow-premium border border-slate-100/50 items-center justify-center w-14 h-14 animate-bounce-slow pointer-events-none">
          <Calculator className="h-6 w-6 text-[#2563EB]" />
        </div>
        <div style={{'--tw-rotate': '12deg'}} className="hidden lg:flex absolute left-[10%] bottom-[12%] transform rotate-12 bg-white p-3 rounded-2xl shadow-premium border border-slate-100/50 items-center justify-center w-14 h-14 animate-bounce-slow delay-75 pointer-events-none">
          <ArrowLeftRight className="h-6 w-6 text-[#10B981]" />
        </div>

        {/* Floating Icons Right */}
        <div style={{'--tw-rotate': '12deg'}} className="hidden lg:flex absolute right-[12%] top-[15%] transform rotate-12 bg-white p-3 rounded-2xl shadow-premium border border-slate-100/50 items-center justify-center w-14 h-14 animate-bounce-slow delay-150 pointer-events-none">
          <Dumbbell className="h-6 w-6 text-[#F43F5E]" />
        </div>
        <div style={{'--tw-rotate': '-12deg'}} className="hidden lg:flex absolute right-[10%] bottom-[15%] transform -rotate-12 bg-white p-3 rounded-2xl shadow-premium border border-slate-100/50 items-center justify-center w-14 h-14 animate-bounce-slow delay-200 pointer-events-none">
          <Ruler className="h-6 w-6 text-[#F97316]" />
        </div>

        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#EEF2FF] border border-[#E0E7FF] rounded-full text-[#4F46E5] text-xs font-semibold">
            <Sparkles className="h-3.5 w-3.5" /> Over 80+ Online Tools. Free Forever.
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight">
            Everything You Need.<br />
            <span className="text-[#3B82F6]">One ToolBox.</span>
          </h1>
          <p className="text-sm sm:text-base text-slate-500 max-w-2xl mx-auto leading-relaxed">
            Free online calculators, unit converters, and useful browser utilities for everyday tasks. 100% secure, processed entirely inside your browser.
          </p>

          {/* Search Box */}
          <div className="pt-4">
            <HeroSearch />
          </div>
        </div>
      </section>

      {/* Value Proposition Row */}
      <section className="max-w-6xl mx-auto px-4 pt-4 pb-12 select-none">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="flex items-center gap-4 p-4 bg-white border border-slate-100 rounded-2xl shadow-premium">
            <div className="w-12 h-12 rounded-full bg-[#EFF6FF] flex items-center justify-center shrink-0">
              <ShieldCheck className="h-6 w-6 text-[#2563EB]" />
            </div>
            <div>
              <h3 className="font-bold text-slate-800 text-sm">100% Private</h3>
              <p className="text-[11px] text-slate-400 mt-0.5">No data leaves your device</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 bg-white border border-slate-100 rounded-2xl shadow-premium">
            <div className="w-12 h-12 rounded-full bg-[#FAF5FF] flex items-center justify-center shrink-0">
              <User className="h-6 w-6 text-[#9333EA]" />
            </div>
            <div>
              <h3 className="font-bold text-slate-800 text-sm">No Sign Up</h3>
              <p className="text-[11px] text-slate-400 mt-0.5">Instant access, no login</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 bg-white border border-slate-100 rounded-2xl shadow-premium">
            <div className="w-12 h-12 rounded-full bg-[#ECFDF5] flex items-center justify-center shrink-0">
              <Gift className="h-6 w-6 text-[#10B981]" />
            </div>
            <div>
              <h3 className="font-bold text-slate-800 text-sm">Always Free</h3>
              <p className="text-[11px] text-slate-400 mt-0.5">Powerful tools at zero cost</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 bg-white border border-slate-100 rounded-2xl shadow-premium">
            <div className="w-12 h-12 rounded-full bg-[#EFF6FF] flex items-center justify-center shrink-0">
              <Zap className="h-6 w-6 text-[#3B82F6]" />
            </div>
            <div>
              <h3 className="font-bold text-slate-800 text-sm">Works Offline</h3>
              <p className="text-[11px] text-slate-400 mt-0.5">Use even without internet</p>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Categories Grid */}
      <section className="max-w-6xl mx-auto px-4 py-8 space-y-8 select-none">
        <div className="text-center space-y-2 max-w-md mx-auto">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#102A43] tracking-tight relative inline-block pb-3">
            Popular Categories
            <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-1 bg-[#2563EB] rounded-full" />
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <Link
                key={cat.id}
                to={cat.path}
                className="group relative bg-white border border-slate-100 hover:border-slate-200 rounded-2xl shadow-premium hover:shadow-premium-hover p-6 transition-all duration-300 flex flex-col justify-between"
              >
                {/* Counter Tag */}
                <span className="absolute top-4 right-4 text-[10px] font-bold text-slate-400 bg-slate-50 border border-slate-100/50 px-2 py-0.5 rounded-md">
                  {cat.count}
                </span>

                <div className="space-y-4">
                  <div className={`h-12 w-12 ${cat.color} rounded-xl flex items-center justify-center shadow-sm`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-base font-bold text-slate-800 group-hover:text-[#2563EB] transition-colors">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      {cat.desc}
                    </p>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* CLS-safe Ad slot */}
      <div className="max-w-6xl mx-auto px-4">
        <AdSlot type="horizontal" />
      </div>

      {/* Banner Explore Section */}
      <section className="max-w-6xl mx-auto px-4 py-8">
        <div className="bg-gradient-to-r from-blue-50/50 via-[#EEF2FF] to-blue-50/50 border border-[#E0E7FF] rounded-[24px] p-8 sm:p-12 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 shadow-sm shadow-[#EEF2FF]">
          
          {/* Decorative Background Elements */}
          <div className="absolute inset-0 opacity-5 pointer-events-none">
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-400 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-400 rounded-full blur-3xl" />
          </div>

          {/* Left Side: Mockup Desktop Screen */}
          <div className="w-full md:w-5/12 flex justify-center shrink-0">
            <div className="w-[280px] h-[180px] bg-slate-800 rounded-xl p-2.5 shadow-2xl relative border border-slate-700/50 select-none">
              {/* Screen Top Bar */}
              <div className="flex gap-1 mb-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              </div>
              {/* Web Content Mockup */}
              <div className="bg-[#F8FAFC] rounded-lg h-[135px] w-full p-2 grid grid-cols-3 gap-1.5 overflow-hidden">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="bg-white border border-slate-100 rounded-md p-1.5 flex flex-col justify-between shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
                    <span className="w-4 h-4 rounded bg-indigo-50 text-indigo-500 flex items-center justify-center text-[8px] font-bold">🧮</span>
                    <span className="h-1.5 w-8 bg-slate-200 rounded mt-2" />
                    <span className="h-1 w-10 bg-slate-100 rounded mt-1" />
                  </div>
                ))}
              </div>
              {/* Screen Stand base */}
              <div className="absolute bottom-[-15px] left-1/2 -translate-x-1/2 w-14 h-4 bg-slate-700 rounded-t-md shadow" />
              <div className="absolute bottom-[-22px] left-1/2 -translate-x-1/2 w-24 h-2.5 bg-slate-600 rounded-full shadow" />
            </div>
          </div>

          {/* Middle Side: Text and CTA */}
          <div className="w-full md:w-6/12 text-center md:text-left space-y-4 relative z-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#102A43] tracking-tight">
              All Tools. One Place.
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-md">
              Save your favorite tools and access them anytime, anywhere.
            </p>
            <Link
              to="/calculators"
              className="inline-flex items-center gap-1.5 px-6 py-3 bg-[#4F46E5] hover:bg-[#4338CA] text-white text-xs font-bold rounded-full transition-all shadow-md shadow-[#C7D2FE]"
            >
              Explore All Tools <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Right Side: Shield Check Badge */}
          <div className="hidden lg:flex items-center justify-center shrink-0 w-24 h-24 select-none">
            <div className="w-16 h-16 rounded-full bg-white border border-slate-100 shadow-lg flex items-center justify-center animate-bounce-slow">
              <ShieldCheck className="h-8 w-8 text-[#4F46E5] fill-indigo-50" />
            </div>
          </div>

        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center max-w-xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Frequently Asked Questions</h2>
          <p className="text-sm text-slate-500 mt-1">Get quick answers about how ToolBox handles data and resources.</p>
        </div>

        <div className="space-y-4 pt-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="bg-white p-6 rounded-card border border-slate-100 shadow-premium">
              <h3 className="font-bold text-slate-900 text-base">{faq.q}</h3>
              <p className="text-xs text-slate-500 leading-relaxed mt-2">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}

export default Home;
