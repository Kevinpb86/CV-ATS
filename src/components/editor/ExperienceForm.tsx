'use client';

import React, { useState } from 'react';
import { ExperienceItem, Language } from '@/types/cv';
import { Briefcase, Plus, Trash2, ChevronUp, ChevronDown, Sparkles, PlusCircle, BookOpen } from 'lucide-react';
import { getTranslation } from '@/utils/translations';
import { checkBulletQuality } from '@/utils/atsAnalyzer';
import { AchievementLibraryModal } from './AchievementLibraryModal';

interface ExperienceFormProps {
  experiences: ExperienceItem[];
  onChange: (experiences: ExperienceItem[]) => void;
  language?: Language;
}

const ACTION_VERB_SUGGESTIONS = [
  'Spearheaded', 'Architected', 'Optimized', 'Developed', 'Built', 'Increased',
  'Reduced', 'Engineered', 'Implemented', 'Mentored', 'Collaborated', 'Designed'
];

export const ExperienceForm: React.FC<ExperienceFormProps> = ({
  experiences,
  onChange,
  language = 'id'
}) => {
  const [isLibraryOpen, setIsLibraryOpen] = useState<boolean>(false);
  const [activeTarget, setActiveTarget] = useState<{ expId: string; bIdx: number } | null>(null);

  const t = getTranslation(language);

  const handleAdd = () => {
    const newItem: ExperienceItem = {
      id: `exp-${Date.now()}`,
      role: '',
      company: '',
      location: '',
      startDate: '',
      endDate: '',
      current: false,
      bulletPoints: ['']
    };
    onChange([...experiences, newItem]);
  };

  const handleRemove = (id: string) => {
    onChange(experiences.filter((item) => item.id !== id));
  };

  const handleChange = (id: string, field: keyof ExperienceItem, value: any) => {
    onChange(
      experiences.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const handleMove = (index: number, direction: 'up' | 'down') => {
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= experiences.length) return;
    const newItems = [...experiences];
    const temp = newItems[index];
    newItems[index] = newItems[targetIndex];
    newItems[targetIndex] = temp;
    onChange(newItems);
  };

  const handleBulletChange = (expId: string, bulletIdx: number, val: string) => {
    onChange(
      experiences.map((item) => {
        if (item.id !== expId) return item;
        const newBullets = [...item.bulletPoints];
        newBullets[bulletIdx] = val;
        return { ...item, bulletPoints: newBullets };
      })
    );
  };

  const handleAddBullet = (expId: string) => {
    onChange(
      experiences.map((item) => {
        if (item.id !== expId) return item;
        return { ...item, bulletPoints: [...item.bulletPoints, ''] };
      })
    );
  };

  const handleRemoveBullet = (expId: string, bulletIdx: number) => {
    onChange(
      experiences.map((item) => {
        if (item.id !== expId) return item;
        const newBullets = item.bulletPoints.filter((_, idx) => idx !== bulletIdx);
        return { ...item, bulletPoints: newBullets.length > 0 ? newBullets : [''] };
      })
    );
  };

  const insertActionVerb = (expId: string, bulletIdx: number, verb: string) => {
    const item = experiences.find((e) => e.id === expId);
    if (!item) return;
    const currentVal = item.bulletPoints[bulletIdx] || '';
    const newVal = currentVal ? `${verb} ${currentVal}` : `${verb} `;
    handleBulletChange(expId, bulletIdx, newVal);
  };

  const openLibraryForBullet = (expId: string, bIdx: number) => {
    setActiveTarget({ expId, bIdx });
    setIsLibraryOpen(true);
  };

  const handleInsertLibrarySentence = (sentence: string) => {
    if (!activeTarget) return;
    handleBulletChange(activeTarget.expId, activeTarget.bIdx, sentence);
  };

  return (
    <div className="space-y-5">
      {/* Action Verb Helper Banner */}
      <div className="p-3.5 bg-gradient-to-r from-rose-50/90 via-red-50/60 to-rose-50/90 border border-rose-200/80 rounded-2xl flex flex-wrap items-center justify-between gap-2 text-xs text-slate-800">
        <div className="flex items-center gap-2">
          <Sparkles size={14} className="text-rose-600 shrink-0" />
          <span className="font-extrabold text-slate-900 text-[11px]">
            {t.verbBannerTitle}
          </span>
        </div>
        <div className="flex flex-wrap gap-1 text-[10px]">
          {ACTION_VERB_SUGGESTIONS.slice(0, 6).map((verb) => (
            <span key={verb} className="px-2 py-0.5 bg-white border border-slate-300 text-rose-700 rounded font-mono font-bold shadow-2xs">
              {verb}
            </span>
          ))}
        </div>
      </div>

      {experiences.length === 0 && (
        <div className="p-8 text-center bg-slate-50/80 border-2 border-dashed border-slate-300 rounded-2xl space-y-3">
          <Briefcase size={28} className="mx-auto text-slate-400" />
          <p className="text-xs text-slate-600 font-semibold">
            {t.noExperience}
          </p>
          <button
            type="button"
            onClick={handleAdd}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-black bg-gradient-to-r from-rose-600 via-red-600 to-rose-700 text-white rounded-xl shadow-md shadow-rose-600/20 transition"
          >
            <Plus size={14} />
            <span>{t.btnAddExperience}</span>
          </button>
        </div>
      )}

      {experiences.map((item, index) => (
        <div
          key={item.id}
          className="p-4 sm:p-5 bg-white border border-slate-300 rounded-2xl shadow-xs space-y-4 hover:border-slate-400 transition-all"
        >
          {/* Card Header */}
          <div className="flex items-center justify-between pb-2.5 border-b border-slate-200">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-gradient-to-br from-rose-600 to-red-600 text-white flex items-center justify-center text-xs font-black shadow-2xs">
                {index + 1}
              </span>
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-800">
                {item.role || (language === 'en' ? 'Work Experience' : 'Pengalaman Kerja')}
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
                disabled={index === experiences.length - 1}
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
                {t.role}
              </label>
              <input
                type="text"
                value={item.role}
                onChange={(e) => handleChange(item.id, 'role', e.target.value)}
                placeholder="e.g. Lead Software Engineer"
                className="w-full px-3 py-2 text-xs font-semibold bg-slate-50/70 hover:bg-white focus:bg-white border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:border-rose-600 focus:ring-4 focus:ring-rose-600/10 shadow-2xs transition-all"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
                {t.company}
              </label>
              <input
                type="text"
                value={item.company}
                onChange={(e) => handleChange(item.id, 'company', e.target.value)}
                placeholder="e.g. TechSolusi Global"
                className="w-full px-3 py-2 text-xs font-semibold bg-slate-50/70 hover:bg-white focus:bg-white border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:border-rose-600 focus:ring-4 focus:ring-rose-600/10 shadow-2xs transition-all"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
                {t.companyLocation}
              </label>
              <input
                type="text"
                value={item.location}
                onChange={(e) => handleChange(item.id, 'location', e.target.value)}
                placeholder="e.g. San Francisco, CA"
                className="w-full px-3 py-2 text-xs font-semibold bg-slate-50/70 hover:bg-white focus:bg-white border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:border-rose-600 focus:ring-4 focus:ring-rose-600/10 shadow-2xs transition-all"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
                {t.startDate}
              </label>
              <input
                type="text"
                value={item.startDate}
                onChange={(e) => handleChange(item.id, 'startDate', e.target.value)}
                placeholder="e.g. Jan 2022"
                className="w-full px-3 py-2 text-xs font-semibold bg-slate-50/70 hover:bg-white focus:bg-white border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:border-rose-600 focus:ring-4 focus:ring-rose-600/10 shadow-2xs transition-all"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
                {t.endDate}
              </label>
              <input
                type="text"
                disabled={item.current}
                value={item.current ? 'Present' : item.endDate}
                onChange={(e) => handleChange(item.id, 'endDate', e.target.value)}
                placeholder="e.g. Dec 2023"
                className="w-full px-3 py-2 text-xs font-semibold bg-slate-50/70 hover:bg-white focus:bg-white border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:border-rose-600 focus:ring-4 focus:ring-rose-600/10 shadow-2xs disabled:opacity-50 transition-all"
              />
              <label className="flex items-center gap-1.5 mt-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={item.current}
                  onChange={(e) => handleChange(item.id, 'current', e.target.checked)}
                  className="rounded border-slate-300 text-rose-600 focus:ring-rose-600"
                />
                <span className="text-[10px] font-semibold text-slate-600">{t.currentlyWork}</span>
              </label>
            </div>
          </div>

          <div className="space-y-2 pt-1">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700">
              {t.achievements}
            </label>

            {item.bulletPoints.map((bullet, bIdx) => (
              <div key={bIdx} className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-slate-400 font-bold text-xs shrink-0">•</span>
                  <input
                    type="text"
                    value={bullet}
                    onChange={(e) => handleBulletChange(item.id, bIdx, e.target.value)}
                    placeholder={t.bulletPlaceholderExp}
                    className="flex-1 px-3 py-2 text-xs font-medium bg-slate-50/70 hover:bg-white focus:bg-white border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:border-rose-600 focus:ring-4 focus:ring-rose-600/10 shadow-2xs transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => openLibraryForBullet(item.id, bIdx)}
                    className="px-2 py-1 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 rounded-lg text-[10px] font-extrabold flex items-center gap-1 shrink-0 transition"
                    title="Buka Bank Kalimat"
                  >
                    <BookOpen size={11} />
                    <span>Bank Kalimat</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRemoveBullet(item.id, bIdx)}
                    className="p-1 text-slate-400 hover:text-rose-600 rounded hover:bg-rose-50 shrink-0"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
                {bullet.trim().length > 0 && (() => {
                  const q = checkBulletQuality(bullet);
                  return (
                    <div className="flex flex-wrap items-center gap-1.5 pl-4 text-[10px]">
                      <span
                        className={`px-1.5 py-0.5 rounded font-bold ${
                          q.hasActionVerb
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-amber-50 text-amber-700 border border-amber-200'
                        }`}
                      >
                        {q.hasActionVerb ? '✓ Action Verb' : '+ Tambah Action Verb'}
                      </span>
                      <span
                        className={`px-1.5 py-0.5 rounded font-bold ${
                          q.hasMetric
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-slate-100 text-slate-600 border border-slate-200'
                        }`}
                      >
                        {q.hasMetric ? '✓ Metrik/Angka' : '+ Tambah Angka/Metrik'}
                      </span>
                    </div>
                  );
                })()}

                <div className="flex flex-wrap items-center gap-1 pl-4 text-[9px] text-slate-500">
                  <span className="font-semibold text-slate-500">{t.insertVerb}</span>
                  {ACTION_VERB_SUGGESTIONS.slice(0, 5).map((verb) => (
                    <button
                      key={verb}
                      type="button"
                      onClick={() => insertActionVerb(item.id, bIdx, verb)}
                      className="px-1.5 py-0.5 rounded bg-slate-100 hover:bg-rose-50 text-rose-700 font-mono transition border border-slate-300"
                    >
                      +{verb}
                    </button>
                  ))}
                </div>
              </div>
            ))}

            <button
              type="button"
              onClick={() => handleAddBullet(item.id)}
              className="flex items-center gap-1 text-[11px] font-bold text-rose-600 hover:text-rose-700 pt-1"
            >
              <PlusCircle size={13} />
              <span>{t.btnAddBullet}</span>
            </button>
          </div>
        </div>
      ))}

      {experiences.length > 0 && (
        <button
          type="button"
          onClick={handleAdd}
          className="w-full py-2.5 px-4 text-xs font-bold text-rose-700 bg-white hover:bg-slate-50 border border-slate-300 rounded-2xl flex items-center justify-center gap-2 transition shadow-2xs"
        >
          <Plus size={14} />
          <span>{t.btnAddExperienceMore}</span>
        </button>
      )}

      {/* Achievement Library Modal */}
      <AchievementLibraryModal
        isOpen={isLibraryOpen}
        onClose={() => setIsLibraryOpen(false)}
        onSelectSentence={handleInsertLibrarySentence}
        language={language}
      />
    </div>
  );
};
