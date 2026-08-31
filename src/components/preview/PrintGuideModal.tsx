'use client';

import React from 'react';
import { Printer, CheckCircle2, FileText, Settings, X } from 'lucide-react';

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

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl text-slate-100">
        {/* Header */}
        <div className="p-5 bg-slate-950/90 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-600/30">
              <Printer size={20} />
            </div>
            <div>
              <h3 className="font-extrabold text-base tracking-tight text-white">
                Panduan Cetak PDF Vektor ATS
              </h3>
              <p className="text-xs text-slate-400 font-medium">
                Petunjuk agar dokumen PDF 100% terbaca sempurna oleh mesin ATS
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition"
          >
            <X size={18} />
          </button>
        </div>

        {/* Instructions Body */}
        <div className="p-5 sm:p-6 space-y-4">
          <div className="p-4 rounded-2xl bg-indigo-950/40 border border-indigo-800/50 space-y-3">
            <div className="flex items-center gap-2 text-indigo-300 font-extrabold text-xs uppercase tracking-wider">
              <Settings size={14} />
              <span>Pengaturan Cetak Chrome Browser:</span>
            </div>

            <ul className="space-y-2.5 text-xs text-slate-300">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  <strong>Destination / Tujuan:</strong> Pilih <code className="bg-slate-950 px-1.5 py-0.5 rounded font-mono text-indigo-300 border border-slate-800">Save as PDF / Simpan sebagai PDF</code>.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  <strong>Paper Size / Ukuran Kertas:</strong> Pilih <code className="bg-slate-950 px-1.5 py-0.5 rounded font-mono text-indigo-300 border border-slate-800">A4</code>.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  <strong>Margins / Margin:</strong> Pilih <code className="bg-slate-950 px-1.5 py-0.5 rounded font-mono text-indigo-300 border border-slate-800">Default</code> atau <code className="bg-slate-950 px-1.5 py-0.5 rounded font-mono text-indigo-300 border border-slate-800">None</code>.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  <strong>Headers & Footers:</strong> Hilangkan centang (uncheck) agar tanggal & URL browser tidak tercetak di margin.
                </span>
              </li>
            </ul>
          </div>

          <p className="text-[11px] text-slate-400 leading-relaxed font-medium">
            💡 <strong>Keunggulan ATS Native:</strong> Metode cetak vektor ini menghasilkan dokumen PDF dengan teks 100% yang dapat di-select/di-copy secara fisik, bukan sekadar gambar raster snapshot.
          </p>
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-bold text-slate-400 hover:text-white rounded-xl transition"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onConfirmPrint();
            }}
            className="flex items-center gap-2 px-5 py-2.5 text-xs font-extrabold bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl shadow-lg shadow-indigo-600/30 transition active:scale-95"
          >
            <Printer size={15} />
            <span>Lanjutkan ke Window Cetak</span>
          </button>
        </div>
      </div>
    </div>
  );
};
