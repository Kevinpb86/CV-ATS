'use client';

import React from 'react';
import { EducationItem } from '@/types/cv';
import { Plus, Trash2, ChevronUp, ChevronDown, GraduationCap, PlusCircle } from 'lucide-react';

interface EducationFormProps {
  education: EducationItem[];
  onChange: (education: EducationItem[]) => void;
}

export const EducationForm: React.FC<EducationFormProps> = ({ education, onChange }) => {
  const handleAddEducation = () => {
    const newEdu: EducationItem = {
      id: `edu-${Date.now()}`,
      degree: '',
      school: '',
      location: '',
      startDate: '',
      endDate: '',
      current: false,
      gpa: '',
      highlights: ['']
    };
    onChange([newEdu, ...education]);
  };

  const handleUpdate = (index: number, updated: Partial<EducationItem>) => {
    const next = [...education];
    next[index] = { ...next[index], ...updated };
    onChange(next);
  };

  const handleRemove = (index: number) => {
    const next = education.filter((_, i) => i !== index);
    onChange(next);
  };

  const handleMove = (index: number, direction: 'up' | 'down') => {
    if (direction === 'up' && index === 0) return;
    if (direction === 'down' && index === education.length - 1) return;
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    const next = [...education];
    const temp = next[index];
    next[index] = next[targetIndex];
    next[targetIndex] = temp;
    onChange(next);
  };

  const handleHighlightChange = (eduIndex: number, hIndex: number, value: string) => {
    const edu = education[eduIndex];
    const newHighlights = [...(edu.highlights || [])];
    newHighlights[hIndex] = value;
    handleUpdate(eduIndex, { highlights: newHighlights });
  };

  const handleAddHighlight = (eduIndex: number) => {
    const edu = education[eduIndex];
    handleUpdate(eduIndex, { highlights: [...(edu.highlights || []), ''] });
  };

  const handleRemoveHighlight = (eduIndex: number, hIndex: number) => {
    const edu = education[eduIndex];
    const newHighlights = (edu.highlights || []).filter((_, i) => i !== hIndex);
    handleUpdate(eduIndex, { highlights: newHighlights });
  };

  return (
    <div className="space-y-4">
      {/* Header and Add Button */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
            <GraduationCap size={14} className="text-indigo-400" />
            <span>Riwayat Pendidikan ({education.length})</span>
          </h3>
          <p className="text-[11px] text-slate-400 mt-0.5">
            Sertakan gelar, universitas/sekolah, dan pencapaian akademik relevan
          </p>
        </div>
        <button
          type="button"
          onClick={handleAddEducation}
          className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium px-3 py-1.5 rounded-lg transition shadow-sm"
        >
          <Plus size={14} />
          <span>Tambah Pendidikan</span>
        </button>
      </div>

      {education.length === 0 && (
        <div className="text-center py-8 px-4 border border-dashed border-slate-800 rounded-xl text-slate-400 bg-slate-900/30">
          <GraduationCap size={28} className="mx-auto mb-2 text-slate-600" />
          <p className="text-sm font-medium text-slate-300">Belum ada data pendidikan</p>
          <p className="text-xs text-slate-500 mt-1">
            Klik tombol di atas untuk menambahkan riwayat studi Anda.
          </p>
        </div>
      )}

      {/* Education Cards */}
      <div className="space-y-4">
        {education.map((edu, eduIdx) => (
          <div
            key={edu.id}
            className="p-4 bg-slate-900/80 border border-slate-800 hover:border-slate-700/80 rounded-xl space-y-3.5 transition"
          >
            {/* Top Card Controls */}
            <div className="flex items-center justify-between pb-2 border-b border-slate-800/80">
              <span className="text-xs font-semibold text-indigo-400 flex items-center gap-1.5">
                <span className="w-5 h-5 rounded-full bg-indigo-950 text-indigo-300 border border-indigo-800/60 flex items-center justify-center text-[10px]">
                  {eduIdx + 1}
                </span>
                <span>{edu.school || 'Institusi Pendidikan Baru'}</span>
              </span>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => handleMove(eduIdx, 'up')}
                  disabled={eduIdx === 0}
                  className="p-1 text-slate-400 hover:text-white disabled:opacity-30 disabled:hover:text-slate-400 rounded"
                  title="Pindah ke Atas"
                >
                  <ChevronUp size={15} />
                </button>
                <button
                  type="button"
                  onClick={() => handleMove(eduIdx, 'down')}
                  disabled={eduIdx === education.length - 1}
                  className="p-1 text-slate-400 hover:text-white disabled:opacity-30 disabled:hover:text-slate-400 rounded"
                  title="Pindah ke Bawah"
                >
                  <ChevronDown size={15} />
                </button>
                <button
                  type="button"
                  onClick={() => handleRemove(eduIdx)}
                  className="p-1 text-rose-400 hover:text-rose-300 hover:bg-rose-950/40 rounded transition ml-1"
                  title="Hapus Pendidikan"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>

            {/* Inputs: School & Degree */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-medium text-slate-400 mb-1">
                  Nama Institusi / Universitas *
                </label>
                <input
                  type="text"
                  value={edu.school}
                  onChange={(e) => handleUpdate(eduIdx, { school: e.target.value })}
                  placeholder="misal: Institut Teknologi Bandung"
                  className="w-full px-3 py-1.5 text-xs bg-slate-950 border border-slate-700/80 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-slate-400 mb-1">
                  Gelar / Jurusan *
                </label>
                <input
                  type="text"
                  value={edu.degree}
                  onChange={(e) => handleUpdate(eduIdx, { degree: e.target.value })}
                  placeholder="misal: S.Kom. - Teknik Informatika"
                  className="w-full px-3 py-1.5 text-xs bg-slate-950 border border-slate-700/80 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            {/* Inputs: Location, GPA, Dates */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              <div>
                <label className="block text-[11px] font-medium text-slate-400 mb-1">
                  Lokasi
                </label>
                <input
                  type="text"
                  value={edu.location}
                  onChange={(e) => handleUpdate(eduIdx, { location: e.target.value })}
                  placeholder="Bandung, Indonesia"
                  className="w-full px-3 py-1.5 text-xs bg-slate-950 border border-slate-700/80 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-slate-400 mb-1">
                  IPK / Nilai (Opsional)
                </label>
                <input
                  type="text"
                  value={edu.gpa || ''}
                  onChange={(e) => handleUpdate(eduIdx, { gpa: e.target.value })}
                  placeholder="3.80 / 4.00"
                  className="w-full px-3 py-1.5 text-xs bg-slate-950 border border-slate-700/80 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-slate-400 mb-1">
                  Mulai
                </label>
                <input
                  type="text"
                  value={edu.startDate}
                  onChange={(e) => handleUpdate(eduIdx, { startDate: e.target.value })}
                  placeholder="Agu 2018"
                  className="w-full px-3 py-1.5 text-xs bg-slate-950 border border-slate-700/80 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-slate-400 mb-1">
                  Lulus / Selesai
                </label>
                <input
                  type="text"
                  value={edu.endDate}
                  onChange={(e) => handleUpdate(eduIdx, { endDate: e.target.value })}
                  placeholder="Jul 2022"
                  className="w-full px-3 py-1.5 text-xs bg-slate-950 border border-slate-700/80 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            {/* Highlights / Prestasi */}
            <div className="pt-1">
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                Pencapaian / Aktivitas Kampus (Opsional)
              </label>

              <div className="space-y-1.5">
                {(edu.highlights || []).map((h, hIdx) => (
                  <div key={hIdx} className="flex items-center gap-2">
                    <span className="text-slate-500 text-xs">•</span>
                    <input
                      type="text"
                      value={h}
                      onChange={(e) => handleHighlightChange(eduIdx, hIdx, e.target.value)}
                      placeholder="misal: Predikat Cum Laude / Juara Lomba / Organisasi..."
                      className="flex-1 px-3 py-1 text-xs bg-slate-950 border border-slate-700/80 rounded-lg text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500"
                    />
                    <button
                      type="button"
                      onClick={() => handleRemoveHighlight(eduIdx, hIdx)}
                      className="p-1 text-slate-500 hover:text-rose-400"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => handleAddHighlight(eduIdx)}
                className="mt-1.5 flex items-center gap-1 text-xs text-indigo-400 hover:text-indigo-300 transition"
              >
                <PlusCircle size={13} />
                <span>Tambah Prestasi / Aktivitas</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
