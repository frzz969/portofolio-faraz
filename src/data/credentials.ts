export type CredentialCategory = 'certification' | 'experience' | 'organization';

export interface CredentialItem {
  id: string;
  category: CredentialCategory;
  title: string;
  issuer: string;
  period: string;
  categoryLabel: string;
  image: string;
  imageAlt: string;
  fullImage?: string;
  documentUrl?: string;
  credentialId?: string;
  verificationUrl?: string;
  aspect: 'portrait' | 'landscape';
  summary: string;
}

export const credentials: CredentialItem[] = [
  {
    id: 'mtcna',
    category: 'certification',
    title: 'MTCNA',
    issuer: 'MikroTik',
    period: '2025',
    categoryLabel: 'Certification',
    image: '/certificates/mtcna.jpg',
    fullImage: '/certificates/mtcna.jpg',
    imageAlt: 'MTCNA certificate issued by MikroTik, 2025',
    aspect: 'portrait',
    summary: 'Network associate credential covering RouterOS configuration, routing, firewall, and bandwidth management.',
  },
  {
    id: 'bnsp-junior-jointer',
    category: 'certification',
    title: 'Junior Jointer Kabel Fiber Optik',
    issuer: 'BNSP',
    period: '2026',
    categoryLabel: 'Certification',
    image: '/certificates/bnsp-junior-jointer.jpg',
    fullImage: '/certificates/bnsp-junior-jointer.jpg',
    imageAlt: 'BNSP Junior Jointer Kabel Fiber Optik certificate, 2026',
    aspect: 'portrait',
    summary: 'National competency certification for fiber optic jointing, splicing, and testing work.',
  },
  {
    id: 'practical-office-advance',
    category: 'certification',
    title: 'Practical Office Advance',
    issuer: 'BNSP',
    period: '2026',
    categoryLabel: 'Certification',
    image: '/certificates/practical-office-advance.jpg',
    fullImage: '/certificates/practical-office-advance.jpg',
    documentUrl: '/certificates/practical-office-advance.pdf',
    imageAlt: 'Practical Office Advance training certificate, 2026',
    aspect: 'landscape',
    summary: 'Office competency training covering documents, spreadsheets, presentations, and administrative workflows.',
  },
  {
    id: 'pkl-soerya-global-komputer',
    category: 'experience',
    title: 'Internship',
    issuer: 'Soerya Global Komputer',
    period: '4 months · 2025',
    categoryLabel: 'Professional Experience',
    image: '/certificates/pkl-soerya-global-komputer.jpg',
    fullImage: '/certificates/pkl-soerya-global-komputer.jpg',
    imageAlt: 'Internship documentation from Soerya Global Komputer',
    aspect: 'landscape',
    summary: 'Hands-on IT support internship covering device repair, OS setup, troubleshooting, and user support.',
  },
  {
    id: 'pmr',
    category: 'organization',
    title: 'Indonesian Red Cross Youth (PMR)',
    issuer: 'Palang Merah Remaja, Wira Level',
    period: '2023-2025',
    categoryLabel: 'Organizational Experience',
    image: '/certificates/pmr.jpg',
    fullImage: '/certificates/pmr.jpg',
    imageAlt: 'Indonesian Red Cross Youth (PMR) Wira level documentation, 2023 to 2025',
    aspect: 'landscape',
    summary: 'Supported social activities, basic training sessions, logistics, and member coordination in the Wira (senior high school) level.',
  },
  {
    id: 'dewan-ambalan',
    category: 'organization',
    title: 'Rover Scout Council (Dewan Ambalan)',
    issuer: 'Gerakan Pramuka, Indonesian Scout Movement',
    period: '2023-2025',
    categoryLabel: 'Organizational Experience',
    image: '/certificates/dewan-ambalan.jpg',
    fullImage: '/certificates/dewan-ambalan.jpg',
    imageAlt: 'Rover Scout Council (Dewan Ambalan) documentation, 2023 to 2025',
    aspect: 'landscape',
    summary: 'Assisted with activity planning, member administration, and logistics for the Rover Scout unit council.',
  },
];

export const credentialFilters = [
  { id: 'all', label: 'All', count: 6 },
  { id: 'certification', label: 'Certifications', count: 3 },
  { id: 'experience', label: 'Experience', count: 1 },
  { id: 'organization', label: 'Organizations', count: 2 },
] as const;
