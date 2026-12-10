import { CVData } from '@/types/cv';
import { EMPTY_CV_DATA } from './defaultData';

/**
 * Parse pasted LinkedIn profile or plain-text resume into structured CVData.
 */
export function parseResumeTextToCVData(rawText: string): CVData {
  const lines = rawText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  const result: CVData = JSON.parse(JSON.stringify(EMPTY_CV_DATA));
  if (lines.length === 0) return result;

  // Extract email, phone, linkedin, github
  const fullText = lines.join('\n');
  const emailMatch = fullText.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
  if (emailMatch) result.personalInfo.email = emailMatch[0];

  const phoneMatch = fullText.match(/(\+?\d[\d\s\-()]{7,}\d)/);
  if (phoneMatch) result.personalInfo.phone = phoneMatch[1].trim();

  const linkedinMatch = fullText.match(/(?:https?:\/\/)?(?:www\.)?linkedin\.com\/in\/[^\s|,]+/i);
  if (linkedinMatch) result.personalInfo.linkedin = linkedinMatch[0];

  const githubMatch = fullText.match(/(?:https?:\/\/)?(?:www\.)?github\.com\/[^\s|,]+/i);
  if (githubMatch) result.personalInfo.github = githubMatch[0];

  // First non-contact line is likely fullName, second is jobTitle
  const nonContactLines = lines.filter(
    (l) => !l.includes('@') && !/linkedin\.com|github\.com/i.test(l)
  );
  if (nonContactLines[0]) result.personalInfo.fullName = nonContactLines[0];
  if (nonContactLines[1] && nonContactLines[1].length < 80) {
    result.personalInfo.jobTitle = nonContactLines[1];
  }

  // Simple section splitter
  let currentSection: 'summary' | 'experience' | 'education' | 'skills' | 'other' = 'other';
  const summaryLines: string[] = [];
  const skillTokens: string[] = [];
  const expBullets: string[] = [];

  for (const line of lines.slice(2)) {
    const lower = line.toLowerCase();
    if (/^(summary|about|tentang|profil|ringkasan)\b/i.test(lower)) {
      currentSection = 'summary';
      continue;
    }
    if (/^(experience|pengalaman|work history)\b/i.test(lower)) {
      currentSection = 'experience';
      continue;
    }
    if (/^(education|pendidikan)\b/i.test(lower)) {
      currentSection = 'education';
      continue;
    }
    if (/^(skills|keahlian|kompetensi)\b/i.test(lower)) {
      currentSection = 'skills';
      continue;
    }

    if (currentSection === 'summary') {
      summaryLines.push(line);
    } else if (currentSection === 'skills') {
      const parts = line.split(/[,•|·]/).map((s) => s.trim()).filter(Boolean);
      skillTokens.push(...parts);
    } else if (currentSection === 'experience') {
      expBullets.push(line.replace(/^[•\-*]\s*/, ''));
    }
  }

  if (summaryLines.length > 0) {
    result.summary = summaryLines.join(' ');
  }

  if (skillTokens.length > 0) {
    result.skills = [
      {
        id: 'skill-imported-1',
        category: 'Core Skills',
        items: Array.from(new Set(skillTokens)).slice(0, 25)
      }
    ];
  }

  if (expBullets.length > 0) {
    result.experiences = [
      {
        id: 'exp-imported-1',
        role: result.personalInfo.jobTitle || 'Role / Position',
        company: 'Company Name',
        location: '',
        startDate: '',
        endDate: '',
        current: true,
        bulletPoints: expBullets.slice(0, 8)
      }
    ];
  }

  return result;
}

/**
 * Encode CVData into a shareable URL-safe string.
 */
export function encodeCVToShareParam(data: CVData): string {
  const json = JSON.stringify(data);
  const bytes = new TextEncoder().encode(json);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

/**
 * Decode CVData from a shareable URL-safe string.
 */
export function decodeCVFromShareParam(param: string): CVData | null {
  try {
    const base64 = param.replace(/-/g, '+').replace(/_/g, '/');
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    const json = new TextDecoder().decode(bytes);
    const parsed = JSON.parse(json);
    if (parsed && parsed.personalInfo && Array.isArray(parsed.experiences)) {
      return parsed as CVData;
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Format comma/pipe/slash-separated tech stack into middle-dot separated text (e.g. "PHP · Laravel").
 */
export function formatTechStack(subtitle: string): string {
  return subtitle
    .split(/[,|/;]+/)
    .map((s) => s.trim())
    .filter(Boolean)
    .join(' • ');
}
