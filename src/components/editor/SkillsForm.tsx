'use client';

import React, { useState } from 'react';
import { SkillCategory, Language } from '@/types/cv';
import { Code, Plus, Trash2, X, Sparkles } from 'lucide-react';
import { getTranslation } from '@/utils/translations';

interface SkillsFormProps {
  skills: SkillCategory[];
  onChange: (skills: SkillCategory[]) => void;
  language?: Language;
}

export const SkillsForm: React.FC<SkillsFormProps> = ({ skills, onChange, language = 'id' }) => {
  const [newSkillInput, setNewSkillInput] = useState<{ [catId: string]: string }>({});
  const t = getTranslation(language);

  const handleAddCategory = () => {
    const newCat: SkillCategory = {
      id: `skill-${Date.now()}`,
      category: language === 'en' ? 'New Category' : 'Kategori Baru',
      items: []
    };
    onChange([...skills, newCat]);
  };

  const handleRemoveCategory = (catId: string) => {
    onChange(skills.filter((c) => c.id !== catId));
  };

  const handleCategoryNameChange = (catId: string, name: string) => {
    onChange(
      skills.map((c) => (c.id === catId ? { ...c, category: name } : c))
    );
  };

  const handleAddSkillItem = (catId: string) => {
    const inputVal = newSkillInput[catId]?.trim();
    if (!inputVal) return;

    // Support comma separated bulk addition
    const addedItems = inputVal
      .split(',')
      .map((s) => s.trim())
      .filter((s) => s.length > 0);

    onChange(
      skills.map((c) => {
        if (c.id !== catId) return c;
        const uniqueItems = Array.from(new Set([...c.items, ...addedItems]));
        return { ...c, items: uniqueItems };
      })
    );

    setNewSkillInput({ ...newSkillInput, [catId]: '' });
  };

  const handleRemoveSkillItem = (catId: string, itemIdx: number) => {
    onChange(
      skills.map((c) => {
        if (c.id !== catId) return c;
        return { ...c, items: c.items.filter((_, idx) => idx !== itemIdx) };
      })
    );
  };

  const handleKeyDown = (catId: string, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      handleAddSkillItem(catId);
    }
  };

  return (
    <div className="space-y-5">
      {/* Skill Banner */}
      <div className="p-3.5 bg-indigo-50/70 border border-slate-300 rounded-2xl flex items-start gap-2.5 text-xs text-slate-800">
        <Sparkles size={16} className="text-indigo-600 shrink-0 mt-0.5" />
        <div className="space-y-0.5">
          <p className="font-bold text-slate-800 text-[11px]">
            {language === 'en' ? 'ATS Keyword Strategy:' : 'Strategi Kata Kunci (Keywords) ATS:'}
          </p>
          <p className="text-[11px] text-slate-600 leading-relaxed font-medium">
            {t.skillsTip}
          </p>
        </div>
      </div>

      {skills.map((cat, catIdx) => (
        <div
          key={cat.id}
          className="p-4 sm:p-5 bg-white border border-slate-300 rounded-2xl shadow-xs space-y-4 hover:border-slate-400 transition-all"
        >
          <div className="flex items-center justify-between pb-2.5 border-b border-slate-200">
            <div className="flex items-center gap-2 flex-1 max-w-sm">
              <span className="w-6 h-6 rounded-lg bg-indigo-600 text-white flex items-center justify-center text-xs font-extrabold shadow-2xs shrink-0">
                {catIdx + 1}
              </span>
              <input
                type="text"
                value={cat.category}
                onChange={(e) => handleCategoryNameChange(cat.id, e.target.value)}
                placeholder={t.categoryName}
                className="w-full text-xs font-extrabold uppercase tracking-wider text-slate-800 bg-transparent border-b border-transparent hover:border-slate-300 focus:border-indigo-600 focus:outline-none py-0.5 px-1 transition"
              />
            </div>

            <button
              type="button"
              onClick={() => handleRemoveCategory(cat.id)}
              className="p-1 text-slate-400 hover:text-rose-600 rounded hover:bg-rose-50 ml-1"
              title="Delete Category"
            >
              <Trash2 size={14} />
            </button>
          </div>

          {/* Skill Tag Cloud */}
          <div className="flex flex-wrap gap-1.5 min-h-[36px] items-center p-2.5 bg-slate-50/70 border border-slate-300 rounded-xl">
            {cat.items.length === 0 && (
              <span className="text-[11px] text-slate-400 italic font-medium px-1">
                {t.noSkillInCat}
              </span>
            )}

            {cat.items.map((item, itemIdx) => (
              <span
                key={itemIdx}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white border border-slate-300 text-slate-800 text-xs font-bold rounded-lg shadow-2xs group"
              >
                <span>{item}</span>
                <button
                  type="button"
                  onClick={() => handleRemoveSkillItem(cat.id, itemIdx)}
                  className="text-slate-400 hover:text-rose-600 transition"
                >
                  <X size={12} />
                </button>
              </span>
            ))}
          </div>

          {/* Skill Input Bar */}
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={newSkillInput[cat.id] || ''}
              onChange={(e) => setNewSkillInput({ ...newSkillInput, [cat.id]: e.target.value })}
              onKeyDown={(e) => handleKeyDown(cat.id, e)}
              placeholder={t.addSkillPlaceholder}
              className="flex-1 px-3 py-2 text-xs font-semibold bg-slate-50/70 hover:bg-white focus:bg-white border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/10 shadow-2xs transition-all"
            />
            <button
              type="button"
              onClick={() => handleAddSkillItem(cat.id)}
              className="px-3.5 py-2 text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-md shadow-indigo-600/20 transition active:scale-98 shrink-0 flex items-center gap-1"
            >
              <Plus size={13} />
              <span>{t.btnAddSkill}</span>
            </button>
          </div>
        </div>
      ))}

      <button
        type="button"
        onClick={handleAddCategory}
        className="w-full py-2.5 px-4 text-xs font-bold text-indigo-700 bg-white hover:bg-slate-50 border border-slate-300 rounded-2xl flex items-center justify-center gap-2 transition shadow-2xs"
      >
        <Plus size={14} />
        <span>{t.btnAddCategory}</span>
      </button>
    </div>
  );
};
