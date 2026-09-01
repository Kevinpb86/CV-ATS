'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { CVData, CVTemplateType, CVStyleConfig, Language } from '@/types/cv';
import { SAMPLE_CV_DATA } from '@/utils/defaultData';
import { analyzeAtsCompliance } from '@/utils/atsAnalyzer';
import {
  loadSavedCVData,
  saveCVData,
  loadSavedTemplate,
  saveSelectedTemplate,
  loadSavedLanguage,
  saveSelectedLanguage
} from '@/utils/storage';
import { Navbar } from '@/components/Navbar';
import { EditorSidebar } from '@/components/editor/EditorSidebar';
import { A4PreviewContainer } from '@/components/preview/A4PreviewContainer';
import { AtsScoreModal } from '@/components/ats-checker/AtsScoreModal';
import { PrintGuideModal } from '@/components/preview/PrintGuideModal';
import { Footer } from '@/components/Footer';

export default function HomePage() {
  const [cvData, setCvData] = useState<CVData>(SAMPLE_CV_DATA);
  const [template, setTemplate] = useState<CVTemplateType>('harvard');
  const [language, setLanguage] = useState<Language>('id');
  const [docMode, setDocMode] = useState<'cv' | 'coverletter'>('cv');
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);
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

  // Load from localStorage on client mount
  useEffect(() => {
    const savedData = loadSavedCVData();
    const savedTpl = loadSavedTemplate();
    const savedLang = loadSavedLanguage();
    setCvData(savedData);
    setTemplate(savedTpl);
    setLanguage(savedLang);
    setIsMounted(true);
  }, []);

  // Save to localStorage on change
  useEffect(() => {
    if (!isMounted) return;
    saveCVData(cvData);
  }, [cvData, isMounted]);

  useEffect(() => {
    if (!isMounted) return;
    saveSelectedTemplate(template);
  }, [template, isMounted]);

  useEffect(() => {
    if (!isMounted) return;
    saveSelectedLanguage(language);
  }, [language, isMounted]);

  // Real-time ATS analysis
  const atsAnalysis = useMemo(() => {
    return analyzeAtsCompliance(cvData);
  }, [cvData]);

  const handlePrintRequest = () => {
    setIsPrintGuideOpen(true);
  };

  const handleExecutePrint = () => {
    setTimeout(() => {
      window.print();
    }, 150);
  };

  const handleAddSkillsFromMatcher = (newSkills: string[]) => {
    if (newSkills.length === 0) return;
    setCvData((prev) => {
      const existingSkills = [...prev.skills];
      if (existingSkills.length > 0) {
        const firstCat = { ...existingSkills[0] };
        firstCat.items = Array.from(new Set([...firstCat.items, ...newSkills]));
        existingSkills[0] = firstCat;
      } else {
        existingSkills.push({
          id: `skill-${Date.now()}`,
          category: 'Keahlian Teknis / Job Match',
          items: newSkills
        });
      }
      return { ...prev, skills: existingSkills };
    });
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#f8fafc] text-slate-900 overflow-x-hidden">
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
      />

      {/* Main Content Area that smoothly SHIFTS to the right when sidebar opens (KaHejo-style push layout) */}
      <div
        className={`flex flex-col flex-1 transition-all duration-300 ease-in-out ${
          isSidebarOpen ? 'lg:pl-72' : 'pl-0'
        }`}
      >
        <main className="max-w-[1720px] w-full mx-auto px-3 sm:px-4 lg:px-6 pt-3 sm:pt-4 pb-0 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left Column: Form Editor (6 cols on lg = 50%) */}
          <section
            className="lg:col-span-6 xl:col-span-6 flex flex-col"
            aria-label="Editor Form CV"
          >
            <EditorSidebar data={cvData} onChange={setCvData} language={language} />
          </section>

          {/* Right Column: Live A4 Preview (6 cols on lg = 50%) */}
          <section
            className="lg:col-span-6 xl:col-span-6 flex flex-col"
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

        {/* Footer */}
        <Footer />
      </div>

      {/* ATS Score & Audit Modal */}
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
