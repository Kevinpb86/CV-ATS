'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { CVData, CVTemplateType } from '@/types/cv';
import { SAMPLE_CV_DATA } from '@/utils/defaultData';
import { analyzeAtsCompliance } from '@/utils/atsAnalyzer';
import {
  loadSavedCVData,
  saveCVData,
  loadSavedTemplate,
  saveSelectedTemplate
} from '@/utils/storage';
import { Navbar } from '@/components/Navbar';
import { EditorSidebar } from '@/components/editor/EditorSidebar';
import { A4PreviewContainer } from '@/components/preview/A4PreviewContainer';
import { AtsScoreModal } from '@/components/ats-checker/AtsScoreModal';
import { PrintGuideModal } from '@/components/preview/PrintGuideModal';

export default function HomePage() {
  const [cvData, setCvData] = useState<CVData>(SAMPLE_CV_DATA);
  const [template, setTemplate] = useState<CVTemplateType>('harvard');
  const [isMounted, setIsMounted] = useState<boolean>(false);
  const [isAtsModalOpen, setIsAtsModalOpen] = useState<boolean>(false);
  const [isPrintGuideOpen, setIsPrintGuideOpen] = useState<boolean>(false);

  // Load from localStorage on client mount
  useEffect(() => {
    const savedData = loadSavedCVData();
    const savedTpl = loadSavedTemplate();
    setCvData(savedData);
    setTemplate(savedTpl);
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

  return (
    <div className="flex flex-col min-h-screen bg-[#070b14] text-slate-100">
      {/* Top Navbar */}
      <Navbar
        template={template}
        onTemplateChange={setTemplate}
        atsAnalysis={atsAnalysis}
        onOpenAtsModal={() => setIsAtsModalOpen(true)}
        onPrint={handlePrintRequest}
      />

      {/* Main Split Screen Area */}
      <main className="flex-1 max-w-[1720px] w-full mx-auto p-3 sm:p-4 lg:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 h-[calc(100vh-4rem)]">
        {/* Left Column: Form Editor (5 cols on lg) */}
        <section
          className="lg:col-span-5 xl:col-span-5 h-full flex flex-col min-h-[500px]"
          aria-label="Editor Form CV"
        >
          <EditorSidebar data={cvData} onChange={setCvData} />
        </section>

        {/* Right Column: Live A4 Preview (7 cols on lg) */}
        <section
          className="lg:col-span-7 xl:col-span-7 h-full flex flex-col min-h-[600px]"
          aria-label="Pratinjau Lembar A4"
        >
          <A4PreviewContainer
            data={cvData}
            template={template}
            onPrintRequest={handlePrintRequest}
          />
        </section>
      </main>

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
