'use client';

import React from 'react';
import { CVData } from '@/types/cv';

interface TemplateProps {
  data: CVData;
}

export const MinimalTemplate: React.FC<TemplateProps> = ({ data }) => {
  const { personalInfo, summary, experiences, education, skills, projects, certifications } = data;

  return (
    <div
      className="cv-template minimal-template text-black bg-white"
      style={{
        fontFamily: 'ui-monospace, "SF Mono", Menlo, Monaco, Consolas, "Liberation Mono", monospace, sans-serif',
        lineHeight: 1.35,
        fontSize: '9pt',
        color: '#000000'
      }}
    >
      {/* Header */}
      <header className="mb-3">
        <h1 className="text-xl font-bold uppercase tracking-widest mb-0.5" style={{ fontSize: '15pt' }}>
          {personalInfo.fullName || 'NAMA LENGKAP ANDA'}
        </h1>
        {personalInfo.jobTitle && (
          <div className="text-xs uppercase tracking-widest text-neutral-600 mb-1.5 font-semibold">
            // {personalInfo.jobTitle}
          </div>
        )}

        <div className="flex flex-wrap gap-x-3 text-[8.5pt] text-neutral-700">
          {personalInfo.location && <span>[ {personalInfo.location} ]</span>}
          {personalInfo.email && (
            <span>
              email: <a href={`mailto:${personalInfo.email}`} className="underline">{personalInfo.email}</a>
            </span>
          )}
          {personalInfo.phone && <span>tel: {personalInfo.phone}</span>}
          {personalInfo.linkedin && (
            <span>
              in: <a href={`https://${personalInfo.linkedin.replace(/^https?:\/\//, '')}`} target="_blank" rel="noreferrer" className="underline">
                {personalInfo.linkedin.replace(/^https?:\/\//, '')}
              </a>
            </span>
          )}
          {personalInfo.github && (
            <span>
              git: <a href={`https://${personalInfo.github.replace(/^https?:\/\//, '')}`} target="_blank" rel="noreferrer" className="underline">
                {personalInfo.github.replace(/^https?:\/\//, '')}
              </a>
            </span>
          )}
        </div>
      </header>

      {/* Summary */}
      {summary && (
        <section className="mb-2.5">
          <div className="text-[9.5pt] font-bold uppercase tracking-wider text-black mb-1">
            &gt; SUMMARY
          </div>
          <p className="text-[8.8pt] leading-relaxed text-neutral-800 text-justify">
            {summary}
          </p>
        </section>
      )}

      {/* Experience */}
      {experiences && experiences.length > 0 && (
        <section className="mb-2.5">
          <div className="text-[9.5pt] font-bold uppercase tracking-wider text-black mb-1.5">
            &gt; EXPERIENCE
          </div>

          <div className="space-y-2">
            {experiences.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline font-bold text-[9pt]">
                  <span>{exp.role} @ {exp.company}</span>
                  <span className="font-normal text-[8pt] text-neutral-600">
                    {exp.startDate} - {exp.current ? 'PRESENT' : exp.endDate}
                  </span>
                </div>

                {exp.bulletPoints && exp.bulletPoints.length > 0 && (
                  <ul className="list-disc ml-4 space-y-0.5 mt-0.5 text-[8.5pt] text-neutral-800">
                    {exp.bulletPoints
                      .filter((bp) => bp.trim().length > 0)
                      .map((bp, idx) => (
                        <li key={idx} className="leading-tight">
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
        <section className="mb-2.5">
          <div className="text-[9.5pt] font-bold uppercase tracking-wider text-black mb-1.5">
            &gt; EDUCATION
          </div>

          <div className="space-y-1.5">
            {education.map((edu) => (
              <div key={edu.id}>
                <div className="flex justify-between items-baseline text-[9pt]">
                  <span className="font-bold">{edu.school}</span>
                  <span className="text-[8pt] text-neutral-600">
                    {edu.startDate} - {edu.current ? 'PRESENT' : edu.endDate}
                  </span>
                </div>
                <div className="text-[8.5pt] text-neutral-700">
                  {edu.degree} {edu.gpa ? `(GPA: ${edu.gpa})` : ''}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {skills && skills.length > 0 && (
        <section className="mb-2.5">
          <div className="text-[9.5pt] font-bold uppercase tracking-wider text-black mb-1">
            &gt; SKILLS
          </div>

          <div className="space-y-0.5 text-[8.5pt] text-neutral-800">
            {skills.map((cat) => (
              <div key={cat.id} className="flex">
                <span className="font-bold w-36 shrink-0">{cat.category}:</span>
                <span>{cat.items.join(', ')}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {projects && projects.length > 0 && (
        <section className="mb-2.5">
          <div className="text-[9.5pt] font-bold uppercase tracking-wider text-black mb-1.5">
            &gt; PROJECTS
          </div>

          <div className="space-y-1.5">
            {projects.map((proj) => (
              <div key={proj.id}>
                <div className="flex justify-between items-baseline font-bold text-[9pt]">
                  <span>{proj.title}</span>
                  <span className="font-normal text-[8pt] text-neutral-600">{proj.link}</span>
                </div>
                {proj.bulletPoints && (
                  <ul className="list-disc ml-4 text-[8.5pt] text-neutral-800">
                    {proj.bulletPoints.filter(b => b.trim()).map((b, i) => (
                      <li key={i}>{b}</li>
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
        <section className="mb-1.5">
          <div className="text-[9.5pt] font-bold uppercase tracking-wider text-black mb-1">
            &gt; CERTIFICATIONS
          </div>

          <div className="space-y-0.5 text-[8.5pt]">
            {certifications.map((cert) => (
              <div key={cert.id} className="flex justify-between">
                <span>{cert.name} [{cert.issuer}]</span>
                <span className="text-neutral-600">{cert.issueDate}</span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
