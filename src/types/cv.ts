export type CVTemplateType = 'harvard' | 'modern' | 'minimal' | 'executive' | 'tech';

export type Language = 'id' | 'en';

export type ThemeColor = 'rose' | 'navy' | 'emerald' | 'amber' | 'violet';

export interface PersonalInfo {
  fullName: string;
  jobTitle: string;
  headline?: string;
  noticePeriod?: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  website: string;
  github: string;
  photoUrl?: string;
  qrCodeUrl?: string;
  showQrCode?: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  bulletPoints: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  school: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  gpa?: string;
  highlights?: string[];
}

export interface SkillCategory {
  id: string;
  category: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle?: string;
  link?: string;
  startDate?: string;
  endDate?: string;
  bulletPoints: string[];
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  issueDate: string;
  url?: string;
}

export interface CoverLetterData {
  recipientName: string;
  recipientTitle: string;
  companyName: string;
  companyAddress: string;
  date: string;
  subject: string;
  opening: string;
  bodyParagraph1: string;
  bodyParagraph2: string;
  closing: string;
}

export type CVSectionKey =
  | 'summary'
  | 'experiences'
  | 'education'
  | 'skills'
  | 'projects'
  | 'certifications';

export interface CVData {
  personalInfo: PersonalInfo;
  summary: string;
  experiences: ExperienceItem[];
  education: EducationItem[];
  skills: SkillCategory[];
  projects: ProjectItem[];
  certifications: CertificationItem[];
  coverLetter?: CoverLetterData;
  sectionOrder?: CVSectionKey[];
}

export interface CVProfile {
  id: string;
  name: string;
  updatedAt: string;
  data: CVData;
  template: CVTemplateType;
}

export interface CVStyleConfig {
  fontFamily: string;
  fontSize: 'small' | 'medium' | 'large';
  lineHeight: number;
  accentColor: string;
  alignment: 'left' | 'center';
}

export interface AtsCheckItem {
  id: string;
  category?: string;
  title: string;
  passed: boolean;
  score?: number;
  weight?: number;
  scoreWeight: number;
  type?: string;
  description?: string;
  message?: string;
  suggestion?: string;
  tip?: string;
  importance?: string;
}

export interface AtsAnalysisResult {
  score: number; // 0 - 100
  grade?: string;
  totalChecks: number;
  passedChecks: number;
  actionVerbsCount?: number;
  actionVerbsDetected?: string[];
  metricsCount?: number;
  wordCount?: number;
  checks: AtsCheckItem[];
  suggestions: {
    type: 'critical' | 'warning' | 'good';
    category: string;
    message: string;
  }[];
}
