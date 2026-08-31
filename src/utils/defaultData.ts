import { CVData } from '@/types/cv';

export const SAMPLE_CV_DATA: CVData = {
  personalInfo: {
    fullName: 'Rian Pratama, S.Kom.',
    jobTitle: 'Senior Full Stack Software Engineer',
    headline: 'Specialized in High-Scalability Cloud Systems & Microservices',
    noticePeriod: 'Immediately Available / 1 Month Notice',
    photoUrl: '',
    email: 'rian.pratama@email.com',
    phone: '+62 812-3456-7890',
    location: 'Jakarta, Indonesia',
    linkedin: 'linkedin.com/in/rianpratama',
    website: 'rianpratama.dev',
    github: 'github.com/rianpratama'
  },
  summary: 'Hasil karya dan dedikasi 5+ tahun sebagai Software Engineer dengan rekam jejak terbukti merancang arsitektur microservices berskala tinggi dan mengoptimalkan performa web hingga 40%. Berpengalaman memimpin tim engineering lintas fungsi dalam merilis produk enterprise berkeandalan 99.9%. Menguasai React, Next.js, Node.js, TypeScript, PostgreSQL, serta implementasi CI/CD.',
  experiences: [
    {
      id: 'exp-1',
      role: 'Lead Full Stack Engineer',
      company: 'PT Inovasi Finansial Nusantara',
      location: 'Jakarta, Indonesia',
      startDate: 'Jan 2023',
      endDate: 'Present',
      current: true,
      bulletPoints: [
        'Spearheaded re-arsitektur sistem pembayaran payment gateway menggunakan Next.js dan Node.js, memproses transaksi harian senilai Rp 1.5 Miliar dengan uptime 99.98%.',
        'Optimized query database PostgreSQL dan Redis caching yang memangkas latensi API response sebesar 45% (dari 320ms menjadi 175ms).',
        'Architected pipeline automated CI/CD menggunakan GitHub Actions dan Docker yang mereduksi waktu rilis deployment dari 40 menit menjadi 8 menit.',
        'Mentored 6 software engineer junior dalam best practices clean code, unit testing (Jest coverage > 85%), dan design pattern agile scrum.'
      ]
    },
    {
      id: 'exp-2',
      role: 'Full Stack Web Developer',
      company: 'TechSolusi Global',
      location: 'Bandung, Indonesia',
      startDate: 'Agu 2021',
      endDate: 'Des 2022',
      current: false,
      bulletPoints: [
        'Developed 12+ modul dashboard analitik interaktif berbasis React, TypeScript, dan Tailwind CSS untuk 45.000+ pengguna aktif bulanan.',
        'Integrated RESTful APIs dan OAuth 2.0 multi-tenant authentication dengan standar keamanan PCI-DSS.',
        'Collaborated bersama tim Product Management dan UI/UX designer untuk meningkatkan konversi checkout funnel sebesar 28%.'
      ]
    },
    {
      id: 'exp-3',
      role: 'Junior Frontend Developer',
      company: 'Digital Kreasi Studio',
      location: 'Bandung, Indonesia',
      startDate: 'Jul 2019',
      endDate: 'Jul 2021',
      current: false,
      bulletPoints: [
        'Built 20+ responsive web applications untuk klien e-commerce skala menengah menggunakan React dan modern JavaScript.',
        'Increased skor Google Core Web Vitals (LCP & CLS) dari 62 menjadi 96 melalui optimasi gambar WebP dan code-splitting.'
      ]
    }
  ],
  education: [
    {
      id: 'edu-1',
      degree: 'Sarjana Komputer (S.Kom.) - Teknik Informatika',
      school: 'Institut Teknologi Bandung (ITB)',
      location: 'Bandung, Indonesia',
      startDate: 'Agu 2015',
      endDate: 'Jul 2019',
      current: false,
      gpa: '3.82 / 4.00',
      highlights: [
        'Predikat Lulusan Pujian (Cum Laude)',
        'Ketua Divisi Riset Himpunan Mahasiswa Informatika (2018 - 2019)',
        'Juara 1 National Hackathon HackJakarta 2018'
      ]
    }
  ],
  skills: [
    {
      id: 'skill-1',
      category: 'Programming & Languages',
      items: ['TypeScript', 'JavaScript (ES6+)', 'Node.js', 'Python', 'SQL', 'HTML5 & CSS3']
    },
    {
      id: 'skill-2',
      category: 'Frameworks & Libraries',
      items: ['React.js', 'Next.js (App Router)', 'Tailwind CSS', 'Express.js', 'NestJS', 'Prisma ORM']
    },
    {
      id: 'skill-3',
      category: 'Databases & Cloud DevOps',
      items: ['PostgreSQL', 'MongoDB', 'Redis', 'Docker', 'AWS (EC2, S3)', 'GitHub Actions', 'Git']
    },
    {
      id: 'skill-4',
      category: 'Methodologies & Soft Skills',
      items: ['Agile / Scrum', 'System Design', 'CI/CD Pipelines', 'RESTful API Architecture', 'Code Review']
    }
  ],
  projects: [
    {
      id: 'proj-1',
      title: 'CloudFlow - Automated Invoicing & Analytics SaaS',
      subtitle: 'Next.js, TypeScript, PostgreSQL, Prisma, Stripe',
      link: 'cloudflow-saas.com',
      startDate: 'Feb 2024',
      endDate: 'Mei 2024',
      bulletPoints: [
        'Developed platform SaaS pengiriman invoice otomatis yang digunakan oleh 250+ UMKM di Indonesia.',
        'Implemented recurring billing integration dengan Midtrans dan Stripe webhook dengan penanganan idempotency key.',
        'Designed real-time financial reporting dashboard dengan grafik interaktif Recharts.'
      ]
    },
    {
      id: 'proj-2',
      title: 'OpenSource ATS Parser Engine',
      subtitle: 'Node.js, PDF.js, Regex Pattern Engine',
      link: 'github.com/rianpratama/ats-parser',
      startDate: 'Nov 2023',
      endDate: 'Jan 2024',
      bulletPoints: [
        'Engine ekstraksi teks resume otomatis dengan akurasi parsing struktur 92% untuk format standar A4.',
        'Mendapatkan 350+ GitHub stars dan digunakan oleh beberapa komunitas rekruter independen.'
      ]
    }
  ],
  certifications: [
    {
      id: 'cert-1',
      name: 'AWS Certified Solutions Architect - Associate',
      issuer: 'Amazon Web Services (AWS)',
      issueDate: 'Nov 2023',
      url: 'aws.amazon.com/verify/12345'
    },
    {
      id: 'cert-2',
      name: 'Meta Certified Front-End Developer Professional',
      issuer: 'Meta / Coursera',
      issueDate: 'Mar 2022',
      url: 'coursera.org/verify/meta-front-end'
    }
  ]
};

