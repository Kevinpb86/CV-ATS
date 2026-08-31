'use client';

import React, { useState } from 'react';
import { SkillCategory } from '@/types/cv';
import { Plus, Trash2, Code, X } from 'lucide-react';

interface SkillsFormProps {
  skills: SkillCategory[];
  onChange: (skills: SkillCategory[]) => void;
}

export const SkillsForm: React.FC<SkillsFormProps> = ({ skills, onChange }) => {
  const [newTagInputs, setNewTagInputs] = useState<Record<string, string>>({});

  const handleAddCategory = () => {
    const newCat: SkillCategory = {
      id: `skill-${Date.now()}`,
      category: 'Kategori Keahlian Baru',
      items: []
    };
    onChange([...skills, newCat]);
  };

  const handleCategoryNameChange = (catId: string, name: string) => {
    onChange(
      skills.map((s) => (s.id === catId ? { ...s, category: name } : s))
    );
  };

  const handleRemoveCategory = (catId: string) => {
    onChange(skills.filter((s) => s.id !== catId));
  };

  const handleAddSkillTag = (catId: string) => {
    const text = (newTagInputs[catId] || '').trim();
    if (!text) return;

    // Split by comma if multiple were pasted
    const itemsToAdd = text
      .split(',')
      .map((t) => t.trim())
      .filter((t) => Boolean(t));

    onChange(
      skills.map((s) => {
        if (s.id === catId) {
          const uniqueItems = Array.from(new Set([...s.items, ...itemsToAdd]));
          return { ...s, items: uniqueItems };
        }
        return s;
      })
    );

    setNewTagInputs({ ...newTagInputs, [catId]: '' });
  };

  const handleRemoveSkillTag = (catId: string, itemIdx: number) => {
    onChange(
      skills.map((s) => {
        if (s.id === catId) {
          return { ...s, items: s.items.filter((_, i) => i !== itemIdx) };
        }
        return s;
      })
    );
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
            <Code size={14} className="text-indigo-400" />
            <span>Keahlian & Kompetensi Teknis ({skills.length} Kategori)</span>
          </h3>
          <p className="text-[11px] text-slate-400 mt-0.5">
            Sistem ATS mencocokkan kata kunci keahlian ini dengan deskripsi pekerjaan (Job Description)
          </p>
        </div>
        <button
          type="button"
          onClick={handleAddCategory}
          className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium px-3 py-1.5 rounded-lg transition shadow-sm"
        >
          <Plus size={14} />
          <span>Tambah Kategori</span>
        </button>
      </div>

      {/* Categories */}
      <div className="space-y-3">
        {skills.map((cat) => (
          <div
            key={cat.id}
            className="p-3.5 bg-slate-900/80 border border-slate-800 rounded-xl space-y-2.5"
          >
            <div className="flex items-center justify-between gap-2">
              <input
                type="text"
                value={cat.category}
                onChange={(e) => handleCategoryNameChange(cat.id, e.target.value)}
                placeholder="Nama Kategori (misal: Bahasa Pemrograman, Tools, Framework)"
                className="text-xs font-semibold bg-slate-950 px-2.5 py-1 rounded border border-slate-700/70 text-indigo-300 focus:outline-none focus:border-indigo-500 flex-1"
              />
              <button
                type="button"
                onClick={() => handleRemoveCategory(cat.id)}
                className="p-1 text-slate-500 hover:text-rose-400"
                title="Hapus Kategori"
              >
                <Trash2 size={14} />
              </button>
            </div>

            {/* Tag List */}
            <div className="flex flex-wrap gap-1.5 min-h-[32px] p-2 bg-slate-950/70 rounded-lg border border-slate-800/80">
              {cat.items.map((item, itemIdx) => (
                <span
                  key={itemIdx}
                  className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-xs font-medium bg-indigo-950 text-indigo-200 border border-indigo-800/50"
                >
                  <span>{item}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveSkillTag(cat.id, itemIdx)}
                    className="hover:text-rose-400 ml-0.5"
                  >
                    <X size={12} />
                  </button>
                </span>
              ))}

              {cat.items.length === 0 && (
                <span className="text-[11px] text-slate-600 italic">
                  Belum ada skill ditambahkan ke kategori ini.
                </span>
              )}
            </div>

            {/* Input Tag */}
            <div className="flex gap-2">
              <input
                type="text"
                value={newTagInputs[cat.id] || ''}
                onChange={(e) =>
                  setNewTagInputs({ ...newTagInputs, [cat.id]: e.target.value })
                }
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ',') {
                    e.preventDefault();
                    handleAddSkillTag(cat.id);
                  }
                }}
                placeholder="Ketik skill dan tekan Enter atau pisahkan dengan koma (misal: React, TypeScript, Node.js)"
                className="flex-1 px-3 py-1.5 text-xs bg-slate-950 border border-slate-700/80 rounded-lg text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500"
              />
              <button
                type="button"
                onClick={() => handleAddSkillTag(cat.id)}
                className="px-3 py-1.5 text-xs bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg font-medium transition"
              >
                + Tambah
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
