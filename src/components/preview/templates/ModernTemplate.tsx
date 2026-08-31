'use client';

import React from 'react';
import { CVData } from '@/types/cv';

interface TemplateProps {
  data: CVData;
}

export const ModernTemplate: React.FC<TemplateProps> = ({ data }) => {
  const { personalInfo, summary, experiences, education, skills, projects, certifications } = data;

  return (
    <div
      className="cv-template modern-template text-slate-800 bg-white"
      style={{
        fontFamily: 'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        lineHeight: 1.4,
        fontSize: '9.5pt',
        color: '#1e293b'
      }}
    >
      {/* Header */}
      <header className="pb-3 mb-3 border-b-2 border-slate-900">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 uppercase" style={{ fontSize: '18pt' }}>
              {personalInfo.fullName || 'NAMA LENGKAP ANDA'}
            </h1>
            {personalInfo.jobTitle && (
              <p className="text-xs font-semibold text-indigo-700 tracking-wider uppercase mt-0.5" style={{ fontSize: '10pt' }}>
                {personalInfo.jobTitle}
              </p>
            )}
          </div>
          {personalInfo.location && (
            <span className="text-[9pt] text-slate-500 font-medium shrink-0 pt-1">
              📍 {personalInfo.location}
            </span>
          )}
        </div>

        <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-[9pt] text-slate-600">
          {personalInfo.email && (
            <span className="flex items-center gap-1">
              ✉ <a href={`mailto:${personalInfo.email}`} className="text-slate-700 hover:text-indigo-600 underline">
                {personalInfo.email}
              </a>
            </span>
          )}
          {personalInfo.phone && (
            <span>📞 {personalInfo.phone}</span>
          )}
          {personalInfo.linkedin && (
            <span>
              🔗 <a
                href={`https://${personalInfo.linkedin.replace(/^https?:\/\//, '')}`}
                target="_blank"
                rel="noreferrer"
                className="text-slate-700 hover:text-indigo-600 underline"
              >
                {personalInfo.linkedin.replace(/^https?:\/\//, '')}
              </a>
            </span>
          )}
          {personalInfo.github && (
            <span>
              💻 <a
                href={`https://${personalInfo.github.replace(/^https?:\/\//, '')}`}
                target="_blank"
                rel="noreferrer"
                className="text-slate-700 hover:text-indigo-600 underline"
              >
                {personalInfo.github.replace(/^https?:\/\//, '')}
              </a>
            </span>
          )}
        </div>
      </header>

      {/* Summary */}
      {summary && (
        <section className="mb-3">
          <h2 className="text-[10pt] font-bold uppercase tracking-wider text-slate-900 flex items-center gap-2 mb-1">
            <span className="w-1.5 h-3.5 bg-indigo-600 inline-block rounded-sm"></span>
            About Me / Summary
          </h2>
          <p className="text-[9pt] leading-relaxed text-slate-700">
            {summary}
          </p>
        </section>
      )}

      {/* Experience */}
      {experiences && experiences.length > 0 && (
        <section className="mb-3">
          <h2 className="text-[10pt] font-bold uppercase tracking-wider text-slate-900 flex items-center gap-2 mb-2">
            <span className="w-1.5 h-3.5 bg-indigo-600 inline-block rounded-sm"></span>
            Professional Experience
          </h2>

          <div className="space-y-2.5">
            {experiences.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline">
                  <span className="font-bold text-[9.5pt] text-slate-900">
                    {exp.role}
                  </span>
                  <span className="text-[8.5pt] font-medium text-slate-500">
                    {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                  </span>
                </div>

                <div className="flex justify-between items-baseline text-[9pt] mb-1">
                  <span className="font-semibold text-indigo-900">
                    {exp.company}
                  </span>
                  {exp.location && (
                    <span className="text-[8.5pt] text-slate-500">
                      {exp.location}
                    </span>
                  )}
                </div>

                {exp.bulletPoints && exp.bulletPoints.length > 0 && (
                  <ul className="list-disc ml-4 space-y-0.5 text-[8.8pt] text-slate-700">
                    {exp.bulletPoints
                      .filter((bp) => bp.trim().length > 0)
                      .map((bp, idx) => (
                        <li key={idx} className="leading-snug">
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
        <section className="mb-3">
          <h2 className="text-[10pt] font-bold uppercase tracking-wider text-slate-900 flex items-center gap-2 mb-2">
            <span className="w-1.5 h-3.5 bg-indigo-600 inline-block rounded-sm"></span>
            Education
          </h2>

          <div className="space-y-2">
            {education.map((edu) => (
              <div key={edu.id}>
                <div className="flex justify-between items-baseline">
                  <span className="font-bold text-[9.5pt] text-slate-900">
                    {edu.school}
                  </span>
                  <span className="text-[8.5pt] font-medium text-slate-500">
                    {edu.startDate} – {edu.current ? 'Present' : edu.endDate}
                  </span>
                </div>

                <div className="flex justify-between items-baseline text-[9pt]">
                  <span className="text-slate-700">
                    {edu.degree}
                    {edu.gpa ? ` (GPA: ${edu.gpa})` : ''}
                  </span>
                  {edu.location && (
                    <span className="text-[8.5pt] text-slate-500">{edu.location}</span>
                  )}
                </div>

                {edu.highlights && edu.highlights.length > 0 && (
                  <ul className="list-disc ml-4 mt-1 space-y-0.5 text-[8.5pt] text-slate-600">
                    {edu.highlights
                      .filter((h) => h.trim().length > 0)
                      .map((h, idx) => (
                        <li key={idx}>{h}</li>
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
        <section className="mb-3">
          <h2 className="text-[10pt] font-bold uppercase tracking-wider text-slate-900 flex items-center gap-2 mb-1.5">
            <span className="w-1.5 h-3.5 bg-indigo-600 inline-block rounded-sm"></span>
            Skills & Competencies
          </h2>

          <div className="space-y-1 text-[8.8pt]">
            {skills.map((cat) => (
              <div key={cat.id} className="flex">
                <span className="font-semibold text-slate-900 w-44 shrink-0">
                  {cat.category}:
                </span>
                <span className="text-slate-700">
                  {cat.items.join(' • ')}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {projects && projects.length > 0 && (
        <section className="mb-3">
          <h2 className="text-[10pt] font-bold uppercase tracking-wider text-slate-900 flex items-center gap-2 mb-2">
            <span className="w-1.5 h-3.5 bg-indigo-600 inline-block rounded-sm"></span>
            Key Projects
          </h2>

          <div className="space-y-2">
            {projects.map((proj) => (
              <div key={proj.id}>
                <div className="flex justify-between items-baseline">
                  <span className="font-bold text-[9pt] text-slate-900">
                    {proj.title}
                    {proj.link && (
                      <span className="font-normal text-[8pt] text-indigo-600 ml-1.5">
                        ({proj.link})
                      </span>
                    )}
                  </span>
                  {(proj.startDate || proj.endDate) && (
                    <span className="text-[8pt] text-slate-500">
                      {proj.startDate} {proj.startDate && proj.endDate ? '–' : ''} {proj.endDate}
                    </span>
                  )}
                </div>

                {proj.subtitle && (
                  <div className="text-[8.5pt] text-slate-600 font-medium">
                    {proj.subtitle}
                  </div>
                )}

                {proj.bulletPoints && proj.bulletPoints.length > 0 && (
                  <ul className="list-disc ml-4 space-y-0.5 text-[8.5pt] text-slate-700">
                    {proj.bulletPoints
                      .filter((bp) => bp.trim().length > 0)
                      .map((bp, idx) => (
                        <li key={idx}>{bp}</li>
                      ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Certifications */}
      {certifications && certifications.length > 0 && (
        <section className="mb-2">
          <h2 className="text-[10pt] font-bold uppercase tracking-wider text-slate-900 flex items-center gap-2 mb-1.5">
            <span className="w-1.5 h-3.5 bg-indigo-600 inline-block rounded-sm"></span>
            Certifications
          </h2>

          <div className="space-y-1 text-[8.8pt]">
            {certifications.map((cert) => (
              <div key={cert.id} className="flex justify-between">
                <span className="text-slate-800">
                  <strong className="text-slate-900">{cert.name}</strong> – {cert.issuer}
                </span>
                <span className="text-[8pt] text-slate-500 shrink-0">{cert.issueDate}</span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
