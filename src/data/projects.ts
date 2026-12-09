export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  summary: string;
  focus: string[];
  tags: string[];
  status: string;
  visualPlaceholder: string;
  liveUrl?: string;
  liveLabel?: string;
  caseStudyHref?: string;
}

export const projects: Project[] = [
  {
    id: 'dextra',
    title: 'DEXTRA',
    subtitle: 'Governed Enterprise AI Workforce & Operations Platform',
    description:
      'An interactive prototype for exploring AI-assisted operations: specialized AI workers, human-defined authority, and accountable execution. It experiments with multi-agent orchestration, MCP integration, approval-based execution, deterministic policy validation, and audit trails — not a production enterprise system.',
    summary:
      'A prototype for governed AI-assisted operations with human approval, deterministic policy validation, and audit trails.',
    focus: [
      'AI Agents',
      'Next.js',
      'React',
      'Python',
      'FastAPI',
      'MCP',
      'System Integration',
    ],
    tags: ['AI Agents', 'Next.js', 'Python', 'FastAPI', 'MCP'],
    status: 'BUILT',
    liveUrl: 'https://dextra-office-agent.vercel.app',
    liveLabel: 'Live demo (prototype / demo interaktif) ↗',
    caseStudyHref: `${import.meta.env.BASE_URL}/case-study/dextra`,
    visualPlaceholder:
      'Ilustrasi arsitektur lokal, bukan screenshot produk asli.',
  },
  {
    id: 'ai-detector-mahasiswa',
    title: 'AI Detector Mahasiswa',
    subtitle: 'Indonesian Academic Writing Analyzer',
    description:
      'A live demo for exploring Indonesian academic writing with NLP. It reads pasted or uploaded txt, md, pdf, and docx files, surfaces 10 language patterns, and can run an optional local model around 130MB. It shows a score with highlighted text and a PDF report, in Indonesian and English. The score is an uncertain indicator — not proof of AI use or academic misconduct. The FAQ also states that no detector is 100% accurate, that this is not a replacement for Turnitin, and that text stays private in the browser.',
    summary:
      'A browser-based demo that analyzes Indonesian academic writing and shows an uncertain score with highlighted text and a PDF report.',
    focus: [
      'NLP',
      'Indonesian Language Analysis',
      'AI Evaluation',
      'Text Classification',
      'Writing Quality',
    ],
    tags: ['NLP', 'Indonesian Language Analysis', 'AI Evaluation', 'Text Classification', 'Writing Quality'],
    status: 'LIVE DEMO',
    liveUrl: 'https://ai-detector-mahasiswa.vercel.app',
    liveLabel: 'Live demo ↗',
    caseStudyHref: `${import.meta.env.BASE_URL}/case-study/ai-detector`,
    visualPlaceholder:
      'Ilustrasi antarmuka lokal, bukan tangkapan layar produk pihak ketiga.',
  },
  {
    id: 'pmr-wira-skansa',
    title: 'PMR Wira Skansa',
    subtitle: 'Astro Public Site & Browser-Only Admin',
    description:
      'Public Astro site and private admin dashboard for PMR Wira Skansa at SMK Negeri 1 Sukoharjo, deployed on GitHub Pages. The public side covers recruitment info, participant result lookup, announcements, and contact. The admin side runs entirely in the browser: edit content, manage participants, import and export config as JSON, schedule announcements, behind a PIN gate with an audit history.',
    summary:
      'Astro public site plus browser-only admin for a school extracurricular: recruitment info, result lookup, announcements, JSON config import/export, PIN gate, audit history.',
    focus: [
      'Astro',
      'TypeScript',
      'Responsive Layout',
      'Design System',
      'Accessibility',
      'Information Architecture',
    ],
    tags: ['Astro', 'TypeScript', 'Responsive', 'Design System', 'Accessibility'],
    status: 'LIVE',
    liveUrl: 'https://frzz969.github.io/pmr-wira-skansa/',
    liveLabel: 'Live site ↗',
    caseStudyHref: `${import.meta.env.BASE_URL}/case-study/pmr-wira-skansa`,
    visualPlaceholder:
      'Screenshot halaman publik PMR Wira Skansa.',
  },
  {
    id: 'faraz-flow-hub',
    title: 'Faraz Flow Hub',
    subtitle: 'Courier & Express Delivery Management System',
    description:
      'Operations platform for courier and express delivery: customer orders become shipments, move through hubs and sorting, go out for dispatch and delivery, and close with proof of delivery and COD handling. The frontend talks to a live Express API backed by MySQL, with role-based dashboards for admins, hub staff, drivers, and finance.',
    summary:
      'Courier and express operations platform covering orders, shipments, hub processing, dispatch, delivery with POD, and COD, served by a live API.',
    focus: [
      'React & TanStack Start',
      'Express & TypeScript',
      'MySQL',
      'Role-Based Access',
      'Shipment Tracking',
      'Delivery & COD',
    ],
    tags: ['React', 'TanStack Start', 'Express', 'MySQL', 'Dashboard UI'],
    status: 'BUILT',
    caseStudyHref: `${import.meta.env.BASE_URL}/case-study/faraz-flow-hub`,
    visualPlaceholder: 'Screenshot dashboard Faraz Flow Hub dari aplikasi lokal.',
  },
  {
    id: 'ai-technical-experiments',
    title: 'AI & Technical Experiments',
    subtitle: 'Independent Learning & Exploration',
    description:
      'A collection of technical experiments involving AI tools, agentic workflows, API integration, MCP, and AI-assisted software development. This section documents ongoing learning, prototypes, technical explorations, and practical experiments.',
    summary:
      'Ongoing notes and prototypes from independent exploration of AI tools, agentic workflows, APIs, and MCP.',
    focus: [
      'AI Tools',
      'Agentic Workflows',
      'API Integration',
      'MCP',
      'AI-Assisted Development',
    ],
    tags: ['AI Tools', 'Agentic Workflows', 'API Integration', 'MCP', 'AI-Assisted Development'],
    status: 'ONGOING EXPLORATION',
    // R-26/R-38: tidak ada halaman case study untuk catatan yang masih
    // berjalan. Arahkan ke section skills yang berisi alat yang dipakai.
    caseStudyHref: '#skills',
    visualPlaceholder:
      'Dokumentasi eksperimen AI, MCP, API, dan workflow.',
  },
];
