import { CVData } from '@/types/cv';

export const SAMPLE_CV_DATA: CVData = {
  personalInfo: {
    fullName: 'Rian Pratama, S.Kom.',
    jobTitle: 'Lead Full Stack Web Engineer',
    headline: '5+ Tahun Pengalaman Membangun Aplikasi Web SaaS & System Microservices',
    noticePeriod: 'Siap Bergabung Segera / 1 Bulan Notice',
    email: 'rian.pratama@email.com',
    phone: '+62 812-3456-7890',
    location: 'Jakarta, Indonesia',
    linkedin: 'linkedin.com/in/rianpratama',
    website: 'rianpratama.dev',
    github: 'github.com/rianpratama',
    qrCodeUrl: 'https://linkedin.com/in/rianpratama',
    showQrCode: true
  },
  summary:
    'Software Engineer berdedikasi dengan 5+ tahun pengalaman terbukti dalam merancang, mengembangkan, dan mendepolikan aplikasi web berskala enterprise. Menguasai ekosistem React, Next.js, Node.js, TypeScript, PostgreSQL, serta infrastruktur Docker & CI/CD. Memiliki rekam jejak sukses memimpin tim lintas fungsi yang meningkatkan performa aplikasi hingga 40% dan mempertahankan uptime sistem 99.9%.',
  experiences: [
    {
      id: 'exp-1',
      role: 'Lead Full Stack Engineer',
      company: 'TechSolusi Global (Jakarta)',
      location: 'Jakarta, Indonesia',
      startDate: 'Agu 2021',
      endDate: 'Present',
      current: true,
      bulletPoints: [
        'Memimpin 6 software engineer dalam mengembangkan platform dashboard analitik berbasis React, TypeScript, dan Tailwind CSS yang digunakan oleh 45.000+ pengguna aktif bulanan.',
        'Mengarsitekturkan integrasi RESTful APIs dan OAuth 2.0 multi-tenant authentication dengan standar keamanan PCI-DSS.',
        'Mengoptimalkan query database PostgreSQL dan implementasi Redis Caching, mengurangi latency respons API hingga 35%.',
        'Berkolaborasi bersama tim Product Management untuk meningkatkan konversi checkout funnel sebesar 28% dalam 6 bulan.'
      ]
    },
    {
      id: 'exp-2',
      role: 'Senior Frontend Engineer',
      company: 'Digital Kreasi Studio',
      location: 'Bandung, Indonesia',
      startDate: 'Jul 2019',
      endDate: 'Jul 2021',
      current: false,
      bulletPoints: [
        'Membangun 20+ aplikasi web responsif untuk klien e-commerce skala menengah menggunakan React, Redux Toolkit, dan Next.js.',
        'Meningkatkan skor Google Core Web Vitals (LCP & CLS) dari 62 menjadi 96 melalui optimasi gambar WebP dan code-splitting.',
        'Mementor 4 junior developer dalam penerapan best practices TypeScript, Clean Code, dan unit testing dengan Jest.'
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
      category: 'Frontend & UI Frameworks',
      items: ['React.js', 'Next.js (App Router)', 'TypeScript', 'Tailwind CSS', 'Redux Toolkit', 'HTML5/CSS3']
    },
    {
      id: 'skill-2',
      category: 'Backend & Cloud Database',
      items: ['Node.js', 'Express.js', 'PostgreSQL', 'Prisma ORM', 'Redis Caching', 'REST APIs & GraphQL']
    },
    {
      id: 'skill-3',
      category: 'DevOps & Development Tools',
      items: ['Docker', 'Git & GitHub Actions', 'CI/CD Pipelines', 'AWS (EC2/S3)', 'Jest & Cypress', 'Linux Shell']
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
        'Mengembangkan platform SaaS pengiriman invoice otomatis yang digunakan oleh 250+ UMKM di Indonesia.',
        'Mengimplementasikan integrasi Midtrans dan Stripe webhook dengan penanganan idempotency key yang aman.',
        'Merancang dashboard real-time financial reporting dengan grafik interaktif Recharts.'
      ]
    }
  ],
  certifications: [
    {
      id: 'cert-1',
      name: 'AWS Certified Solutions Architect – Associate',
      issuer: 'Amazon Web Services',
      issueDate: 'Nov 2023',
      url: 'aws.amazon.com/verify'
    },
    {
      id: 'cert-2',
      name: 'Meta Front-End Developer Professional Certificate',
      issuer: 'Coursera / Meta',
      issueDate: 'Mar 2022'
    }
  ],
  coverLetter: {
    recipientName: 'Bapak / Ibu HRD Manager',
    recipientTitle: 'Head of Talent Acquisition',
    companyName: 'PT Teknologi Unggul Indonesia',
    companyAddress: 'Gedung Menara Mulia Lt. 15, Jl. Jend. Gatot Subroto, Jakarta',
    date: '31 Agustus 2026',
    subject: 'Lamaran Pekerjaan - Lead Full Stack Engineer',
    opening: 'Dengan hormat,',
    bodyParagraph1: 'Melalui surat ini, saya bermaksud untuk mengajukan diri guna mengisi posisi Lead Full Stack Engineer di PT Teknologi Unggul Indonesia sebagaimana dipublikasikan pada portal karir perusahaan. Memiliki latar belakang pendidikan Sarjana Komputer dari ITB serta pengalaman lebih dari 5 tahun dalam mengembangkan aplikasi web berskala besar, saya yakin dapat memberikan kontribusi langsung bagi inovasi produk perusahaan.',
    bodyParagraph2: 'Pada peran saya sebelumnya sebagai Lead Full Stack Engineer di TechSolusi Global, saya memimpin tim yang berhasil meluncurkan platform analitik SaaS dengan 45.000+ pengguna aktif bulanan dan mempercepat respons API hingga 35%. Keahlian mendalam saya dalam React, Next.js, Node.js, TypeScript, dan arsitektur microservices sangat sejalan dengan kualifikasi yang perusahaan Anda butuhkan.',
    closing: 'Besar harapan saya untuk diberikan kesempatan berkunjung dan berdiskusi lebih lanjut mengenai pengalaman dan kualifikasi yang saya miliki dalam sesi wawancara. Atas perhatian dan kesempatan yang diberikan, saya ucapkan terima kasih.\n\nHormat saya,\nRian Pratama, S.Kom.'
  }
};

