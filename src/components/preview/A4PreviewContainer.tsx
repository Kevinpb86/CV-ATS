'use client';

import React, { useState } from 'react';
import { CVData, CVTemplateType, CVStyleConfig } from '@/types/cv';
import { HarvardTemplate } from './templates/HarvardTemplate';
import { ModernTemplate } from './templates/ModernTemplate';
import { MinimalTemplate } from './templates/MinimalTemplate';
import { ExecutiveTemplate } from './templates/ExecutiveTemplate';
import { TechTemplate } from './templates/TechTemplate';
import {
  ZoomIn,
  ZoomOut,
  Maximize2,
  Printer,
  ChevronDown,
  AlignLeft,
  AlignCenter
} from 'lucide-react';

interface A4PreviewContainerProps {
  data: CVData;
  template: CVTemplateType;
  styleConfig: CVStyleConfig;
  onStyleConfigChange: (newConfig: CVStyleConfig) => void;
  onPrintRequest?: () => void;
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
  { id: 'small', label: 'Small' },
  { id: 'medium', label: 'Medium' },
  { id: 'large', label: 'Large' }
];

const SPACING_OPTIONS = [
  { value: 1.2, label: '12' },
  { value: 1.38, label: '14' },
  { value: 1.5, label: '16' }
];

const COLOR_OPTIONS = [
  { color: '#0f172a', label: 'Hitam Pekat (Default)' },
  { color: '#1e1b4b', label: 'Indigo Gelap' },
  { color: '#1e3a8a', label: 'Biru Navy' },
  { color: '#334155', label: 'Charcoal Grey' },
  { color: '#064e3b', label: 'Emerald Gelap' }
];

