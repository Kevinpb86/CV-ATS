import { Language } from '@/types/cv';

export const translations = {
  id: {
    // Navbar
    tagline: 'Generator Resume Premium 100% ATS Compliant',
    templateLabel: 'Template:',
    atsScore: 'Skor ATS:',
    downloadPdf: 'Download PDF',

    // Editor Sidebar Tabs
    navTitle: 'Form Builder',
    tabPersonal: 'Data Pribadi & Ringkasan',
    tabExperience: 'Pengalaman Kerja',
    tabEducation: 'Riwayat Pendidikan',
    tabSkills: 'Keahlian & Skill',
    tabProjects: 'Proyek Portofolio',
    tabCertifications: 'Sertifikasi & Lisensi',
    btnSample: 'Contoh',
    btnReset: 'Reset',
    btnImport: 'Import',
    btnBackup: 'Backup',
    step: 'Langkah',
    of: 'dari',

    // Personal Info Form
    photoTitle: 'Pasfoto / Foto Profil',
    photoOptional: 'Opsional',
    noPhoto: 'Tanpa Foto',
    btnUploadPhoto: 'Unggah Foto',
    btnChangePhoto: 'Ganti Foto',
    btnRemovePhoto: 'Hapus',
    photoTip: 'Format JPG, PNG, atau WebP (maksimal 3 MB). Disarankan menggunakan pasfoto formal dengan rasio 3:4 atau 1:1.',
    mainIdentity: 'Identitas Utama',
    essentialAts: 'Esensial ATS',
    fullName: 'Nama Lengkap',
    targetJobTitle: 'Target Posisi / Job Title',
    headline: 'Headline / Sub-judul',
    headlinePlaceholder: 'misal: Specialized in Cloud & Microservices',
    noticePeriod: 'Status Ketersediaan',
    noticePeriodPlaceholder: 'misal: Immediately Available / 1 Month Notice',
    optional: 'opsional',
    contactInfo: 'Informasi Kontak',
    recruiterVerify: 'Verifikasi Rekruter',
    email: 'Email Profesional',
    phone: 'Nomor Telepon / WhatsApp',
    location: 'Domisili / Lokasi',
    onlinePortfolio: 'Tautan & Portofolio Online',
    atsRelevance: 'Relevansi ATS +10 pts',
    linkedin: 'Profil LinkedIn',
    website: 'Website Portofolio',
    github: 'GitHub / Lainnya',

    // Executive Summary
    summaryTitle: 'Ringkasan Eksekutif (Executive Summary)',
    idealWordCount: 'Ideal: 40 - 75 Kata',
    summaryLabel: 'Deskripsi Ringkasan Profesional',
    summaryPlaceholder: 'Tuliskan 3-4 kalimat ringkas tentang pengalaman, keahlian utama, dan pencapaian terbesar Anda...',
    summaryTipTitle: 'Tips ATS Ringkasan:',
    summaryTipText: 'Sebutkan total tahun pengalaman, target posisi utama, kata kunci teknologi paling mahir, serta dampak kuantitatif terbesar yang pernah Anda ciptakan.',
    words: 'Kata',
    chars: 'Karakter',

    // Experience Form
    verbBannerTitle: 'Gunakan Kata Kerja Aksesibilitas ATS (STAR Format):',
    noExperience: 'Belum ada riwayat pengalaman kerja yang ditambahkan.',
    btnAddExperience: 'Tambah Pengalaman Kerja',
    btnAddExperienceMore: 'Tambah Pengalaman Kerja Lainnya',
    role: 'Posisi / Jabatan *',
    company: 'Nama Perusahaan / Organisasi *',
    companyLocation: 'Lokasi Perusahaan',
    startDate: 'Tgl Mulai',
    endDate: 'Tgl Selesai',
    currentlyWork: 'Masih Bekerja Di Sini',
    achievements: 'Pencapaian & Tanggung Jawab (STAR Format Bullet Points)',
    bulletPlaceholderExp: 'Sebutkan tindakan spesifik + hasil terukur (misal: Spearheaded re-arsitektur API yang memangkas latensi 40%)...',
    btnAddBullet: 'Tambah Poin Pencapaian',
    insertVerb: 'Sisipkan Verb:',

    // Education Form
    noEducation: 'Belum ada riwayat pendidikan yang ditambahkan.',
    btnAddEducation: 'Tambah Riwayat Pendidikan',
    btnAddEducationMore: 'Tambah Pendidikan Lainnya',
    school: 'Institusi / Universitas *',
    degree: 'Gelar & Jurusan *',
    campusLocation: 'Lokasi Kampus',
    gpa: 'IPK / GPA (Opsional)',
    studyPeriod: 'Periode Studi',
    academicHighlights: 'Prestasi / Komunitas Kampus (Opsional)',
    highlightPlaceholder: 'misal: Predikat Cum Laude / Ketua Himpunan / Juara 1 National Hackathon',
    btnAddHighlight: 'Tambah Prestasi / Organisasi Kampus',

    // Skills Form
    skillsTip: 'Kelompokkan keahlian berdasarkan kategori yang relevan (misal: Languages, Frameworks, Cloud/DevOps). Tekan Enter atau koma untuk menambah tag skill.',
    categoryName: 'Nama Kategori (misal: Programming Languages)',
    noSkillInCat: 'Belum ada skill di kategori ini. Ketik di bawah lalu tekan Enter.',
    addSkillPlaceholder: 'Tambah skill baru (pisahkan dengan Koma atau Enter)...',
    btnAddSkill: 'Tambah',
    btnAddCategory: 'Tambah Kategori Keahlian Baru',

    // Projects Form
    noProjects: 'Belum ada proyek portofolio yang ditambahkan.',
    btnAddProject: 'Tambah Proyek Portofolio',
    btnAddProjectMore: 'Tambah Proyek Portofolio Lainnya',
    projectTitle: 'Judul Proyek *',
    projectSubtitle: 'Teknologi yang Digunakan (Subtitle)',
    projectLink: 'URL / Tautan Proyek (Opsional)',
    projectDescription: 'Deskripsi & Fitur Utama Proyek',
    bulletPlaceholderProj: 'Deskripsikan masalah yang diselesaikan dan teknologi kunci yang diimplementasikan...',
    btnAddProjectBullet: 'Tambah Poin Fitur Proyek',

    // Certifications Form
    noCertifications: 'Belum ada sertifikasi profesional yang ditambahkan.',
    btnAddCert: 'Tambah Sertifikasi & Lisensi',
    btnAddCertMore: 'Tambah Sertifikasi Lainnya',
    certName: 'Nama Sertifikasi *',
    certIssuer: 'Penerbit / Institusi *',
    certDate: 'Tanggal Terbit',
    certUrl: 'URL Verifikasi (Opsional)',

    // Toolbar Canvas
    fontFamily: 'Arial',
    fontSize: 'Small',
    spacing: '14',
    colorHeader: 'Header dan Baris',
    alignLeft: 'Left',
    alignCenter: 'Center'
  },

  en: {
    // Navbar
    tagline: 'Premium 100% ATS Compliant Resume Generator',
    templateLabel: 'Template:',
    atsScore: 'ATS Score:',
    downloadPdf: 'Download PDF',

    // Editor Sidebar Tabs
    navTitle: 'Form Builder',
    tabPersonal: 'Personal Info & Summary',
    tabExperience: 'Work Experience',
    tabEducation: 'Education History',
    tabSkills: 'Skills & Competencies',
    tabProjects: 'Featured Projects',
    tabCertifications: 'Certifications & Licenses',
    btnSample: 'Sample Data',
    btnReset: 'Reset',
    btnImport: 'Import JSON',
    btnBackup: 'Backup JSON',
    step: 'Step',
    of: 'of',

    // Personal Info Form
    photoTitle: 'Profile Photo',
    photoOptional: 'Optional',
    noPhoto: 'No Photo',
    btnUploadPhoto: 'Upload Photo',
    btnChangePhoto: 'Change Photo',
    btnRemovePhoto: 'Remove',
    photoTip: 'Format JPG, PNG, or WebP (max 3 MB). Recommended formal passport photo with 3:4 or 1:1 ratio.',
    mainIdentity: 'Primary Identity',
    essentialAts: 'ATS Essential',
    fullName: 'Full Name',
    targetJobTitle: 'Target Job Title / Role',
    headline: 'Headline / Subtitle',
    headlinePlaceholder: 'e.g. Specialized in Cloud & Microservices',
    noticePeriod: 'Availability / Notice Period',
    noticePeriodPlaceholder: 'e.g. Immediately Available / 1 Month Notice',
    optional: 'optional',
    contactInfo: 'Contact Information',
    recruiterVerify: 'Recruiter Verified',
    email: 'Professional Email',
    phone: 'Phone Number / WhatsApp',
    location: 'Location / City & Country',
    onlinePortfolio: 'Online Portfolio & Links',
    atsRelevance: 'ATS Relevance +10 pts',
    linkedin: 'LinkedIn Profile',
    website: 'Portfolio Website',
    github: 'GitHub / Other Link',

    // Executive Summary
    summaryTitle: 'Executive Summary',
    idealWordCount: 'Ideal: 40 - 75 Words',
    summaryLabel: 'Professional Summary Description',
    summaryPlaceholder: 'Write 3-4 concise sentences summarizing your experience, core skillsets, and key achievements...',
    summaryTipTitle: 'Summary ATS Tip:',
    summaryTipText: 'Include total years of experience, primary job title, key technical keywords, and measurable quantitative impact.',
    words: 'Words',
    chars: 'Characters',

    // Experience Form
    verbBannerTitle: 'Use ATS Action Verbs (STAR Format):',
    noExperience: 'No work experience added yet.',
    btnAddExperience: 'Add Work Experience',
    btnAddExperienceMore: 'Add More Work Experience',
    role: 'Job Title / Role *',
    company: 'Company / Organization Name *',
    companyLocation: 'Company Location',
    startDate: 'Start Date',
    endDate: 'End Date',
    currentlyWork: 'Currently Work Here',
    achievements: 'Key Achievements & Responsibilities (STAR Bullet Points)',
    bulletPlaceholderExp: 'Specify action verbs + measurable outcomes (e.g., Spearheaded API architecture reducing latency by 40%)...',
    btnAddBullet: 'Add Achievement Bullet',
    insertVerb: 'Insert Verb:',

    // Education Form
    noEducation: 'No education history added yet.',
    btnAddEducation: 'Add Education History',
    btnAddEducationMore: 'Add More Education',
    school: 'School / University *',
    degree: 'Degree & Major *',
    campusLocation: 'Campus Location',
    gpa: 'GPA (Optional)',
    studyPeriod: 'Study Period',
    academicHighlights: 'Academic Achievements / Leadership (Optional)',
    highlightPlaceholder: 'e.g. Graduated Cum Laude / Student Association President / 1st Place National Hackathon',
    btnAddHighlight: 'Add Achievement / Leadership',

    // Skills Form
    skillsTip: 'Group competencies into relevant categories (e.g. Languages, Frameworks, Cloud/DevOps). Press Enter or comma to add skill tags.',
    categoryName: 'Category Name (e.g., Programming Languages)',
    noSkillInCat: 'No skills in this category yet. Type below and press Enter.',
    addSkillPlaceholder: 'Add new skill (separate with Comma or Enter)...',
    btnAddSkill: 'Add',
    btnAddCategory: 'Add New Skill Category',

    // Projects Form
    noProjects: 'No portfolio projects added yet.',
    btnAddProject: 'Add Portfolio Project',
    btnAddProjectMore: 'Add More Projects',
    projectTitle: 'Project Title *',
    projectSubtitle: 'Technologies Used (Subtitle)',
    projectLink: 'Project URL / Link (Optional)',
    projectDescription: 'Project Description & Key Features',
    bulletPlaceholderProj: 'Describe problem solved and key technologies implemented...',
    btnAddProjectBullet: 'Add Project Feature Bullet',

    // Certifications Form
    noCertifications: 'No professional certifications added yet.',
    btnAddCert: 'Add Certification & License',
    btnAddCertMore: 'Add More Certifications',
    certName: 'Certification Name *',
    certIssuer: 'Issuing Organization *',
    certDate: 'Issue Date',
    certUrl: 'Verification URL (Optional)',

    // Toolbar Canvas
    fontFamily: 'Arial',
    fontSize: 'Small',
    spacing: '14',
    colorHeader: 'Header and Line Color',
    alignLeft: 'Left',
    alignCenter: 'Center'
  }
};

export function getTranslation(lang: Language) {
  return translations[lang] || translations.id;
}
