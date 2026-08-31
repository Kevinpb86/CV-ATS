'use client';

import React from 'react';
import { CertificationItem } from '@/types/cv';
import { Plus, Trash2, Award } from 'lucide-react';

interface CertificationsFormProps {
  certifications: CertificationItem[];
  onChange: (certifications: CertificationItem[]) => void;
}

export const CertificationsForm: React.FC<CertificationsFormProps> = ({
  certifications,
  onChange
}) => {
  const handleAddCert = () => {
    const newCert: CertificationItem = {
      id: `cert-${Date.now()}`,
      name: '',
      issuer: '',
      issueDate: '',
      url: ''
    };
    onChange([newCert, ...certifications]);
  };

  const handleUpdate = (index: number, updated: Partial<CertificationItem>) => {
    const next = [...certifications];
    next[index] = { ...next[index], ...updated };
    onChange(next);
  };

  const handleRemove = (index: number) => {
    const next = certifications.filter((_, i) => i !== index);
    onChange(next);
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
            <Award size={14} className="text-indigo-400" />
            <span>Sertifikasi & Lisensi ({certifications.length})</span>
          </h3>
          <p className="text-[11px] text-slate-400 mt-0.5">
            Sertifikasi resmi dari lembaga terkemuka (AWS, Google, Coursera, dll.)
          </p>
        </div>
        <button
          type="button"
          onClick={handleAddCert}
          className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium px-3 py-1.5 rounded-lg transition shadow-sm"
        >
          <Plus size={14} />
          <span>Tambah Sertifikasi</span>
        </button>
      </div>

      {certifications.length === 0 && (
        <div className="text-center py-8 px-4 border border-dashed border-slate-800 rounded-xl text-slate-400 bg-slate-900/30">
          <Award size={28} className="mx-auto mb-2 text-slate-600" />
          <p className="text-sm font-medium text-slate-300">Belum ada sertifikasi</p>
          <p className="text-xs text-slate-500 mt-1">
            Tambahkan lisensi atau sertifikat keahlian Anda di sini jika ada.
          </p>
        </div>
      )}

      {/* Certification Cards */}
      <div className="space-y-3">
        {certifications.map((cert, cIdx) => (
          <div
            key={cert.id}
            className="p-3.5 bg-slate-900/80 border border-slate-800 rounded-xl space-y-2.5"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-indigo-400">
                {cert.name || 'Sertifikasi Baru'}
              </span>
              <button
                type="button"
                onClick={() => handleRemove(cIdx)}
                className="p-1 text-rose-400 hover:text-rose-300"
                title="Hapus Sertifikasi"
              >
                <Trash2 size={14} />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-medium text-slate-400 mb-1">
                  Nama Sertifikasi *
                </label>
                <input
                  type="text"
                  value={cert.name}
                  onChange={(e) => handleUpdate(cIdx, { name: e.target.value })}
                  placeholder="misal: AWS Certified Solutions Architect"
                  className="w-full px-3 py-1.5 text-xs bg-slate-950 border border-slate-700/80 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-slate-400 mb-1">
                  Pemberi Lisensi / Institusi *
                </label>
                <input
                  type="text"
                  value={cert.issuer}
                  onChange={(e) => handleUpdate(cIdx, { issuer: e.target.value })}
                  placeholder="misal: Amazon Web Services (AWS)"
                  className="w-full px-3 py-1.5 text-xs bg-slate-950 border border-slate-700/80 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-medium text-slate-400 mb-1">
                  Tanggal Terbit (Bulan & Tahun)
                </label>
                <input
                  type="text"
                  value={cert.issueDate}
                  onChange={(e) => handleUpdate(cIdx, { issueDate: e.target.value })}
                  placeholder="misal: Nov 2023"
                  className="w-full px-3 py-1.5 text-xs bg-slate-950 border border-slate-700/80 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-slate-400 mb-1">
                  URL Kredensial / Verifikasi
                </label>
                <input
                  type="text"
                  value={cert.url || ''}
                  onChange={(e) => handleUpdate(cIdx, { url: e.target.value })}
                  placeholder="misal: cert.aws/12345"
                  className="w-full px-3 py-1.5 text-xs bg-slate-950 border border-slate-700/80 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
