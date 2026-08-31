'use client';

import React, { useState, useRef } from 'react';
import { CVData, Language } from '@/types/cv';
import { PersonalInfoForm } from './PersonalInfoForm';
import { ExperienceForm } from './ExperienceForm';
import { EducationForm } from './EducationForm';
import { SkillsForm } from './SkillsForm';
import { ProjectsForm } from './ProjectsForm';
import { CertificationsForm } from './CertificationsForm';
import {
  User,
  Briefcase,
  GraduationCap,
  Code,
  FolderGit2,
  Award,
  Download,
  Upload,
  RefreshCw,
  RotateCcw,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { exportCVToJSON, importCVFromJSON } from '@/utils/storage';
import { SAMPLE_CV_DATA, SAMPLE_CV_DATA_EN, EMPTY_CV_DATA } from '@/utils/defaultData';
import { getTranslation } from '@/utils/translations';

interface EditorSidebarProps {
  data: CVData;
  onChange: (data: CVData) => void;
  language: Language;
}

type TabType = 'personal' | 'experience' | 'education' | 'skills' | 'projects' | 'certifications';

export const EditorSidebar: React.FC<EditorSidebarProps> = ({ data, onChange, language }) => {
  const [activeTab, setActiveTab] = useState<TabType>('personal');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const t = getTranslation(language);

  const tabs: { id: TabType; label: string; icon: React.ReactNode; count?: number }[] = [
    { id: 'personal', label: t.tabPersonal, icon: <User size={14} /> },
    {
      id: 'experience',
      label: t.tabExperience,
      icon: <Briefcase size={14} />,
      count: data.experiences.length
    },
    {
      id: 'education',
      label: t.tabEducation,
      icon: <GraduationCap size={14} />,
      count: data.education.length
    },
    {
      id: 'skills',
      label: t.tabSkills,
      icon: <Code size={14} />,
      count: data.skills.reduce((acc, cat) => acc + cat.items.length, 0)
    },
    {
      id: 'projects',
      label: t.tabProjects,
      icon: <FolderGit2 size={14} />,
      count: data.projects.length
    },
    {
      id: 'certifications',
      label: t.tabCertifications,
      icon: <Award size={14} />,
      count: data.certifications.length
    }
  ];

  const handleScroll = (direction: 'left' | 'right') => {
    if (!scrollContainerRef.current) return;
    const scrollAmount = 200;
    scrollContainerRef.current.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth'
    });
  };

  const handleLoadSample = () => {
    const confirmMsg = language === 'en'
      ? 'Load full sample ATS resume data?'
      : 'Muat contoh data CV ATS lengkap? Data saat ini akan digantikan dengan template contoh.';
    if (confirm(confirmMsg)) {
      onChange(language === 'en' ? SAMPLE_CV_DATA_EN : SAMPLE_CV_DATA);
    }
  };

  const handleClear = () => {
    const confirmMsg = language === 'en'
      ? 'Clear all resume fields?'
      : 'Kosongkan semua isian CV? Tindakan ini tidak dapat dibatalkan jika belum diekspor ke JSON.';
    if (confirm(confirmMsg)) {
      onChange(EMPTY_CV_DATA);
    }
  };

  const handleExportJSON = () => {
    exportCVToJSON(data);
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const importedData = await importCVFromJSON(file);
      onChange(importedData);
      alert(language === 'en' ? 'CV Data imported successfully!' : 'Data CV berhasil diimpor!');
    } catch (err: any) {
      alert(`Import error: ${err.message || 'Invalid file'}`);
    }
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="flex flex-col bg-white border border-slate-200/80 rounded-3xl overflow-hidden shadow-xl shadow-slate-200/40">
      {/* Top Header Controls */}
      <div className="px-4 py-3 bg-slate-50/90 border-b border-slate-200/80 flex items-center justify-between gap-3 select-none">
        <div className="flex items-center gap-2 shrink-0">
          <span className="w-2.5 h-2.5 rounded-full bg-indigo-600 animate-pulse"></span>
          <h2 className="text-xs font-extrabold uppercase tracking-widest text-slate-800">
            {t.navTitle}
          </h2>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={handleLoadSample}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 shadow-2xs font-bold text-[10px] transition"
            title={t.btnSample}
          >
            <RefreshCw size={11} className="text-indigo-600" />
            <span className="hidden sm:inline">{t.btnSample}</span>
          </button>
          <button
            type="button"
            onClick={handleClear}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white hover:bg-rose-50 text-slate-600 hover:text-rose-600 border border-slate-200 shadow-2xs font-bold text-[10px] transition"
            title={t.btnReset}
          >
            <RotateCcw size={11} />
            <span className="hidden sm:inline">{t.btnReset}</span>
          </button>

          <input
            type="file"
            ref={fileInputRef}
            onChange={handleImportFile}
            accept=".json,application/json"
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 shadow-2xs font-bold text-[10px] transition"
            title={t.btnImport}
          >
            <Upload size={11} className="text-indigo-600" />
            <span className="hidden sm:inline">{t.btnImport}</span>
          </button>
          <button
            type="button"
            onClick={handleExportJSON}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 font-extrabold text-[10px] transition shadow-2xs"
            title={t.btnBackup}
          >
            <Download size={11} />
            <span className="hidden sm:inline">{t.btnBackup}</span>
          </button>
        </div>
      </div>

      {/* Horizontal Tab Navigation Bar with Smooth Scroll Arrows */}
      <div className="px-2 py-2 bg-slate-50/50 border-b border-slate-200/80 flex items-center gap-1.5 relative select-none">
        {/* Scroll Left Button */}
        <button
          type="button"
          onClick={() => handleScroll('left')}
          className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-600 hover:text-indigo-600 hover:border-indigo-300 shadow-2xs shrink-0 transition"
          title="Scroll Left"
        >
          <ChevronLeft size={14} />
        </button>

        {/* Scrollable Tabs Track */}
        <div
          ref={scrollContainerRef}
          className="flex-1 flex items-center gap-1.5 overflow-x-auto scroll-smooth scrollbar-none py-0.5 px-0.5"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`whitespace-nowrap flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all shrink-0 ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                    : 'bg-white hover:bg-slate-100 text-slate-600 hover:text-slate-900 border border-slate-200/80 shadow-2xs'
                }`}
              >
                <span className={isActive ? 'text-white' : 'text-indigo-600'}>
                  {tab.icon}
                </span>
                <span>{tab.label}</span>
                {typeof tab.count === 'number' && tab.count > 0 && (
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono font-extrabold ${
                      isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-700 border border-slate-200'
                    }`}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Scroll Right Button */}
        <button
          type="button"
          onClick={() => handleScroll('right')}
          className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-600 hover:text-indigo-600 hover:border-indigo-300 shadow-2xs shrink-0 transition"
          title="Scroll Right"
        >
          <ChevronRight size={14} />
        </button>
      </div>

      {/* Main Form Content Area - Natural Flow (No separate inner scrollbar) */}
      <div className="p-4 sm:p-5 bg-white">
        {activeTab === 'personal' && (
          <PersonalInfoForm
            data={data.personalInfo}
            onChange={(personalInfo) => onChange({ ...data, personalInfo })}
            summary={data.summary}
            onSummaryChange={(summary) => onChange({ ...data, summary })}
            language={language}
          />
        )}

        {activeTab === 'experience' && (
          <ExperienceForm
            experiences={data.experiences}
            onChange={(experiences) => onChange({ ...data, experiences })}
            language={language}
          />
        )}

        {activeTab === 'education' && (
          <EducationForm
            education={data.education}
            onChange={(education) => onChange({ ...data, education })}
            language={language}
          />
        )}

        {activeTab === 'skills' && (
          <SkillsForm
            skills={data.skills}
            onChange={(skills) => onChange({ ...data, skills })}
            language={language}
          />
        )}

        {activeTab === 'projects' && (
          <ProjectsForm
            projects={data.projects}
            onChange={(projects) => onChange({ ...data, projects })}
            language={language}
          />
        )}

        {activeTab === 'certifications' && (
          <CertificationsForm
            certifications={data.certifications}
            onChange={(certifications) => onChange({ ...data, certifications })}
            language={language}
          />
        )}
      </div>
    </div>
  );
};