export const A4PreviewContainer: React.FC<A4PreviewContainerProps> = ({
  data,
  template,
  styleConfig,
  onStyleConfigChange,
  onPrintRequest
}) => {
  const [zoomLevel, setZoomLevel] = useState<number>(0.8);

  const handleZoomIn = () => setZoomLevel((prev) => Math.min(prev + 0.1, 1.4));
  const handleZoomOut = () => setZoomLevel((prev) => Math.max(prev - 0.1, 0.4));
  const handleZoomReset = () => setZoomLevel(0.8);

  const renderTemplate = () => {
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
    <div className="flex flex-col bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-xl shadow-slate-200/40">
      {/* Top Preview Status Bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-slate-50/90 border-b border-slate-200/80 text-xs text-slate-700 select-none">
        <div className="flex items-center gap-2.5">
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-500 ring-4 ring-emerald-100 animate-pulse"></span>
          <span className="font-extrabold text-slate-800 uppercase tracking-widest text-[11px]">
            Live A4 Canvas
          </span>
          <span className="bg-indigo-50 border border-indigo-200/80 px-3 py-0.5 rounded-full text-[10px] text-indigo-700 font-extrabold tracking-wide uppercase">
            {template} TEMPLATE
          </span>
        </div>

        {/* Zoom Controls */}
        <div className="flex items-center gap-1 bg-white px-2.5 py-1 rounded-xl border border-slate-200 shadow-2xs">
          <button
            type="button"
            onClick={handleZoomOut}
            className="p-1 text-slate-500 hover:text-indigo-600 hover:bg-slate-50 rounded-lg transition"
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
            className="p-1 text-slate-500 hover:text-indigo-600 hover:bg-slate-50 rounded-lg transition"
            title="Perbesar (+)"
          >
            <ZoomIn size={14} />
          </button>
          <button
            type="button"
            onClick={handleZoomReset}
            className="p-1 text-slate-500 hover:text-indigo-600 hover:bg-slate-50 rounded-lg transition ml-1 border-l border-slate-200 pl-1.5"
            title="Reset Zoom"
          >
            <Maximize2 size={14} />
          </button>
        </div>

        {onPrintRequest && (
          <button
            type="button"
            onClick={onPrintRequest}
            className="hidden sm:flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold px-4 py-1.5 rounded-xl text-xs shadow-md shadow-indigo-600/20 transition active:scale-98"
          >
            <Printer size={14} />
            <span>Download PDF</span>
          </button>
        )}
      </div>

      {/* CUSTOM TYPOGRAPHY & LAYOUT TOOLBAR (Directly Above Canvas) */}
      <div className="px-4 py-2.5 bg-white border-b border-slate-200/90 flex flex-wrap items-center gap-x-6 gap-y-2 text-slate-800 text-xs font-semibold select-none shadow-2xs">
        {/* Font Family Dropdown */}
        <div className="flex items-center gap-2">
          <span className="font-serif font-bold text-slate-600 text-base leading-none">A<span className="text-xs italic">A</span></span>
          <div className="relative">
            <select
              value={styleConfig.fontFamily}
              onChange={(e) =>
                onStyleConfigChange({ ...styleConfig, fontFamily: e.target.value })
              }
              className="appearance-none bg-slate-50 hover:bg-slate-100/80 border border-slate-200 rounded-lg pl-3 pr-7 py-1 text-xs font-bold text-slate-800 focus:outline-none focus:border-indigo-600 transition cursor-pointer shadow-2xs"
            >
              {FONT_OPTIONS.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.label}
                </option>
              ))}
            </select>
            <ChevronDown size={13} className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
          </div>
        </div>

        {/* Font Size Dropdown */}
        <div className="flex items-center gap-2">
          <span className="font-bold text-slate-600 text-xs tracking-tighter">T<span className="text-[10px]">T</span></span>
          <div className="relative">
            <select
              value={styleConfig.fontSize}
              onChange={(e) =>
                onStyleConfigChange({
                  ...styleConfig,
                  fontSize: e.target.value as 'small' | 'medium' | 'large'
                })
              }
              className="appearance-none bg-slate-50 hover:bg-slate-100/80 border border-slate-200 rounded-lg pl-3 pr-7 py-1 text-xs font-bold text-slate-800 focus:outline-none focus:border-indigo-600 transition cursor-pointer shadow-2xs"
            >
              {SIZE_OPTIONS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
            <ChevronDown size={13} className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
          </div>
        </div>

        {/* Line Height / Spacing Selector */}
        <div className="flex items-center gap-2">
          <span className="text-slate-600 font-extrabold text-xs">↕≡</span>
          <div className="relative">
            <select
              value={styleConfig.lineHeight}
              onChange={(e) =>
                onStyleConfigChange({
                  ...styleConfig,
                  lineHeight: parseFloat(e.target.value)
                })
              }
              className="appearance-none bg-slate-50 hover:bg-slate-100/80 border border-slate-200 rounded-lg pl-3 pr-7 py-1 text-xs font-bold text-slate-800 focus:outline-none focus:border-indigo-600 transition cursor-pointer shadow-2xs"
            >
              {SPACING_OPTIONS.map((sp) => (
                <option key={sp.value} value={sp.value}>
                  {sp.label}
                </option>
              ))}
            </select>
            <ChevronDown size={13} className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
          </div>
        </div>

        {/* Header dan Baris Color Picker */}
        <div className="flex items-center gap-2">
          <span
            className="w-4 h-4 rounded-full border border-slate-300 shadow-2xs inline-block shrink-0 transition-transform hover:scale-110"
            style={{ backgroundColor: styleConfig.accentColor }}
          />
          <div className="relative">
            <select
              value={styleConfig.accentColor}
              onChange={(e) =>
                onStyleConfigChange({ ...styleConfig, accentColor: e.target.value })
              }
              className="appearance-none bg-slate-50 hover:bg-slate-100/80 border border-slate-200 rounded-lg pl-3 pr-7 py-1 text-xs font-bold text-slate-800 focus:outline-none focus:border-indigo-600 transition cursor-pointer shadow-2xs"
            >
              <option value="" disabled>Header dan Baris</option>
              {COLOR_OPTIONS.map((c) => (
                <option key={c.color} value={c.color}>
                  Header dan Baris ({c.label.split(' ')[0]})
                </option>
              ))}
            </select>
            <ChevronDown size={13} className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
          </div>
        </div>

        {/* Alignment Selector */}
        <div className="flex items-center gap-2">
          {styleConfig.alignment === 'center' ? (
            <AlignCenter size={15} className="text-slate-600" />
          ) : (
            <AlignLeft size={15} className="text-slate-600" />
          )}
          <div className="relative">
            <select
              value={styleConfig.alignment}
              onChange={(e) =>
                onStyleConfigChange({
                  ...styleConfig,
                  alignment: e.target.value as 'left' | 'center'
                })
              }
              className="appearance-none bg-slate-50 hover:bg-slate-100/80 border border-slate-200 rounded-lg pl-3 pr-7 py-1 text-xs font-bold text-slate-800 focus:outline-none focus:border-indigo-600 transition cursor-pointer shadow-2xs"
            >
              <option value="left">Left</option>
              <option value="center">Center</option>
            </select>
            <ChevronDown size={13} className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Sheet Canvas Area - Tight Padding around paper */}
      <div className="p-3 sm:p-4 flex justify-center items-start bg-slate-100/90 bg-dot-pattern overflow-hidden">
        <div
          className="transition-transform duration-150 origin-top"
          style={{ transform: `scale(${zoomLevel})` }}
        >
          {/* A4 Sheet Paper */}
          <div
            id="cv-print-area"
            className="bg-white text-black shadow-[0_20px_50px_-15px_rgba(0,0,0,0.18)] border border-slate-200/90 rounded-sm box-border"
            style={{
              width: '210mm',
              minHeight: '297mm',
              padding: '16mm 18mm',
              margin: '0 auto',
              boxSizing: 'border-box',
              position: 'relative'
            }}
          >
            {renderTemplate()}
          </div>
        </div>
      </div>
    </div>
  );
};
