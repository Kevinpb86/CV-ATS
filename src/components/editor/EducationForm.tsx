'use client';

import React from 'react';
import { EducationItem, Language } from '@/types/cv';
import { GraduationCap, Plus, Trash2, ChevronUp, ChevronDown, PlusCircle } from 'lucide-react';
import { getTranslation } from '@/utils/translations';

interface EducationFormProps {
  education: EducationItem[];
  onChange: (education: EducationItem[]) => void;
  language?: Language;
}

export const EducationForm: React.FC<EducationFormProps> = ({ education, onChange, language = 'id' }) => {
  const t = getTranslation(language);

  const handleAdd = () => {
    const newItem: EducationItem = {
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
    onChange([...education, newItem]);
  };

  const handleRemove = (id: string) => {
    onChange(education.filter((item) => item.id !== id));
  };

  const handleChange = (id: string, field: keyof EducationItem, value: any) => {
    onChange(
      education.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const handleMove = (index: number, direction: 'up' | 'down') => {
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= education.length) return;
    const newItems = [...education];
    const temp = newItems[index];
    newItems[index] = newItems[targetIndex];
    newItems[targetIndex] = temp;
    onChange(newItems);
  };

  const handleHighlightChange = (eduId: string, hIdx: number, val: string) => {
    onChange(
      education.map((item) => {
        if (item.id !== eduId) return item;
        const newHighlights = [...(item.highlights || [''])];
        newHighlights[hIdx] = val;
        return { ...item, highlights: newHighlights };
      })
    );
  };

  const handleAddHighlight = (eduId: string) => {
    onChange(
      education.map((item) => {
        if (item.id !== eduId) return item;
        return { ...item, highlights: [...(item.highlights || []), ''] };
      })
    );
  };

  const handleRemoveHighlight = (eduId: string, hIdx: number) => {
    onChange(
      education.map((item) => {
        if (item.id !== eduId) return item;
        const newHighlights = (item.highlights || []).filter((_, idx) => idx !== hIdx);
        return { ...item, highlights: newHighlights };
      })
    );
  };

  return (
    <div className="space-y-5">
      {education.length === 0 && (
        <div className="p-8 text-center bg-slate-50/80 border-2 border-dashed border-slate-300 rounded-2xl space-y-3">
          <GraduationCap size={28} className="mx-auto text-slate-400" />
          <p className="text-xs text-slate-600 font-semibold">
            {t.noEducation}
          </p>
          <button
            type="button"
            onClick={handleAdd}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-md shadow-indigo-600/20 transition"
          >
            <Plus size={14} />
            <span>{t.btnAddEducation}</span>
          </button>
        </div>
      )}

      {education.map((item, index) => (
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
                {item.school || (language === 'en' ? 'Education' : 'Riwayat Pendidikan')}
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
                disabled={index === education.length - 1}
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
                {t.school}
              </label>
              <input
                type="text"
                value={item.school}
                onChange={(e) => handleChange(item.id, 'school', e.target.value)}
                placeholder="e.g. Stanford University"
                className="w-full px-3 py-2 text-xs font-semibold bg-slate-50/70 hover:bg-white focus:bg-white border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/10 shadow-2xs transition-all"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
                {t.degree}
              </label>
              <input
                type="text"
                value={item.degree}
                onChange={(e) => handleChange(item.id, 'degree', e.target.value)}
                placeholder="e.g. Bachelor of Science (B.S.) in Computer Science"
                className="w-full px-3 py-2 text-xs font-semibold bg-slate-50/70 hover:bg-white focus:bg-white border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/10 shadow-2xs transition-all"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
                {t.campusLocation}
              </label>
              <input
                type="text"
                value={item.location}
                onChange={(e) => handleChange(item.id, 'location', e.target.value)}
                placeholder="e.g. Stanford, CA"
                className="w-full px-3 py-2 text-xs font-semibold bg-slate-50/70 hover:bg-white focus:bg-white border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/10 shadow-2xs transition-all"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
                {t.gpa}
              </label>
              <input
                type="text"
                value={item.gpa || ''}
                onChange={(e) => handleChange(item.id, 'gpa', e.target.value)}
                placeholder="e.g. 3.85 / 4.00"
                className="w-full px-3 py-2 text-xs font-semibold bg-slate-50/70 hover:bg-white focus:bg-white border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/10 shadow-2xs transition-all"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
                {t.studyPeriod}
              </label>
              <div className="grid grid-cols-2 gap-1.5">
                <input
                  type="text"
                  value={item.startDate}
                  onChange={(e) => handleChange(item.id, 'startDate', e.target.value)}
                  placeholder="Start"
                  className="w-full px-2 py-2 text-xs font-semibold bg-slate-50/70 hover:bg-white focus:bg-white border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/10 shadow-2xs transition-all"
                />
                <input
                  type="text"
                  value={item.endDate}
                  onChange={(e) => handleChange(item.id, 'endDate', e.target.value)}
                  placeholder="Graduated"
                  className="w-full px-2 py-2 text-xs font-semibold bg-slate-50/70 hover:bg-white focus:bg-white border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/10 shadow-2xs transition-all"
                />
              </div>
            </div>
          </div>

          {/* Highlights / Prestasi Akademik */}
          <div className="space-y-2 pt-1">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700">
              {t.academicHighlights}
            </label>

            {(item.highlights || []).map((h, hIdx) => (
              <div key={hIdx} className="flex items-center gap-2">
                <span className="text-slate-400 font-bold text-xs shrink-0">•</span>
                <input
                  type="text"
                  value={h}
                  onChange={(e) => handleHighlightChange(item.id, hIdx, e.target.value)}
                  placeholder={t.highlightPlaceholder}
                  className="flex-1 px-3 py-2 text-xs font-medium bg-slate-50/70 hover:bg-white focus:bg-white border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/10 shadow-2xs transition-all"
                />
                <button
                  type="button"
                  onClick={() => handleRemoveHighlight(item.id, hIdx)}
                  className="p-1 text-slate-400 hover:text-rose-600 rounded hover:bg-rose-50 shrink-0"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            ))}

            <button
              type="button"
              onClick={() => handleAddHighlight(item.id)}
              className="flex items-center gap-1 text-[11px] font-bold text-indigo-600 hover:text-indigo-700 pt-1"
            >
              <PlusCircle size={13} />
              <span>{t.btnAddHighlight}</span>
            </button>
          </div>
        </div>
      ))}

      {education.length > 0 && (
        <button
          type="button"
          onClick={handleAdd}
          className="w-full py-2.5 px-4 text-xs font-bold text-indigo-700 bg-white hover:bg-slate-50 border border-slate-300 rounded-2xl flex items-center justify-center gap-2 transition shadow-2xs"
        >
          <Plus size={14} />
          <span>{t.btnAddEducationMore}</span>
        </button>
      )}
    </div>
  );
};
