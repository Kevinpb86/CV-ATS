'use client';

import React, { useState } from 'react';
import { CVData, CVTemplateType } from '@/types/cv';
import { HarvardTemplate } from './templates/HarvardTemplate';
import { ModernTemplate } from './templates/ModernTemplate';
import { MinimalTemplate } from './templates/MinimalTemplate';
import { ZoomIn, ZoomOut, Maximize2, Printer } from 'lucide-react';

interface A4PreviewContainerProps {
  data: CVData;
  template: CVTemplateType;
  onPrintRequest?: () => void;
}

export const A4PreviewContainer: React.FC<A4PreviewContainerProps> = ({
  data,
  template,
  onPrintRequest
}) => {
  const [zoomLevel, setZoomLevel] = useState<number>(0.9);

  const handleZoomIn = () => setZoomLevel((prev) => Math.min(prev + 0.1, 1.4));
  const handleZoomOut = () => setZoomLevel((prev) => Math.max(prev - 0.1, 0.5));
  const handleZoomReset = () => setZoomLevel(0.9);

  const renderTemplate = () => {
    switch (template) {
      case 'modern':
        return <ModernTemplate data={data} />;
      case 'minimal':
        return <MinimalTemplate data={data} />;
      case 'harvard':
      default:
        return <HarvardTemplate data={data} />;
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-900/60 rounded-xl border border-slate-800 overflow-hidden shadow-2xl">
      {/* Top Preview Control Bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900 border-b border-slate-800 text-xs text-slate-300 select-none">
        <div className="flex items-center gap-2">
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
          <span className="font-semibold text-slate-200 uppercase tracking-wider text-[11px]">
            Live A4 Preview
          </span>
          <span className="bg-slate-800 px-2 py-0.5 rounded text-[10px] text-slate-400 font-mono">
            {template.toUpperCase()} STYLE
          </span>
        </div>

        {/* Zoom Controls */}
        <div className="flex items-center gap-1.5 bg-slate-800/80 px-2 py-1 rounded-lg border border-slate-700/60">
          <button
            type="button"
            onClick={handleZoomOut}
            className="p-1 hover:text-white hover:bg-slate-700 rounded transition"
            title="Perkecil (-)"
          >
            <ZoomOut size={14} />
          </button>
          <span className="font-mono text-[11px] w-11 text-center font-medium text-slate-200">
            {Math.round(zoomLevel * 100)}%
          </span>
          <button
            type="button"
            onClick={handleZoomIn}
            className="p-1 hover:text-white hover:bg-slate-700 rounded transition"
            title="Perbesar (+)"
          >
            <ZoomIn size={14} />
          </button>
          <button
            type="button"
            onClick={handleZoomReset}
            className="p-1 hover:text-white hover:bg-slate-700 rounded transition ml-1"
            title="Reset Zoom"
          >
            <Maximize2 size={14} />
          </button>
        </div>

        {onPrintRequest && (
          <button
            type="button"
            onClick={onPrintRequest}
            className="hidden sm:flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-3 py-1.5 rounded-md text-xs shadow-sm transition"
          >
            <Printer size={13} />
            <span>Download PDF</span>
          </button>
        )}
      </div>

      {/* Sheet Canvas Area */}
      <div className="flex-1 overflow-auto p-4 md:p-8 flex justify-center items-start bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
        <div
          className="transition-transform duration-150 origin-top"
          style={{ transform: `scale(${zoomLevel})` }}
        >
          {/* A4 Sheet Paper */}
          <div
            id="cv-print-area"
            className="bg-white text-black shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-slate-200 rounded-sm box-border"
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
