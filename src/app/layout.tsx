import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'CV-ATS Builder Pro | Generator Resume Standar Kinobi',
  description:
    'Aplikasi pembuat CV ATS-friendly interaktif dengan live preview A4, pengecekan skor ATS otomatis, dan unduh langsung PDF vektor berkualitas tinggi.',
  keywords: ['cv ats', 'resume builder', 'ats friendly cv', 'kinobi cv', 'buat cv gratis', 'download pdf cv']
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className="h-full antialiased dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Merriweather:ital,wght@0,300;0,400;0,700;1,300;1,400&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#090d16] text-slate-100 selection:bg-indigo-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}
