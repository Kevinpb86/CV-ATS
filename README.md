# CareerPeak ATS — Generator Resume & CV ATS-Friendly Pro

![Next.js](https://img.shields.io/badge/Next.js-16.3.3-black?logo=next.js)
![React](https://img.shields.io/badge/React-19.2.8-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)

Aplikasi web **CV & Resume Builder ATS-Friendly** berbasis Next.js yang dirancang untuk membantu pencari kerja membuat CV profesional yang lolos *Applicant Tracking System (ATS)* dengan cepat, rapi, dan siap cetak ke PDF multi-halaman.

---

## Fitur Utama

### 1. 5 Template CV ATS-Friendly
- **Harvard Classic**: Standar *Ivy League* yang disukai perusahaan korporat & BUMN.
- **Modern Clean**: Tampilan bersih dan modern untuk profesional muda & startup.
- **Executive Ivy**: Tata letak tegas dan premium untuk posisi Senior & Lead.
- **Compact Tech**: Gaya *monospace* ringkas khusus Software Engineer & Data Scientist.
- **Minimalist**: Desain bersih dan optimal untuk bidang sains & teknik.

### 2. Editor Lengkap & Real-Time A4 Preview
- **Formulir Terstruktur**: Personal Info (termasuk foto & QR Code opsional), Executive Summary, Experience, Education, Skills, Projects (pemisah tech stack otomatis `•`), Certifications, dan Cover Letter.
- **Kustomisasi Tipografi & Warna**: Atur jenis font, ukuran teks, jarak antar baris (*line height*), perataan, dan warna aksen.
- **Urutan Section Dinamis**: Geser urutan section CV (`Summary`, `Experience`, `Education`, `Skills`, `Projects`, `Certifications`) sesuai kebutuhan.
- **Indikator Batas Halaman (Page Break)**: Penanda visual batas halaman 1 / halaman 2 pada kertas A4 (otomatis tersembunyi saat print PDF).
- **Undo / Redo & Dark Mode**: Riwayat perubahan hingga 30 langkah (`Ctrl+Z` / `Ctrl+Y`) serta mode gelap pada area editor.

### 3. Analisis Skor ATS & Kualitas Bullet Point
- **Live ATS Score Analyzer**: Evaluasi otomatis kelengkapan CV, *action verbs*, metrik terukur, dan jumlah kata.
- **Bullet Quality Checker**: Indikator langsung di bawah setiap poin pengalaman kerja untuk mendeteksi keberadaan *action verb* dan angka/metrik.
- **Job Description Matcher**: Bandingkan CV dengan deskripsi lowongan kerja untuk menemukan *keyword* yang belum masuk.
- **Achievement Library**: Bank kalimat pencapaian siap pakai untuk mempercepat penulisan pengalaman kerja.

### 4. Manajemen Profil, Backup & Berbagi
- **Multi-CV Profiles**: Simpan, duplikasi, ubah nama, dan kelola beberapa versi CV berbeda dalam satu browser.
- **Export / Import JSON**: Backup dan restore data CV dalam format `.json`.
- **Paste LinkedIn / Teks Resume**: Impor cepat dari teks profil LinkedIn atau CV lama.
- **Shareable Preview Link**: Hasilkan tautan `#cv=...` untuk membagikan preview CV kepada mentor atau HR.
- **Bilingual (ID / EN)**: Mendukung Bahasa Indonesia dan Bahasa Inggris.

---

## Tech Stack

- **Framework**: Next.js 16 (App Router, Turbopack)
- **UI & Styling**: React 19, Tailwind CSS 4, Lucide React Icons
- **Language**: TypeScript 5
- **Testing**: Node.js Test Runner + `tsx`

---

## Struktur Proyek

```text
src/
├── app/
│   ├── globals.css          # Styling global, print CSS (@media print), justify & scrollbar
│   ├── layout.tsx           # Root layout & metadata
│   └── page.tsx             # Halaman utama, state management, undo/redo, profil
├── components/
│   ├── ats-checker/         # AtsScoreModal, JobMatcherModal
│   ├── brand/               # BrandLogo
│   ├── editor/              # Form editor, EditorSidebar, ProfileManagerModal
│   ├── preview/             # A4PreviewContainer, CoverLetterPreview, PrintGuideModal
│   │   └── templates/       # Harvard, Modern, Executive, Tech, Minimal
│   ├── Footer.tsx
│   └── Navbar.tsx
├── types/
│   └── cv.ts                # Definisi tipe TypeScript untuk CV, Profile, ATS
└── utils/
    ├── __tests__/           # Unit test untuk atsAnalyzer & cvImportShare
    ├── atsAnalyzer.ts       # Kalkulasi skor ATS & kualitas bullet point
    ├── cvImportShare.ts     # Parser teks LinkedIn, share link, formatTechStack
    ├── defaultData.ts       # Data contoh & data kosong awal
    ├── storage.ts           # Penyimpanan localStorage & Export/Import JSON
    └── translations.ts      # Kamus terjemahan ID / EN
```

---

## Memulai (Getting Started)

### 1. Instalasi Dependensi
```bash
npm install
```

### 2. Jalankan Server Development
```bash
npm run dev
```
Buka [http://localhost:3000](http://localhost:3000) di browser Anda.

### 3. Build Produksi
```bash
npm run build
npm start
```

### 4. Jalankan Unit Test
```bash
npm test
```

---

## Privasi & Penyimpanan Data

Seluruh data CV disimpan secara lokal di **`localStorage` browser** masing-masing pengguna (tanpa mengirim data ke server/database eksternal). Gunakan fitur **Export JSON** di menu Profil CV untuk menyimpan cadangan data Anda.
