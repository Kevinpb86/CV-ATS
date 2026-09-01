import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'CareerPeak ATS | Generator Resume ATS-Friendly Pro',
  description:
    'Aplikasi pembuat CV ATS-friendly interaktif dengan live preview A4, pengecekan skor ATS otomatis, dan unduh langsung PDF vektor berkualitas tinggi.',
  keywords: ['cv ats', 'resume builder', 'ats friendly cv', 'careerpeak ats', 'buat cv gratis', 'download pdf cv'],
  icons: {
    icon: [
      { url: '/icon.svg?v=red-v3', type: 'image/svg+xml' }
    ],
    shortcut: '/icon.svg?v=red-v3',
    apple: '/icon.svg?v=red-v3'
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className="h-full antialiased">
      <head>
        <link rel="icon" type="image/svg+xml" href="/icon.svg?v=red-v3" />
        <link rel="shortcut icon" href="/icon.svg?v=red-v3" />
        <link rel="apple-touch-icon" href="/icon.svg?v=red-v3" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Merriweather:ital,wght@0,300;0,400;0,700;1,300;1,400&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#f8fafc] text-slate-900 selection:bg-indigo-600 selection:text-white">
        {children}
      </body>
    </html>
  );
}
