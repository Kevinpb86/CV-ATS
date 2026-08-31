'use client';

import React, { useState, useRef } from 'react';
import { CVData } from '@/types/cv';
import { PersonalInfoForm } from './PersonalInfoForm';
import { SummaryForm } from './SummaryForm';
import { ExperienceForm } from './ExperienceForm';
import { EducationForm } from './EducationForm';
import { SkillsForm } from './SkillsForm';
import { ProjectsForm } from './ProjectsForm';
import { CertificationsForm } from './CertificationsForm';
import {
  User,
  FileText,
  Briefcase,
  GraduationCap,
  Code,
  FolderGit2,
  Award,
  Download,
  Upload,
  RefreshCw,
  RotateCcw
} from 'lucide-react';
import { exportCVToJSON, importCVFromJSON } from '@/utils/storage';
import { SAMPLE_CV_DATA, EMPTY_CV_DATA } from '@/utils/defaultData';

interface EditorSidebarProps {
  data: CVData;
  onChange: (data: CVData) => void;
}

type TabType = 'personal' | 'summary' | 'experience' | 'education' | 'skills' | 'projects' | 'certifications';

export const EditorSidebar: React.FC<EditorSidebarProps> = ({ data, onChange }) => {
  const [activeTab, setActiveTab] = useState<TabType>('personal');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const tabs: { id: TabType; label: string; icon: React.ReactNode; count?: number }[] = [
    { id: 'personal', label: 'Data Pribadi', icon: <User size={15} /> },
    { id: 'summary', label: 'Ringkasan', icon: <FileText size={15} /> },
    {
      id: 'experience',
      label: 'Pengalaman',
      icon: <Briefcase size={15} />,
      count: data.experiences.length
    },
    {
      id: 'education',
      label: 'Pendidikan',
      icon: <GraduationCap size={15} />,
      count: data.education.length
    },
    {
      id: 'skills',
      label: 'Keahlian',
      icon: <Code size={15} />,
      count: data.skills.reduce((acc, cat) => acc + cat.items.length, 0)
    },
    {
      id: 'projects',
      label: 'Proyek',
      icon: <FolderGit2 size={15} />,
      count: data.projects.length
    },
    {
      id: 'certifications',
      label: 'Sertifikasi',
      icon: <Award size={15} />,
      count: data.certifications.length
    }
  ];

  const handleLoadSample = () => {
    if (confirm('Muat contoh data CV ATS lengkap? Data saat ini akan digantikan dengan template contoh.')) {
      onChange(SAMPLE_CV_DATA);
    }
  };

  const handleClear = () => {
    if (confirm('Kosongkan semua isian CV? Tindakan ini tidak dapat dibatalkan jika belum diekspor ke JSON.')) {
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
      alert('Data CV berhasil diimpor!');
    } catch (err: any) {
      alert(`Gagal mengimpor data: ${err.message || 'File tidak valid'}`);
    }
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="flex flex-col h-full bg-slate-900/90 border border-slate-800 rounded-xl overflow-hidden shadow-2xl">
      {/* Tab Navigation Strip */}
      <div className="flex border-b border-slate-800 bg-slate-950/70 overflow-x-auto scrollbar-none px-2 pt-2 gap-1 select-none">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-t-lg transition whitespace-nowrap border-t border-x ${
                isActive
                  ? 'bg-slate-900 text-indigo-400 border-slate-700/80 border-b-transparent shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 border-transparent hover:bg-slate-900/40'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
              {typeof tab.count === 'number' && tab.count > 0 && (
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                    isActive ? 'bg-indigo-950 text-indigo-300' : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {tab.count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Main Tab Content Scroll Area */}
      <div className="flex-1 overflow-y-auto p-5">
        {activeTab === 'personal' && (
          <PersonalInfoForm
            data={data.personalInfo}
            onChange={(personalInfo) => onChange({ ...data, personalInfo })}
          />
        )}

        {activeTab === 'summary' && (
          <SummaryForm
            summary={data.summary}
            onChange={(summary) => onChange({ ...data, summary })}
          />
        )}

        {activeTab === 'experience' && (
          <ExperienceForm
            experiences={data.experiences}
            onChange={(experiences) => onChange({ ...data, experiences })}
          />
        )}

        {activeTab === 'education' && (
          <EducationForm
            education={data.education}
            onChange={(education) => onChange({ ...data, education })}
          />
        )}

        {activeTab === 'skills' && (
          <SkillsForm
            skills={data.skills}
            onChange={(skills) => onChange({ ...data, skills })}
          />
        )}

        {activeTab === 'projects' && (
          <ProjectsForm
            projects={data.projects}
            onChange={(projects) => onChange({ ...data, projects })}
          />
        )}

        {activeTab === 'certifications' && (
          <CertificationsForm
            certifications={data.certifications}
            onChange={(certifications) => onChange({ ...data, certifications })}
          />
        )}
      </div>

      {/* Bottom Management Bar */}
      <div className="p-3 bg-slate-950 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleLoadSample}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white transition font-medium text-[11px]"
            title="Muat Data Contoh"
          >
            <RefreshCw size={12} />
            <span>Contoh Data</span>
          </button>
          <button
            type="button"
            onClick={handleClear}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-800/80 hover:bg-rose-950/50 hover:text-rose-300 text-slate-400 transition font-medium text-[11px]"
            title="Kosongkan Semua Form"
          >
            <RotateCcw size={12} />
            <span>Reset</span>
          </button>
        </div>

        <div className="flex items-center gap-2">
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
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white transition font-medium text-[11px]"
            title="Buka File JSON CV Sebelumnya"
          >
            <Upload size={12} />
            <span>Import JSON</span>
          </button>
          <button
            type="button"
            onClick={handleExportJSON}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-indigo-950/60 hover:bg-indigo-900/80 text-indigo-300 hover:text-indigo-200 border border-indigo-800/50 transition font-medium text-[11px]"
            title="Simpan File JSON Cadangan"
          >
            <Download size={12} />
            <span>Backup JSON</span>
          </button>
        </div>
      </div>
    </div>
  );
};
