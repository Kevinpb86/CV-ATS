import { CVData, AtsAnalysisResult, AtsCheckItem } from '@/types/cv';

export const COMMON_ACTION_VERBS = [
  'accelerated', 'achieved', 'administered', 'analyzed', 'architected', 'automated',
  'built', 'championed', 'coached', 'collaborated', 'constructed', 'coordinated',
  'created', 'decreased', 'delivered', 'deployed', 'designed', 'developed',
  'devised', 'directed', 'engineered', 'established', 'executed', 'expanded',
  'expedited', 'formulated', 'generated', 'guided', 'headed', 'implemented',
  'improved', 'increased', 'initiated', 'innovated', 'instituted', 'integrated',
  'introduced', 'launched', 'led', 'managed', 'maximized', 'mentored',
  'minimized', 'modernized', 'negotiated', 'optimized', 'orchestrated', 'overhauled',
  'pioneered', 'produced', 'programmed', 'reduced', 'refactored', 'resolved',
  'restructured', 'revamped', 'scaled', 'simplified', 'spearheaded', 'standardized',
  'streamlined', 'strengthened', 'supervised', 'surpassed', 'transformed', 'upgraded'
];

export function analyzeAtsCompliance(cv: CVData): AtsAnalysisResult {
  const checks: AtsCheckItem[] = [];

  // Check 1: Full Name
  const hasName = Boolean(cv.personalInfo.fullName.trim() && cv.personalInfo.fullName.trim().length >= 3);
  checks.push({
    id: 'name',
    title: 'Nama Lengkap',
    description: hasName ? 'Nama lengkap sudah terisi dengan baik.' : 'Nama lengkap belum diisi.',
    passed: hasName,
    scoreWeight: 10,
    tip: 'Gunakan nama lengkap profesional tanpa gelar berlebihan jika tidak relevan.',
    type: 'essential'
  });

  // Check 2: Email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const hasValidEmail = emailRegex.test(cv.personalInfo.email.trim());
  checks.push({
    id: 'email',
    title: 'Alamat Email Profesional',
    description: hasValidEmail ? 'Format email valid.' : 'Email belum valid atau masih kosong.',
    passed: hasValidEmail,
    scoreWeight: 10,
    tip: 'Gunakan email profesional seperti nama.belakang@domain.com, hindari username santai.',
    type: 'essential'
  });

  // Check 3: Phone
  const hasPhone = cv.personalInfo.phone.trim().length >= 8;
  checks.push({
    id: 'phone',
    title: 'Nomor Telepon / WhatsApp',
    description: hasPhone ? 'Nomor kontak tersedia.' : 'Nomor telepon belum diisi.',
    passed: hasPhone,
    scoreWeight: 10,
    tip: 'Sertakan kode negara (misal +62) agar mudah dihubungi oleh rekruter internasional.',
    type: 'essential'
  });

  // Check 4: LinkedIn or Online Presence
  const hasLinkedIn = Boolean(cv.personalInfo.linkedin.trim() || cv.personalInfo.github.trim() || cv.personalInfo.website.trim());
  checks.push({
    id: 'links',
    title: 'Tautan Portofolio / LinkedIn',
    description: hasLinkedIn ? 'Profil online / LinkedIn terhubung.' : 'Belum ada tautan LinkedIn atau portofolio.',
    passed: hasLinkedIn,
    scoreWeight: 10,
    tip: 'Rekruter dan ATS memprioritaskan kandidat dengan tautan profil LinkedIn atau portofolio aktif.',
    type: 'recommended'
  });

  // Check 5: Professional Summary
  const summaryLength = cv.summary.trim().split(/\s+/).filter(Boolean).length;
  const hasGoodSummary = summaryLength >= 25 && summaryLength <= 120;
  checks.push({
    id: 'summary',
    title: 'Ringkasan Profesional (Summary)',
    description: hasGoodSummary
      ? `Panjang ringkasan ideal (${summaryLength} kata).`
      : summaryLength < 25
      ? `Ringkasan terlalu singkat (${summaryLength} kata, disarankan minimal 25 kata).`
      : `Ringkasan terlalu panjang (${summaryLength} kata, disarankan maksimal 100 kata).`,
    passed: hasGoodSummary,
    scoreWeight: 10,
    tip: 'Fokus pada 2-4 kalimat: tahun pengalaman, keahlian utama, dan pencapaian terukur.',
    type: 'recommended'
  });

  // Check 6: Experience presence
  const hasExperience = cv.experiences.length >= 1;
  checks.push({
    id: 'experience-count',
    title: 'Riwayat Pengalaman Kerja',
    description: hasExperience ? `${cv.experiences.length} pengalaman kerja tercatat.` : 'Belum ada riwayat pengalaman kerja.',
    passed: hasExperience,
    scoreWeight: 15,
    tip: 'Susun urutan pengalaman secara kronologis terbalik (paling terbaru di paling atas).',
    type: 'essential'
  });

  // Check 7: Bullet points detail in experiences
  let totalBullets = 0;
  let allBulletText = '';
  cv.experiences.forEach(exp => {
    exp.bulletPoints.forEach(bp => {
      if (bp.trim()) {
        totalBullets++;
        allBulletText += ' ' + bp.toLowerCase();
      }
    });
  });
  cv.projects.forEach(p => {
    p.bulletPoints.forEach(bp => {
      if (bp.trim()) {
        totalBullets++;
        allBulletText += ' ' + bp.toLowerCase();
      }
    });
  });

  const hasSufficientBullets = totalBullets >= 3;
  checks.push({
    id: 'bullet-points',
    title: 'Uraian Tanggung Jawab (Bullet Points)',
    description: hasSufficientBullets ? `${totalBullets} poin uraian tugas terdeteksi.` : 'Disarankan minimal memiliki 3-4 bullet points pada pengalaman.',
    passed: hasSufficientBullets,
    scoreWeight: 10,
    tip: 'Gunakan format STAR (Situation, Task, Action, Result) untuk setiap poin pengalaman.',
    type: 'recommended'
  });

  // Check 8: Action Verbs
  const detectedVerbs = new Set<string>();
  COMMON_ACTION_VERBS.forEach(verb => {
    const regex = new RegExp(`\\b${verb}\\b`, 'i');
    if (regex.test(allBulletText)) {
      detectedVerbs.add(verb);
    }
  });
  const actionVerbsList = Array.from(detectedVerbs);
  const hasActionVerbs = actionVerbsList.length >= 3;
  checks.push({
    id: 'action-verbs',
    title: 'Kata Kerja Aksi (Action Verbs)',
    description: hasActionVerbs
      ? `${actionVerbsList.length} kata kerja aksi ditemukan (${actionVerbsList.slice(0, 4).join(', ')}...).`
      : `Hanya ${actionVerbsList.length} kata kerja aksi. Tambahkan kata seperti "Led", "Optimized", "Architected".`,
    passed: hasActionVerbs,
    scoreWeight: 10,
    tip: 'Awali setiap bullet point dengan Action Verb bentuk lampau untuk menunjukkan inisiatif dan dampak.',
    type: 'recommended'
  });

  // Check 9: Quantifiable Metrics (% / Numbers / Currency)
  const metricRegex = /(\d+[\.,]?\d*\s*(%|percent|miliar|juta|k|m|users|pengguna|client|klien|ms|detik|menit|hours|jam|hari|days|x\b)|\$\s*\d+|rp\s*\d+|\b\d{2,}\+?\b)/gi;
  const metricsFound = allBulletText.match(metricRegex) || [];
  const hasMetrics = metricsFound.length >= 2;
  checks.push({
    id: 'metrics',
    title: 'Hasil Terukur (Angka & Metrik STAR)',
    description: hasMetrics
      ? `${metricsFound.length} bukti capaian terukur terdeteksi.`
      : 'Kurang data angka terukur. Rekruter menyukai metrik seperti "meningkatkan 35%", "efisiensi 2 jam".',
    passed: hasMetrics,
    scoreWeight: 10,
    tip: 'Tunjukkan dampak nyata dengan angka: persentase peningkatan, jumlah pengguna, atau penghematan waktu/biaya.',
    type: 'bonus'
  });

  // Check 10: Education & Skills
  const hasEducation = cv.education.length >= 1;
  const totalSkillItems = cv.skills.reduce((acc, cat) => acc + cat.items.length, 0);
  const hasSkills = totalSkillItems >= 5;

  checks.push({
    id: 'education-skills',
    title: 'Pendidikan & Keahlian (Skills)',
    description: (hasEducation && hasSkills)
      ? `Pendidikan tercatat & ${totalSkillItems} keahlian terdaftar.`
      : !hasEducation
      ? 'Bagian pendidikan masih kosong.'
      : `Keahlian baru ${totalSkillItems} item (disarankan minimal 5 keahlian).`,
    passed: hasEducation && hasSkills,
    scoreWeight: 5,
    tip: 'Kelompokkan skill teknis dan tool yang relevan dengan posisi yang Anda lamar.',
    type: 'essential'
  });

  // Calculate final score
  const totalPassedWeight = checks.reduce((sum, item) => sum + (item.passed ? item.scoreWeight : 0), 0);
  const maxWeight = checks.reduce((sum, item) => sum + item.scoreWeight, 0);
  const score = Math.min(100, Math.round((totalPassedWeight / maxWeight) * 100));

  let grade: AtsAnalysisResult['grade'] = 'Needs Improvement';
  if (score >= 85) grade = 'Excellent';
  else if (score >= 70) grade = 'Good';
  else if (score >= 50) grade = 'Fair';

  const fullText = JSON.stringify(cv);
  const wordCount = fullText.split(/\s+/).filter(Boolean).length;

  const totalChecks = checks.length;
  const passedChecks = checks.filter((c) => c.passed).length;
  const suggestions = checks
    .filter((c) => !c.passed)
    .map((c) => ({
      type: 'warning' as const,
      category: c.title,
      message: c.description || c.tip || 'Perlu ditingkatkan.'
    }));

  return {
    score,
    grade,
    totalChecks,
    passedChecks,
    checks,
    actionVerbsCount: actionVerbsList.length,
    actionVerbsDetected: actionVerbsList,
    metricsCount: metricsFound.length,
    wordCount,
    suggestions
  };
}

export interface BulletQualityResult {
  hasActionVerb: boolean;
  hasMetric: boolean;
  isTooShort: boolean;
  quality: 'good' | 'fair' | 'weak';
}

export function checkBulletQuality(bullet: string): BulletQualityResult {
  const trimmed = bullet.trim();
  const lower = trimmed.toLowerCase();
  const hasActionVerb = COMMON_ACTION_VERBS.some((verb) =>
    new RegExp(`\\b${verb}\\b`, 'i').test(lower)
  );
  const hasMetric = /\d+[%+]?|\$\d+|rp\s?\d+/i.test(trimmed);
  const isTooShort = trimmed.length > 0 && trimmed.split(/\s+/).length < 5;

  let quality: 'good' | 'fair' | 'weak' = 'weak';
  if (hasActionVerb && hasMetric && !isTooShort) {
    quality = 'good';
  } else if ((hasActionVerb || hasMetric) && !isTooShort) {
    quality = 'fair';
  }

  return { hasActionVerb, hasMetric, isTooShort, quality };
}
