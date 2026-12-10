'use client';

import React from 'react';
import { CVData, CVStyleConfig } from '@/types/cv';
import { formatTechStack } from '@/utils/cvImportShare';

interface TemplateProps {
  data: CVData;
  styleConfig?: CVStyleConfig;
}

export const TechTemplate: React.FC<TemplateProps> = ({ data, styleConfig }) => {
  const { personalInfo, summary, experiences, education, skills, projects, certifications } = data;

  const fontStyle = styleConfig?.fontFamily || 'Inter';
  const accentColor = styleConfig?.accentColor || '#0f172a';
  const isCenter = styleConfig?.alignment === 'center';

  const getFontSize = () => {
    switch (styleConfig?.fontSize) {
      case 'medium': return { body: '9.5pt', title: '19pt', section: '10pt' };
      case 'large': return { body: '10pt', title: '20pt', section: '10.5pt' };
      case 'small':
      default: return { body: '9pt', title: '18pt', section: '9.5pt' };
    }
  };

  const fs = getFontSize();
  const lh = styleConfig?.lineHeight || 1.35;

  const cleanLinkedIn = personalInfo.linkedin
    ? personalInfo.linkedin.replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/\/$/, '')
    : '';

  const cleanGithub = personalInfo.github
    ? personalInfo.github.replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/\/$/, '')
    : '';

  return (
    <div
      className="cv-template tech-template text-neutral-900 bg-white"
      style={{
        fontFamily: `${fontStyle}, Inter, sans-serif`,
        lineHeight: lh,
        fontSize: fs.body,
        color: '#111827'
      }}
    >
      {/* Header */}
      <header className={`cv-header pb-2.5 mb-3 border-b-2 ${isCenter ? 'text-center' : ''}`} style={{ borderColor: accentColor }}>
        <div className={`flex ${isCenter ? 'flex-col items-center' : 'justify-between items-start'} gap-4`}>
          {/* Photo on LEFT */}
          {personalInfo.photoUrl && (
            <div className="w-18 h-22 rounded border border-neutral-300 overflow-hidden bg-neutral-100 shrink-0 shadow-2xs">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={personalInfo.photoUrl}
                alt={personalInfo.fullName}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* Text Details in CENTER */}
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h1
                className="font-black tracking-tight uppercase text-neutral-900"
                style={{ fontSize: fs.title, color: accentColor }}
              >
                {personalInfo.fullName || 'NAMA LENGKAP ANDA'}
              </h1>
            </div>

            {personalInfo.jobTitle && (
              <div className="text-xs font-mono font-bold tracking-wider uppercase mt-0.5" style={{ color: accentColor }}>
                &lt;{personalInfo.jobTitle} /&gt;
              </div>
            )}

            {personalInfo.headline && (
              <div className="text-[8.5pt] italic text-neutral-600 mt-0.5 font-medium">
                {personalInfo.headline}
              </div>
            )}
          </div>

          {/* QR Code on RIGHT (Level with Photo) */}
          {personalInfo.showQrCode && personalInfo.qrCodeUrl && (
            <div className="flex flex-col items-center bg-white p-1 rounded border border-neutral-300 shadow-2xs shrink-0 self-start">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=${encodeURIComponent(
                  personalInfo.qrCodeUrl
                )}`}
                alt="Portfolio QR Code"
                className="w-16 h-16"
              />
              <span className="text-[6.5pt] font-mono font-bold text-neutral-500 mt-0.5">SCAN ME</span>
            </div>
          )}
        </div>

        {/* Contact Strip (Satu Baris Sejajar Disamping Gmail) */}
        <div className={`flex flex-wrap items-center ${isCenter ? 'justify-center' : 'justify-start'} gap-x-2.5 gap-y-1 text-[8pt] text-neutral-700 font-mono mt-2`}>
          {personalInfo.location && <span className="whitespace-nowrap">loc: [{personalInfo.location}]</span>}
          {personalInfo.phone && <span className="whitespace-nowrap">tel: {personalInfo.phone}</span>}
          {personalInfo.email && (
            <a href={`mailto:${personalInfo.email}`} className="underline hover:text-black whitespace-nowrap">
              mail: {personalInfo.email}
            </a>
          )}
          {personalInfo.linkedin && (
            <a
              href={`https://${cleanLinkedIn}`}
              target="_blank"
              rel="noreferrer"
              className="underline hover:text-black whitespace-nowrap"
            >
              in: {cleanLinkedIn}
            </a>
          )}
          {personalInfo.github && (
            <a
              href={`https://${cleanGithub}`}
              target="_blank"
              rel="noreferrer"
              className="underline hover:text-black whitespace-nowrap"
            >
              git: {cleanGithub}
            </a>
          )}
        </div>
      </header>

      {/* Summary */}
      {summary && (
        <section className="mb-3.5">
          <h2
            className="font-mono font-bold uppercase tracking-wider border-b border-neutral-300 pb-0.5 mb-1 flex items-center justify-between"
            style={{ fontSize: fs.section, color: accentColor }}
          >
            <span>// ABOUT & SUMMARY</span>
          </h2>
          <p className="text-justify text-[9pt] leading-snug text-neutral-800 font-normal">
            {summary}
          </p>
        </section>
      )}

      {/* Skills Pill Cloud first for Tech roles */}
      {skills && skills.length > 0 && (
        <section className="mb-3.5">
          <h2
            className="font-mono font-bold uppercase tracking-wider border-b border-neutral-300 pb-0.5 mb-1.5 flex items-center justify-between"
            style={{ fontSize: fs.section, color: accentColor }}
          >
            <span>// TECHNICAL STACK & SKILLS</span>
          </h2>

          <div className="space-y-1.5 text-[8.5pt]">
            {skills.map((cat) => (
              <div key={cat.id} className="flex items-baseline">
                <span className="font-mono font-bold w-44 shrink-0" style={{ color: accentColor }}>
                  {cat.category}:
                </span>
                <div className="flex flex-wrap gap-1 font-mono">
                  {cat.items.map((item, idx) => (
                    <span
                      key={idx}
                      className="px-1.5 py-0.2 bg-neutral-100 border border-neutral-300 text-neutral-800 rounded font-semibold text-[8pt]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Experience */}
      {experiences && experiences.length > 0 && (
        <section className="mb-3.5">
          <h2
            className="font-mono font-bold uppercase tracking-wider border-b border-neutral-300 pb-0.5 mb-1.5 flex items-center justify-between"
            style={{ fontSize: fs.section, color: accentColor }}
          >
            <span>// WORK EXPERIENCE</span>
          </h2>

          <div className="space-y-2.5">
            {experiences.map((exp) => (
              <div key={exp.id} className="experience-block">
                <div className="flex justify-between items-baseline font-bold text-[9.5pt]">
                  <span className="text-neutral-900">
                    {exp.role} <span className="font-normal text-neutral-600">@ {exp.company}</span>
                  </span>
                  <span className="text-[8.5pt] font-mono text-neutral-600 shrink-0">
                    {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                  </span>
                </div>

                {exp.bulletPoints && exp.bulletPoints.length > 0 && (
                  <ul className="list-disc ml-4 space-y-0.5 text-[8.5pt] text-neutral-800 mt-1">
                    {exp.bulletPoints
                      .filter((bp) => bp.trim().length > 0)
                      .map((bp, idx) => (
                        <li key={idx} className="leading-tight pl-0.5">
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

      {/* Projects */}
      {projects && projects.length > 0 && (
        <section className="mb-3.5">
          <h2
            className="font-mono font-bold uppercase tracking-wider border-b border-neutral-300 pb-0.5 mb-1.5 flex items-center justify-between"
            style={{ fontSize: fs.section, color: accentColor }}
          >
            <span>// FEATURED PROJECTS</span>
          </h2>

          <div className="space-y-2">
            {projects.map((proj) => (
              <div key={proj.id} className="project-block">
                <div className="flex justify-between items-baseline font-bold text-[9pt]">
                  <div className="text-neutral-900">
                    {proj.title}
                    {proj.link && (
                      <span className="font-mono font-normal text-[8pt] ml-1.5 text-neutral-600">
                        [{proj.link}]
                      </span>
                    )}
                  </div>
                  {(proj.startDate || proj.endDate) && (
                    <span className="text-[8pt] font-mono text-neutral-600 shrink-0">
                      {proj.startDate} {proj.startDate && proj.endDate ? '–' : ''} {proj.endDate}
                    </span>
                  )}
                </div>

                {proj.subtitle && (
                  <div className="text-[8pt] font-mono text-neutral-700 mb-0.5">
                    Stack: {formatTechStack(proj.subtitle)}
                  </div>
                )}

                {proj.bulletPoints && proj.bulletPoints.length > 0 && (
                  <ul className="list-disc ml-4 space-y-0.5 text-[8.5pt] text-neutral-800">
                    {proj.bulletPoints
                      .filter((bp) => bp.trim().length > 0)
                      .map((bp, idx) => (
                        <li key={idx} className="leading-tight pl-0.5">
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
            className="font-mono font-bold uppercase tracking-wider border-b border-neutral-300 pb-0.5 mb-1.5 flex items-center justify-between"
            style={{ fontSize: fs.section, color: accentColor }}
          >
            <span>// EDUCATION & CREDENTIALS</span>
          </h2>

          <div className="space-y-1.5">
            {education.map((edu) => (
              <div key={edu.id} className="education-block">
                <div className="flex justify-between items-baseline">
                  <span className="font-bold text-[9pt] text-neutral-900">
                    {edu.school} – <span className="font-normal italic text-neutral-800">{edu.degree}</span>
                  </span>
                  <span className="text-[8pt] font-mono text-neutral-600 shrink-0">
                    {edu.startDate} – {edu.current ? 'Present' : edu.endDate}
                  </span>
                </div>

                {edu.highlights && edu.highlights.length > 0 && (
                  <div className="text-[8pt] font-mono text-neutral-700 ml-2">
                    &gt; {edu.highlights.join(' | ')}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Certifications */}
      {certifications && certifications.length > 0 && (
        <section className="mb-2">
          <h2
            className="font-mono font-bold uppercase tracking-wider border-b border-neutral-300 pb-0.5 mb-1 flex items-center justify-between"
            style={{ fontSize: fs.section, color: accentColor }}
          >
            <span>// CERTIFICATIONS</span>
          </h2>

          <div className="space-y-1 text-[8.5pt]">
            {certifications.map((cert) => (
              <div key={cert.id} className="flex justify-between items-baseline">
                <span className="font-semibold text-neutral-900">
                  {cert.name} <span className="font-normal font-mono text-[8pt] text-neutral-600">({cert.issuer})</span>
                </span>
                <span className="text-[8pt] font-mono text-neutral-600 shrink-0">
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
