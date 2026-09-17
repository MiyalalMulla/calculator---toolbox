import React, { useState } from 'react';
import { Download, Mail, CheckCircle, AlertTriangle } from 'lucide-react';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';

export function SaveExportResult({ tool, formValues, results }) {
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [pdfLoading, setPdfLoading] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  // 1. Client-Side DOM Snapshot PDF Export using html2canvas + jsPDF
  const handleExportPDF = async () => {
    try {
      setPdfLoading(true);
      setStatus({ type: '', message: '' });

      // Target results container or search for closest widget block
      const targetElement = 
        document.getElementById('finance-summary-box') || 
        document.querySelector('.bg-white.border.border-slate-100') ||
        document.body;

      if (!targetElement) {
        setStatus({ type: 'error', message: 'Calculation summary container not found.' });
        return;
      }

      // Convert target HTML element to Canvas
      const canvas = await html2canvas(targetElement, {
        scale: 2, // High resolution scaling
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff'
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgWidth = 210; // A4 Width in mm
      const pageHeight = 297; // A4 Height in mm
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 0;

      // Draw image onto PDF page
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      // Handle multi-page outcomes if layout spills
      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      pdf.save(`${tool.slug}-report.pdf`);
      setStatus({ type: 'success', message: 'Your PDF report has downloaded successfully!' });
    } catch (err) {
      console.error('PDF DOM snapshot export failed:', err);
      setStatus({ type: 'error', message: 'Could not export calculation report as PDF.' });
    } finally {
      setPdfLoading(false);
    }
  };

  // 2. Email Leads capture
  const handleSaveResult = async (e) => {
    e.preventDefault();
    if (!email) {
      setStatus({ type: 'error', message: 'Email address is required.' });
      return;
    }

    if (!consent) {
      setStatus({ type: 'error', message: 'You must agree to the privacy consent.' });
      return;
    }

    setLoading(true);
    setStatus({ type: '', message: '' });

    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email,
          calculatorSlug: tool.slug,
          calculationResult: {
            inputs: formValues,
            outputs: results
          }
        })
      });

      const data = await response.json();

      if (response.ok) {
        setStatus({ type: 'success', message: data.message || 'Calculation saved successfully!' });
        setEmail('');
      } else {
        setStatus({ type: 'error', message: data.message || 'Failed to archive calculation.' });
      }
    } catch (err) {
      console.error('Lead archiving failed:', err);
      setStatus({ type: 'error', message: 'Connection error. Please try again later.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white border border-slate-100 rounded-section shadow-premium p-6 sm:p-8 space-y-6 my-6 animate-fade-in-up">
      <h2 className="text-sm font-bold text-slate-800 flex items-center gap-1.5 uppercase tracking-wide border-b border-slate-100 pb-3">
        💾 Save & Export Outputs
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        {/* PDF Export Card */}
        <div className="space-y-3.5">
          <h3 className="font-bold text-slate-800 text-xs uppercase tracking-wider">
            Export PDF Certificate
          </h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            Download a high-resolution, printer-friendly visual snapshot of your calculations directly to your local files.
          </p>
          <button
            type="button"
            onClick={handleExportPDF}
            disabled={pdfLoading}
            className="w-full h-11 inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white disabled:bg-slate-600 rounded-card text-xs font-bold transition shadow-sm"
          >
            <Download className="h-4 w-4" /> {pdfLoading ? 'Compiling PDF...' : 'Download PDF Report'}
          </button>
        </div>

        {/* Email Capture Card */}
        <form onSubmit={handleSaveResult} className="space-y-4">
          <h3 className="font-bold text-slate-800 text-xs uppercase tracking-wider">
            Email Me My Results
          </h3>
          
          <div className="space-y-3">
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="email"
                placeholder="Enter email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-11 !pl-10 !pr-4 border border-slate-200 focus:border-teal-500 rounded-card font-semibold text-slate-700 text-xs bg-white focus:ring-0 focus:outline-none transition"
              />
            </div>

            {/* GDPR Consent */}
            <label className="flex items-start gap-2 select-none cursor-pointer">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="h-4 w-4 mt-0.5 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
              />
              <span className="text-[10px] text-slate-400 leading-relaxed font-semibold">
                I agree to allow ToolBox to securely save my results and contact me with my email report.
              </span>
            </label>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full h-11 inline-flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-700 text-white disabled:bg-brand-400 rounded-card text-xs font-bold transition shadow-sm"
          >
            {loading ? 'Processing...' : 'Save & Email Result'}
          </button>
        </form>
      </div>

      {/* Response Banners */}
      {status.message && (
        <div
          className={`flex gap-2 p-3.5 rounded-xl text-xs leading-relaxed select-none ${
            status.type === 'success'
              ? 'bg-emerald-50 border border-emerald-100 text-emerald-700'
              : 'bg-rose-50 border border-rose-100 text-rose-700'
          }`}
        >
          {status.type === 'success' ? (
            <CheckCircle className="h-4 w-4 shrink-0 mt-0.5" />
          ) : (
            <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
          )}
          <span>{status.message}</span>
        </div>
      )}
    </div>
  );
}

export default SaveExportResult;
