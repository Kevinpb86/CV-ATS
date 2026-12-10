import test from 'node:test';
import assert from 'node:assert/strict';
import { checkBulletQuality } from '../atsAnalyzer';
import {
  parseResumeTextToCVData,
  encodeCVToShareParam,
  decodeCVFromShareParam
} from '../cvImportShare';

test('checkBulletQuality detects strong bullet with action verb and metric', () => {
  const res = checkBulletQuality(
    'Spearheaded migration to Next.js, reducing page load latency by 45%.'
  );
  assert.equal(res.hasActionVerb, true);
  assert.equal(res.hasMetric, true);
  assert.equal(res.isTooShort, false);
  assert.equal(res.quality, 'good');
});

test('checkBulletQuality flags weak bullet missing action verb and metric', () => {
  const res = checkBulletQuality('Worked on frontend tasks');
  assert.equal(res.hasActionVerb, false);
  assert.equal(res.hasMetric, false);
  assert.equal(res.quality, 'weak');
});

test('parseResumeTextToCVData extracts contact info and sections', () => {
  const sample = `
Budi Santoso
Senior Frontend Engineer
budi@example.com | +62 812-3456-7890
linkedin.com/in/budisantoso

Summary
Experienced engineer building scalable web apps.

Skills
React, TypeScript, Next.js, Tailwind CSS

Experience
- Built design system used by 12 squads
  `;
  const parsed = parseResumeTextToCVData(sample);
  assert.equal(parsed.personalInfo.fullName, 'Budi Santoso');
  assert.equal(parsed.personalInfo.email, 'budi@example.com');
  assert.equal(parsed.personalInfo.linkedin, 'linkedin.com/in/budisantoso');
  assert.ok(parsed.skills[0].items.includes('React'));
  assert.equal(parsed.experiences.length, 1);
});

test('encodeCVToShareParam and decodeCVFromShareParam round-trip cleanly', () => {
  const sample = parseResumeTextToCVData('Ani Wijaya\nProduct Designer\nani@example.com');
  const encoded = encodeCVToShareParam(sample);
  const decoded = decodeCVFromShareParam(encoded);
  assert.ok(decoded);
  assert.equal(decoded.personalInfo.fullName, 'Ani Wijaya');
  assert.equal(decoded.personalInfo.email, 'ani@example.com');
});
