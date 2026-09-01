'use client';

import React from 'react';
import { Printer, CheckCircle2, Sliders, X, Sparkles, FileText, Check, AlertCircle } from 'lucide-react';

interface PrintGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirmPrint: () => void;
}

export const PrintGuideModal: React.FC<PrintGuideModalProps> = ({
  isOpen,
  onClose,
  onConfirmPrint
}) => {
  if (!isOpen) return null;

  const printSteps = [
    {
      label: 'Destination / Tujuan',
      value: 'Save as PDF / Simpan sebagai PDF',
      desc: 'Wajib memilih format PDF agar hasil cetak berupa dokumen digital beresolusi tinggi.',
      badge: 'Wajib'
    },
    {
      label: 'Paper Size / Ukuran Kertas',
      value: 'A4 (210 × 297 mm)',
      desc: 'Standar baku internasional format dokumen CV & surat lamaran kerja.',
      badge: 'Ukuran Standar'
    },
    {
      label: 'Margins / Jarak Tepi',
      value: 'Default atau None',
      desc: 'Tata letak kanvas sudah otomatis dihitung presisi untuk margin A4 1 halaman.',
      badge: 'Presisi'
    },
    {
      label: 'Headers & Footers',
      value: 'Hilangkan Centang (Uncheck)',
      desc: 'Mencegah tanggal cetak & URL web browser muncul di bagian atas/bawah kertas.',
      badge: 'Sangat Penting'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in">
      {/* Modal Container */}
      <div className="bg-white border border-slate-200 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl text-slate-900 animate-slide-in-left sm:animate-none">
        {/* Header with Luxury Ruby Gradient */}
        <div className="p-5 sm:p-6 bg-gradient-to-r from-slate-950 via-rose-950 to-red-950 text-white flex items-center justify-between shadow-xs">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-rose-600 to-red-600 flex items-center justify-center text-white font-black shadow-lg shadow-rose-600/30 shrink-0">
              <Printer size={22} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-black text-base sm:text-lg tracking-tight text-white leading-tight">
                  Panduan Cetak PDF Vektor ATS
                </h3>
              </div>
              <p className="text-xs text-rose-200/90 font-medium mt-0.5">
                Petunjuk agar dokumen PDF 100% terbaca sempurna oleh sistem ATS
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition cursor-pointer"
            title="Tutup Panduan"
          >
            <X size={17} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          {/* Section Title */}
          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
              <Sliders size={14} className="text-rose-600" />
              <span>Pengaturan Jendela Cetak Chrome Browser:</span>
            </span>
            <span className="text-[10px] font-extrabold text-emerald-600 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
              4 Langkah Mudah
            </span>
          </div>

          {/* 4 Step Cards */}
          <div className="grid grid-cols-1 gap-2.5">
            {printSteps.map((step, idx) => (
              <div
                key={idx}
                className="p-3 sm:p-3.5 rounded-2xl bg-slate-50/90 hover:bg-rose-50/40 border border-slate-200/80 transition-all space-y-1 group"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-emerald-600 text-white text-[10px] font-black flex items-center justify-center shadow-2xs shrink-0">
                      <Check size={11} />
                    </span>
                    <h4 className="text-xs font-extrabold text-slate-900">
                      {step.label}
                    </h4>
                  </div>

                  <span className="text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-white text-slate-700 border border-slate-200 shadow-2xs">
                    {step.badge}
                  </span>
                </div>

                <div className="pl-7">
                  <p className="text-xs font-mono font-bold text-rose-700 bg-rose-50/80 border border-rose-200/60 rounded-lg px-2 py-0.5 inline-block">
                    {step.value}
                  </p>
                  <p className="text-[11px] text-slate-500 font-medium mt-1 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* ATS Vector Highlights Callout */}
          <div className="p-3.5 rounded-2xl bg-gradient-to-r from-slate-900 to-slate-950 text-white border border-slate-800 flex items-start gap-3 shadow-sm">
            <div className="w-7 h-7 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-400 flex items-center justify-center shrink-0 mt-0.5">
              <Sparkles size={15} />
            </div>
            <div>
              <p className="text-xs font-black text-white">
                Keunggulan PDF Vektor Native CareerPeak:
              </p>
              <p className="text-[11px] text-slate-300 font-medium leading-relaxed mt-0.5">
                Menghasilkan teks PDF 100% murni yang dapat di-select/copy secara fisik, menjamin lolos parsing mesin ATS Taleo, Workday & Greenhouse.
              </p>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 sm:p-5 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 text-xs font-bold text-slate-600 hover:text-slate-900 hover:bg-slate-200/70 rounded-xl transition cursor-pointer"
          >
            Batal
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              onConfirmPrint();
            }}
            className="flex items-center gap-2 px-5 sm:px-6 py-2.5 text-xs font-black bg-gradient-to-r from-rose-600 via-red-600 to-rose-700 hover:from-rose-700 hover:to-red-700 text-white rounded-xl shadow-md shadow-rose-600/30 transition active:scale-95 cursor-pointer"
          >
            <Printer size={15} />
            <span>Lanjutkan ke Jendela Cetak</span>
          </button>
        </div>
      </div>
    </div>
  );
};
