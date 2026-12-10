'use client';

import React from 'react';
import { CVData, CVStyleConfig } from '@/types/cv';
import { formatTechStack } from '@/utils/cvImportShare';

interface TemplateProps {
  data: CVData;
  styleConfig?: CVStyleConfig;
}

export const ModernTemplate: React.FC<TemplateProps> = ({ data, styleConfig }) => {
  const { personalInfo, summary, experiences, education, skills, projects, certifications } = data;

  const fontStyle = styleConfig?.fontFamily || 'Inter';
  const accentColor = styleConfig?.accentColor || '#0f172a';
  const isCenter = styleConfig?.alignment === 'center';

  const getFontSize = () => {
    switch (styleConfig?.fontSize) {
      case 'medium': return { body: '10pt', title: '19pt', section: '10.5pt' };
      case 'large': return { body: '10.5pt', title: '20pt', section: '11pt' };
      case 'small':
      default: return { body: '9.5pt', title: '18pt', section: '10pt' };
    }
  };

  const fs = getFontSize();
  const lh = styleConfig?.lineHeight || 1.38;

  const cleanLinkedIn = personalInfo.linkedin
    ? personalInfo.linkedin.replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/\/$/, '')
    : '';

  const cleanWebsite = personalInfo.website
    ? personalInfo.website.replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/\/$/, '')
    : '';

  return (
    <div
      className="cv-template modern-template text-slate-900 bg-white"
      style={{
        fontFamily: `${fontStyle}, Inter, sans-serif`,
        lineHeight: lh,
        fontSize: fs.body,
        color: '#0f172a'
      }}
    >
      {/* Header */}
      <header className={`cv-header pb-3 mb-3 border-b-2 border-slate-200 ${isCenter ? 'text-center' : ''}`}>
        <div className={`flex ${isCenter ? 'flex-col items-center' : 'justify-between items-start'} gap-4`}>
          {/* Photo on LEFT */}
          {personalInfo.photoUrl && (
            <div className="w-20 h-24 rounded-lg border-2 border-slate-200 overflow-hidden bg-slate-100 shrink-0 shadow-2xs">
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
              style={{ fontSize: fs.title, color: accentColor }}
            >
              {personalInfo.fullName || 'NAMA LENGKAP ANDA'}
            </h1>
            {personalInfo.jobTitle && (
              <div className="text-xs font-black tracking-wider uppercase mt-0.5" style={{ fontSize: '10pt', color: accentColor }}>
                {personalInfo.jobTitle}
              </div>
            )}
            {personalInfo.headline && (
              <div className="text-[8.5pt] italic text-slate-600 mt-0.5 font-medium">
                {personalInfo.headline}
              </div>
            )}
            {personalInfo.noticePeriod && (
              <div className="text-[8pt] font-extrabold mt-1 uppercase tracking-wider" style={{ color: accentColor }}>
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
                className="w-16 h-16"
              />
              <span className="text-[6.5pt] font-mono font-bold text-slate-500 mt-0.5">SCAN ME</span>
            </div>
          )}
        </div>

        {/* Contact Strip (Satu Baris Sejajar Disamping Gmail) */}
        <div className={`flex flex-wrap items-center ${isCenter ? 'justify-center' : 'justify-start'} gap-x-2.5 gap-y-1 text-[8pt] text-slate-700 mt-2.5 font-semibold`}>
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

      {/* Ringkasan Eksekutif */}
      {summary && (
        <section className="mb-3.5">
          <h2
            className="font-black uppercase tracking-wider border-b-2 border-slate-200 pb-0.5 mb-1.5 flex items-center gap-2"
            style={{ fontSize: fs.section, color: accentColor }}
          >
            <span className="w-1.5 h-3.5 rounded-xs inline-block" style={{ backgroundColor: accentColor }}></span>
            <span>About Me / Summary</span>
          </h2>
          <p className="text-justify text-[9.5pt] leading-relaxed text-slate-800 font-normal">
            {summary}
          </p>
        </section>
      )}

      {/* Work Experience */}
      {experiences && experiences.length > 0 && (
        <section className="mb-3.5">
          <h2
            className="font-black uppercase tracking-wider border-b-2 border-slate-200 pb-0.5 mb-2 flex items-center gap-2"
            style={{ fontSize: fs.section, color: accentColor }}
          >
            <span className="w-1.5 h-3.5 rounded-xs inline-block" style={{ backgroundColor: accentColor }}></span>
            <span>Professional Experience</span>
          </h2>

          <div className="space-y-3">
            {experiences.map((exp) => (
              <div key={exp.id} className="experience-block">
                <div className="flex justify-between items-baseline">
                  <span className="font-extrabold text-[10pt] text-slate-900">
                    {exp.role}
                  </span>
                  <span className="text-[8.5pt] font-semibold text-slate-600 shrink-0">
                    {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                  </span>
                </div>

                <div className="flex justify-between items-baseline text-[9pt] mb-1 text-slate-800">
                  <span className="font-bold text-slate-900">
                    {exp.company}
                  </span>
                  {exp.location && (
                    <span className="text-[8.5pt] text-slate-500">
                      {exp.location}
                    </span>
                  )}
                </div>

                {exp.bulletPoints && exp.bulletPoints.length > 0 && (
                  <ul className="list-disc ml-4 space-y-0.5 text-[9pt] text-slate-800">
                    {exp.bulletPoints
                      .filter((bp) => bp.trim().length > 0)
                      .map((bp, idx) => (
                        <li key={idx} className="leading-snug pl-0.5">
                          {bp}
                        </li>
                      ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {education && education.length > 0 && (
        <section className="mb-3.5">
          <h2
            className="font-black uppercase tracking-wider border-b-2 border-slate-200 pb-0.5 mb-2 flex items-center gap-2"
            style={{ fontSize: fs.section, color: accentColor }}
          >
            <span className="w-1.5 h-3.5 rounded-xs inline-block" style={{ backgroundColor: accentColor }}></span>
            <span>Education</span>
          </h2>

          <div className="space-y-2">
            {education.map((edu) => (
              <div key={edu.id} className="education-block">
                <div className="flex justify-between items-baseline">
                  <span className="font-extrabold text-[9.5pt] text-slate-900">
                    {edu.school}
                  </span>
                  <span className="text-[8.5pt] font-semibold text-slate-600 shrink-0">
                    {edu.startDate} – {edu.current ? 'Present' : edu.endDate}
                  </span>
                </div>

                <div className="flex justify-between items-baseline text-[9pt]">
                  <span className="font-semibold text-slate-800">
                    {edu.degree}
                    {edu.gpa ? ` (GPA: ${edu.gpa})` : ''}
                  </span>
                  {edu.location && (
                    <span className="text-[8.5pt] text-slate-500">
                      {edu.location}
                    </span>
                  )}
                </div>

                {edu.highlights && edu.highlights.length > 0 && (
                  <ul className="list-disc ml-4 mt-1 space-y-0.5 text-[8.5pt] text-slate-700">
                    {edu.highlights
                      .filter((h) => h.trim().length > 0)
                      .map((h, idx) => (
                        <li key={idx} className="leading-tight">
                          {h}
                        </li>
                      ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {projects && projects.length > 0 && (
        <section className="mb-3.5">
          <h2
            className="font-black uppercase tracking-wider border-b-2 border-slate-200 pb-0.5 mb-2 flex items-center gap-2"
            style={{ fontSize: fs.section, color: accentColor }}
          >
            <span className="w-1.5 h-3.5 rounded-xs inline-block" style={{ backgroundColor: accentColor }}></span>
            <span>Projects & Portfolio</span>
          </h2>

          <div className="space-y-2">
            {projects.map((proj) => (
              <div key={proj.id} className="project-block">
                <div className="flex justify-between items-baseline">
                  <div className="font-extrabold text-[9.5pt] text-slate-900">
                    {proj.title}
                    {proj.link && (
                      <span className="font-normal text-[8.5pt] ml-1.5 text-slate-600">
                        ({proj.link})
                      </span>
                    )}
                  </div>
                  {(proj.startDate || proj.endDate) && (
                    <span className="text-[8.5pt] font-semibold text-slate-600 shrink-0">
                      {proj.startDate} {proj.startDate && proj.endDate ? '–' : ''} {proj.endDate}
                    </span>
                  )}
                </div>

                {proj.subtitle && (
                  <div className="text-[8.5pt] italic text-slate-700 mb-0.5">
                    {formatTechStack(proj.subtitle)}
                  </div>
                )}

                {proj.bulletPoints && proj.bulletPoints.length > 0 && (
                  <ul className="list-disc ml-4 space-y-0.5 text-[9pt] text-slate-800">
                    {proj.bulletPoints
                      .filter((bp) => bp.trim().length > 0)
                      .map((bp, idx) => (
                        <li key={idx} className="leading-snug pl-0.5">
                          {bp}
                        </li>
                      ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {skills && skills.length > 0 && (
        <section className="mb-3.5">
          <h2
            className="font-black uppercase tracking-wider border-b-2 border-slate-200 pb-0.5 mb-1.5 flex items-center gap-2"
            style={{ fontSize: fs.section, color: accentColor }}
          >
            <span className="w-1.5 h-3.5 rounded-xs inline-block" style={{ backgroundColor: accentColor }}></span>
            <span>Skills & Technologies</span>
          </h2>

          <div className="space-y-1 text-[9pt] text-slate-800">
            {skills.map((cat) => (
              <div key={cat.id} className="flex">
                <span className="font-extrabold text-slate-900 w-44 shrink-0">
                  {cat.category}:
                </span>
                <span className="text-slate-800 font-medium">
                  {cat.items.join(' • ')}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Certifications */}
      {certifications && certifications.length > 0 && (
        <section className="mb-2">
          <h2
            className="font-black uppercase tracking-wider border-b-2 border-slate-200 pb-0.5 mb-1.5 flex items-center gap-2"
            style={{ fontSize: fs.section, color: accentColor }}
          >
            <span className="w-1.5 h-3.5 rounded-xs inline-block" style={{ backgroundColor: accentColor }}></span>
            <span>Certifications</span>
          </h2>

          <div className="space-y-1 text-[9pt]">
            {certifications.map((cert) => (
              <div key={cert.id} className="flex justify-between items-baseline">
                <span className="font-extrabold text-slate-900">
                  {cert.name} – <span className="font-normal italic text-slate-700">{cert.issuer}</span>
                </span>
                <span className="text-[8.5pt] font-semibold text-slate-600 shrink-0">
                  {cert.issueDate}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
