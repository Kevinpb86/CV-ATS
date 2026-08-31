'use client';

import React, { useState } from 'react';
import { AtsAnalysisResult } from '@/types/cv';
import { COMMON_ACTION_VERBS } from '@/utils/atsAnalyzer';
import { X, CheckCircle2, AlertCircle, Sparkles, TrendingUp, Award, Copy, Check } from 'lucide-react';

interface AtsScoreModalProps {
  isOpen: boolean;
  onClose: () => void;
  analysis: AtsAnalysisResult;
}

export const AtsScoreModal: React.FC<AtsScoreModalProps> = ({ isOpen, onClose, analysis }) => {
  const [copiedVerb, setCopiedVerb] = useState<string | null>(null);

  if (!isOpen) return null;

  const getScoreColor = (score: number) => {
    if (score >= 85) return 'text-emerald-400 border-emerald-500/50 bg-emerald-950/40';
    if (score >= 70) return 'text-amber-400 border-amber-500/50 bg-amber-950/40';
    return 'text-rose-400 border-rose-500/50 bg-rose-950/40';
  };

  const getScoreBadgeColor = (score: number) => {
    if (score >= 85) return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';
    if (score >= 70) return 'bg-amber-500/20 text-amber-300 border-amber-500/40';
    return 'bg-rose-500/20 text-rose-300 border-rose-500/40';
  };

  const handleCopyVerb = (verb: string) => {
    navigator.clipboard.writeText(verb);
    setCopiedVerb(verb);
    setTimeout(() => setCopiedVerb(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fadeIn">
      <div
        className="relative w-full max-w-2xl max-h-[90vh] bg-slate-900 border border-slate-700/70 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
        role="dialog"
        aria-modal="true"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/60">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-indigo-600/20 text-indigo-400 border border-indigo-500/30">
              <Sparkles size={18} />
            </div>
            <div>
              <h2 className="text-base font-bold text-white tracking-wide">
                Analisis & Rekomendasi ATS Score
              </h2>
              <p className="text-xs text-slate-400">
                Kriteria standar sistem Applicant Tracking System internasional
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition"
          >
            <X size={20} />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Top Score Banner */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Score Ring */}
            <div className={`col-span-1 p-4 rounded-xl border flex flex-col items-center justify-center text-center ${getScoreColor(analysis.score)}`}>
              <span className="text-4xl font-extrabold tracking-tight">
                {analysis.score}
                <span className="text-base font-normal text-slate-400">/100</span>
              </span>
              <span className={`mt-2 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${getScoreBadgeColor(analysis.score)}`}>
                {analysis.grade}
              </span>
            </div>

            {/* Quick Metrics */}
            <div className="col-span-2 grid grid-cols-2 gap-3">
              <div className="p-3.5 bg-slate-800/60 rounded-xl border border-slate-700/50">
                <div className="flex items-center gap-2 text-slate-400 text-xs mb-1">
                  <TrendingUp size={14} className="text-indigo-400" />
                  <span>Action Verbs</span>
                </div>
                <div className="text-xl font-bold text-white">
                  {analysis.actionVerbsCount}{' '}
                  <span className="text-xs font-normal text-slate-400">terdeteksi</span>
                </div>
                <p className="text-[11px] text-slate-400 mt-1">
                  Target: minimal 3-5 kata aksi
                </p>
              </div>

              <div className="p-3.5 bg-slate-800/60 rounded-xl border border-slate-700/50">
                <div className="flex items-center gap-2 text-slate-400 text-xs mb-1">
                  <Award size={14} className="text-amber-400" />
                  <span>Metrik Terukur</span>
                </div>
                <div className="text-xl font-bold text-white">
                  {analysis.metricsCount}{' '}
                  <span className="text-xs font-normal text-slate-400">angka/persen</span>
                </div>
                <p className="text-[11px] text-slate-400 mt-1">
                  Target: minimal 2 capaian STAR
                </p>
              </div>
            </div>
          </div>

          {/* Checklist Items */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-3 flex items-center gap-2">
              <span>Hasil Pengecekan Kriteria ATS</span>
              <span className="text-slate-500 font-normal">
                ({analysis.checks.filter((c) => c.passed).length}/{analysis.checks.length} lolos)
              </span>
            </h3>

            <div className="space-y-2.5">
              {analysis.checks.map((check) => (
                <div
                  key={check.id}
                  className={`p-3.5 rounded-xl border transition ${
                    check.passed
                      ? 'bg-slate-900/80 border-slate-800 hover:border-slate-700'
                      : 'bg-rose-950/20 border-rose-900/40 hover:border-rose-800/60'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 shrink-0">
                      {check.passed ? (
                        <CheckCircle2 size={18} className="text-emerald-400" />
                      ) : (
                        <AlertCircle size={18} className="text-rose-400" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h4
                          className={`text-sm font-semibold ${
                            check.passed ? 'text-slate-200' : 'text-rose-200'
                          }`}
                        >
                          {check.title}
                        </h4>
                        <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-400">
                          +{check.scoreWeight} pts
                        </span>
                      </div>
                      <p className="text-xs text-slate-300 mt-0.5">
                        {check.description}
                      </p>
                      {!check.passed && (
                        <p className="text-[11px] text-amber-300/90 mt-1.5 bg-amber-950/30 p-2 rounded border border-amber-900/40">
                          💡 <strong>Tips Perbaikan:</strong> {check.tip}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Action Verbs Recommendation Cloud */}
          <div className="p-4 bg-slate-950/70 border border-slate-800 rounded-xl">
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                Koleksi Kata Kerja Aksi (Klik untuk Salin)
              </h4>
              <span className="text-[10px] text-slate-400">
                Gunakan di awal setiap bullet point
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5 max-h-32 overflow-y-auto pr-1">
              {COMMON_ACTION_VERBS.slice(0, 28).map((verb) => (
                <button
                  key={verb}
                  type="button"
                  onClick={() => handleCopyVerb(verb)}
                  className="flex items-center gap-1 px-2.5 py-1 text-xs rounded-md bg-slate-800/90 text-slate-300 hover:text-white hover:bg-indigo-600 border border-slate-700/60 transition group"
                  title="Klik untuk menyalin"
                >
                  <span className="capitalize">{verb}</span>
                  {copiedVerb === verb ? (
                    <Check size={11} className="text-emerald-400" />
                  ) : (
                    <Copy size={11} className="opacity-40 group-hover:opacity-100" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 border-t border-slate-800 bg-slate-950 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition"
          >
            Tutup & Lanjut Edit
          </button>
        </div>
      </div>
    </div>
  );
};
