'use client';

import React from 'react';
import { CertificationItem, Language } from '@/types/cv';
import { Award, Plus, Trash2, ChevronUp, ChevronDown } from 'lucide-react';
import { getTranslation } from '@/utils/translations';

interface CertificationsFormProps {
  certifications: CertificationItem[];
  onChange: (certifications: CertificationItem[]) => void;
  language?: Language;
}

export const CertificationsForm: React.FC<CertificationsFormProps> = ({ certifications, onChange, language = 'id' }) => {
  const t = getTranslation(language);

  const handleAdd = () => {
    const newItem: CertificationItem = {
      id: `cert-${Date.now()}`,
      name: '',
      issuer: '',
      issueDate: '',
      url: ''
    };
    onChange([...certifications, newItem]);
  };

  const handleRemove = (id: string) => {
    onChange(certifications.filter((item) => item.id !== id));
  };

  const handleChange = (id: string, field: keyof CertificationItem, value: any) => {
    onChange(
      certifications.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const handleMove = (index: number, direction: 'up' | 'down') => {
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= certifications.length) return;
    const newItems = [...certifications];
    const temp = newItems[index];
    newItems[index] = newItems[targetIndex];
    newItems[targetIndex] = temp;
    onChange(newItems);
  };

  return (
    <div className="space-y-5">
      {certifications.length === 0 && (
        <div className="p-8 text-center bg-slate-50/80 border-2 border-dashed border-slate-300 rounded-2xl space-y-3">
          <Award size={28} className="mx-auto text-slate-400" />
          <p className="text-xs text-slate-600 font-semibold">
            {t.noCertifications}
          </p>
          <button
            type="button"
            onClick={handleAdd}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-md shadow-indigo-600/20 transition"
          >
            <Plus size={14} />
            <span>{t.btnAddCert}</span>
          </button>
        </div>
      )}

      {certifications.map((item, index) => (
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
                {item.name || (language === 'en' ? 'Certification' : 'Sertifikasi')}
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
                disabled={index === certifications.length - 1}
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
                {t.certName}
              </label>
              <input
                type="text"
                value={item.name}
                onChange={(e) => handleChange(item.id, 'name', e.target.value)}
                placeholder="e.g. AWS Certified Solutions Architect"
                className="w-full px-3 py-2 text-xs font-semibold bg-slate-50/70 hover:bg-white focus:bg-white border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/10 shadow-2xs transition-all"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
                {t.certIssuer}
              </label>
              <input
                type="text"
                value={item.issuer}
                onChange={(e) => handleChange(item.id, 'issuer', e.target.value)}
                placeholder="e.g. Amazon Web Services (AWS)"
                className="w-full px-3 py-2 text-xs font-semibold bg-slate-50/70 hover:bg-white focus:bg-white border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/10 shadow-2xs transition-all"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
                {t.certDate}
              </label>
              <input
                type="text"
                value={item.issueDate}
                onChange={(e) => handleChange(item.id, 'issueDate', e.target.value)}
                placeholder="e.g. Nov 2023"
                className="w-full px-3 py-2 text-xs font-semibold bg-slate-50/70 hover:bg-white focus:bg-white border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/10 shadow-2xs transition-all"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
                {t.certUrl}
              </label>
              <input
                type="text"
                value={item.url || ''}
                onChange={(e) => handleChange(item.id, 'url', e.target.value)}
                placeholder="e.g. aws.amazon.com/verify/123"
                className="w-full px-3 py-2 text-xs font-semibold bg-slate-50/70 hover:bg-white focus:bg-white border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/10 shadow-2xs transition-all"
              />
            </div>
          </div>
        </div>
      ))}

      {certifications.length > 0 && (
        <button
          type="button"
          onClick={handleAdd}
          className="w-full py-2.5 px-4 text-xs font-bold text-indigo-700 bg-white hover:bg-slate-50 border border-slate-300 rounded-2xl flex items-center justify-center gap-2 transition shadow-2xs"
        >
          <Plus size={14} />
          <span>{t.btnAddCertMore}</span>
        </button>
      )}
    </div>
  );
};
