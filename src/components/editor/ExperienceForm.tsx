'use client';

import React from 'react';
import { ExperienceItem } from '@/types/cv';
import { Plus, Trash2, ChevronUp, ChevronDown, Briefcase, PlusCircle, Sparkles } from 'lucide-react';

interface ExperienceFormProps {
  experiences: ExperienceItem[];
  onChange: (experiences: ExperienceItem[]) => void;
}

const QUICK_VERBS = ['Spearheaded', 'Optimized', 'Architected', 'Developed', 'Engineered', 'Automated', 'Led', 'Scaled'];

export const ExperienceForm: React.FC<ExperienceFormProps> = ({ experiences, onChange }) => {
  const handleAddExperience = () => {
    const newExp: ExperienceItem = {
      id: `exp-${Date.now()}`,
      role: '',
      company: '',
      location: '',
      startDate: '',
      endDate: '',
      current: false,
      bulletPoints: ['']
    };
    onChange([newExp, ...experiences]);
  };

  const handleUpdate = (index: number, updated: Partial<ExperienceItem>) => {
    const next = [...experiences];
    next[index] = { ...next[index], ...updated };
    onChange(next);
  };

  const handleRemove = (index: number) => {
    const next = experiences.filter((_, i) => i !== index);
    onChange(next);
  };

  const handleMove = (index: number, direction: 'up' | 'down') => {
    if (direction === 'up' && index === 0) return;
    if (direction === 'down' && index === experiences.length - 1) return;
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    const next = [...experiences];
    const temp = next[index];
    next[index] = next[targetIndex];
    next[targetIndex] = temp;
    onChange(next);
  };

  // Bullet point handlers
  const handleBulletChange = (expIndex: number, bpIndex: number, value: string) => {
    const exp = experiences[expIndex];
    const newBullets = [...exp.bulletPoints];
    newBullets[bpIndex] = value;
    handleUpdate(expIndex, { bulletPoints: newBullets });
  };

  const handleAddBullet = (expIndex: number, prefix = '') => {
    const exp = experiences[expIndex];
    handleUpdate(expIndex, { bulletPoints: [...exp.bulletPoints, prefix] });
  };

  const handleRemoveBullet = (expIndex: number, bpIndex: number) => {
    const exp = experiences[expIndex];
    if (exp.bulletPoints.length <= 1) {
      handleUpdate(expIndex, { bulletPoints: [''] });
      return;
    }
    const newBullets = exp.bulletPoints.filter((_, i) => i !== bpIndex);
    handleUpdate(expIndex, { bulletPoints: newBullets });
  };

  return (
    <div className="space-y-4">
      {/* Header and Add Button */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
            <Briefcase size={14} className="text-indigo-400" />
            <span>Riwayat Pengalaman Kerja ({experiences.length})</span>
          </h3>
          <p className="text-[11px] text-slate-400 mt-0.5">
            Format STAR: Awali poin dengan kata kerja aksi & sertakan hasil capaian terukur
          </p>
        </div>
        <button
          type="button"
          onClick={handleAddExperience}
          className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium px-3 py-1.5 rounded-lg transition shadow-sm"
        >
          <Plus size={14} />
          <span>Tambah Pengalaman</span>
        </button>
      </div>

      {experiences.length === 0 && (
        <div className="text-center py-8 px-4 border border-dashed border-slate-800 rounded-xl text-slate-400 bg-slate-900/30">
          <Briefcase size={28} className="mx-auto mb-2 text-slate-600" />
          <p className="text-sm font-medium text-slate-300">Belum ada pengalaman kerja</p>
          <p className="text-xs text-slate-500 mt-1">
            Klik tombol &quot;Tambah Pengalaman&quot; di atas untuk memasukkan riwayat karier Anda.
          </p>
        </div>
      )}

      {/* Experience Cards */}
      <div className="space-y-4">
        {experiences.map((exp, expIdx) => (
          <div
            key={exp.id}
            className="p-4 bg-slate-900/80 border border-slate-800 hover:border-slate-700/80 rounded-xl space-y-3.5 transition"
          >
            {/* Top Card Controls */}
            <div className="flex items-center justify-between pb-2 border-b border-slate-800/80">
              <span className="text-xs font-semibold text-indigo-400 flex items-center gap-1.5">
                <span className="w-5 h-5 rounded-full bg-indigo-950 text-indigo-300 border border-indigo-800/60 flex items-center justify-center text-[10px]">
                  {expIdx + 1}
                </span>
                <span>{exp.role || 'Posisi Baru'}</span>
              </span>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => handleMove(expIdx, 'up')}
                  disabled={expIdx === 0}
                  className="p-1 text-slate-400 hover:text-white disabled:opacity-30 disabled:hover:text-slate-400 rounded"
                  title="Pindah ke Atas"
                >
                  <ChevronUp size={15} />
                </button>
                <button
                  type="button"
                  onClick={() => handleMove(expIdx, 'down')}
                  disabled={expIdx === experiences.length - 1}
                  className="p-1 text-slate-400 hover:text-white disabled:opacity-30 disabled:hover:text-slate-400 rounded"
                  title="Pindah ke Bawah"
                >
                  <ChevronDown size={15} />
                </button>
                <button
                  type="button"
                  onClick={() => handleRemove(expIdx)}
                  className="p-1 text-rose-400 hover:text-rose-300 hover:bg-rose-950/40 rounded transition ml-1"
                  title="Hapus Pengalaman"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>

            {/* Inputs: Role & Company */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-medium text-slate-400 mb-1">
                  Posisi / Jabatan *
                </label>
                <input
                  type="text"
                  value={exp.role}
                  onChange={(e) => handleUpdate(expIdx, { role: e.target.value })}
                  placeholder="misal: Lead Full Stack Engineer"
                  className="w-full px-3 py-1.5 text-xs bg-slate-950 border border-slate-700/80 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-slate-400 mb-1">
                  Nama Perusahaan *
                </label>
                <input
                  type="text"
                  value={exp.company}
                  onChange={(e) => handleUpdate(expIdx, { company: e.target.value })}
                  placeholder="misal: PT Inovasi Nusantara"
                  className="w-full px-3 py-1.5 text-xs bg-slate-950 border border-slate-700/80 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            {/* Inputs: Location & Dates */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-medium text-slate-400 mb-1">
                  Lokasi (Kota, Negara)
                </label>
                <input
                  type="text"
                  value={exp.location}
                  onChange={(e) => handleUpdate(expIdx, { location: e.target.value })}
                  placeholder="misal: Jakarta, Indonesia"
                  className="w-full px-3 py-1.5 text-xs bg-slate-950 border border-slate-700/80 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-slate-400 mb-1">
                  Mulai (Bulan & Tahun)
                </label>
                <input
                  type="text"
                  value={exp.startDate}
                  onChange={(e) => handleUpdate(expIdx, { startDate: e.target.value })}
                  placeholder="misal: Jan 2023"
                  className="w-full px-3 py-1.5 text-xs bg-slate-950 border border-slate-700/80 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-[11px] font-medium text-slate-400">
                    Selesai
                  </label>
                  <label className="text-[10px] text-slate-400 flex items-center gap-1 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={exp.current}
                      onChange={(e) => handleUpdate(expIdx, { current: e.target.checked })}
                      className="rounded bg-slate-900 border-slate-700 text-indigo-600 focus:ring-0"
                    />
                    <span>Masih Aktif</span>
                  </label>
                </div>
                <input
                  type="text"
                  disabled={exp.current}
                  value={exp.current ? 'Present' : exp.endDate}
                  onChange={(e) => handleUpdate(expIdx, { endDate: e.target.value })}
                  placeholder="misal: Des 2024"
                  className="w-full px-3 py-1.5 text-xs bg-slate-950 border border-slate-700/80 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 disabled:opacity-50"
                />
              </div>
            </div>

            {/* Bullet Points Section */}
            <div className="pt-2">
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-[11px] font-semibold text-slate-300">
                  Uraian Tanggung Jawab & Capaian (Bullet Points)
                </label>
                {/* Action Verbs Quick Bar */}
                <div className="flex items-center gap-1 overflow-x-auto text-[10px]">
                  <span className="text-slate-500 flex items-center gap-0.5">
                    <Sparkles size={11} className="text-amber-400" />
                    <span>Sisipkan:</span>
                  </span>
                  {QUICK_VERBS.slice(0, 4).map((verb) => (
                    <button
                      key={verb}
                      type="button"
                      onClick={() => handleAddBullet(expIdx, `${verb} `)}
                      className="px-1.5 py-0.5 bg-slate-800 text-indigo-300 hover:bg-indigo-600 hover:text-white rounded transition"
                    >
                      +{verb}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                {exp.bulletPoints.map((bp, bpIdx) => (
                  <div key={bpIdx} className="flex items-start gap-2">
                    <span className="text-slate-500 text-sm mt-1">•</span>
                    <textarea
                      rows={2}
                      value={bp}
                      onChange={(e) => handleBulletChange(expIdx, bpIdx, e.target.value)}
                      placeholder="Tuliskan aksi dan dampak terukur (misal: Spearheaded migrasi sistem yang memangkas latensi sebesar 40%)..."
                      className="flex-1 px-3 py-1.5 text-xs bg-slate-950 border border-slate-700/80 rounded-lg text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 leading-normal"
                    />
                    <button
                      type="button"
                      onClick={() => handleRemoveBullet(expIdx, bpIdx)}
                      className="p-1 text-slate-500 hover:text-rose-400 mt-1"
                      title="Hapus baris"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => handleAddBullet(expIdx)}
                className="mt-2 flex items-center gap-1 text-xs text-indigo-400 hover:text-indigo-300 font-medium transition"
              >
                <PlusCircle size={13} />
                <span>Tambah Poin Uraian</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
