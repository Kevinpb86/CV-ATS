'use client';

import React from 'react';
import { FileText, Lightbulb } from 'lucide-react';

interface SummaryFormProps {
  summary: string;
  onChange: (value: string) => void;
}

export const SummaryForm: React.FC<SummaryFormProps> = ({ summary, onChange }) => {
  const wordCount = summary.trim() ? summary.trim().split(/\s+/).length : 0;
  const isGoodLength = wordCount >= 30 && wordCount <= 100;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
          <FileText size={13} className="text-indigo-400" />
          <span>Professional Summary / Ringkasan Diri</span>
        </label>
        <span
          className={`text-xs font-mono px-2 py-0.5 rounded ${
            isGoodLength
              ? 'bg-emerald-950/60 text-emerald-400 border border-emerald-800/40'
              : 'bg-slate-800 text-slate-400'
          }`}
        >
          {wordCount} kata {isGoodLength ? '(Ideal)' : '(Disarankan 30-80 kata)'}
        </span>
      </div>

      <textarea
        rows={5}
        value={summary}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Tuliskan 2-4 kalimat yang merangkum tahun pengalaman, keahlian inti, dan pencapaian terpenting Anda..."
        className="w-full px-3.5 py-2.5 text-sm bg-slate-900/90 border border-slate-700/80 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 leading-relaxed transition"
      />

      <div className="p-3 bg-slate-900/60 border border-slate-800 rounded-lg flex items-start gap-2.5 text-xs text-slate-400">
        <Lightbulb size={16} className="text-amber-400 shrink-0 mt-0.5" />
        <div>
          <strong className="text-slate-300">Tips Format ATS:</strong> Hindari kata ganti orang pertama (seperti &quot;Saya&quot; atau &quot;Aku&quot;). Mulailah langsung dengan peran atau tahun pengalaman, misal:
          <em className="text-slate-300 block mt-1">
            &quot;Full Stack Engineer dengan pengalaman 4+ tahun merancang aplikasi web scalable...&quot;
          </em>
        </div>
      </div>
    </div>
  );
};
