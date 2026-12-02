export interface SkillGroup {
  name: string;
  intro: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    name: 'AI & Modern Technologies',
    intro: 'Models, assisted execution, and evaluation workflows.',
    items: [
      'AI Tools',
      'AI-Assisted Development',
      'Prompt Engineering',
      'AI Agents',
      'MCP',
      'Workflow Automation',
    ],
  },
  {
    name: 'Software & Integration',
    intro: 'Runtimes, frameworks, and deterministic APIs.',
    items: [
      'Next.js',
      'React',
      'Python',
      'FastAPI',
      'TypeScript',
      'REST APIs',
      'Playwright',
    ],
  },
  {
    name: 'IT & Networking',
    intro: 'Infrastructure, wiring, and diagnostics.',
    items: [
      'Computer Troubleshooting',
      'Computer Hardware',
      'Networking',
      'MikroTik',
      'Fiber Optics',
    ],
  },
  {
    name: 'Office & Productivity',
    intro: 'Structured administration and reporting.',
    items: [
      'Microsoft Word, Excel, PowerPoint',
      'Document Formatting & SOP Documentation',
      'Data Entry & Web Research',
      'Data Management',
      'Administrative Support',
    ],
  },
];
