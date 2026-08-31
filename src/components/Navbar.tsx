'use client';

import React, { useState } from 'react';
import { CVTemplateType, AtsAnalysisResult, Language } from '@/types/cv';
import { Sparkles, Printer, Layers, TrendingUp, Menu, X, Check, Globe } from 'lucide-react';

interface NavbarProps {
  template: CVTemplateType;
  onTemplateChange: (t: CVTemplateType) => void;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  atsAnalysis: AtsAnalysisResult;
  onOpenAtsModal: () => void;
  onPrint: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  template,
  onTemplateChange,
  language,
  onLanguageChange,
  atsAnalysis,
  onOpenAtsModal,
  onPrint
}) => {
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);

  const getScoreColor = (score: number) => {
    if (score >= 85) return 'bg-emerald-50 text-emerald-700 border-emerald-300 hover:bg-emerald-100/90';
    if (score >= 70) return 'bg-amber-50 text-amber-700 border-amber-300 hover:bg-amber-100/90';
    return 'bg-rose-50 text-rose-700 border-rose-300 hover:bg-rose-100/90';
  };

  const templateOptions: { id: CVTemplateType; label: string; desc: string; tag: string }[] = [
    {
      id: 'harvard',
      label: 'Harvard Classic',
      desc: 'Format tradisional standar Ivy League paling disukai 98% perusahaan korporasi & BUMN.',
      tag: 'Standar Korporat'
    },
    {
      id: 'modern',
      label: 'Modern Clean',
      desc: 'Tata letak kontemporer dengan aksen indigo bersih untuk profesional muda & startup.',
      tag: 'Startup & Tech'
    },
    {
      id: 'minimal',
      label: 'Minimalist',
      desc: 'Desain monokromatis bersih dengan kerapatan teks optimal untuk bidang teknik & sains.',
      tag: 'Teknik & Sains'
    },
    {
      id: 'executive',
      label: 'Executive Ivy',
      desc: 'Layout premium dengan aksen garis judul tegas untuk posisi Senior, Manager & Director.',
      tag: 'Manajerial & Lead'
    },
    {
      id: 'tech',
      label: 'Compact Tech',
      desc: 'Desain monospace khusus Software Engineer & Data Scientist dengan chip keahlian.',
      tag: 'Developer & Data'
    }
  ];

  const activeTemplateObj = templateOptions.find((t) => t.id === template) || templateOptions[0];

  const handleSelectTemplate = (id: CVTemplateType) => {
    onTemplateChange(id);
    setIsDrawerOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-white/90 backdrop-blur-md border-b border-slate-200/90 shadow-xs">
        <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          {/* Brand Logo & Tagline */}
          <div className="flex items-center gap-3.5 shrink-0">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-indigo-600 via-indigo-700 to-purple-700 flex items-center justify-center shadow-md shadow-indigo-600/25 text-white font-black text-xl">
              <TrendingUp size={24} />
            </div>
            <div>
              <div className="flex items-center gap-2.5">
                <span className="font-black text-lg sm:text-xl tracking-tight text-slate-900">
                  Career<span className="text-indigo-600">Peak</span> ATS
                </span>
                <span className="px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 shadow-2xs">
                  PRO EDITION
                </span>
              </div>
              <p className="text-xs text-slate-500 font-semibold hidden sm:block">
                {language === 'en'
                  ? 'Premium 100% ATS Compliant Resume Generator'
                  : 'Generator Resume Premium 100% ATS Compliant'}
              </p>
            </div>
          </div>

          {/* Center: Sidebar Drawer Trigger Button (Hamburger Menu Icon) */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsDrawerOpen(true)}
              className="flex items-center gap-2.5 px-4 py-2 bg-slate-100/90 hover:bg-indigo-50 text-slate-800 hover:text-indigo-700 border border-slate-200/90 hover:border-indigo-300 rounded-2xl transition shadow-2xs font-extrabold text-xs sm:text-sm active:scale-98"
              title="Buka Sidebar Pilihan Template & Pengaturan"
            >
              <Menu size={20} className="text-indigo-600" />
              <span className="flex items-center gap-1.5">
                <span className="text-slate-500 font-semibold hidden md:inline">
                  {language === 'en' ? 'Template:' : 'Template:'}
                </span>
                <span className="text-indigo-700 font-black">{activeTemplateObj.label}</span>
              </span>
              <span className="hidden lg:inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse ml-0.5"></span>
            </button>
          </div>

          {/* Right CTA Area */}
          <div className="flex items-center gap-3 shrink-0">
            {/* ATS Score Indicator Button */}
            <button
              type="button"
              onClick={onOpenAtsModal}
              className={`flex items-center gap-2 px-4 py-2 rounded-2xl border text-xs sm:text-sm font-extrabold transition shadow-2xs ${getScoreColor(
                atsAnalysis.score
              )}`}
              title="Klik untuk melihat evaluasi skor ATS lengkap"
            >
              <Sparkles size={16} className="animate-pulse" />
              <span>{language === 'en' ? 'ATS Score:' : 'Skor ATS:'} {atsAnalysis.score}%</span>
            </button>

            {/* Download PDF Button */}
            <button
              type="button"
              onClick={onPrint}
              className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-bold px-4 sm:px-5 py-2.5 rounded-2xl shadow-md shadow-indigo-600/25 transition active:scale-95"
              title="Cetak & Simpan Dokumen PDF"
            >
              <Printer size={17} />
              <span>Download PDF</span>
            </button>
          </div>
        </div>
      </header>

      {/* SLIDE-OVER SIDEBAR DRAWER (Triggered by 3-Line Hamburger Menu Icon) */}
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop Blur Overlay */}
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity animate-fade-in"
            onClick={() => setIsDrawerOpen(false)}
          />

          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col border-l border-slate-200">
              {/* Drawer Header */}
              <div className="px-6 py-5 bg-gradient-to-r from-slate-900 to-indigo-950 text-white flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-bold shadow-xs">
                    <Layers size={18} />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-base tracking-tight">
                      {language === 'en' ? 'Select ATS Template' : 'Pilih Template CV ATS'}
                    </h3>
                    <p className="text-[11px] text-slate-300 font-medium">
                      {language === 'en' ? '5 ATS-Verified Resume Layouts' : '5 Pilihan Tata Letak Lolos Parsing ATS'}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setIsDrawerOpen(false)}
                  className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition"
                  title="Tutup Sidebar"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Drawer Content */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {/* Template Cards List */}
                <div className="space-y-3">
                  <h4 className="text-xs font-extrabold uppercase tracking-widest text-slate-500 flex items-center gap-1.5">
                    <span>{language === 'en' ? 'Available Templates' : 'Koleksi Template Resmi'}</span>
                  </h4>

                  <div className="space-y-3">
                    {templateOptions.map((t) => {
                      const isSelected = template === t.id;
                      return (
                        <div
                          key={t.id}
                          onClick={() => handleSelectTemplate(t.id)}
                          className={`p-4 rounded-2xl border-2 transition-all cursor-pointer select-none space-y-2 relative ${
                            isSelected
                              ? 'bg-indigo-50/70 border-indigo-600 shadow-md shadow-indigo-600/10'
                              : 'bg-white hover:bg-slate-50 border-slate-200 hover:border-slate-300 shadow-xs'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <span
                                className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold ${
                                  isSelected
                                    ? 'bg-indigo-600 text-white'
                                    : 'bg-slate-100 text-slate-700 border border-slate-200'
                                }`}
                              >
                                {isSelected ? <Check size={14} /> : <Layers size={13} />}
                              </span>
                              <h5 className="font-extrabold text-slate-900 text-sm">
                                {t.label}
                              </h5>
                            </div>

                            <span
                              className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${
                                isSelected
                                  ? 'bg-indigo-600 text-white border-indigo-600'
                                  : 'bg-slate-100 text-slate-700 border-slate-200'
                              }`}
                            >
                              {t.tag}
                            </span>
                          </div>

                          <p className="text-xs text-slate-600 font-medium leading-relaxed">
                            {t.desc}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Drawer Footer Settings */}
                <div className="pt-4 border-t border-slate-200 space-y-3">
                  <h4 className="text-xs font-extrabold uppercase tracking-widest text-slate-500 flex items-center gap-1.5">
                    <Globe size={13} className="text-indigo-600" />
                    <span>{language === 'en' ? 'Language Setting' : 'Pengaturan Bahasa'}</span>
                  </h4>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => onLanguageChange('id')}
                      className={`flex items-center justify-center gap-2 p-3 rounded-xl border text-xs font-bold transition ${
                        language === 'id'
                          ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                          : 'bg-slate-50 hover:bg-slate-100 text-slate-800 border-slate-200'
                      }`}
                    >
                      <span>🇮🇩</span>
                      <span>Bahasa Indonesia</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onLanguageChange('en')}
                      className={`flex items-center justify-center gap-2 p-3 rounded-xl border text-xs font-bold transition ${
                        language === 'en'
                          ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                          : 'bg-slate-50 hover:bg-slate-100 text-slate-800 border-slate-200'
                      }`}
                    >
                      <span>🇬🇧</span>
                      <span>English (US)</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
