'use client';

import React, { useState } from 'react';
import { CVData, CVTemplateType, CVStyleConfig, Language } from '@/types/cv';
import { HarvardTemplate } from './templates/HarvardTemplate';
import { ModernTemplate } from './templates/ModernTemplate';
import { MinimalTemplate } from './templates/MinimalTemplate';
import { ExecutiveTemplate } from './templates/ExecutiveTemplate';
import { TechTemplate } from './templates/TechTemplate';
import { CoverLetterPreview } from './CoverLetterPreview';
import {
  ZoomIn,
  ZoomOut,
  Maximize2,
  Printer,
  ChevronDown,
  SlidersHorizontal,
  X,
  Check,
  FileText,
  FileCheck
} from 'lucide-react';

interface A4PreviewContainerProps {
  data: CVData;
  template: CVTemplateType;
  styleConfig: CVStyleConfig;
  onStyleConfigChange: (newConfig: CVStyleConfig) => void;
  onPrintRequest?: () => void;
  language?: Language;
  docMode?: 'cv' | 'coverletter';
  onDocModeChange?: (mode: 'cv' | 'coverletter') => void;
}

const FONT_OPTIONS = [
  { id: 'Arial', label: 'Arial' },
  { id: 'Inter', label: 'Inter' },
  { id: 'Times New Roman', label: 'Times New Roman' },
  { id: 'Georgia', label: 'Georgia' },
  { id: 'Garamond', label: 'Garamond' },
  { id: 'Calibri', label: 'Calibri' },
  { id: 'Roboto', label: 'Roboto' }
];

const SIZE_OPTIONS: { id: 'small' | 'medium' | 'large'; label: string }[] = [
  { id: 'small', label: 'Small (Padat ATS)' },
  { id: 'medium', label: 'Medium (Standar)' },
  { id: 'large', label: 'Large (Besar)' }
];

const SPACING_OPTIONS = [
  { value: 1.2, label: 'Ketat (12pt)' },
  { value: 1.35, label: 'Standar (14pt)' },
  { value: 1.5, label: 'Renggang (16pt)' }
];

const COLOR_OPTIONS = [
  { color: '#0f172a', label: 'Hitam Pekat' },
  { color: '#9f1239', label: 'Merah Crimson' },
  { color: '#be123c', label: 'Merah Rose' },
  { color: '#334155', label: 'Charcoal Grey' },
  { color: '#1e3a8a', label: 'Biru Navy' }
];

