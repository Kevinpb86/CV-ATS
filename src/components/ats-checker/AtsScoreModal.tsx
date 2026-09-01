'use client';

import React from 'react';
import { AtsAnalysisResult } from '@/types/cv';
import { Sparkles, CheckCircle2, AlertTriangle, Info, X, Copy, Check } from 'lucide-react';

interface AtsScoreModalProps {
  isOpen: boolean;
  onClose: () => void;
  analysis: AtsAnalysisResult;
}

export const AtsScoreModal: React.FC<AtsScoreModalProps> = ({
  isOpen,
  onClose,
  analysis
}) => {
  const [copiedVerb, setCopiedVerb] = React.useState<string | null>(null);

  if (!isOpen) return null;

  const handleCopyVerb = (verb: string) => {
    navigator.clipboard.writeText(verb);
    setCopiedVerb(verb);
    setTimeout(() => setCopiedVerb(null), 1500);
  };

  const getGradeBadge = (grade: string) => {
    switch (grade) {
      case 'Excellent':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'Good':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      default:
        return 'bg-rose-50 text-rose-700 border-rose-200';
    }
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-fade-in">
      <div className="bg-white border border-slate-200/90 rounded-3xl max-w-2xl w-full max-h-[85vh] flex flex-col overflow-hidden shadow-2xl text-slate-900 animate-pop-in">
        {/* Header */}
        <div className="p-5 bg-slate-50/90 border-b border-slate-200/80 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-600/20">
              <Sparkles size={20} />
            </div>
            <div>
              <h3 className="font-extrabold text-base tracking-tight text-slate-900">
                Audit Kepatuhan ATS (ATS Compliance Check)
              </h3>
              <p className="text-xs text-slate-500 font-medium">
                Evaluasi otomatis berdasarkan 10 standar internasional mesin penyaring CV
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl bg-slate-100 text-slate-500 hover:text-slate-900 hover:bg-slate-200/80 transition"
          >
            <X size={18} />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6">
          {/* Top Score Banner */}
          <div className="p-5 rounded-2xl bg-gradient-to-br from-indigo-50/80 via-white to-purple-50/50 border border-indigo-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4 text-center sm:text-left">
              <div className="w-20 h-20 rounded-full border-4 border-indigo-600/30 flex items-center justify-center bg-white shrink-0 shadow-sm">
                <span className="font-mono text-2xl font-extrabold text-indigo-600">
                  {analysis.score}%
                </span>
              </div>
              <div>
                <div className="flex items-center gap-2 justify-center sm:justify-start">
                  <span className="font-extrabold text-lg text-slate-900">
                    Skor Kepatuhan ATS
                  </span>
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${getGradeBadge(analysis.grade || 'Good')}`}>
                    {analysis.grade || 'Good'}
                  </span>
                </div>
                <p className="text-xs text-slate-600 mt-1 font-medium leading-relaxed">
                  {analysis.score >= 85
                    ? 'CV Anda memiliki tingkat kelulusan mesin ATS sangat tinggi! Siap digunakan untuk melamar.'
                    : 'Beberapa kriteria penting belum terpenuhi. Ikuti rekomendasi perbaikan di bawah ini.'}
                </p>
              </div>
            </div>
          </div>

          {/* Key Metrics Stats Grid */}
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="p-3 bg-slate-50 border border-slate-200/80 rounded-xl">
              <div className="text-lg font-extrabold font-mono text-indigo-600">
                {analysis.actionVerbsCount}
              </div>
              <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                Action Verbs
              </div>
            </div>
            <div className="p-3 bg-slate-50 border border-slate-200/80 rounded-xl">
              <div className="text-lg font-extrabold font-mono text-emerald-600">
                {analysis.metricsCount}
              </div>
              <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                STAR Metrics
              </div>
            </div>
            <div className="p-3 bg-slate-50 border border-slate-200/80 rounded-xl">
              <div className="text-lg font-extrabold font-mono text-amber-600">
                {analysis.wordCount}
              </div>
              <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                Total Kata
              </div>
            </div>
          </div>

          {/* Action Verbs Cloud */}
          <div className="p-4 bg-slate-50/80 border border-slate-200/80 rounded-2xl space-y-2.5">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
                Kata Kerja Aksesibilitas Disarankan (Action Verbs Cloud)
              </h4>
              <span className="text-[10px] text-slate-500 font-medium">Klik untuk menyalin</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {[
                'Spearheaded', 'Optimized', 'Architected', 'Developed', 'Engineered',
                'Accelerated', 'Integrated', 'Automated', 'Pioneered', 'Mentored'
              ].map((verb) => (
                <button
                  key={verb}
                  type="button"
                  onClick={() => handleCopyVerb(verb)}
                  className={`px-2.5 py-1 text-xs font-mono font-semibold rounded-lg border transition flex items-center gap-1 ${
                    copiedVerb === verb
                      ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-indigo-600 hover:text-indigo-600 shadow-2xs'
                  }`}
                >
                  <span>{verb}</span>
                  {copiedVerb === verb ? <Check size={12} /> : <Copy size={11} className="opacity-50" />}
                </button>
              ))}
            </div>
          </div>

          {/* Checklist Items */}
          <div className="space-y-3">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
              Detail Hasil Pemeriksaan ATS (10 Kriteria)
            </h4>
            <div className="space-y-2">
              {analysis.checks.map((item) => (
                <div
                  key={item.id}
                  className={`p-3.5 rounded-xl border flex items-start gap-3 transition ${
                    item.passed
                      ? 'bg-slate-50/80 border-slate-200/80'
                      : 'bg-rose-50/60 border-rose-200/80'
                  }`}
                >
                  {item.passed ? (
                    <CheckCircle2 size={18} className="text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <AlertTriangle size={18} className="text-rose-600 shrink-0 mt-0.5" />
                  )}
                  <div className="flex-1 space-y-0.5">
                    <div className="flex items-center justify-between">
                      <span className="font-extrabold text-xs text-slate-900">
                        {item.title}
                      </span>
                      <span className="text-[10px] font-mono text-slate-500 font-bold">
                        +{item.scoreWeight} pts
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-600 leading-relaxed font-medium">
                      {item.description}
                    </p>
                    {!item.passed && (
                      <div className="mt-1.5 p-2 rounded-lg bg-rose-100/70 border border-rose-200/60 text-[11px] text-rose-800 font-medium flex items-center gap-1.5">
                        <Info size={13} className="shrink-0 text-rose-600" />
                        <span>{item.tip}</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50/90 border-t border-slate-200/80 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 text-xs font-extrabold bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-md transition"
          >
            Mengerti & Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
