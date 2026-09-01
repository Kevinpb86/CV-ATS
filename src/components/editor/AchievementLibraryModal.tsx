'use client';

import React, { useState } from 'react';
import { Language } from '@/types/cv';
import { X, Sparkles, Plus, Code, BarChart3, Briefcase, DollarSign, Users, Award } from 'lucide-react';

interface AchievementLibraryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectSentence: (sentence: string) => void;
  language?: Language;
}

type CategoryType = 'tech' | 'marketing' | 'data' | 'management' | 'finance';

export const AchievementLibraryModal: React.FC<AchievementLibraryModalProps> = ({
  isOpen,
  onClose,
  onSelectSentence,
  language = 'id'
}) => {
  const [activeCategory, setActiveCategory] = useState<CategoryType>('tech');

  if (!isOpen) return null;

  const categories: { id: CategoryType; label: string; icon: React.ReactNode }[] = [
    { id: 'tech', label: 'Software & IT', icon: <Code size={15} /> },
    { id: 'marketing', label: 'Marketing & Growth', icon: <BarChart3 size={15} /> },
    { id: 'data', label: 'Data & Analytics', icon: <Award size={15} /> },
    { id: 'management', label: 'Management & HR', icon: <Users size={15} /> },
    { id: 'finance', label: 'Finance & Business', icon: <DollarSign size={15} /> }
  ];

  const sentences: Record<CategoryType, string[]> = {
    tech: [
      'Spearheaded the development of a microservices platform serving 50,000+ monthly active users with 99.9% uptime.',
      'Optimized SQL database queries and implemented Redis caching, reducing API response latency by 35%.',
      'Architected RESTful APIs and OAuth 2.0 multi-tenant authentication conforming to PCI-DSS compliance.',
      'Increased Google Core Web Vitals (LCP & CLS) scores from 62 to 96 via WebP image optimization and code-splitting.',
      'Engineered automated CI/CD deployment pipelines on GitHub Actions, cutting release cycles from 3 days to 20 minutes.',
      'Mentored 5 junior developers on TypeScript clean code principles, code reviews, and automated testing with Jest.'
    ],
    marketing: [
      'Spearheaded multi-channel digital marketing campaigns that increased organic website traffic by 120% in 6 months.',
      'Optimized customer acquisition cost (CAC) by 25% through targeted A/B testing on landing page funnels.',
      'Managed a monthly ad budget of $25,000 across Meta Ads and Google Ads with a consistent 3.8x ROAS.',
      'Authored 40+ SEO-optimized articles ranking in Top 3 search results for high-intent industry keywords.',
      'Increased social media follower engagement by 85% through video content strategy on LinkedIn and Instagram.'
    ],
    data: [
      'Built automated ETL data pipelines in Python and SQL processing over 2TB of daily transactional records.',
      'Designed interactive PowerBI dashboards for executive leadership, driving data-informed strategic decisions.',
      'Developed machine learning predictive models achieving 91% accuracy in forecasting customer churn rate.',
      'Formulated data governance frameworks and data quality checks that eliminated reporting discrepancies by 40%.'
    ],
    management: [
      'Managed a cross-functional Agile team of 12 engineers and designers, delivering 8 major sprints on schedule.',
      'Streamlined employee onboarding workflow, reducing new hire ramp-up time from 4 weeks to 10 days.',
      'Negotiated vendor service agreements that reduced operational overhead costs by $18,000 annually.',
      'Organized company-wide quarterly hackathons that generated 3 new patented product feature initiatives.'
    ],
    finance: [
      'Formulated annual budget forecasting models managing $3.5M in operational expenditure across 4 departments.',
      'Conducted quarterly financial audit compliance checks that identified and resolved $45,000 in billing anomalies.',
      'Prepared comprehensive financial pitch decks and valuation models for Series A venture funding rounds.'
    ]
  };

  const handleSelect = (sentence: string) => {
    onSelectSentence(sentence);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity animate-fade-in"
        onClick={onClose}
      />

      {/* Modal Card */}
      <div className="relative bg-white rounded-3xl max-w-2xl w-full shadow-2xl overflow-hidden border border-slate-200 z-10 my-8">
        {/* Header */}
        <div className="px-6 py-5 bg-gradient-to-r from-slate-950 via-rose-950 to-red-950 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-rose-600 to-red-600 flex items-center justify-center text-white font-bold shadow-md shadow-rose-600/30">
              <Sparkles size={20} />
            </div>
            <div>
              <h3 className="font-black text-lg tracking-tight">
                {language === 'en' ? 'Achievement Sentence Library' : 'Bank Kalimat Pencapaian (Action Verbs)'}
              </h3>
              <p className="text-xs text-slate-300 font-medium">
                {language === 'en' ? 'Click any sentence to insert into your active bullet point' : 'Klik kalimat mana saja untuk langsung dimasukkan ke dalam isian CV Anda'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition"
          >
            <X size={18} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          {/* Category Pills */}
          <div className="flex flex-wrap gap-2 pb-2 border-b border-slate-200">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-rose-600 to-red-600 text-white shadow-md shadow-rose-600/20'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                  }`}
                >
                  {cat.icon}
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>

          {/* Sentence List */}
          <div className="space-y-2.5">
            {sentences[activeCategory].map((sentence, idx) => (
              <div
                key={idx}
                onClick={() => handleSelect(sentence)}
                className="p-3.5 rounded-2xl border border-slate-200 hover:border-rose-400 bg-slate-50/60 hover:bg-rose-50/50 transition cursor-pointer flex items-start gap-3 group"
              >
                <span className="w-6 h-6 rounded-lg bg-white group-hover:bg-rose-600 group-hover:text-white border border-slate-300 group-hover:border-rose-600 text-slate-700 flex items-center justify-center text-xs font-bold shrink-0 transition">
                  <Plus size={13} />
                </span>
                <p className="text-xs text-slate-800 font-medium leading-relaxed group-hover:text-slate-900">
                  {sentence}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