export const A4PreviewContainer: React.FC<A4PreviewContainerProps> = ({
  data,
  template,
  styleConfig,
  onStyleConfigChange,
  language = 'id',
  docMode = 'cv',
  onDocModeChange
}) => {
  const [zoomLevel, setZoomLevel] = useState<number>(0.8);
  const [isDocDropdownOpen, setIsDocDropdownOpen] = useState<boolean>(false);
  const [isFormatOpen, setIsFormatOpen] = useState<boolean>(false);

  React.useEffect(() => {
    const updateZoomForScreen = () => {
      if (typeof window !== 'undefined') {
        const width = window.innerWidth;
        if (width < 450) {
          setZoomLevel(0.42);
        } else if (width < 640) {
          setZoomLevel(0.52);
        } else if (width < 1024) {
          setZoomLevel(0.68);
        } else {
          setZoomLevel(0.8);
        }
      }
    };
    updateZoomForScreen();
  }, []);

  const handleZoomIn = () => setZoomLevel((prev) => Math.min(prev + 0.1, 1.4));
  const handleZoomOut = () => setZoomLevel((prev) => Math.max(prev - 0.1, 0.35));
  const handleZoomReset = () => {
    if (typeof window !== 'undefined' && window.innerWidth < 640) {
      setZoomLevel(0.42);
    } else {
      setZoomLevel(0.8);
    }
  };

  const renderTemplate = () => {
    if (docMode === 'coverletter') {
      return <CoverLetterPreview data={data} styleConfig={styleConfig} language={language} />;
    }

    switch (template) {
      case 'modern':
        return <ModernTemplate data={data} styleConfig={styleConfig} />;
      case 'minimal':
        return <MinimalTemplate data={data} styleConfig={styleConfig} />;
      case 'executive':
        return <ExecutiveTemplate data={data} styleConfig={styleConfig} />;
      case 'tech':
        return <TechTemplate data={data} styleConfig={styleConfig} />;
      case 'harvard':
      default:
        return <HarvardTemplate data={data} styleConfig={styleConfig} />;
    }
  };

  return (
    <div className="flex flex-col bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-xl shadow-slate-200/40 print:shadow-none print:border-none print:rounded-none print:p-0 print:m-0 print:bg-white">
      {/* Top Status & Formatting Dropdown Bar (Hidden on Print) */}
      <div className="print:hidden flex flex-wrap items-center justify-between px-4 py-2.5 bg-slate-50/90 border-b border-slate-200/80 text-xs text-slate-700 select-none gap-2">
        {/* Left Side: Document Dropdown Switcher + Format Dropdown Button */}
        <div className="flex items-center gap-2.5">
          {/* Document Mode Dropdown Selector */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setIsDocDropdownOpen((prev) => !prev);
                setIsFormatOpen(false);
              }}
              className="flex items-center gap-2 px-3 py-1.5 bg-white hover:bg-slate-50 rounded-xl border border-slate-200 shadow-2xs font-extrabold text-slate-800 text-xs transition cursor-pointer"
              title="Klik untuk memilih Dokumen CV atau Surat Lamaran"
            >
              {docMode === 'cv' ? (
                <>
                  <FileCheck size={14} className="text-rose-600" />
                  <span>Dokumen CV ATS</span>
                </>
              ) : (
                <>
                  <FileText size={14} className="text-rose-600" />
                  <span>Surat Lamaran</span>
                </>
              )}
              <ChevronDown
                size={13}
                className={`transition-transform duration-200 ${
                  isDocDropdownOpen ? 'rotate-180 text-rose-600' : 'text-slate-400'
                }`}
              />
            </button>

            {/* FLOATING DOCUMENT SELECTOR DROPDOWN */}
            {isDocDropdownOpen && (
              <>
                {/* Backdrop Click to Close */}
                <div
                  className="fixed inset-0 z-30"
                  onClick={() => setIsDocDropdownOpen(false)}
                />

                <div className="absolute left-0 top-full mt-1.5 z-40 w-56 bg-white rounded-2xl border border-slate-200 shadow-xl p-1.5 space-y-1 animate-pop-in">
                  <button
                    type="button"
                    onClick={() => {
                      onDocModeChange?.('cv');
                      setIsDocDropdownOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                      docMode === 'cv'
                        ? 'bg-rose-50 text-rose-700 border border-rose-200'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <FileCheck size={14} className={docMode === 'cv' ? 'text-rose-600' : 'text-slate-400'} />
                      <span>Dokumen CV ATS</span>
                    </div>
                    {docMode === 'cv' && <Check size={13} className="text-rose-600" />}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      onDocModeChange?.('coverletter');
                      setIsDocDropdownOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                      docMode === 'coverletter'
                        ? 'bg-rose-50 text-rose-700 border border-rose-200'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <FileText size={14} className={docMode === 'coverletter' ? 'text-rose-600' : 'text-slate-400'} />
                      <span>Surat Lamaran</span>
                    </div>
                    {docMode === 'coverletter' && <Check size={13} className="text-rose-600" />}
                  </button>
                </div>
              </>
            )}
          </div>

          {/* Tombol Format & Font dengan Menu Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setIsFormatOpen((prev) => !prev);
                setIsDocDropdownOpen(false);
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-black transition-all shadow-2xs cursor-pointer ${
                isFormatOpen
                  ? 'bg-rose-600 text-white border-rose-600 shadow-rose-600/20'
                  : 'bg-white hover:bg-slate-100 text-slate-700 border-slate-200'
              }`}
              title="Buka pengaturan format & font dropdown"
            >
              <SlidersHorizontal size={14} className={isFormatOpen ? 'text-white' : 'text-rose-600'} />
              <span>Format & Font</span>
              <ChevronDown
                size={13}
                className={`transition-transform duration-200 ${
                  isFormatOpen ? 'rotate-180 text-white' : 'text-slate-400'
                }`}
              />
            </button>

            {/* FLOATING FORMAT DROPDOWN MENU */}
            {isFormatOpen && (
              <>
                {/* Backdrop Click to Close */}
                <div
                  className="fixed inset-0 z-30"
                  onClick={() => setIsFormatOpen(false)}
                />

                <div className="absolute right-0 sm:right-auto sm:left-0 top-full mt-2 z-40 w-[285px] sm:w-80 max-w-[calc(100vw-1.5rem)] bg-white rounded-2xl border border-slate-200 shadow-2xl p-3.5 sm:p-4 space-y-3.5 animate-pop-in">
                  <div className="flex items-center justify-between pb-2.5 border-b border-slate-100">
                    <span className="text-[11px] font-black uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
                      <SlidersHorizontal size={13} className="text-rose-600" />
                      <span>Pengaturan Format & Font</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => setIsFormatOpen(false)}
                      className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition cursor-pointer"
                    >
                      <X size={14} />
                    </button>
                  </div>

                  {/* 1. Font Family Dropdown */}
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-wider text-slate-500 mb-1">
                      Jenis Huruf (Font Family)
                    </label>
                    <select
                      value={styleConfig.fontFamily}
                      onChange={(e) =>
                        onStyleConfigChange({ ...styleConfig, fontFamily: e.target.value })
                      }
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:border-rose-500 cursor-pointer"
                    >
                      {FONT_OPTIONS.map((f) => (
                        <option key={f.id} value={f.id}>
                          {f.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* 2. Font Size & Spacing (2 Columns) */}
                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-[10px] font-black uppercase tracking-wider text-slate-500 mb-1">
                        Ukuran Teks
                      </label>
                      <select
                        value={styleConfig.fontSize}
                        onChange={(e) =>
                          onStyleConfigChange({
                            ...styleConfig,
                            fontSize: e.target.value as 'small' | 'medium' | 'large'
                          })
                        }
                        className="w-full px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:border-rose-500 cursor-pointer"
                      >
                        {SIZE_OPTIONS.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] font-black uppercase tracking-wider text-slate-500 mb-1">
                        Jarak Spasi
                      </label>
                      <select
                        value={styleConfig.lineHeight}
                        onChange={(e) =>
                          onStyleConfigChange({
                            ...styleConfig,
                            lineHeight: parseFloat(e.target.value)
                          })
                        }
                        className="w-full px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:border-rose-500 cursor-pointer"
                      >
                        {SPACING_OPTIONS.map((sp) => (
                          <option key={sp.value} value={sp.value}>
                            {sp.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* 3. Header Color & Alignment (2 Columns) */}
                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-[10px] font-black uppercase tracking-wider text-slate-500 mb-1">
                        Warna Aksen
                      </label>
                      <select
                        value={styleConfig.accentColor || '#0f172a'}
                        onChange={(e) =>
                          onStyleConfigChange({ ...styleConfig, accentColor: e.target.value })
                        }
                        className="w-full px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:border-rose-500 cursor-pointer"
                      >
                        {COLOR_OPTIONS.map((c) => (
                          <option key={c.color} value={c.color}>
                            {c.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] font-black uppercase tracking-wider text-slate-500 mb-1">
                        Perataan Teks
                      </label>
                      <select
                        value={styleConfig.alignment || 'left'}
                        onChange={(e) =>
                          onStyleConfigChange({
                            ...styleConfig,
                            alignment: e.target.value as 'left' | 'center'
                          })
                        }
                        className="w-full px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:border-rose-500 cursor-pointer"
                      >
                        <option value="left">Rata Kiri</option>
                        <option value="center">Rata Tengah</option>
                      </select>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Right Side: Zoom Controls & Print Button */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="flex items-center gap-1 bg-white px-2.5 py-1 rounded-xl border border-slate-200 shadow-2xs">
            <button
              type="button"
              onClick={handleZoomOut}
              className="p-1 text-slate-500 hover:text-rose-600 hover:bg-slate-50 rounded-lg transition cursor-pointer"
              title="Perkecil (-)"
            >
              <ZoomOut size={14} />
            </button>
            <span className="font-mono text-[11px] w-12 text-center font-extrabold text-slate-700">
              {Math.round(zoomLevel * 100)}%
            </span>
            <button
              type="button"
              onClick={handleZoomIn}
              className="p-1 text-slate-500 hover:text-rose-600 hover:bg-slate-50 rounded-lg transition cursor-pointer"
              title="Perbesar (+)"
            >
              <ZoomIn size={14} />
            </button>
            <button
              type="button"
              onClick={handleZoomReset}
              className="p-1 text-slate-500 hover:text-rose-600 hover:bg-slate-50 rounded-lg transition ml-1 border-l border-slate-200 pl-1.5 cursor-pointer"
              title="Reset Zoom"
            >
              <Maximize2 size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* A4 Sheet Viewport Container */}
      <div className="p-2 sm:p-6 lg:p-8 flex justify-center bg-slate-200/50 bg-dot-pattern min-h-[420px] sm:min-h-[900px] overflow-x-auto no-scrollbar print:p-0 print:m-0 print:bg-white print:overflow-visible print:min-h-0">
        <div
          className="transition-transform origin-top duration-200 ease-out print:transform-none print:m-0 print:p-0 print:border-none print:shadow-none"
          style={{ transform: `scale(${zoomLevel})` }}
        >
          {/* A4 Printable Sheet Container */}
          <div
            id="cv-print-area"
            className="bg-white text-slate-900 shadow-2xl relative transition-all duration-300 print:shadow-none print:border-none print:m-0 print:w-full"
            style={{
              width: '210mm',
              minHeight: '297mm',
              padding: '12mm 15mm',
              boxSizing: 'border-box'
            }}
          >
            {renderTemplate()}

            {/* Visual Page Break Indicator (A4 height = 297mm, hidden on print) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-0 right-0 border-t-2 border-dashed border-rose-400/70 print:hidden flex justify-end pr-3"
              style={{ top: '297mm' }}
            >
              <span className="-translate-y-1/2 px-2 py-0.5 rounded-full bg-rose-50 border border-rose-200 text-[10px] font-bold text-rose-600 shadow-2xs">
                {language === 'en' ? 'Page 1 / Page 2 Break' : 'Batas Halaman 1 / 2'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
