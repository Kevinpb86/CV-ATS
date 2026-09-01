'use client';

import React from 'react';
import { CoverLetterData, Language } from '@/types/cv';
import { Mail, Building, User, Calendar, FileText } from 'lucide-react';
import { getTranslation } from '@/utils/translations';

interface CoverLetterFormProps {
  data?: CoverLetterData;
  onChange: (data: CoverLetterData) => void;
  language?: Language;
}

export const CoverLetterForm: React.FC<CoverLetterFormProps> = ({
  data,
  onChange,
  language = 'id'
}) => {
  const t = getTranslation(language);

  const cl = data || {
    recipientName: 'Bapak / Ibu HRD Manager',
    recipientTitle: 'Head of Talent Acquisition',
    companyName: 'PT Teknologi Unggul Indonesia',
    companyAddress: 'Jakarta, Indonesia',
    date: '31 Agustus 2026',
    subject: 'Lamaran Pekerjaan - Lead Full Stack Engineer',
    opening: 'Dengan hormat,',
    bodyParagraph1: 'Melalui surat ini, saya bermaksud untuk mengajukan diri...',
    bodyParagraph2: 'Pada peran saya sebelumnya sebagai Lead Full Stack Engineer...',
    closing: 'Besar harapan saya untuk diberikan kesempatan berkunjung...\n\nHormat saya,'
  };

  const handleChange = (field: keyof CoverLetterData, value: string) => {
    onChange({
      ...cl,
      [field]: value
    });
  };

  return (
    <div className="space-y-5">
      <div className="p-4 sm:p-5 bg-white border border-slate-300 rounded-2xl shadow-xs space-y-4 hover:border-slate-400 transition-all">
        <div className="flex items-center justify-between pb-2.5 border-b border-slate-200">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-800 flex items-center gap-2">
            <span className="w-6 h-6 rounded-lg bg-rose-50 text-rose-600 border border-slate-300 flex items-center justify-center shadow-2xs font-bold">
              <Building size={13} />
            </span>
            <span>{language === 'en' ? 'Recipient & Company Info' : 'Penerima & Perusahaan Tujuan'}</span>
          </h4>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
              {language === 'en' ? 'Recipient Name' : 'Nama Penerima / HRD'}
            </label>
            <input
              type="text"
              value={cl.recipientName}
              onChange={(e) => handleChange('recipientName', e.target.value)}
              placeholder="e.g. Hiring Manager"
              className="w-full px-3 py-2 text-xs font-semibold bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:border-rose-600 focus:ring-4 focus:ring-rose-600/10 shadow-2xs transition-all"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
              {language === 'en' ? 'Recipient Title' : 'Jabatan Penerima'}
            </label>
            <input
              type="text"
              value={cl.recipientTitle}
              onChange={(e) => handleChange('recipientTitle', e.target.value)}
              placeholder="e.g. Head of Talent Acquisition"
              className="w-full px-3 py-2 text-xs font-semibold bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:border-rose-600 focus:ring-4 focus:ring-rose-600/10 shadow-2xs transition-all"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
              {language === 'en' ? 'Company Name' : 'Nama Perusahaan'}
            </label>
            <input
              type="text"
              value={cl.companyName}
              onChange={(e) => handleChange('companyName', e.target.value)}
              placeholder="e.g. Acme Tech Solutions Inc."
              className="w-full px-3 py-2 text-xs font-semibold bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:border-rose-600 focus:ring-4 focus:ring-rose-600/10 shadow-2xs transition-all"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
              {language === 'en' ? 'Date' : 'Tanggal Surat'}
            </label>
            <input
              type="text"
              value={cl.date}
              onChange={(e) => handleChange('date', e.target.value)}
              placeholder="e.g. 31 Agustus 2026"
              className="w-full px-3 py-2 text-xs font-semibold bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:border-rose-600 focus:ring-4 focus:ring-rose-600/10 shadow-2xs transition-all"
            />
          </div>
        </div>
      </div>

      <div className="p-4 sm:p-5 bg-white border border-slate-300 rounded-2xl shadow-xs space-y-4 hover:border-slate-400 transition-all">
        <div className="flex items-center justify-between pb-2.5 border-b border-slate-200">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-800 flex items-center gap-2">
            <span className="w-6 h-6 rounded-lg bg-rose-50 text-rose-600 border border-slate-300 flex items-center justify-center shadow-2xs font-bold">
              <FileText size={13} />
            </span>
            <span>{language === 'en' ? 'Cover Letter Paragraphs' : 'Isi Surat Lamaran Kerja'}</span>
          </h4>
        </div>

        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
            {language === 'en' ? 'Subject Line' : 'Perihal Surat'}
          </label>
          <input
            type="text"
            value={cl.subject}
            onChange={(e) => handleChange('subject', e.target.value)}
            placeholder="e.g. Lamaran Pekerjaan - Lead Full Stack Engineer"
            className="w-full px-3 py-2 text-xs font-semibold bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:border-rose-600 focus:ring-4 focus:ring-rose-600/10 shadow-2xs transition-all"
          />
        </div>

        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
            {language === 'en' ? 'Paragraph 1 (Introduction & Role)' : 'Paragraf 1 (Pengenalan & Posisi Target)'}
          </label>
          <textarea
            value={cl.bodyParagraph1}
            onChange={(e) => handleChange('bodyParagraph1', e.target.value)}
            rows={3}
            className="w-full p-3 text-xs font-medium bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:border-rose-600 focus:ring-4 focus:ring-rose-600/10 shadow-2xs transition-all leading-relaxed"
          />
        </div>

        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
            {language === 'en' ? 'Paragraph 2 (Key Qualifications & Achievements)' : 'Paragraf 2 (Pencapaian & Kualifikasi Utama)'}
          </label>
          <textarea
            value={cl.bodyParagraph2}
            onChange={(e) => handleChange('bodyParagraph2', e.target.value)}
            rows={4}
            className="w-full p-3 text-xs font-medium bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:border-rose-600 focus:ring-4 focus:ring-rose-600/10 shadow-2xs transition-all leading-relaxed"
          />
        </div>
      </div>
    </div>
  );
};
