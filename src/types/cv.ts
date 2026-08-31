export interface PersonalInfo {
  fullName: string;
  jobTitle: string;
  headline?: string;
  noticePeriod?: string;
  photoUrl?: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  website: string;
  github: string;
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

export interface CVData {
  personalInfo: PersonalInfo;
  summary: string;
  experiences: ExperienceItem[];
  education: EducationItem[];
  skills: SkillCategory[];
  projects: ProjectItem[];
  certifications: CertificationItem[];
}

export interface CVStyleConfig {
  fontFamily: string;
  fontSize: 'small' | 'medium' | 'large';
  lineHeight: number;
  accentColor: string;
  alignment: 'left' | 'center';
}

export type CVTemplateType = 'harvard' | 'modern' | 'minimal' | 'executive' | 'tech';

export type Language = 'id' | 'en';

export interface AtsCheckItem {
  id: string;
  title: string;
  description: string;
  passed: boolean;
  scoreWeight: number;
  tip: string;
  type: 'essential' | 'recommended' | 'bonus';
}

export interface AtsAnalysisResult {
  score: number;
  grade: 'Excellent' | 'Good' | 'Fair' | 'Needs Improvement';
  checks: AtsCheckItem[];
  actionVerbsCount: number;
  actionVerbsDetected: string[];
  metricsCount: number;
  wordCount: number;
}
