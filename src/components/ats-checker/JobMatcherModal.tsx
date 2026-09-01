'use client';

import React, { useState } from 'react';
import { CVData, Language } from '@/types/cv';
import { X, Target, CheckCircle2, AlertCircle, Plus, Sparkles, FileText, ArrowRight } from 'lucide-react';

interface JobMatcherModalProps {
  isOpen: boolean;
  onClose: () => void;
  cvData: CVData;
  onAddSkills: (newSkills: string[]) => void;
  language?: Language;
}

export const JobMatcherModal: React.FC<JobMatcherModalProps> = ({
  isOpen,
  onClose,
  cvData,
  onAddSkills,
  language = 'id'
}) => {
  const [jobDescription, setJobDescription] = useState<string>('');
  const [analyzed, setAnalyzed] = useState<boolean>(false);
  const [foundKeywords, setFoundKeywords] = useState<string[]>([]);
  const [missingKeywords, setMissingKeywords] = useState<string[]>([]);
  const [matchScore, setMatchScore] = useState<number>(0);

  if (!isOpen) return null;

  const COMMON_TECH_KEYWORDS = [
    'React', 'React.js', 'Next.js', 'TypeScript', 'JavaScript', 'Node.js', 'Express',
    'Tailwind CSS', 'HTML5', 'CSS3', 'PostgreSQL', 'MySQL', 'MongoDB', 'Redis',
    'Prisma', 'REST API', 'GraphQL', 'Docker', 'Kubernetes', 'AWS', 'GCP',
    'Git', 'GitHub', 'CI/CD', 'Jest', 'Cypress', 'Python', 'Agile', 'Scrum',
    'Microservices', 'System Design', 'Core Web Vitals', 'SEO', 'Figma', 'Redux'
  ];

  const handleAnalyze = () => {
    if (!jobDescription.trim()) {
      alert(language === 'en' ? 'Please paste a job description first.' : 'Silakan tempel teks deskripsi lowongan kerja terlebih dahulu.');
      return;
    }

    const jdText = jobDescription.toLowerCase();
    const cvFullText = JSON.stringify(cvData).toLowerCase();

    const matched: string[] = [];
    const missing: string[] = [];

    COMMON_TECH_KEYWORDS.forEach((kw) => {
      const kwLower = kw.toLowerCase();
      if (jdText.includes(kwLower)) {
        if (cvFullText.includes(kwLower)) {
          matched.push(kw);
        } else {
          missing.push(kw);
        }
      }
    });

    const totalJdKeywords = matched.length + missing.length;
    const score = totalJdKeywords > 0 ? Math.round((matched.length / totalJdKeywords) * 100) : 85;

    setFoundKeywords(matched);
    setMissingKeywords(missing);
    setMatchScore(score);
    setAnalyzed(true);
  };

  const handleAddMissingSkills = () => {
    if (missingKeywords.length === 0) return;
    onAddSkills(missingKeywords);
    alert(
      language === 'en'
        ? `Successfully added ${missingKeywords.length} missing keywords to your CV Skills!`
        : `Berhasil menambahkan ${missingKeywords.length} kata kunci ke kategori Keahlian CV Anda!`
    );
  };

  return (
    <div className="fixed inset-0 z-[80] overflow-y-auto flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity animate-fade-in"
        onClick={onClose}
      />

      {/* Modal Card */}
      <div className="relative bg-white rounded-3xl max-w-2xl w-full shadow-2xl overflow-hidden border border-slate-200 z-10 my-8 animate-pop-in">
        {/* Header */}
        <div className="px-6 py-5 bg-gradient-to-r from-slate-950 via-rose-950 to-red-950 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-rose-600 to-red-600 flex items-center justify-center text-white font-bold shadow-md shadow-rose-600/30">
              <Target size={20} />
            </div>
            <div>
              <h3 className="font-black text-lg tracking-tight">
                {language === 'en' ? 'Job Description Matcher' : 'Job Description Matcher'}
              </h3>
              <p className="text-xs text-slate-300 font-medium">
                {language === 'en' ? 'Compare your CV keywords against any job posting' : 'Bandingkan kata kunci CV Anda dengan deskripsi kualifikasi lowongan kerja'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition"
          >
            <X size={18} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
          {/* Input Area */}
          <div className="space-y-2">
            <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
              <FileText size={14} className="text-rose-600" />
              <span>{language === 'en' ? 'Paste Job Description (JD) Requirements:' : 'Tempel Deskripsi Lowongan Kerja (Kualifikasi Pekerjaan):'}</span>
            </label>
            <textarea
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              rows={5}
              placeholder={
                language === 'en'
                  ? 'Paste job description requirements here (e.g. Seeking Full Stack Engineer proficient in React, TypeScript, Node.js, PostgreSQL, Docker...)'
                  : 'Tempel kualifikasi lowongan kerja di sini (misal: Dicari Full Stack Engineer yang menguasai React, TypeScript, Node.js, PostgreSQL, Docker...)'
              }
              className="w-full p-3.5 text-xs font-semibold bg-slate-50 border border-slate-300 rounded-2xl text-slate-900 placeholder-slate-400 focus:border-rose-600 focus:ring-4 focus:ring-rose-600/10 transition-all leading-relaxed"
            />

            <button
              type="button"
              onClick={handleAnalyze}
              className="w-full py-3 px-4 bg-gradient-to-r from-rose-600 via-red-600 to-rose-700 hover:from-rose-700 hover:to-red-700 text-white font-extrabold text-xs rounded-xl shadow-md shadow-rose-600/25 transition active:scale-98 flex items-center justify-center gap-2"
            >
              <Sparkles size={16} />
              <span>{language === 'en' ? 'Analyze Job Compatibility' : 'Analisis Kesesuaian Lowongan Kerja'}</span>
            </button>
          </div>

          {/* Analysis Results */}
          {analyzed && (
            <div className="space-y-5 pt-2 border-t border-slate-200 animate-fade-in">
              {/* Score Banner */}
              <div className="p-4 rounded-2xl bg-gradient-to-br from-slate-900 to-rose-950 text-white flex items-center justify-between shadow-md">
                <div className="space-y-0.5">
                  <span className="text-[11px] font-bold text-slate-300 uppercase tracking-widest">
                    {language === 'en' ? 'Match Score Ratio' : 'Skor Kesesuaian Kata Kunci'}
                  </span>
                  <div className="text-2xl font-black tracking-tight text-white flex items-center gap-2">
                    <span>{matchScore}% {language === 'en' ? 'Match' : 'Cocok'}</span>
                  </div>
                </div>

                <div className="w-14 h-14 rounded-full bg-white/10 border-2 border-white/20 flex items-center justify-center font-black text-lg text-rose-400">
                  {matchScore}%
                </div>
              </div>

              {/* Found Keywords */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                  <CheckCircle2 size={15} className="text-emerald-600" />
                  <span>{language === 'en' ? 'Matching Keywords Found in Your CV:' : 'Kata Kunci Yang Sudah Ditemukan di CV Anda:'}</span>
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {foundKeywords.length > 0 ? (
                    foundKeywords.map((kw) => (
                      <span
                        key={kw}
                        className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold shadow-2xs"
                      >
                        ✓ {kw}
                      </span>
                    ))
                  ) : (
                    <span className="text-xs text-slate-400 italic">
                      {language === 'en' ? 'No specific technical keywords detected yet.' : 'Belum ada kata kunci teknis spesifik yang terdeteksi.'}
                    </span>
                  )}
                </div>
              </div>

              {/* Missing Keywords */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                    <AlertCircle size={15} className="text-rose-600" />
                    <span>{language === 'en' ? 'Missing Keywords Required by JD:' : 'Kata Kunci Penting Yang Belum Ada di CV:'}</span>
                  </h4>

                  {missingKeywords.length > 0 && (
                    <button
                      type="button"
                      onClick={handleAddMissingSkills}
                      className="flex items-center gap-1 text-xs font-extrabold text-rose-600 hover:text-rose-700"
                    >
                      <Plus size={13} />
                      <span>{language === 'en' ? 'Auto-Add to Skills' : 'Tambahkan ke CV'}</span>
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {missingKeywords.length > 0 ? (
                    missingKeywords.map((kw) => (
                      <span
                        key={kw}
                        className="px-2.5 py-1 rounded-lg bg-rose-50 text-rose-800 border border-rose-200 text-xs font-bold shadow-2xs"
                      >
                        + {kw}
                      </span>
                    ))
                  ) : (
                    <span className="text-xs text-emerald-700 font-bold">
                      {language === 'en' ? '🎉 Perfect match! No major technical keywords missing.' : '🎉 Luar biasa! Seluruh kata kunci utama lowongan sudah ada di CV Anda.'}
                    </span>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
