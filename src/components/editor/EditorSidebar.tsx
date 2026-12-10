'use client';

import React, { useState, useRef } from 'react';
import { CVData, CVSectionKey, Language } from '@/types/cv';
import { PersonalInfoForm } from './PersonalInfoForm';
import { ExperienceForm } from './ExperienceForm';
import { EducationForm } from './EducationForm';
import { SkillsForm } from './SkillsForm';
import { ProjectsForm } from './ProjectsForm';
import { CertificationsForm } from './CertificationsForm';
import { CoverLetterForm } from './CoverLetterForm';
import {
  User,
  Briefcase,
  GraduationCap,
  Code,
  FolderGit2,
  Award,
  RefreshCw,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  FileText
} from 'lucide-react';
import { SAMPLE_CV_DATA, SAMPLE_CV_DATA_EN, EMPTY_CV_DATA } from '@/utils/defaultData';
import { getTranslation } from '@/utils/translations';

interface EditorSidebarProps {
  data: CVData;
  onChange: (data: CVData) => void;
  language: Language;
}

type TabType = 'personal' | 'experience' | 'education' | 'skills' | 'projects' | 'certifications' | 'coverletter';

export const EditorSidebar: React.FC<EditorSidebarProps> = ({ data, onChange, language }) => {
  const [activeTab, setActiveTab] = useState<TabType>('personal');
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const t = getTranslation(language);

  const tabs: { id: TabType; label: string; icon: React.ReactNode; count?: number }[] = [
    {
      id: 'personal',
      label: t.tabPersonal,
      icon: <User size={14} />
    },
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
    },
    {
      id: 'coverletter',
      label: language === 'en' ? 'Cover Letter' : 'Surat Lamaran',
      icon: <FileText size={14} />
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
      : 'Kosongkan semua isian CV? Tindakan ini tidak dapat dibatalkan.';
    if (confirm(confirmMsg)) {
      onChange(EMPTY_CV_DATA);
    }
  };

  return (
    <div className="flex flex-col bg-white border-2 border-slate-300 rounded-3xl overflow-hidden shadow-xl shadow-slate-200/40">
      {/* Top Header Controls */}
      <div className="px-4 py-3 bg-slate-50/90 border-b border-slate-200/80 flex items-center justify-between gap-3 select-none">
        <div className="flex items-center gap-2 shrink-0">
          <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-rose-600 to-red-600 animate-pulse"></span>
          <h2 className="text-xs font-black uppercase tracking-widest text-slate-800">
            {t.navTitle}
          </h2>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={handleLoadSample}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-200/80 shadow-2xs font-extrabold text-xs transition"
            title={t.btnSample}
          >
            <RefreshCw size={14} className="text-rose-600" />
            <span className="hidden sm:inline">{t.btnSample}</span>
          </button>

          <button
            type="button"
            onClick={handleClear}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white hover:bg-rose-50 text-slate-600 hover:text-rose-600 border border-slate-200/80 shadow-2xs font-extrabold text-xs transition"
            title={t.btnReset}
          >
            <RotateCcw size={14} />
            <span className="hidden sm:inline">{t.btnReset}</span>
          </button>
        </div>
      </div>

      {/* Horizontal Tab Navigation Bar */}
      <div className="px-2 py-2 bg-slate-50/50 border-b border-slate-200/80 flex items-center gap-1.5 relative select-none">
        {/* Scroll Left Button */}
        <button
          type="button"
          onClick={() => handleScroll('left')}
          className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-600 hover:text-rose-600 hover:border-rose-300 shadow-2xs shrink-0 transition"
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
                className={`whitespace-nowrap flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs transition-all shrink-0 ${
                  isActive
                    ? 'bg-gradient-to-r from-rose-600 via-red-600 to-rose-700 text-white font-black shadow-md shadow-rose-600/25 tracking-wide'
                    : 'bg-white hover:bg-slate-100 text-slate-700 hover:text-slate-900 border border-slate-200/80 shadow-2xs font-extrabold'
                }`}
              >
                <span className={isActive ? 'text-white' : 'text-rose-600'}>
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
          className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-600 hover:text-rose-600 hover:border-rose-300 shadow-2xs shrink-0 transition"
          title="Scroll Right"
        >
          <ChevronRight size={14} />
        </button>
      </div>

      {/* Main Form Content Area */}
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

        {activeTab === 'coverletter' && (
          <CoverLetterForm
            data={data.coverLetter}
            onChange={(coverLetter) => onChange({ ...data, coverLetter })}
            language={language}
          />
        )}

        {/* Section Order Control */}
        <div className="mt-6 pt-4 border-t border-slate-200">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
            {language === 'en' ? 'Section Order' : 'Urutan Section CV'}
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
            {(
              data.sectionOrder || [
                'summary',
                'experiences',
                'education',
                'skills',
                'projects',
                'certifications'
              ]
            ).map((sec, idx, arr) => {
              const labels: Record<CVSectionKey, string> = {
                summary: 'Summary',
                experiences: 'Experience',
                education: 'Education',
                skills: 'Skills',
                projects: 'Projects',
                certifications: 'Certifications'
              };
              const move = (dir: -1 | 1) => {
                const target = idx + dir;
                if (target < 0 || target >= arr.length) return;
                const next = [...arr];
                [next[idx], next[target]] = [next[target], next[idx]];
                onChange({ ...data, sectionOrder: next });
              };
              return (
                <div
                  key={sec}
                  className="flex items-center justify-between gap-1 px-2 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-[11px] font-semibold text-slate-700"
                >
                  <span className="truncate">{labels[sec]}</span>
                  <div className="flex items-center gap-0.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => move(-1)}
                      disabled={idx === 0}
                      className="p-0.5 hover:bg-slate-200 rounded disabled:opacity-30 cursor-pointer"
                      title="Geser naik"
                    >
                      <ChevronLeft size={12} />
                    </button>
                    <button
                      type="button"
                      onClick={() => move(1)}
                      disabled={idx === arr.length - 1}
                      className="p-0.5 hover:bg-slate-200 rounded disabled:opacity-30 cursor-pointer"
                      title="Geser turun"
                    >
                      <ChevronRight size={12} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
