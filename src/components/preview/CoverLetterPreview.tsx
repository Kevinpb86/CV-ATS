'use client';

import React from 'react';
import { CVData, CVStyleConfig, Language } from '@/types/cv';

interface CoverLetterPreviewProps {
  data: CVData;
  styleConfig: CVStyleConfig;
  language?: Language;
}

export const CoverLetterPreview: React.FC<CoverLetterPreviewProps> = ({
  data,
  styleConfig,
  language = 'id'
}) => {
  const { personalInfo, coverLetter } = data;

  const fontStyle = styleConfig?.fontFamily || 'Inter';
  const accentColor = styleConfig?.accentColor || '#0f172a';
  const isCenter = styleConfig?.alignment === 'center';

  const cleanLinkedIn = personalInfo.linkedin
    ? personalInfo.linkedin.replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/\/$/, '')
    : '';

  const cleanWebsite = personalInfo.website
    ? personalInfo.website.replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/\/$/, '')
    : '';

  const cl = coverLetter || {
    recipientName: 'Bapak / Ibu HRD Manager',
    recipientTitle: 'Head of Talent Acquisition',
    companyName: 'PT Teknologi Unggul Indonesia',
    companyAddress: 'Jakarta, Indonesia',
    date: '31 Agustus 2026',
    subject: 'Lamaran Pekerjaan - Lead Full Stack Engineer',
    opening: 'Dengan hormat,',
    bodyParagraph1:
      'Melalui surat lamaran ini, saya bermaksud untuk mengajukan diri guna bergabung dengan perusahaan Bapak/Ibu pada posisi yang sesuai dengan kompetensi dan pengalaman profesional saya.',
    bodyParagraph2:
      'Saya memiliki rekam jejak yang solid dalam merancang, membangun, dan mengoptimalkan solusi teknologi berbasis web modern. Dengan latar belakang pendidikan teknologi informasi serta pengalaman praktis dalam kolaborasi tim lintas fungsi, saya terbiasa memecahkan masalah kompleks, menulis kode yang bersih, dan memberikan kontribusi nyata terhadap target operasional perusahaan.',
    closing:
      'Besar harapan saya untuk diberikan kesempatan wawancara guna memaparkan lebih detail mengenai bagaimana kualifikasi dan antusiasme saya dapat memberikan nilai tambah bagi perkembangan perusahaan Bapak/Ibu.\n\nAtas perhatian dan kesempatan yang diberikan, saya ucapkan terima kasih.'
  };

  return (
    <div
      className="cover-letter-preview text-slate-900 bg-white"
      style={{
        fontFamily: `${fontStyle}, Inter, sans-serif`,
        lineHeight: styleConfig?.lineHeight || 1.38,
        fontSize: '9.5pt',
        color: '#0f172a'
      }}
    >
      {/* Top Accent Line */}
      <div className="h-1 mb-3 rounded-full" style={{ backgroundColor: accentColor }}></div>

      {/* Matching Executive Header */}
      <header className={`cv-header pb-2.5 mb-4 border-b border-slate-300 ${isCenter ? 'text-center' : ''}`}>
        <div className={`flex ${isCenter ? 'flex-col items-center' : 'justify-between items-start'} gap-4`}>
          {/* Photo on LEFT */}
          {personalInfo.photoUrl && (
            <div className="w-18 h-22 rounded border border-slate-300 overflow-hidden bg-slate-100 shrink-0 shadow-2xs">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={personalInfo.photoUrl}
                alt={personalInfo.fullName}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* Text details in CENTER */}
          <div className="flex-1">
            <h1
              className="font-black tracking-tight uppercase"
              style={{ fontSize: '18pt', color: accentColor }}
            >
              {personalInfo.fullName || 'NAMA LENGKAP ANDA'}
            </h1>
            {personalInfo.jobTitle && (
              <div className="text-xs font-black tracking-wider uppercase mt-0.5" style={{ fontSize: '9.5pt', color: accentColor }}>
                {personalInfo.jobTitle}
              </div>
            )}
            {personalInfo.headline && (
              <div className="text-[8pt] italic text-slate-600 mt-0.5 font-medium">
                {personalInfo.headline}
              </div>
            )}
            {personalInfo.noticePeriod && (
              <div className="text-[7.5pt] font-extrabold mt-0.5 uppercase tracking-wider" style={{ color: accentColor }}>
                Status: {personalInfo.noticePeriod}
              </div>
            )}
          </div>

          {/* QR Code on RIGHT (Level with Photo) */}
          {personalInfo.showQrCode && personalInfo.qrCodeUrl && (
            <div className="flex flex-col items-center bg-white p-1 rounded border border-slate-200 shadow-2xs shrink-0 self-start">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=${encodeURIComponent(
                  personalInfo.qrCodeUrl
                )}`}
                alt="Portfolio QR Code"
                className="w-14 h-14"
              />
              <span className="text-[6pt] font-mono font-bold text-slate-500 mt-0.5">SCAN ME</span>
            </div>
          )}
        </div>

        {/* Contact Strip (Satu Baris Sejajar Rapi Disamping Gmail) */}
        <div className={`flex flex-wrap items-center ${isCenter ? 'justify-center' : 'justify-start'} gap-x-2.5 gap-y-0.5 text-[7.5pt] text-slate-700 mt-2 pt-1.5 border-t border-slate-200 font-semibold`}>
          {personalInfo.location && <span className="whitespace-nowrap">📍 {personalInfo.location}</span>}
          {personalInfo.phone && <span className="whitespace-nowrap">📞 {personalInfo.phone}</span>}
          {personalInfo.email && (
            <a href={`mailto:${personalInfo.email}`} className="underline hover:text-black whitespace-nowrap">
              ✉️ {personalInfo.email}
            </a>
          )}
          {personalInfo.linkedin && (
            <a
              href={`https://${cleanLinkedIn}`}
              target="_blank"
              rel="noreferrer"
              className="underline hover:text-black whitespace-nowrap"
            >
              🔗 {cleanLinkedIn}
            </a>
          )}
          {personalInfo.website && (
            <a
              href={`https://${cleanWebsite}`}
              target="_blank"
              rel="noreferrer"
              className="underline hover:text-black whitespace-nowrap"
            >
              🌐 {cleanWebsite}
            </a>
          )}
        </div>
      </header>

      {/* Date & Recipient Block */}
      <div className="flex justify-between items-start mb-4 text-[8.5pt]">
        {/* Recipient Details */}
        <div className="space-y-0.5">
          <p className="text-[7.5pt] font-extrabold uppercase tracking-widest text-slate-500">
            {language === 'en' ? 'TO / RECIPIENT:' : 'KEPADA YTH.'}
          </p>
          <p className="font-extrabold text-[9.5pt] text-slate-900">{cl.recipientName || 'Hiring Manager'}</p>
          {cl.recipientTitle && <p className="italic text-slate-700">{cl.recipientTitle}</p>}
          <p className="font-bold text-slate-900">{cl.companyName || 'Nama Perusahaan'}</p>
          {cl.companyAddress && <p className="text-slate-600">{cl.companyAddress}</p>}
        </div>

        {/* Date on Right */}
        <div className="text-right">
          <p className="font-bold text-slate-800 text-[8.5pt]">
            {personalInfo.location ? `${personalInfo.location.split(',')[0]}, ` : ''}{cl.date || '31 Agustus 2026'}
          </p>
        </div>
      </div>

      {/* Subject Line Bar with Accent Marker */}
      <div className="mb-4 p-2 bg-slate-50 border-l-4 rounded-r border-slate-900" style={{ borderLeftColor: accentColor }}>
        <div className="flex items-center gap-2">
          <span className="text-[7.5pt] font-black uppercase tracking-wider text-slate-600">
            {language === 'en' ? 'SUBJECT:' : 'PERIHAL:'}
          </span>
          <span className="text-[9pt] font-black uppercase tracking-wide text-slate-900">
            {cl.subject || 'Lamaran Pekerjaan'}
          </span>
        </div>
      </div>

      {/* Letter Body Content */}
      <div className="space-y-3 text-[8.5pt] leading-relaxed text-slate-800 font-normal">
        {/* Opening Salutation */}
        <p className="font-extrabold text-slate-900">
          {cl.opening || (language === 'en' ? 'Dear Hiring Manager,' : 'Dengan hormat,')}
        </p>

        {/* Paragraph 1: Introduction */}
        <p className="text-justify">
          {cl.bodyParagraph1 ||
            'Melalui surat ini, saya bermaksud untuk mengajukan diri guna bergabung dengan tim profesional di perusahaan yang Bapak/Ibu pimpin.'}
        </p>

        {/* Paragraph 2: Experience & Qualification */}
        <p className="text-justify">
          {cl.bodyParagraph2 ||
            'Dengan pengalaman serta keterampilan teknis yang relevan di bidang terkait, saya berkomitmen untuk dapat berkontribusi secara optimal dalam mencapai target dan standar keunggulan perusahaan.'}
        </p>

        {/* Paragraph 3: Closing Statement */}
        <p className="text-justify">
          {language === 'en'
            ? 'I welcome the opportunity to discuss my qualifications further in an interview. Thank you for your time and consideration.'
            : 'Besar harapan saya untuk diberikan kesempatan wawancara agar dapat menjelaskan lebih mendalam mengenai kualifikasi dan dedikasi yang dapat saya berikan bagi kemajuan perusahaan. Atas perhatian dan kesempatan yang diberikan, saya ucapkan terima kasih.'}
        </p>

        {/* Formal Sign-off & Signature Area */}
        <div className="pt-3 space-y-1">
          <p className="font-semibold text-slate-800">
            {language === 'en' ? 'Sincerely,' : 'Hormat saya,'}
          </p>
          <div className="h-9 flex items-end">
            {/* Signature Line */}
          </div>
          <div>
            <p className="font-black text-[9.5pt] uppercase text-slate-900 tracking-wide">
              {personalInfo.fullName || 'NAMA LENGKAP ANDA'}
            </p>
            {personalInfo.jobTitle && (
              <p className="text-[8pt] font-medium text-slate-600">
                {personalInfo.jobTitle} {personalInfo.phone ? `• ${personalInfo.phone}` : ''}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
