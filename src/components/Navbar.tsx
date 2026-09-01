'use client';

import React, { useState } from 'react';
import { CVTemplateType, AtsAnalysisResult, Language, CVData } from '@/types/cv';
import {
  Sparkles,
  Printer,
  Layers,
  TrendingUp,
  Menu,
  X,
  Check,
  Globe,
  Target,
  FileCheck,
  FileText,
  Award,
  Cpu,
  Feather,
  Briefcase
} from 'lucide-react';
import { JobMatcherModal } from '@/components/ats-checker/JobMatcherModal';

interface NavbarProps {
  template: CVTemplateType;
  onTemplateChange: (t: CVTemplateType) => void;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  atsAnalysis: AtsAnalysisResult;
  onOpenAtsModal: () => void;
  onPrint: () => void;
  cvData: CVData;
  onAddSkills: (skills: string[]) => void;
  isSidebarOpen: boolean;
  onToggleSidebar: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  template,
  onTemplateChange,
  language,
  onLanguageChange,
  atsAnalysis,
  onOpenAtsModal,
  onPrint,
  cvData,
  onAddSkills,
  isSidebarOpen,
  onToggleSidebar
}) => {
  const [isJobMatcherOpen, setIsJobMatcherOpen] = useState<boolean>(false);

  const getScoreColor = (score: number) => {
    if (score >= 85) return 'bg-emerald-50 text-emerald-700 border-emerald-300 hover:bg-emerald-100/90';
    if (score >= 70) return 'bg-amber-50 text-amber-700 border-amber-300 hover:bg-amber-100/90';
    return 'bg-rose-50 text-rose-700 border-rose-300 hover:bg-rose-100/90';
  };

  const templateOptions: {
    id: CVTemplateType;
    label: string;
    desc: string;
    tag: string;
    icon: React.ReactNode;
  }[] = [
    {
      id: 'harvard',
      label: 'Harvard Classic',
      desc: 'Standar Ivy League disukai 98% BUMN & Korporat',
      tag: 'Korporat',
      icon: <Award size={17} />
    },
    {
      id: 'modern',
      label: 'Modern Clean',
      desc: 'Aksen bersih profesional muda & startup',
      tag: 'Modern',
      icon: <Layers size={17} />
    },
    {
      id: 'executive',
      label: 'Executive Ivy',
      desc: 'Layout premium tegas untuk Senior & Lead',
      tag: 'Executive',
      icon: <Briefcase size={17} />
    },
    {
      id: 'tech',
      label: 'Compact Tech',
      desc: 'Monospace khusus Engineer & Data Scientist',
      tag: 'Developer',
      icon: <Cpu size={17} />
    },
    {
      id: 'minimal',
      label: 'Minimalist',
      desc: 'Desain bersih optimal bidang sains & teknik',
      tag: 'Minimal',
      icon: <Feather size={17} />
    }
  ];

  const activeTemplateObj = templateOptions.find((t) => t.id === template) || templateOptions[0];

  const handleSelectTemplate = (id: CVTemplateType) => {
    onTemplateChange(id);
  };

  return (
    <>
      {/* Top Navbar Header with Smooth Shift when Sidebar Opens */}
      <header
        className={`sticky top-0 z-40 w-full bg-white/90 backdrop-blur-md border-b border-rose-100/80 shadow-xs transition-all duration-300 ease-in-out ${
          isSidebarOpen ? 'lg:pl-72' : 'pl-0'
        }`}
      >
        <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          {/* Left: 3-Lines Button (Hamburger Menu) + Logo & Brand Text */}
          <div className="flex items-center gap-3.5 shrink-0">
            {/* Tombol Tiga Garis (Toggle Sidebar) di Sebelah Kiri Logo */}
            <button
              type="button"
              onClick={onToggleSidebar}
              className={`flex items-center justify-center w-11 h-11 rounded-2xl border transition-all shadow-2xs active:scale-95 group shrink-0 cursor-pointer ${
                isSidebarOpen
                  ? 'bg-rose-600 text-white border-rose-600 shadow-rose-600/30'
                  : 'bg-gradient-to-br from-rose-50/90 to-red-50/90 hover:from-rose-100 hover:to-red-100 text-slate-800 border-rose-200/90'
              }`}
              title={isSidebarOpen ? 'Tutup Sidebar' : 'Buka Sidebar'}
            >
              <Menu
                size={22}
                className={`transition-transform ${
                  isSidebarOpen ? 'text-white rotate-90' : 'text-rose-600 group-hover:scale-110'
                }`}
              />
            </button>

            {/* Logo Icon */}
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-rose-600 via-red-600 to-rose-700 flex items-center justify-center shadow-md shadow-rose-600/30 text-white font-black text-xl shrink-0">
              <TrendingUp size={24} />
            </div>

            {/* Brand Name & Tagline */}
            <div>
              <div className="flex items-center gap-2.5">
                <span className="font-black text-lg sm:text-xl tracking-tight text-slate-900">
                  Career<span className="bg-gradient-to-r from-rose-600 to-red-600 bg-clip-text text-transparent">Peak</span> ATS
                </span>
                <span className="px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider rounded-full bg-gradient-to-r from-rose-50 to-red-50 text-rose-700 border border-rose-200/80 shadow-2xs">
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

          {/* Right CTA Area */}
          <div className="flex items-center gap-3 shrink-0">
            {/* Active Template Badge Pill */}
            <button
              type="button"
              onClick={onToggleSidebar}
              className="hidden md:flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-rose-50/70 hover:bg-rose-100 text-slate-700 border border-rose-200/70 text-xs font-extrabold shadow-2xs transition cursor-pointer"
              title="Klik untuk membuka pilihan template CV di sidebar"
            >
              <Layers size={15} className="text-rose-600" />
              <span>Template: <strong className="text-rose-700 font-black">{activeTemplateObj.label}</strong></span>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse ml-0.5"></span>
            </button>

            {/* ATS Score Indicator Button */}
            <button
              type="button"
              onClick={onOpenAtsModal}
              className={`flex items-center gap-2 px-4 py-2 rounded-2xl border text-xs sm:text-sm font-extrabold transition shadow-2xs cursor-pointer ${getScoreColor(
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
              className="flex items-center gap-2 bg-gradient-to-r from-rose-600 via-red-600 to-rose-700 hover:from-rose-700 hover:to-red-700 text-white text-xs sm:text-sm font-black px-4 sm:px-5 py-2.5 rounded-2xl shadow-md shadow-rose-600/30 transition active:scale-95 tracking-wide cursor-pointer"
              title="Cetak & Simpan Dokumen PDF"
            >
              <Printer size={17} />
              <span>Download PDF</span>
            </button>
          </div>
        </div>
      </header>

      {/* Job Matcher Modal */}
      <JobMatcherModal
        isOpen={isJobMatcherOpen}
        onClose={() => setIsJobMatcherOpen(false)}
        cvData={cvData}
        onAddSkills={onAddSkills}
        language={language}
      />

      {/* Mobile-only Backdrop Overlay */}
      {isSidebarOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-xs transition-opacity duration-300"
          onClick={onToggleSidebar}
        />
      )}

      {/* ========================================================= */}
      {/* SLICK SIDEBAR PUSH DRAWER (PERSIS SEPERTI KAHEJO) */}
      {/* ========================================================= */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-72 bg-white shadow-xl flex flex-col justify-between border-r border-slate-200 transition-transform duration-300 ease-in-out ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Sidebar Top Area */}
        <div className="flex flex-col h-full overflow-y-auto px-4 py-5 space-y-5">
          {/* Brand Logo Header */}
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-rose-600 via-red-600 to-rose-700 flex items-center justify-center text-white font-bold shadow-md shadow-rose-600/30">
                <TrendingUp size={20} />
              </div>
              <div>
                <h3 className="font-black text-base tracking-tight text-slate-900 leading-none">
                  Career<span className="text-rose-600">Peak</span>
                </h3>
                <span className="text-[10px] text-rose-600 font-extrabold uppercase tracking-wider block mt-1">
                  ATS-COMPLIANT
                </span>
              </div>
            </div>

            {/* Close Button */}
            <button
              type="button"
              onClick={onToggleSidebar}
              className="p-1.5 rounded-lg bg-slate-100 hover:bg-rose-50 text-slate-500 hover:text-rose-600 transition cursor-pointer"
              title="Tutup Sidebar"
            >
              <X size={17} />
            </button>
          </div>

          {/* User Account / Candidate Profile Card */}
          <div className="p-2.5 rounded-2xl bg-slate-50 border border-slate-200 shadow-2xs flex items-center justify-between">
            <div className="flex items-center gap-2.5 overflow-hidden">
              {cvData.personalInfo.photoUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={cvData.personalInfo.photoUrl}
                  alt={cvData.personalInfo.fullName}
                  className="w-9 h-9 rounded-xl object-cover border border-rose-500 shadow-2xs shrink-0"
                />
              ) : (
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-rose-600 to-red-600 text-white font-black text-xs flex items-center justify-center shadow-2xs shrink-0">
                  {cvData.personalInfo.fullName ? cvData.personalInfo.fullName.charAt(0).toUpperCase() : 'K'}
                </div>
              )}
              <div className="overflow-hidden">
                <p className="text-xs font-black text-slate-900 truncate leading-tight">
                  {cvData.personalInfo.fullName || 'Nama Kandidat'}
                </p>
                <p className="text-[10px] text-emerald-600 font-extrabold truncate mt-0.5 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span>Skor ATS: {atsAnalysis.score}%</span>
                </p>
              </div>
            </div>

            <div className="w-6 h-6 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-400 text-xs shrink-0">
              <Check size={13} className="text-emerald-600" />
            </div>
          </div>

          {/* MENU UTAMA (Seksi: 5 Template CV Resmi ATS) */}
          <div className="space-y-1.5">
            <p className="text-[10px] font-black uppercase tracking-wider text-slate-400 px-1 mb-2">
              {language === 'en' ? 'ATS CV TEMPLATES' : 'PILIHAN TEMPLATE CV'}
            </p>

            <div className="space-y-1">
              {templateOptions.map((t) => {
                const isSelected = template === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => handleSelectTemplate(t.id)}
                    className={`w-full p-2.5 rounded-xl transition-all text-left flex items-center justify-between cursor-pointer group ${
                      isSelected
                        ? 'bg-rose-50 text-rose-700 border border-rose-200 shadow-2xs font-extrabold'
                        : 'hover:bg-slate-50 text-slate-700 hover:text-slate-900 font-semibold'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <div
                        className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors shrink-0 ${
                          isSelected
                            ? 'bg-rose-600 text-white shadow-2xs'
                            : 'bg-slate-100 group-hover:bg-rose-50 text-slate-600 group-hover:text-rose-600'
                        }`}
                      >
                        {t.icon}
                      </div>
                      <div>
                        <p className="text-xs leading-tight">{t.label}</p>
                        <p className="text-[10px] text-slate-400 font-normal line-clamp-1">{t.tag}</p>
                      </div>
                    </div>

                    {isSelected && (
                      <span className="w-5 h-5 rounded-full bg-rose-600 text-white flex items-center justify-center shadow-2xs shrink-0">
                        <Check size={11} />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* FITUR UNGGULAN ATS (Seksi: Tools) */}
          <div className="space-y-1.5 pt-2 border-t border-slate-100">
            <p className="text-[10px] font-black uppercase tracking-wider text-slate-400 px-1 mb-2">
              {language === 'en' ? 'ATS TOOLS' : 'FITUR UNGGULAN ATS'}
            </p>

            <div className="space-y-1">
              <button
                type="button"
                onClick={() => {
                  setIsJobMatcherOpen(true);
                }}
                className="w-full p-2.5 rounded-xl hover:bg-slate-50 text-slate-700 hover:text-slate-900 transition-all text-left flex items-center justify-between cursor-pointer group"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-slate-100 group-hover:bg-rose-50 text-slate-600 group-hover:text-rose-600 flex items-center justify-center shrink-0">
                    <Target size={16} />
                  </div>
                  <div>
                    <p className="text-xs font-bold leading-tight text-slate-800">Job Description Matcher</p>
                    <p className="text-[10px] text-slate-400">Analisis kata kunci lowongan</p>
                  </div>
                </div>
                <span className="text-[10px] text-rose-600 font-black">Buka →</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onOpenAtsModal();
                }}
                className="w-full p-2.5 rounded-xl hover:bg-slate-50 text-slate-700 hover:text-slate-900 transition-all text-left flex items-center justify-between cursor-pointer group"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-slate-100 group-hover:bg-emerald-50 text-slate-600 group-hover:text-emerald-600 flex items-center justify-center shrink-0">
                    <Sparkles size={16} />
                  </div>
                  <div>
                    <p className="text-xs font-bold leading-tight text-slate-800">Audit & Skor ATS</p>
                    <p className="text-[10px] text-slate-400">Evaluasi kelengkapan berkas</p>
                  </div>
                </div>
                <span className="text-[10px] text-emerald-600 font-black">Audit →</span>
              </button>
            </div>
          </div>

          {/* PINTASAN & PENGATURAN (Seksi: Bahasa) */}
          <div className="space-y-1.5 pt-2 border-t border-slate-100">
            <p className="text-[10px] font-black uppercase tracking-wider text-slate-400 px-1 mb-2">
              {language === 'en' ? 'SHORTCUTS & SETTINGS' : 'PINTASAN & PENGATURAN'}
            </p>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onLanguageChange('id')}
                className={`flex items-center justify-center gap-1.5 p-2 rounded-xl border text-xs font-bold transition cursor-pointer ${
                  language === 'id'
                    ? 'bg-rose-600 text-white border-rose-600 shadow-2xs'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-800 border-slate-200'
                }`}
              >
                <span>🇮🇩</span>
                <span>Indonesia</span>
              </button>

              <button
                type="button"
                onClick={() => onLanguageChange('en')}
                className={`flex items-center justify-center gap-1.5 p-2 rounded-xl border text-xs font-bold transition cursor-pointer ${
                  language === 'en'
                    ? 'bg-rose-600 text-white border-rose-600 shadow-2xs'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-800 border-slate-200'
                }`}
              >
                <span>🇬🇧</span>
                <span>English</span>
              </button>
            </div>
          </div>
        </div>

        {/* Sidebar Bottom Action: Download PDF CTA (Seperti tombol Keluar Akun di KaHejo) */}
        <div className="p-4 border-t border-slate-200 bg-slate-50/80 space-y-2">
          <button
            type="button"
            onClick={() => {
              onPrint();
            }}
            className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-rose-600 via-red-600 to-rose-700 hover:from-rose-700 hover:to-red-700 text-white text-xs font-black shadow-md shadow-rose-600/30 transition flex items-center justify-center gap-2 active:scale-98 cursor-pointer"
          >
            <Printer size={15} />
            <span>Download & Cetak PDF</span>
          </button>

          <p className="text-[10px] text-slate-400 text-center font-semibold">
            CareerPeak ATS v2.0 &bull; 100% Parsing Compliant
          </p>
        </div>
      </aside>
    </>
  );
};
