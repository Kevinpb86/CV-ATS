'use client';

import React, { useRef } from 'react';
import { PersonalInfo, Language } from '@/types/cv';
import { User, Mail, Phone, MapPin, Link2, Globe, Code2, Briefcase, Sparkles, Clock, Camera, Trash2, Upload, Image as ImageIcon, FileText } from 'lucide-react';
import { getTranslation } from '@/utils/translations';

interface PersonalInfoFormProps {
  data: PersonalInfo;
  onChange: (data: PersonalInfo) => void;
  summary: string;
  onSummaryChange: (summary: string) => void;
  language?: Language;
}

export const PersonalInfoForm: React.FC<PersonalInfoFormProps> = ({
  data,
  onChange,
  summary,
  onSummaryChange,
  language = 'id'
}) => {
  const photoInputRef = useRef<HTMLInputElement>(null);
  const t = getTranslation(language);

  const handleChange = (field: keyof PersonalInfo, value: string) => {
    onChange({
      ...data,
      [field]: value
    });
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 3 * 1024 * 1024) {
      alert(language === 'en' ? 'Photo size too large. Max 3 MB recommended.' : 'Ukuran file foto terlalu besar. Disarankan maksimal 3 MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (uploadEvent) => {
      const result = uploadEvent.target?.result as string;
      if (result) {
        handleChange('photoUrl', result);
      }
    };
    reader.readAsDataURL(file);
    if (photoInputRef.current) photoInputRef.current.value = '';
  };

  const handleRemovePhoto = () => {
    handleChange('photoUrl', '');
  };

  const wordCount = summary.trim() ? summary.trim().split(/\s+/).length : 0;
  const charCount = summary.length;

  return (
    <div className="space-y-5">
      {/* Section 0: Pasfoto / Foto Profil (Opsional) */}
      <div className="p-4 sm:p-5 bg-white border border-slate-300 rounded-2xl shadow-xs space-y-4 hover:border-slate-400 transition-all">
        <div className="flex items-center justify-between pb-2.5 border-b border-slate-200">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-800 flex items-center gap-2">
            <span className="w-6 h-6 rounded-lg bg-indigo-50 text-indigo-600 border border-slate-300 flex items-center justify-center shadow-2xs font-bold">
              <Camera size={13} />
            </span>
            <span>{t.photoTitle}</span>
          </h4>
          <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 border border-slate-300 px-2.5 py-0.5 rounded-full">
            {t.photoOptional}
          </span>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-4">
          {/* Photo Preview Circle / Box */}
          <div className="relative group shrink-0">
            {data.photoUrl ? (
              <div className="w-20 h-24 rounded-xl border-2 border-slate-300 shadow-2xs overflow-hidden bg-slate-50 relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={data.photoUrl}
                  alt="Foto Profil CV"
                  className="w-full h-full object-cover"
                />
              </div>
            ) : (
              <div className="w-20 h-24 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 flex flex-col items-center justify-center text-slate-400 gap-1 hover:bg-slate-100/70 transition">
                <ImageIcon size={22} className="text-slate-400" />
                <span className="text-[10px] font-bold text-slate-400">{t.noPhoto}</span>
              </div>
            )}
          </div>

          {/* Upload Controls & Information */}
          <div className="flex-1 space-y-2 text-center sm:text-left">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <input
                type="file"
                ref={photoInputRef}
                onChange={handlePhotoUpload}
                accept="image/png, image/jpeg, image/webp"
                className="hidden"
              />
              <button
                type="button"
                onClick={() => photoInputRef.current?.click()}
                className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-md shadow-indigo-600/20 transition active:scale-98"
              >
                <Upload size={13} />
                <span>{data.photoUrl ? t.btnChangePhoto : t.btnUploadPhoto}</span>
              </button>

              {data.photoUrl && (
                <button
                  type="button"
                  onClick={handleRemovePhoto}
                  className="flex items-center gap-1.5 px-3 py-2 text-xs font-bold bg-white hover:bg-rose-50 text-rose-600 border border-slate-300 rounded-xl transition shadow-2xs"
                >
                  <Trash2 size={13} />
                  <span>{t.btnRemovePhoto}</span>
                </button>
              )}
            </div>

            <p className="text-[11px] text-slate-500 font-medium leading-relaxed">
              {t.photoTip}
            </p>
          </div>
        </div>
      </div>

      {/* Section 1: Identitas Utama */}
      <div className="p-4 sm:p-5 bg-white border border-slate-300 rounded-2xl shadow-xs space-y-4 hover:border-slate-400 transition-all">
        <div className="flex items-center justify-between pb-2.5 border-b border-slate-200">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-800 flex items-center gap-2">
            <span className="w-6 h-6 rounded-lg bg-indigo-50 text-indigo-600 border border-slate-300 flex items-center justify-center shadow-2xs font-bold">
              <User size={13} />
            </span>
            <span>{t.mainIdentity}</span>
          </h4>
          <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 border border-slate-300 px-2.5 py-0.5 rounded-full">
            {t.essentialAts}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Full Name */}
          <div>
            <label className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              <span className="whitespace-nowrap">{t.fullName} <span className="text-rose-500 font-extrabold">*</span></span>
            </label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none">
                <span className="w-6 h-6 rounded-md bg-indigo-50 text-indigo-600 border border-slate-300 flex items-center justify-center group-focus-within:bg-indigo-600 group-focus-within:text-white transition-all shadow-2xs">
                  <User size={12} />
                </span>
              </div>
              <input
                type="text"
                value={data.fullName}
                onChange={(e) => handleChange('fullName', e.target.value)}
                placeholder={language === 'en' ? 'e.g. Ryan Pratama, B.S.' : 'misal: Rian Pratama, S.Kom.'}
                className="w-full pl-10 pr-3.5 py-2.5 text-xs font-semibold bg-slate-50/70 hover:bg-white focus:bg-white border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/10 shadow-2xs transition-all"
              />
            </div>
          </div>

          {/* Job Title / Target Role */}
          <div>
            <label className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              <span className="whitespace-nowrap">{t.targetJobTitle}</span>
            </label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none">
                <span className="w-6 h-6 rounded-md bg-violet-50 text-violet-600 border border-slate-300 flex items-center justify-center group-focus-within:bg-violet-600 group-focus-within:text-white transition-all shadow-2xs">
                  <Briefcase size={12} />
                </span>
              </div>
              <input
                type="text"
                value={data.jobTitle}
                onChange={(e) => handleChange('jobTitle', e.target.value)}
                placeholder={language === 'en' ? 'e.g. Senior Full Stack Engineer' : 'misal: Senior Full Stack Engineer'}
                className="w-full pl-10 pr-3.5 py-2.5 text-xs font-semibold bg-slate-50/70 hover:bg-white focus:bg-white border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:border-violet-600 focus:ring-4 focus:ring-violet-600/10 shadow-2xs transition-all"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
          {/* Headline / Sub-judul Singkat */}
          <div>
            <label className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              <span className="whitespace-nowrap">{t.headline}</span>
              <span className="text-[10px] text-slate-400 font-semibold lowercase">{t.optional}</span>
            </label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none">
                <span className="w-6 h-6 rounded-md bg-amber-50 text-amber-600 border border-slate-300 flex items-center justify-center group-focus-within:bg-amber-500 group-focus-within:text-white transition-all shadow-2xs">
                  <Sparkles size={12} />
                </span>
              </div>
              <input
                type="text"
                value={data.headline || ''}
                onChange={(e) => handleChange('headline', e.target.value)}
                placeholder={t.headlinePlaceholder}
                className="w-full pl-10 pr-3.5 py-2.5 text-xs font-semibold bg-slate-50/70 hover:bg-white focus:bg-white border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 shadow-2xs transition-all"
              />
            </div>
          </div>

          {/* Status Ketersediaan / Notice Period */}
          <div>
            <label className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              <span className="whitespace-nowrap">{t.noticePeriod}</span>
              <span className="text-[10px] text-slate-400 font-semibold lowercase">{t.optional}</span>
            </label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none">
                <span className="w-6 h-6 rounded-md bg-emerald-50 text-emerald-600 border border-slate-300 flex items-center justify-center group-focus-within:bg-emerald-600 group-focus-within:text-white transition-all shadow-2xs">
                  <Clock size={12} />
                </span>
              </div>
              <input
                type="text"
                value={data.noticePeriod || ''}
                onChange={(e) => handleChange('noticePeriod', e.target.value)}
                placeholder={t.noticePeriodPlaceholder}
                className="w-full pl-10 pr-3.5 py-2.5 text-xs font-semibold bg-slate-50/70 hover:bg-white focus:bg-white border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:border-emerald-600 focus:ring-4 focus:ring-emerald-600/10 shadow-2xs transition-all"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Section 2: Informasi Kontak */}
      <div className="p-4 sm:p-5 bg-white border border-slate-300 rounded-2xl shadow-xs space-y-4 hover:border-slate-400 transition-all">
        <div className="flex items-center justify-between pb-2.5 border-b border-slate-200">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-800 flex items-center gap-2">
            <span className="w-6 h-6 rounded-lg bg-emerald-50 text-emerald-600 border border-slate-300 flex items-center justify-center shadow-2xs font-bold">
              <Mail size={13} />
            </span>
            <span>{t.contactInfo}</span>
          </h4>
          <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-slate-300 px-2.5 py-0.5 rounded-full">
            {t.recruiterVerify}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Email */}
          <div>
            <label className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              <span className="whitespace-nowrap">{t.email} <span className="text-rose-500 font-extrabold">*</span></span>
            </label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none">
                <span className="w-6 h-6 rounded-md bg-sky-50 text-sky-600 border border-slate-300 flex items-center justify-center group-focus-within:bg-sky-600 group-focus-within:text-white transition-all shadow-2xs">
                  <Mail size={12} />
                </span>
              </div>
              <input
                type="email"
                value={data.email}
                onChange={(e) => handleChange('email', e.target.value)}
                placeholder="misal: rian.pratama@email.com"
                className="w-full pl-10 pr-3.5 py-2.5 text-xs font-semibold bg-slate-50/70 hover:bg-white focus:bg-white border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:border-sky-600 focus:ring-4 focus:ring-sky-600/10 shadow-2xs transition-all"
              />
            </div>
          </div>

          {/* Phone */}
          <div>
            <label className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              <span className="whitespace-nowrap">{t.phone} <span className="text-rose-500 font-extrabold">*</span></span>
            </label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none">
                <span className="w-6 h-6 rounded-md bg-emerald-50 text-emerald-600 border border-slate-300 flex items-center justify-center group-focus-within:bg-emerald-600 group-focus-within:text-white transition-all shadow-2xs">
                  <Phone size={12} />
                </span>
              </div>
              <input
                type="tel"
                value={data.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                placeholder="misal: +62 812-3456-7890"
                className="w-full pl-10 pr-3.5 py-2.5 text-xs font-semibold bg-slate-50/70 hover:bg-white focus:bg-white border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:border-emerald-600 focus:ring-4 focus:ring-emerald-600/10 shadow-2xs transition-all"
              />
            </div>
          </div>
        </div>

        {/* Location */}
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1.5">
            {t.location}
          </label>
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none">
              <span className="w-6 h-6 rounded-md bg-rose-50 text-rose-600 border border-slate-300 flex items-center justify-center group-focus-within:bg-rose-500 group-focus-within:text-white transition-all shadow-2xs">
                <MapPin size={12} />
              </span>
            </div>
            <input
              type="text"
              value={data.location}
              onChange={(e) => handleChange('location', e.target.value)}
              placeholder={language === 'en' ? 'e.g. San Francisco, CA' : 'misal: Jakarta, Indonesia'}
              className="w-full pl-10 pr-3.5 py-2.5 text-xs font-semibold bg-slate-50/70 hover:bg-white focus:bg-white border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:border-rose-500 focus:ring-4 focus:ring-rose-500/10 shadow-2xs transition-all"
            />
          </div>
        </div>
      </div>

      {/* Section 3: Tautan Profil & Portofolio */}
      <div className="p-4 sm:p-5 bg-white border border-slate-300 rounded-2xl shadow-xs space-y-4 hover:border-slate-400 transition-all">
        <div className="flex items-center justify-between pb-2.5 border-b border-slate-200">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-800 flex items-center gap-2">
            <span className="w-6 h-6 rounded-lg bg-sky-50 text-sky-600 border border-slate-300 flex items-center justify-center shadow-2xs font-bold">
              <Globe size={13} />
            </span>
            <span>{t.onlinePortfolio}</span>
          </h4>
          <span className="text-[10px] font-bold text-sky-700 bg-sky-50 border border-slate-300 px-2.5 py-0.5 rounded-full">
            {t.atsRelevance}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* LinkedIn */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              {t.linkedin}
            </label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-2 flex items-center pointer-events-none">
                <span className="w-6 h-6 rounded-md bg-blue-50 text-blue-600 border border-slate-300 flex items-center justify-center group-focus-within:bg-blue-600 group-focus-within:text-white transition-all shadow-2xs">
                  <Link2 size={12} />
                </span>
              </div>
              <input
                type="text"
                value={data.linkedin}
                onChange={(e) => handleChange('linkedin', e.target.value)}
                placeholder="linkedin.com/in/username"
                className="w-full pl-9 pr-3 py-2 text-[11px] font-semibold bg-slate-50/70 hover:bg-white focus:bg-white border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10 shadow-2xs transition-all"
              />
            </div>
          </div>

          {/* Website / Portfolio */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              {t.website}
            </label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-2 flex items-center pointer-events-none">
                <span className="w-6 h-6 rounded-md bg-purple-50 text-purple-600 border border-slate-300 flex items-center justify-center group-focus-within:bg-purple-600 group-focus-within:text-white transition-all shadow-2xs">
                  <Globe size={12} />
                </span>
              </div>
              <input
                type="text"
                value={data.website}
                onChange={(e) => handleChange('website', e.target.value)}
                placeholder="domain.com"
                className="w-full pl-9 pr-3 py-2 text-[11px] font-semibold bg-slate-50/70 hover:bg-white focus:bg-white border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:border-purple-600 focus:ring-4 focus:ring-purple-600/10 shadow-2xs transition-all"
              />
            </div>
          </div>

          {/* GitHub / Profil Lainnya */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              {t.github}
            </label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-2 flex items-center pointer-events-none">
                <span className="w-6 h-6 rounded-md bg-slate-100 text-slate-700 border border-slate-300 flex items-center justify-center group-focus-within:bg-slate-800 group-focus-within:text-white transition-all shadow-2xs">
                  <Code2 size={12} />
                </span>
              </div>
              <input
                type="text"
                value={data.github}
                onChange={(e) => handleChange('github', e.target.value)}
                placeholder="github.com/username"
                className="w-full pl-9 pr-3 py-2 text-[11px] font-semibold bg-slate-50/70 hover:bg-white focus:bg-white border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:border-slate-800 focus:ring-4 focus:ring-slate-800/10 shadow-2xs transition-all"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Section 3.5: Ringkasan Eksekutif (Executive Summary) */}
      <div className="p-4 sm:p-5 bg-white border border-slate-300 rounded-2xl shadow-xs space-y-4 hover:border-slate-400 transition-all">
        <div className="flex items-center justify-between pb-2.5 border-b border-slate-200">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-800 flex items-center gap-2">
            <span className="w-6 h-6 rounded-lg bg-indigo-50 text-indigo-600 border border-slate-300 flex items-center justify-center shadow-2xs font-bold">
              <FileText size={13} />
            </span>
            <span>{t.summaryTitle}</span>
          </h4>
          <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 border border-slate-300 px-2.5 py-0.5 rounded-full">
            {t.idealWordCount}
          </span>
        </div>

        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1.5 flex items-center justify-between">
            <span>{t.summaryLabel}</span>
            <span className="text-slate-500 font-mono text-[10px]">
              {wordCount} {t.words} | {charCount} {t.chars}
            </span>
          </label>
          <textarea
            value={summary}
            onChange={(e) => onSummaryChange(e.target.value)}
            rows={5}
            placeholder={t.summaryPlaceholder}
            className="w-full p-3.5 text-xs font-semibold bg-slate-50/70 hover:bg-white focus:bg-white border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/10 shadow-2xs transition-all leading-relaxed"
          />
        </div>

        {/* ATS Quality Indicator */}
        <div className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-300 text-xs">
          <Sparkles size={16} className="text-indigo-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-bold text-slate-800 text-[11px]">
              {t.summaryTipTitle}
            </p>
            <p className="text-[11px] text-slate-600 leading-relaxed font-medium">
              {t.summaryTipText}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