export const SAMPLE_CV_DATA_EN: CVData = {
  personalInfo: {
    fullName: 'Ryan Pratama, B.S.',
    jobTitle: 'Lead Full Stack Web Engineer',
    headline: '5+ Years Experience Building Enterprise SaaS & Microservice Systems',
    noticePeriod: 'Available Immediately / 30 Days Notice',
    email: 'ryan.pratama@email.com',
    phone: '+1 (555) 234-5678',
    location: 'San Francisco, CA',
    linkedin: 'linkedin.com/in/ryanpratama',
    website: 'ryanpratama.dev',
    github: 'github.com/ryanpratama',
    qrCodeUrl: 'https://linkedin.com/in/ryanpratama',
    showQrCode: true
  },
  summary:
    'Dedicated Software Engineer with 5+ years of proven expertise in designing, building, and deploying enterprise-grade web applications. Proficient in React, Next.js, Node.js, TypeScript, PostgreSQL, and Docker CI/CD infrastructure. Track record of leading cross-functional teams that improved web performance by 40% while maintaining 99.9% system uptime.',
  experiences: [
    {
      id: 'exp-1',
      role: 'Lead Full Stack Engineer',
      company: 'TechSolusi Global (San Francisco)',
      location: 'San Francisco, CA',
      startDate: 'Aug 2021',
      endDate: 'Present',
      current: true,
      bulletPoints: [
        'Spearheaded a team of 6 engineers building an interactive analytics dashboard with React, TypeScript, and Tailwind CSS serving 45,000+ monthly active users.',
        'Architected RESTful APIs and OAuth 2.0 multi-tenant authentication conforming to PCI-DSS security compliance.',
        'Optimized PostgreSQL queries and implemented Redis caching, reducing API response latency by 35%.',
        'Collaborated with Product Management to increase checkout funnel conversion rates by 28% within 6 months.'
      ]
    },
    {
      id: 'exp-2',
      role: 'Senior Frontend Engineer',
      company: 'Digital Studio Inc.',
      location: 'San Jose, CA',
      startDate: 'Jul 2019',
      endDate: 'Jul 2021',
      current: false,
      bulletPoints: [
        'Built 20+ responsive web applications for mid-size e-commerce clients utilizing React, Redux Toolkit, and Next.js.',
        'Increased Google Core Web Vitals scores (LCP & CLS) from 62 to 96 via WebP image optimization and code-splitting.',
        'Mentored 4 junior developers on TypeScript best practices, Clean Code principles, and automated testing with Jest.'
      ]
    }
  ],
  education: [
    {
      id: 'edu-1',
      degree: 'Bachelor of Science (B.S.) in Computer Science',
      school: 'Stanford University',
      location: 'Stanford, CA',
      startDate: 'Aug 2015',
      endDate: 'Jul 2019',
      current: false,
      gpa: '3.82 / 4.00',
      highlights: [
        'Graduated with Honors (Cum Laude)',
        'Head of Computer Science Research Student Society (2018 - 2019)',
        '1st Place National Hackathon HackJakarta 2018'
      ]
    }
  ],
  skills: [
    {
      id: 'skill-1',
      category: 'Frontend & UI Frameworks',
      items: ['React.js', 'Next.js (App Router)', 'TypeScript', 'Tailwind CSS', 'Redux Toolkit', 'HTML5/CSS3']
    },
    {
      id: 'skill-2',
      category: 'Backend & Cloud Database',
      items: ['Node.js', 'Express.js', 'PostgreSQL', 'Prisma ORM', 'Redis Caching', 'REST APIs & GraphQL']
    },
    {
      id: 'skill-3',
      category: 'DevOps & Tooling',
      items: ['Docker', 'Git & GitHub Actions', 'CI/CD Pipelines', 'AWS (EC2/S3)', 'Jest & Cypress', 'Linux Shell']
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
        'Engineered an automated invoicing SaaS platform utilized by 250+ small and medium businesses.',
        'Implemented Stripe and Midtrans payment webhooks with robust idempotency key handling.',
        'Designed real-time financial reporting dashboards with interactive Recharts graphics.'
      ]
    }
  ],
  certifications: [
    {
      id: 'cert-1',
      name: 'AWS Certified Solutions Architect – Associate',
      issuer: 'Amazon Web Services',
      issueDate: 'Nov 2023',
      url: 'aws.amazon.com/verify'
    },
    {
      id: 'cert-2',
      name: 'Meta Front-End Developer Professional Certificate',
      issuer: 'Coursera / Meta',
      issueDate: 'Mar 2022'
    }
  ],
  coverLetter: {
    recipientName: 'Hiring Manager',
    recipientTitle: 'Head of Talent Acquisition',
    companyName: 'Acme Tech Solutions Inc.',
    companyAddress: '100 Market Street, Suite 500, San Francisco, CA',
    date: 'August 31, 2026',
    subject: 'Application for Lead Full Stack Engineer',
    opening: 'Dear Hiring Manager,',
    bodyParagraph1: 'I am writing to express my strong interest in the Lead Full Stack Engineer position at Acme Tech Solutions Inc., as advertised on your career portal. With a Bachelor of Science in Computer Science from Stanford University and over 5 years of experience building scalable enterprise web applications, I am confident in my ability to make an immediate impact on your engineering team.',
    bodyParagraph2: 'In my previous role as Lead Full Stack Engineer at TechSolusi Global, I spearheaded an engineering team of 6 to launch an analytics SaaS platform serving 45,000+ monthly active users, while optimizing API response latency by 35%. My deep technical expertise in React, Next.js, Node.js, TypeScript, and microservice architecture directly aligns with the qualifications you are seeking.',
    closing: 'Thank you for your time and consideration. I welcome the opportunity to discuss how my technical background and leadership experience can contribute to Acme Tech Solutions Inc. in an interview.\n\nSincerely,\nRyan Pratama, B.S.'
  }
};

export const EMPTY_CV_DATA: CVData = {
  personalInfo: {
    fullName: '',
    jobTitle: '',
    headline: '',
    noticePeriod: '',
    email: '',
    phone: '',
    location: '',
    linkedin: '',
    website: '',
    github: '',
    qrCodeUrl: '',
    showQrCode: false
  },
  summary: '',
  experiences: [],
  education: [],
  skills: [],
  projects: [],
  certifications: [],
  coverLetter: {
    recipientName: '',
    recipientTitle: '',
    companyName: '',
    companyAddress: '',
    date: '',
    subject: '',
    opening: '',
    bodyParagraph1: '',
    bodyParagraph2: '',
    closing: ''
  }
};
