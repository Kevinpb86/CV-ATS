'use client';

import React from 'react';
import { CVData } from '@/types/cv';

interface TemplateProps {
  data: CVData;
}

export const HarvardTemplate: React.FC<TemplateProps> = ({ data }) => {
  const { personalInfo, summary, experiences, education, skills, projects, certifications } = data;

  return (
    <div
      className="cv-template harvard-template text-neutral-900 bg-white"
      style={{
        fontFamily: '"Times New Roman", Times, Georgia, serif',
        lineHeight: 1.35,
        fontSize: '10pt',
        color: '#111827'
      }}
    >
      {/* Header */}
      <header className="text-center pb-2 mb-3 border-b border-neutral-900">
        <h1
          className="text-2xl font-bold tracking-wide uppercase mb-1"
          style={{ letterSpacing: '0.05em', fontSize: '18pt' }}
        >
          {personalInfo.fullName || 'NAMA LENGKAP ANDA'}
        </h1>
        {personalInfo.jobTitle && (
          <div className="text-xs font-semibold tracking-wider uppercase text-neutral-700 mb-1.5" style={{ fontSize: '10pt' }}>
            {personalInfo.jobTitle}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-center gap-x-2 text-[9pt] text-neutral-800">
          {personalInfo.location && <span>{personalInfo.location}</span>}
          {personalInfo.location && personalInfo.phone && <span>•</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.phone && personalInfo.email && <span>•</span>}
          {personalInfo.email && (
            <a href={`mailto:${personalInfo.email}`} className="underline hover:text-black">
              {personalInfo.email}
            </a>
          )}
          {personalInfo.linkedin && <span>•</span>}
          {personalInfo.linkedin && (
            <a
              href={`https://${personalInfo.linkedin.replace(/^https?:\/\//, '')}`}
              target="_blank"
              rel="noreferrer"
              className="underline hover:text-black"
            >
              {personalInfo.linkedin.replace(/^https?:\/\//, '')}
            </a>
          )}
          {personalInfo.website && <span>•</span>}
          {personalInfo.website && (
            <a
              href={`https://${personalInfo.website.replace(/^https?:\/\//, '')}`}
              target="_blank"
              rel="noreferrer"
              className="underline hover:text-black"
            >
              {personalInfo.website.replace(/^https?:\/\//, '')}
            </a>
          )}
        </div>
      </header>

      {/* Professional Summary */}
      {summary && (
        <section className="mb-3">
          <h2
            className="text-xs font-bold uppercase tracking-wider border-b border-neutral-800 pb-0.5 mb-1.5"
            style={{ fontSize: '10.5pt', letterSpacing: '0.05em' }}
          >
            Professional Summary
          </h2>
          <p className="text-justify text-[9.5pt] leading-relaxed text-neutral-800">
            {summary}
          </p>
        </section>
      )}

      {/* Work Experience */}
      {experiences && experiences.length > 0 && (
        <section className="mb-3">
          <h2
            className="text-xs font-bold uppercase tracking-wider border-b border-neutral-800 pb-0.5 mb-2"
            style={{ fontSize: '10.5pt', letterSpacing: '0.05em' }}
          >
            Work Experience
          </h2>

          <div className="space-y-2.5">
            {experiences.map((exp) => (
              <div key={exp.id} className="experience-block">
                <div className="flex justify-between items-baseline">
                  <span className="font-bold text-[10pt] text-neutral-900">
                    {exp.role}
                  </span>
                  <span className="text-[9pt] italic text-neutral-700 shrink-0">
                    {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                  </span>
                </div>

                <div className="flex justify-between items-baseline text-[9.5pt] mb-1">
                  <span className="font-semibold italic text-neutral-800">
                    {exp.company}
                  </span>
                  {exp.location && (
                    <span className="text-[9pt] text-neutral-600">
                      {exp.location}
                    </span>
                  )}
                </div>

                {exp.bulletPoints && exp.bulletPoints.length > 0 && (
                  <ul className="list-disc ml-5 space-y-0.5 text-[9pt] text-neutral-800">
                    {exp.bulletPoints
                      .filter((bp) => bp.trim().length > 0)
                      .map((bp, idx) => (
                        <li key={idx} className="leading-normal pl-0.5">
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
          <h2
            className="text-xs font-bold uppercase tracking-wider border-b border-neutral-800 pb-0.5 mb-2"
            style={{ fontSize: '10.5pt', letterSpacing: '0.05em' }}
          >
            Education
          </h2>

          <div className="space-y-2">
            {education.map((edu) => (
              <div key={edu.id} className="education-block">
                <div className="flex justify-between items-baseline">
                  <span className="font-bold text-[10pt] text-neutral-900">
                    {edu.school}
                  </span>
                  <span className="text-[9pt] italic text-neutral-700 shrink-0">
                    {edu.startDate} – {edu.current ? 'Present' : edu.endDate}
                  </span>
                </div>

                <div className="flex justify-between items-baseline text-[9.5pt]">
                  <span className="italic text-neutral-800">
                    {edu.degree}
                    {edu.gpa ? ` | GPA: ${edu.gpa}` : ''}
                  </span>
                  {edu.location && (
                    <span className="text-[9pt] text-neutral-600">
                      {edu.location}
                    </span>
                  )}
                </div>

                {edu.highlights && edu.highlights.length > 0 && (
                  <ul className="list-disc ml-5 mt-1 space-y-0.5 text-[8.5pt] text-neutral-800">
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
        <section className="mb-3">
          <h2
            className="text-xs font-bold uppercase tracking-wider border-b border-neutral-800 pb-0.5 mb-2"
            style={{ fontSize: '10.5pt', letterSpacing: '0.05em' }}
          >
            Projects
          </h2>

          <div className="space-y-2">
            {projects.map((proj) => (
              <div key={proj.id} className="project-block">
                <div className="flex justify-between items-baseline">
                  <div className="font-bold text-[9.5pt] text-neutral-900">
                    {proj.title}
                    {proj.link && (
                      <span className="font-normal text-[8.5pt] ml-1.5 text-neutral-600">
                        ({proj.link})
                      </span>
                    )}
                  </div>
                  {(proj.startDate || proj.endDate) && (
                    <span className="text-[8.5pt] italic text-neutral-600 shrink-0">
                      {proj.startDate} {proj.startDate && proj.endDate ? '–' : ''} {proj.endDate}
                    </span>
                  )}
                </div>

                {proj.subtitle && (
                  <div className="text-[8.5pt] italic text-neutral-700 mb-0.5">
                    {proj.subtitle}
                  </div>
                )}

                {proj.bulletPoints && proj.bulletPoints.length > 0 && (
                  <ul className="list-disc ml-5 space-y-0.5 text-[9pt] text-neutral-800">
                    {proj.bulletPoints
                      .filter((bp) => bp.trim().length > 0)
                      .map((bp, idx) => (
                        <li key={idx} className="leading-normal pl-0.5">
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
        <section className="mb-3">
          <h2
            className="text-xs font-bold uppercase tracking-wider border-b border-neutral-800 pb-0.5 mb-1.5"
            style={{ fontSize: '10.5pt', letterSpacing: '0.05em' }}
          >
            Technical & Professional Skills
          </h2>

          <div className="space-y-1 text-[9pt] text-neutral-800">
            {skills.map((cat) => (
              <div key={cat.id} className="flex">
                <span className="font-bold text-neutral-900 w-44 shrink-0">
                  {cat.category}:
                </span>
                <span className="text-neutral-800">
                  {cat.items.join(', ')}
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
            className="text-xs font-bold uppercase tracking-wider border-b border-neutral-800 pb-0.5 mb-1.5"
            style={{ fontSize: '10.5pt', letterSpacing: '0.05em' }}
          >
            Certifications & Licenses
          </h2>

          <div className="space-y-1 text-[9pt]">
            {certifications.map((cert) => (
              <div key={cert.id} className="flex justify-between items-baseline">
                <span className="font-semibold text-neutral-900">
                  {cert.name} – <span className="font-normal italic text-neutral-700">{cert.issuer}</span>
                </span>
                <span className="text-[8.5pt] italic text-neutral-600 shrink-0">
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
