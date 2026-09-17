import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { ArrowLeft, Home, Search, AlertCircle } from 'lucide-react';
import HeroSearch from '../components/search/HeroSearch.jsx';

export function NotFound() {
  return (
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center space-y-8">
      
      {/* 404 Icon Header */}
      <div class="max-w-md mx-auto space-y-4">
        <div class="h-16 w-16 bg-rose-50 text-rose-500 rounded-full flex items-center justify-center mx-auto shadow-sm">
          <AlertCircle class="h-10 w-10" />
        </div>
        <h1 class="text-4xl font-bold text-slate-900 tracking-tight">404 - Page Not Found</h1>
        <p class="text-slate-500 text-sm leading-relaxed">
          Oops! The calculator, converter, or page you are looking for could not be found. It may have been moved, renamed, or is temporarily offline.
        </p>
      </div>

      {/* Global Search box */}
      <div class="max-w-xl mx-auto p-6 bg-white border border-slate-100 rounded-card shadow-premium space-y-4">
        <h2 class="text-xs font-bold text-slate-400 uppercase tracking-wide">Search for the tool you need</h2>
        <HeroSearch />
      </div>

      {/* Navigation Buttons */}
      <div class="flex items-center justify-center gap-4 pt-4">
        <RouterLink to="/" class="btn-primary">
          <Home class="h-4.5 w-4.5" /> Return to Homepage
        </RouterLink>
        <button
          onClick={() => window.history.back()}
          class="btn-secondary"
        >
          <ArrowLeft class="h-4.5 w-4.5" /> Go Back
        </button>
      </div>

    </div>
  );
}

export default NotFound;