export const SAMPLE_CV_DATA_EN: CVData = {
  personalInfo: {
    fullName: 'Ryan Pratama, B.S.',
    jobTitle: 'Senior Full Stack Software Engineer',
    headline: 'Specialized in High-Scalability Cloud Systems & Microservices',
    noticePeriod: 'Immediately Available / 1 Month Notice',
    photoUrl: '',
    email: 'ryan.pratama@email.com',
    phone: '+1 (555) 019-2834',
    location: 'San Francisco, CA (Open to Remote)',
    linkedin: 'linkedin.com/in/ryanpratama',
    website: 'ryanpratama.dev',
    github: 'github.com/ryanpratama'
  },
  summary: 'Results-driven Senior Software Engineer with 5+ years of experience architecting high-scale microservices and optimizing web application performance by up to 40%. Proven track record leading cross-functional engineering teams to ship enterprise products with 99.9% reliability. Proficient in React, Next.js, Node.js, TypeScript, PostgreSQL, and CI/CD pipelines.',
  experiences: [
    {
      id: 'exp-1',
      role: 'Lead Full Stack Engineer',
      company: 'Nusantara Financial Tech Inc.',
      location: 'San Francisco, CA',
      startDate: 'Jan 2023',
      endDate: 'Present',
      current: true,
      bulletPoints: [
        'Spearheaded re-architecture of core payment gateway system using Next.js and Node.js, processing $1.5M daily transactions with 99.98% uptime.',
        'Optimized PostgreSQL database queries and Redis caching, cutting API response latency by 45% (from 320ms to 175ms).',
        'Architected automated CI/CD pipeline using GitHub Actions and Docker, reducing deployment cycle times from 40 minutes to 8 minutes.',
        'Mentored 6 junior software engineers in clean code best practices, unit testing (Jest coverage > 85%), and Agile Scrum workflows.'
      ]
    },
    {
      id: 'exp-2',
      role: 'Full Stack Web Developer',
      company: 'Global TechSolutions',
      location: 'Austin, TX',
      startDate: 'Aug 2021',
      endDate: 'Dec 2022',
      current: false,
      bulletPoints: [
        'Developed 12+ interactive analytics dashboard modules built with React, TypeScript, and Tailwind CSS for 45,000+ monthly active users.',
        'Integrated RESTful APIs and OAuth 2.0 multi-tenant authentication adhering to strict PCI-DSS security compliance.',
        'Collaborated with Product Management and UI/UX designers to increase checkout conversion funnel by 28%.'
      ]
    },
    {
      id: 'exp-3',
      role: 'Junior Frontend Developer',
      company: 'Digital Creative Studio',
      location: 'Seattle, WA',
      startDate: 'Jul 2019',
      endDate: 'Jul 2021',
      current: false,
      bulletPoints: [
        'Built 20+ responsive web applications for mid-size e-commerce clients using React and modern JavaScript.',
        'Increased Google Core Web Vitals score (LCP & CLS) from 62 to 96 through WebP image optimization and code-splitting.'
      ]
    }
  ],
  education: [
    {
      id: 'edu-1',
      degree: 'Bachelor of Science (B.S.) in Computer Science',
      school: 'Bandung Institute of Technology (ITB)',
      location: 'Bandung, Indonesia',
      startDate: 'Aug 2015',
      endDate: 'Jul 2019',
      current: false,
      gpa: '3.82 / 4.00',
      highlights: [
        'Graduated with Honors (Cum Laude)',
        'Head of Research Division - Computer Science Student Association (2018 - 2019)',
        '1st Place Winner - National Hackathon HackJakarta 2018'
      ]
    }
  ],
  skills: [
    {
      id: 'skill-1',
      category: 'Programming & Languages',
      items: ['TypeScript', 'JavaScript (ES6+)', 'Node.js', 'Python', 'SQL', 'HTML5 & CSS3']
    },
    {
      id: 'skill-2',
      category: 'Frameworks & Libraries',
      items: ['React.js', 'Next.js (App Router)', 'Tailwind CSS', 'Express.js', 'NestJS', 'Prisma ORM']
    },
    {
      id: 'skill-3',
      category: 'Databases & Cloud DevOps',
      items: ['PostgreSQL', 'MongoDB', 'Redis', 'Docker', 'AWS (EC2, S3)', 'GitHub Actions', 'Git']
    },
    {
      id: 'skill-4',
      category: 'Methodologies & Soft Skills',
      items: ['Agile / Scrum', 'System Design', 'CI/CD Pipelines', 'RESTful API Architecture', 'Code Review']
    }
  ],
  projects: [
    {
      id: 'proj-1',
      title: 'CloudFlow - Automated Invoicing & Analytics SaaS',
      subtitle: 'Next.js, TypeScript, PostgreSQL, Prisma, Stripe',
      link: 'cloudflow-saas.com',
      startDate: 'Feb 2024',
      endDate: 'May 2024',
      bulletPoints: [
        'Developed automated invoicing SaaS platform utilized by 250+ SMBs nationwide.',
        'Implemented recurring billing integration with Midtrans and Stripe webhooks handling idempotency keys.',
        'Designed real-time financial reporting dashboard featuring interactive Recharts visualization.'
      ]
    },
    {
      id: 'proj-2',
      title: 'OpenSource ATS Parser Engine',
      subtitle: 'Node.js, PDF.js, Regex Pattern Engine',
      link: 'github.com/ryanpratama/ats-parser',
      startDate: 'Nov 2023',
      endDate: 'Jan 2024',
      bulletPoints: [
        'Automated resume text extraction engine achieving 92% structural parsing accuracy for standard A4 format.',
        'Earned 350+ GitHub stars and adopted by several independent recruiter communities.'
      ]
    }
  ],
  certifications: [
    {
      id: 'cert-1',
      name: 'AWS Certified Solutions Architect - Associate',
      issuer: 'Amazon Web Services (AWS)',
      issueDate: 'Nov 2023',
      url: 'aws.amazon.com/verify/12345'
    },
    {
      id: 'cert-2',
      name: 'Meta Certified Front-End Developer Professional',
      issuer: 'Meta / Coursera',
      issueDate: 'Mar 2022',
      url: 'coursera.org/verify/meta-front-end'
    }
  ]
};

export const EMPTY_CV_DATA: CVData = {
  personalInfo: {
    fullName: '',
    jobTitle: '',
    headline: '',
    noticePeriod: '',
    photoUrl: '',
    email: '',
    phone: '',
    location: '',
    linkedin: '',
    website: '',
    github: ''
  },
  summary: '',
  experiences: [],
  education: [],
  skills: [],
  projects: [],
  certifications: []
};
