'use client';

import React from 'react';
import { ProjectItem } from '@/types/cv';
import { Plus, Trash2, FolderGit2, PlusCircle } from 'lucide-react';

interface ProjectsFormProps {
  projects: ProjectItem[];
  onChange: (projects: ProjectItem[]) => void;
}

export const ProjectsForm: React.FC<ProjectsFormProps> = ({ projects, onChange }) => {
  const handleAddProject = () => {
    const newProj: ProjectItem = {
      id: `proj-${Date.now()}`,
      title: '',
      subtitle: '',
      link: '',
      startDate: '',
      endDate: '',
      bulletPoints: ['']
    };
    onChange([newProj, ...projects]);
  };

  const handleUpdate = (index: number, updated: Partial<ProjectItem>) => {
    const next = [...projects];
    next[index] = { ...next[index], ...updated };
    onChange(next);
  };

  const handleRemove = (index: number) => {
    const next = projects.filter((_, i) => i !== index);
    onChange(next);
  };

  const handleBulletChange = (pIdx: number, bpIdx: number, value: string) => {
    const proj = projects[pIdx];
    const newBullets = [...proj.bulletPoints];
    newBullets[bpIdx] = value;
    handleUpdate(pIdx, { bulletPoints: newBullets });
  };

  const handleAddBullet = (pIdx: number) => {
    const proj = projects[pIdx];
    handleUpdate(pIdx, { bulletPoints: [...proj.bulletPoints, ''] });
  };

  const handleRemoveBullet = (pIdx: number, bpIdx: number) => {
    const proj = projects[pIdx];
    if (proj.bulletPoints.length <= 1) {
      handleUpdate(pIdx, { bulletPoints: [''] });
      return;
    }
    handleUpdate(pIdx, {
      bulletPoints: proj.bulletPoints.filter((_, i) => i !== bpIdx)
    });
  };

  return (
    <div className="space-y-4">
      {/* Header and Add Button */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
            <FolderGit2 size={14} className="text-indigo-400" />
            <span>Proyek & Portofolio ({projects.length})</span>
          </h3>
          <p className="text-[11px] text-slate-400 mt-0.5">
            Tampilkan proyek nyata, open-source, atau aplikasi yang pernah Anda bangun
          </p>
        </div>
        <button
          type="button"
          onClick={handleAddProject}
          className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium px-3 py-1.5 rounded-lg transition shadow-sm"
        >
          <Plus size={14} />
          <span>Tambah Proyek</span>
        </button>
      </div>

      {projects.length === 0 && (
        <div className="text-center py-8 px-4 border border-dashed border-slate-800 rounded-xl text-slate-400 bg-slate-900/30">
          <FolderGit2 size={28} className="mx-auto mb-2 text-slate-600" />
          <p className="text-sm font-medium text-slate-300">Belum ada proyek yang dicantumkan</p>
          <p className="text-xs text-slate-500 mt-1">
            Klik tombol &quot;Tambah Proyek&quot; di atas jika Anda memiliki proyek unggulan.
          </p>
        </div>
      )}

      {/* Project Cards */}
      <div className="space-y-4">
        {projects.map((proj, pIdx) => (
          <div
            key={proj.id}
            className="p-4 bg-slate-900/80 border border-slate-800 rounded-xl space-y-3"
          >
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <span className="text-xs font-semibold text-indigo-400">
                {proj.title || 'Proyek Baru'}
              </span>
              <button
                type="button"
                onClick={() => handleRemove(pIdx)}
                className="p-1 text-rose-400 hover:text-rose-300"
                title="Hapus Proyek"
              >
                <Trash2 size={15} />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-medium text-slate-400 mb-1">
                  Nama Proyek *
                </label>
                <input
                  type="text"
                  value={proj.title}
                  onChange={(e) => handleUpdate(pIdx, { title: e.target.value })}
                  placeholder="misal: CloudFlow SaaS"
                  className="w-full px-3 py-1.5 text-xs bg-slate-950 border border-slate-700/80 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-slate-400 mb-1">
                  Tautan / URL Repo
                </label>
                <input
                  type="text"
                  value={proj.link || ''}
                  onChange={(e) => handleUpdate(pIdx, { link: e.target.value })}
                  placeholder="misal: github.com/username/project"
                  className="w-full px-3 py-1.5 text-xs bg-slate-950 border border-slate-700/80 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-400 mb-1">
                Teknologi yang Digunakan (Subtitle)
              </label>
              <input
                type="text"
                value={proj.subtitle || ''}
                onChange={(e) => handleUpdate(pIdx, { subtitle: e.target.value })}
                placeholder="misal: Next.js, TypeScript, PostgreSQL, Prisma, Stripe"
                className="w-full px-3 py-1.5 text-xs bg-slate-950 border border-slate-700/80 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>

            {/* Bullet Points */}
            <div className="pt-1">
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                Uraian Fitur & Capaian Proyek
              </label>
              <div className="space-y-1.5">
                {proj.bulletPoints.map((bp, bpIdx) => (
                  <div key={bpIdx} className="flex items-center gap-2">
                    <span className="text-slate-500 text-xs">•</span>
                    <input
                      type="text"
                      value={bp}
                      onChange={(e) => handleBulletChange(pIdx, bpIdx, e.target.value)}
                      placeholder="Uraikan fitur atau metrik pencapaian proyek..."
                      className="flex-1 px-3 py-1 text-xs bg-slate-950 border border-slate-700/80 rounded-lg text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500"
                    />
                    <button
                      type="button"
                      onClick={() => handleRemoveBullet(pIdx, bpIdx)}
                      className="p-1 text-slate-500 hover:text-rose-400"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => handleAddBullet(pIdx)}
                className="mt-1.5 flex items-center gap-1 text-xs text-indigo-400 hover:text-indigo-300 transition"
              >
                <PlusCircle size={13} />
                <span>Tambah Poin Uraian Proyek</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
