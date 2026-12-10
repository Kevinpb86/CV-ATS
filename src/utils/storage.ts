import { CVData, CVProfile, CVTemplateType, Language } from '@/types/cv';
import { EMPTY_CV_DATA } from './defaultData';

const STORAGE_KEY = 'careerpeak_cv_ats_data';
const TEMPLATE_STORAGE_KEY = 'careerpeak_cv_ats_template';
const LANG_STORAGE_KEY = 'careerpeak_cv_ats_lang';
const PROFILES_STORAGE_KEY = 'careerpeak_cv_ats_profiles';
const ACTIVE_PROFILE_STORAGE_KEY = 'careerpeak_cv_ats_active_profile';

export function loadSavedCVData(): CVData {
  if (typeof window === 'undefined') {
    return EMPTY_CV_DATA;
  }
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      return {
        ...EMPTY_CV_DATA,
        ...parsed,
        personalInfo: { ...EMPTY_CV_DATA.personalInfo, ...(parsed.personalInfo || {}) },
        coverLetter: { ...EMPTY_CV_DATA.coverLetter, ...(parsed.coverLetter || {}) }
      };
    }
  } catch (err) {
    console.error('Error loading saved CV from localStorage:', err);
  }
  return EMPTY_CV_DATA;
}

export function saveCVData(data: CVData): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (err) {
    console.error('Error saving CV to localStorage:', err);
  }
}

export function loadSavedTemplate(): any {
  if (typeof window === 'undefined') return 'harvard';
  try {
    const saved = localStorage.getItem(TEMPLATE_STORAGE_KEY);
    if (saved) return saved;
  } catch {
    // ignore
  }
  return 'harvard';
}

export function saveSelectedTemplate(template: string): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(TEMPLATE_STORAGE_KEY, template);
}

export function loadSavedLanguage(): Language {
  if (typeof window === 'undefined') return 'id';
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'id' || saved === 'en') {
      return saved;
    }
  } catch {
    // ignore
  }
  return 'id';
}

export function saveSelectedLanguage(lang: Language): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(LANG_STORAGE_KEY, lang);
}

export function exportCVToJSON(data: CVData, customName?: string): void {
  const safeName = (customName || data.personalInfo.fullName || 'cv-ats')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '-');
  const filename = `${safeName}-resume.json`;
  const jsonStr = JSON.stringify(data, null, 2);
  const blob = new Blob([jsonStr], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function importCVFromJSON(file: File): Promise<CVData> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string;
        const parsed = JSON.parse(content);
        if (!parsed.personalInfo || !parsed.experiences) {
          throw new Error('Format file JSON tidak sesuai struktur CV-ATS.');
        }
        resolve(parsed as CVData);
      } catch (err) {
        reject(err);
      }
    };
    reader.onerror = () => reject(new Error('Gagal membaca file.'));
    reader.readAsText(file);
  });
}

export function loadProfiles(): CVProfile[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(PROFILES_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (err) {
    console.error('Error loading profiles:', err);
  }
  const initialData = loadSavedCVData();
  const initialTemplate = (loadSavedTemplate() as CVTemplateType) || 'harvard';
  const defaultProfile: CVProfile = {
    id: 'default',
    name: initialData.personalInfo.fullName?.trim() || 'CV Utama',
    updatedAt: new Date().toISOString(),
    data: initialData,
    template: initialTemplate
  };
  return [defaultProfile];
}

export function saveProfiles(profiles: CVProfile[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(PROFILES_STORAGE_KEY, JSON.stringify(profiles));
  } catch (err) {
    console.error('Error saving profiles:', err);
  }
}

export function loadActiveProfileId(): string {
  if (typeof window === 'undefined') return 'default';
  try {
    return localStorage.getItem(ACTIVE_PROFILE_STORAGE_KEY) || 'default';
  } catch {
    return 'default';
  }
}

export function saveActiveProfileId(id: string): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(ACTIVE_PROFILE_STORAGE_KEY, id);
  } catch (err) {
    console.error('Error saving active profile id:', err);
  }
}
