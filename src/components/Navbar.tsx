'use client';

import React from 'react';
import { CVTemplateType, AtsAnalysisResult } from '@/types/cv';
import { Sparkles, Printer, FileDown, Layers, HelpCircle } from 'lucide-react';

interface NavbarProps {
  template: CVTemplateType;
  onTemplateChange: (t: CVTemplateType) => void;
  atsAnalysis: AtsAnalysisResult;
  onOpenAtsModal: () => void;
  onPrint: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  template,
  onTemplateChange,
  atsAnalysis,
  onOpenAtsModal,
  onPrint
}) => {
  const getScoreColor = (score: number) => {
    if (score >= 85) return 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/25';
    if (score >= 70) return 'bg-amber-500/15 text-amber-400 border-amber-500/30 hover:bg-amber-500/25';
    return 'bg-rose-500/15 text-rose-400 border-rose-500/30 hover:bg-rose-500/25';
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-500 flex items-center justify-center shadow-lg shadow-indigo-500/20 text-white font-bold text-lg">
            K
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-base tracking-tight text-white">
                CV-ATS <span className="text-indigo-400 font-medium">Kinobi</span>
              </span>
              <span className="px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                PRO
              </span>
            </div>
            <p className="text-[10px] text-slate-400 hidden sm:block">
              Resume Builder 100% Lolos Sistem ATS
            </p>
          </div>
        </div>

        {/* Center: Template Switcher */}
        <div className="hidden md:flex items-center bg-slate-900/90 p-1 rounded-xl border border-slate-800">
          <span className="text-[11px] font-medium text-slate-400 px-2.5 flex items-center gap-1.5">
            <Layers size={13} className="text-indigo-400" />
            <span>Template:</span>
          </span>
          <button
            type="button"
            onClick={() => onTemplateChange('harvard')}
            className={`px-3 py-1 text-xs font-semibold rounded-lg transition ${
              template === 'harvard'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Harvard Classic
          </button>
          <button
            type="button"
            onClick={() => onTemplateChange('modern')}
            className={`px-3 py-1 text-xs font-semibold rounded-lg transition ${
              template === 'modern'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Modern Clean
          </button>
          <button
            type="button"
            onClick={() => onTemplateChange('minimal')}
            className={`px-3 py-1 text-xs font-semibold rounded-lg transition ${
              template === 'minimal'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Minimalist
          </button>
        </div>

        {/* Right CTA Area */}
        <div className="flex items-center gap-2.5">
          {/* Mobile Template Selector */}
          <div className="md:hidden">
            <select
              value={template}
              onChange={(e) => onTemplateChange(e.target.value as CVTemplateType)}
              className="bg-slate-900 text-xs text-white border border-slate-800 rounded-lg px-2 py-1.5 focus:outline-none"
            >
              <option value="harvard">Harvard</option>
              <option value="modern">Modern</option>
              <option value="minimal">Minimal</option>
            </select>
          </div>

          {/* ATS Score Indicator Button */}
          <button
            type="button"
            onClick={onOpenAtsModal}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition ${getScoreColor(
              atsAnalysis.score
            )}`}
            title="Klik untuk melihat evaluasi skor ATS lengkap"
          >
            <Sparkles size={14} />
            <span>Skor ATS: {atsAnalysis.score}%</span>
          </button>

          {/* Download PDF Button */}
          <button
            type="button"
            onClick={onPrint}
            className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white text-xs sm:text-sm font-semibold px-3.5 sm:px-4 py-2 rounded-xl shadow-lg shadow-indigo-600/25 transition active:scale-95"
            title="Cetak atau simpan sebagai PDF langsung"
          >
            <Printer size={15} />
            <span>Download PDF</span>
          </button>
        </div>
      </div>
    </header>
  );
};
