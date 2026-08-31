'use client';

import React from 'react';
import { ProjectItem, Language } from '@/types/cv';
import { FolderGit2, Plus, Trash2, ChevronUp, ChevronDown, PlusCircle } from 'lucide-react';
import { getTranslation } from '@/utils/translations';

interface ProjectsFormProps {
  projects: ProjectItem[];
  onChange: (projects: ProjectItem[]) => void;
  language?: Language;
}

export const ProjectsForm: React.FC<ProjectsFormProps> = ({ projects, onChange, language = 'id' }) => {
  const t = getTranslation(language);

  const handleAdd = () => {
    const newItem: ProjectItem = {
      id: `proj-${Date.now()}`,
      title: '',
      subtitle: '',
      link: '',
      startDate: '',
      endDate: '',
      bulletPoints: ['']
    };
    onChange([...projects, newItem]);
  };

  const handleRemove = (id: string) => {
    onChange(projects.filter((item) => item.id !== id));
  };

  const handleChange = (id: string, field: keyof ProjectItem, value: any) => {
    onChange(
      projects.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const handleMove = (index: number, direction: 'up' | 'down') => {
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= projects.length) return;
    const newItems = [...projects];
    const temp = newItems[index];
    newItems[index] = newItems[targetIndex];
    newItems[targetIndex] = temp;
    onChange(newItems);
  };

  const handleBulletChange = (projId: string, bIdx: number, val: string) => {
    onChange(
      projects.map((item) => {
        if (item.id !== projId) return item;
        const newBullets = [...item.bulletPoints];
        newBullets[bIdx] = val;
        return { ...item, bulletPoints: newBullets };
      })
    );
  };

  const handleAddBullet = (projId: string) => {
    onChange(
      projects.map((item) => {
        if (item.id !== projId) return item;
        return { ...item, bulletPoints: [...item.bulletPoints, ''] };
      })
    );
  };

  const handleRemoveBullet = (projId: string, bIdx: number) => {
    onChange(
      projects.map((item) => {
        if (item.id !== projId) return item;
        const newBullets = item.bulletPoints.filter((_, idx) => idx !== bIdx);
        return { ...item, bulletPoints: newBullets.length > 0 ? newBullets : [''] };
      })
    );
  };

  return (
    <div className="space-y-5">
      {projects.length === 0 && (
        <div className="p-8 text-center bg-slate-50/80 border-2 border-dashed border-slate-300 rounded-2xl space-y-3">
          <FolderGit2 size={28} className="mx-auto text-slate-400" />
          <p className="text-xs text-slate-600 font-semibold">
            {t.noProjects}
          </p>
          <button
            type="button"
            onClick={handleAdd}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-md shadow-indigo-600/20 transition"
          >
            <Plus size={14} />
            <span>{t.btnAddProject}</span>
          </button>
        </div>
      )}

      {projects.map((item, index) => (
        <div
          key={item.id}
          className="p-4 sm:p-5 bg-white border border-slate-300 rounded-2xl shadow-xs space-y-4 hover:border-slate-400 transition-all"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-2.5 border-b border-slate-200">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-indigo-600 text-white flex items-center justify-center text-xs font-extrabold shadow-2xs">
                {index + 1}
              </span>
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-800">
                {item.title || (language === 'en' ? 'Featured Project' : 'Proyek Portofolio')}
              </h4>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => handleMove(index, 'up')}
                disabled={index === 0}
                className="p-1 text-slate-400 hover:text-slate-800 disabled:opacity-30 rounded hover:bg-slate-100"
              >
                <ChevronUp size={14} />
              </button>
              <button
                type="button"
                onClick={() => handleMove(index, 'down')}
                disabled={index === projects.length - 1}
                className="p-1 text-slate-400 hover:text-slate-800 disabled:opacity-30 rounded hover:bg-slate-100"
              >
                <ChevronDown size={14} />
              </button>
              <button
                type="button"
                onClick={() => handleRemove(item.id)}
                className="p-1 text-slate-400 hover:text-rose-600 rounded hover:bg-rose-50 ml-1"
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
                {t.projectTitle}
              </label>
              <input
                type="text"
                value={item.title}
                onChange={(e) => handleChange(item.id, 'title', e.target.value)}
                placeholder="e.g. CloudFlow SaaS Invoicing"
                className="w-full px-3 py-2 text-xs font-semibold bg-slate-50/70 hover:bg-white focus:bg-white border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/10 shadow-2xs transition-all"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
                {t.projectSubtitle}
              </label>
              <input
                type="text"
                value={item.subtitle || ''}
                onChange={(e) => handleChange(item.id, 'subtitle', e.target.value)}
                placeholder="e.g. Next.js, TypeScript, PostgreSQL, Stripe"
                className="w-full px-3 py-2 text-xs font-semibold bg-slate-50/70 hover:bg-white focus:bg-white border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/10 shadow-2xs transition-all"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
                {t.projectLink}
              </label>
              <input
                type="text"
                value={item.link || ''}
                onChange={(e) => handleChange(item.id, 'link', e.target.value)}
                placeholder="e.g. github.com/user/project"
                className="w-full px-3 py-2 text-xs font-semibold bg-slate-50/70 hover:bg-white focus:bg-white border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/10 shadow-2xs transition-all"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
                {t.startDate}
              </label>
              <input
                type="text"
                value={item.startDate || ''}
                onChange={(e) => handleChange(item.id, 'startDate', e.target.value)}
                placeholder="Start Date"
                className="w-full px-3 py-2 text-xs font-semibold bg-slate-50/70 hover:bg-white focus:bg-white border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/10 shadow-2xs transition-all"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
                {t.endDate}
              </label>
              <input
                type="text"
                value={item.endDate || ''}
                onChange={(e) => handleChange(item.id, 'endDate', e.target.value)}
                placeholder="End Date"
                className="w-full px-3 py-2 text-xs font-semibold bg-slate-50/70 hover:bg-white focus:bg-white border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/10 shadow-2xs transition-all"
              />
            </div>
          </div>

          {/* Bullet Points */}
          <div className="space-y-2 pt-1">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700">
              {t.projectDescription}
            </label>

            {item.bulletPoints.map((bullet, bIdx) => (
              <div key={bIdx} className="flex items-center gap-2">
                <span className="text-slate-400 font-bold text-xs shrink-0">•</span>
                <input
                  type="text"
                  value={bullet}
                  onChange={(e) => handleBulletChange(item.id, bIdx, e.target.value)}
                  placeholder={t.bulletPlaceholderProj}
                  className="flex-1 px-3 py-2 text-xs font-medium bg-slate-50/70 hover:bg-white focus:bg-white border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/10 shadow-2xs transition-all"
                />
                <button
                  type="button"
                  onClick={() => handleRemoveBullet(item.id, bIdx)}
                  className="p-1 text-slate-400 hover:text-rose-600 rounded hover:bg-rose-50 shrink-0"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            ))}

            <button
              type="button"
              onClick={() => handleAddBullet(item.id)}
              className="flex items-center gap-1 text-[11px] font-bold text-indigo-600 hover:text-indigo-700 pt-1"
            >
              <PlusCircle size={13} />
              <span>{t.btnAddProjectBullet}</span>
            </button>
          </div>
        </div>
      ))}

      {projects.length > 0 && (
        <button
          type="button"
          onClick={handleAdd}
          className="w-full py-2.5 px-4 text-xs font-bold text-indigo-700 bg-white hover:bg-slate-50 border border-slate-300 rounded-2xl flex items-center justify-center gap-2 transition shadow-2xs"
        >
          <Plus size={14} />
          <span>{t.btnAddProjectMore}</span>
        </button>
      )}
    </div>
  );
};
