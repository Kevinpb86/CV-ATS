'use client';

import React from 'react';
import { FileText, Sparkles } from 'lucide-react';

interface SummaryFormProps {
  summary: string;
  onChange: (summary: string) => void;
}

export const SummaryForm: React.FC<SummaryFormProps> = ({ summary, onChange }) => {
  const wordCount = summary.trim() ? summary.trim().split(/\s+/).length : 0;
  const charCount = summary.length;

  return (
    <div className="space-y-5">
      <div className="p-4 sm:p-5 bg-white border border-slate-300 rounded-2xl shadow-xs space-y-4 hover:border-slate-400 transition-all">
        <div className="flex items-center justify-between pb-2.5 border-b border-slate-200">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-800 flex items-center gap-2">
            <span className="w-6 h-6 rounded-lg bg-indigo-50 text-indigo-600 border border-slate-300 flex items-center justify-center shadow-2xs font-bold">
              <FileText size={13} />
            </span>
            <span>Ringkasan Eksekutif (Executive Summary)</span>
          </h4>
          <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 border border-slate-300 px-2.5 py-0.5 rounded-full">
            Ideal: 40 - 75 Kata
          </span>
        </div>

        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1.5 flex items-center justify-between">
            <span>Deskripsi Ringkasan Profesional</span>
            <span className="text-slate-500 font-mono text-[10px]">
              {wordCount} Kata | {charCount} Karakter
            </span>
          </label>
          <textarea
            value={summary}
            onChange={(e) => onChange(e.target.value)}
            rows={6}
            placeholder="Tuliskan 3-4 kalimat ringkas tentang pengalaman, keahlian utama, dan pencapaian terbesar Anda..."
            className="w-full p-3.5 text-xs font-semibold bg-slate-50/70 hover:bg-white focus:bg-white border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/10 shadow-2xs transition-all leading-relaxed"
          />
        </div>

        {/* ATS Quality Indicator */}
        <div className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-300 text-xs">
          <Sparkles size={16} className="text-indigo-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-bold text-slate-800 text-[11px]">
              Tips ATS Ringkasan:
            </p>
            <p className="text-[11px] text-slate-600 leading-relaxed font-medium">
              Sebutkan total tahun pengalaman, target posisi utama, kata kunci teknologi paling mahir, serta dampak kuantitatif terbesar yang pernah Anda ciptakan.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
