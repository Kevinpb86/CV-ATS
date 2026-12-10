'use client';

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { CVData, CVProfile, CVTemplateType, CVStyleConfig, Language } from '@/types/cv';
import { EMPTY_CV_DATA } from '@/utils/defaultData';
import { analyzeAtsCompliance } from '@/utils/atsAnalyzer';
import { decodeCVFromShareParam } from '@/utils/cvImportShare';
import {
  saveCVData,
  saveSelectedTemplate,
  loadSavedLanguage,
  saveSelectedLanguage,
  loadProfiles,
  saveProfiles,
  loadActiveProfileId,
  saveActiveProfileId
} from '@/utils/storage';
import { Navbar } from '@/components/Navbar';
import { EditorSidebar } from '@/components/editor/EditorSidebar';
import { ProfileManagerModal } from '@/components/editor/ProfileManagerModal';
import { A4PreviewContainer } from '@/components/preview/A4PreviewContainer';
import { AtsScoreModal } from '@/components/ats-checker/AtsScoreModal';
import { PrintGuideModal } from '@/components/preview/PrintGuideModal';
import { Footer } from '@/components/Footer';

import { Edit3, Eye, FileText } from 'lucide-react';

export default function HomePage() {
  const [cvData, setCvData] = useState<CVData>(EMPTY_CV_DATA);
  const [template, setTemplate] = useState<CVTemplateType>('harvard');
  const [language, setLanguage] = useState<Language>('id');
  const [docMode, setDocMode] = useState<'cv' | 'coverletter'>('cv');
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);
  const [mobileTab, setMobileTab] = useState<'editor' | 'preview'>('editor');
  const [styleConfig, setStyleConfig] = useState<CVStyleConfig>({
    fontFamily: 'Arial',
    fontSize: 'small',
    lineHeight: 1.38,
    accentColor: '#0f172a',
    alignment: 'left'
  });
  const [isMounted, setIsMounted] = useState<boolean>(false);
  const [isAtsModalOpen, setIsAtsModalOpen] = useState<boolean>(false);
  const [isPrintGuideOpen, setIsPrintGuideOpen] = useState<boolean>(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState<boolean>(false);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
  const [profiles, setProfiles] = useState<CVProfile[]>([]);
  const [activeProfileId, setActiveProfileId] = useState<string>('default');
  const [history, setHistory] = useState<CVData[]>([EMPTY_CV_DATA]);
  const [historyIndex, setHistoryIndex] = useState<number>(0);

  // Load from localStorage on client mount
  useEffect(() => {
    const loadedProfiles = loadProfiles();
    const savedActiveId = loadActiveProfileId();
    const active = loadedProfiles.find((p) => p.id === savedActiveId) || loadedProfiles[0];
    const savedLang = loadSavedLanguage();

    let initialData = active.data;
    if (typeof window !== 'undefined' && window.location.hash.startsWith('#cv=')) {
      const shared = decodeCVFromShareParam(window.location.hash.slice(4));
      if (shared) {
        initialData = shared;
      }
    }

    setProfiles(loadedProfiles);
    setActiveProfileId(active.id);
    setCvData(initialData);
    setTemplate(active.template);
    setHistory([initialData]);
    setHistoryIndex(0);
    setLanguage(savedLang);
    setIsMounted(true);
  }, []);

  const updateCvData = useCallback(
    (updater: CVData | ((prev: CVData) => CVData)) => {
      setCvData((prev) => {
        const next = typeof updater === 'function' ? updater(prev) : updater;
        setHistory((h) => {
          const sliced = h.slice(0, historyIndex + 1);
          const updated = [...sliced, next].slice(-30);
          setHistoryIndex(updated.length - 1);
          return updated;
        });
        return next;
      });
    },
    [historyIndex]
  );

  const canUndo = historyIndex > 0;
  const canRedo = historyIndex < history.length - 1;

  const handleUndo = useCallback(() => {
    if (!canUndo) return;
    const nextIndex = historyIndex - 1;
    setHistoryIndex(nextIndex);
    setCvData(history[nextIndex]);
  }, [canUndo, history, historyIndex]);

  const handleRedo = useCallback(() => {
    if (!canRedo) return;
    const nextIndex = historyIndex + 1;
    setHistoryIndex(nextIndex);
    setCvData(history[nextIndex]);
  }, [canRedo, history, historyIndex]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && !e.shiftKey) {
        const tag = (e.target as HTMLElement)?.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA') return;
        e.preventDefault();
        handleUndo();
      } else if (
        ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') ||
        ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'z')
      ) {
        const tag = (e.target as HTMLElement)?.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA') return;
        e.preventDefault();
        handleRedo();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleUndo, handleRedo]);

  // Save to localStorage on change & sync active profile
  useEffect(() => {
    if (isMounted) {
      saveCVData(cvData);
      setProfiles((prev) => {
        const updated = prev.map((p) =>
          p.id === activeProfileId
            ? { ...p, data: cvData, template, updatedAt: new Date().toISOString() }
            : p
        );
        saveProfiles(updated);
        return updated;
      });
    }
  }, [cvData, template, activeProfileId, isMounted]);

  useEffect(() => {
    if (isMounted) {
      saveActiveProfileId(activeProfileId);
    }
  }, [activeProfileId, isMounted]);

  useEffect(() => {
    if (isMounted) {
      saveSelectedTemplate(template);
    }
  }, [template, isMounted]);

  useEffect(() => {
    if (isMounted) {
      saveSelectedLanguage(language);
    }
  }, [language, isMounted]);

  // Compute live ATS score analysis
  const atsAnalysis = useMemo(() => {
    return analyzeAtsCompliance(cvData);
  }, [cvData]);

  // Print PDF handling
  const handlePrintRequest = () => {
    setIsPrintGuideOpen(true);
  };

  const handleExecutePrint = () => {
    setTimeout(() => {
      window.print();
    }, 150);
  };

  // Add matched skills from JobMatcherModal
  const handleAddSkillsFromMatcher = (newSkills: string[]) => {
    setCvData((prev) => {
      const existingSkills = [...prev.skills];
      if (existingSkills.length > 0) {
        const firstCat = { ...existingSkills[0] };
        const combined = Array.from(new Set([...firstCat.items, ...newSkills]));
        firstCat.items = combined;
        existingSkills[0] = firstCat;
      } else {
        existingSkills.push({
          id: 'skill-new',
          category: language === 'en' ? 'Core Competencies' : 'Keahlian Utama',
          items: newSkills
        });
      }
      return { ...prev, skills: existingSkills };
    });
  };

  const activeProfile = profiles.find((p) => p.id === activeProfileId);

  const handleSelectProfile = (id: string) => {
    const target = profiles.find((p) => p.id === id);
    if (!target) return;
    setActiveProfileId(target.id);
    setCvData(target.data);
    setTemplate(target.template);
    setHistory([target.data]);
    setHistoryIndex(0);
  };

  const handleCreateProfile = (name: string) => {
    const newProfile: CVProfile = {
      id: `profile-${Date.now()}`,
      name,
      updatedAt: new Date().toISOString(),
      data: EMPTY_CV_DATA,
      template: 'harvard'
    };
    const updated = [...profiles, newProfile];
    setProfiles(updated);
    saveProfiles(updated);
    setActiveProfileId(newProfile.id);
    setCvData(newProfile.data);
    setTemplate(newProfile.template);
    setHistory([newProfile.data]);
    setHistoryIndex(0);
  };

  const handleDuplicateProfile = (id: string) => {
    const source = profiles.find((p) => p.id === id);
    if (!source) return;
    const copy: CVProfile = {
      id: `profile-${Date.now()}`,
      name: `${source.name} (Salinan)`,
      updatedAt: new Date().toISOString(),
      data: JSON.parse(JSON.stringify(source.data)),
      template: source.template
    };
    const updated = [...profiles, copy];
    setProfiles(updated);
    saveProfiles(updated);
    setActiveProfileId(copy.id);
    setCvData(copy.data);
    setTemplate(copy.template);
    setHistory([copy.data]);
    setHistoryIndex(0);
  };

  const handleRenameProfile = (id: string, newName: string) => {
    const updated = profiles.map((p) => (p.id === id ? { ...p, name: newName } : p));
    setProfiles(updated);
    saveProfiles(updated);
  };

  const handleDeleteProfile = (id: string) => {
    if (profiles.length <= 1) return;
    const updated = profiles.filter((p) => p.id !== id);
    setProfiles(updated);
    saveProfiles(updated);
    if (id === activeProfileId) {
      const fallback = updated[0];
      setActiveProfileId(fallback.id);
      setCvData(fallback.data);
      setTemplate(fallback.template);
      setHistory([fallback.data]);
      setHistoryIndex(0);
    }
  };

  return (
    <div
      className={`flex flex-col min-h-screen overflow-x-hidden transition-colors duration-200 ${
        isDarkMode ? 'bg-slate-950 text-slate-100' : 'bg-[#f8fafc] text-slate-900'
      }`}
    >
      {/* Top Navbar Header with Push Sidebar Drawer */}
      <Navbar
        template={template}
        onTemplateChange={setTemplate}
        language={language}
        onLanguageChange={setLanguage}
        atsAnalysis={atsAnalysis}
        onOpenAtsModal={() => setIsAtsModalOpen(true)}
        onPrint={handlePrintRequest}
        cvData={cvData}
        onAddSkills={handleAddSkillsFromMatcher}
        isSidebarOpen={isSidebarOpen}
        onToggleSidebar={() => setIsSidebarOpen((prev) => !prev)}
        onOpenProfileManager={() => setIsProfileModalOpen(true)}
        activeProfileName={activeProfile?.name}
        canUndo={canUndo}
        canRedo={canRedo}
        onUndo={handleUndo}
        onRedo={handleRedo}
        isDarkMode={isDarkMode}
        onToggleDarkMode={() => setIsDarkMode((prev) => !prev)}
      />

      {/* Main Content Area that smoothly SHIFTS to the right when sidebar opens (KaHejo-style push layout) */}
      <div
        className={`flex flex-col flex-1 transition-all duration-300 ease-in-out ${
          isSidebarOpen ? 'lg:pl-72' : 'pl-0'
        }`}
      >
        {/* Mobile Segmented View Switcher (Visible only on screens < lg) */}
        <div className="lg:hidden px-3 pt-3">
          <div className="flex items-center p-1 bg-slate-200/90 rounded-2xl border border-slate-300 shadow-2xs">
            <button
              type="button"
              onClick={() => setMobileTab('editor')}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-black transition cursor-pointer ${
                mobileTab === 'editor'
                  ? 'bg-white text-rose-600 shadow-xs'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              <Edit3 size={15} />
              <span>1. Isi Formulir</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileTab('preview')}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-black transition cursor-pointer ${
                mobileTab === 'preview'
                  ? 'bg-white text-rose-600 shadow-xs'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              <Eye size={15} />
              <span>2. Pratinjau A4 ({atsAnalysis.score}%)</span>
            </button>
          </div>
        </div>

        <main className="max-w-[1720px] w-full mx-auto px-3 sm:px-4 lg:px-6 pt-3 sm:pt-4 pb-0 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left Column: Form Editor (Visible on desktop or when mobileTab === 'editor') */}
          <section
            className={`lg:col-span-6 xl:col-span-6 flex-col ${
              mobileTab === 'editor' ? 'flex' : 'hidden lg:flex'
            }`}
            aria-label="Editor Form CV"
          >
            <EditorSidebar data={cvData} onChange={updateCvData} language={language} />
          </section>

          {/* Right Column: Live A4 Preview (Visible on desktop or when mobileTab === 'preview') */}
          <section
            className={`lg:col-span-6 xl:col-span-6 flex-col ${
              mobileTab === 'preview' ? 'flex' : 'hidden lg:flex'
            }`}
            aria-label="Pratinjau Lembar A4"
          >
            <A4PreviewContainer
              data={cvData}
              template={template}
              styleConfig={styleConfig}
              onStyleConfigChange={setStyleConfig}
              onPrintRequest={handlePrintRequest}
              language={language}
              docMode={docMode}
              onDocModeChange={setDocMode}
            />
          </section>
        </main>

        {/* Floating Quick Action Button on Mobile (When editing form) */}
        {mobileTab === 'editor' && (
          <button
            type="button"
            onClick={() => {
              setMobileTab('preview');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="lg:hidden fixed bottom-5 right-4 z-40 flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-rose-600 via-red-600 to-rose-700 hover:from-rose-700 hover:to-red-700 text-white rounded-2xl shadow-xl shadow-rose-600/40 text-xs font-black active:scale-95 transition cursor-pointer"
          >
            <Eye size={16} />
            <span>Lihat Hasil CV</span>
          </button>
        )}

        {/* Floating Quick Action Button on Mobile (When previewing CV) */}
        {mobileTab === 'preview' && (
          <button
            type="button"
            onClick={() => {
              setMobileTab('editor');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="lg:hidden fixed bottom-5 right-4 z-40 flex items-center gap-2 px-4 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-2xl shadow-xl shadow-slate-900/40 text-xs font-black active:scale-95 transition cursor-pointer"
          >
            <Edit3 size={16} />
            <span>Kembali Edit Form</span>
          </button>
        )}

        {/* Footer */}
        <Footer />
      </div>

      {/* ATS Score & Audit Modal */}
      <ProfileManagerModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        profiles={profiles}
        activeProfileId={activeProfileId}
        onSelectProfile={handleSelectProfile}
        onCreateProfile={handleCreateProfile}
        onDuplicateProfile={handleDuplicateProfile}
        onRenameProfile={handleRenameProfile}
        onDeleteProfile={handleDeleteProfile}
        onImportData={(imported) => updateCvData(imported)}
        activeCvData={cvData}
      />

      <AtsScoreModal
        isOpen={isAtsModalOpen}
        onClose={() => setIsAtsModalOpen(false)}
        analysis={atsAnalysis}
      />

      {/* Print / Save as PDF Guide Modal */}
      <PrintGuideModal
        isOpen={isPrintGuideOpen}
        onClose={() => setIsPrintGuideOpen(false)}
        onConfirmPrint={handleExecutePrint}
      />
    </div>
  );
}
