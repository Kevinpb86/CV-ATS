'use client';

import React from 'react';
import { Printer, Check, X, FileText } from 'lucide-react';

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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-md bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800 bg-slate-950">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-indigo-600/20 text-indigo-400 border border-indigo-500/30">
              <Printer size={18} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">Petunjuk Simpan PDF</h3>
              <p className="text-[11px] text-slate-400">Agar hasil PDF 100% rapi & ATS-friendly</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-white rounded-lg transition"
          >
            <X size={18} />
          </button>
        </div>

        {/* Steps */}
        <div className="p-5 space-y-3.5 text-xs text-slate-300">
          <p className="text-slate-300">
            Jendela cetak browser Chrome Anda akan terbuka. Pastikan pengaturan berikut dipilih:
          </p>

          <div className="space-y-2 bg-slate-950/80 p-3.5 rounded-xl border border-slate-800/80">
            <div className="flex items-start gap-2">
              <div className="w-5 h-5 rounded-full bg-indigo-950 text-indigo-300 border border-indigo-800/60 flex items-center justify-center text-[10px] shrink-0 font-bold">
                1
              </div>
              <div>
                <strong className="text-white">Destination / Tujuan:</strong> Pilih{' '}
                <span className="text-indigo-400 font-semibold">&quot;Save as PDF&quot;</span>.
              </div>
            </div>

            <div className="flex items-start gap-2">
              <div className="w-5 h-5 rounded-full bg-indigo-950 text-indigo-300 border border-indigo-800/60 flex items-center justify-center text-[10px] shrink-0 font-bold">
                2
              </div>
              <div>
                <strong className="text-white">Paper size / Ukuran Kertas:</strong> Pilih{' '}
                <span className="text-indigo-400 font-semibold">A4</span>.
              </div>
            </div>

            <div className="flex items-start gap-2">
              <div className="w-5 h-5 rounded-full bg-indigo-950 text-indigo-300 border border-indigo-800/60 flex items-center justify-center text-[10px] shrink-0 font-bold">
                3
              </div>
              <div>
                <strong className="text-white">Headers & Footers:</strong>{' '}
                <span className="text-rose-400 font-semibold">Hapus centang</span> agar tanggal dan URL browser tidak tercetak di margin kertas.
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 p-2.5 rounded-lg bg-emerald-950/30 border border-emerald-800/40 text-[11px] text-emerald-300">
            <Check size={14} className="shrink-0 text-emerald-400" />
            <span>
              PDF yang dihasilkan berupa <strong>teks vektor asli</strong> sehingga 100% dapat dibaca mesin ATS recruiter.
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="px-5 py-3.5 border-t border-slate-800 bg-slate-950 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="px-3 py-2 text-xs font-semibold text-slate-400 hover:text-white rounded-lg transition"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onConfirmPrint();
            }}
            className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg shadow-md transition"
          >
            <Printer size={14} />
            <span>Buka Jendela Cetak & Simpan PDF</span>
          </button>
        </div>
      </div>
    </div>
  );
};
