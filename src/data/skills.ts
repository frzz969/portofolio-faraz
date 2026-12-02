export interface SkillGroup {
  name: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    name: 'AI & Emerging Technologies',
    items: [
      'AI Tools & Applications',
      'AI-Assisted Development',
      'Prompt Engineering',
      'AI Agents & Orchestration',
      'Model Context Protocol (MCP)',
      'Workflow Automation',
      'AI Workflow Design',
    ],
  },
  {
    name: 'Software & Web Technologies',
    items: [
      'Python',
      'JavaScript',
      'TypeScript',
      'React.js',
      'Next.js',
      'FastAPI',
      'REST API Integration',
      'Git & GitHub',
    ],
  },
  {
    name: 'IT Infrastructure & Networking',
    items: [
      'Computer Hardware & Troubleshooting',
      'Operating Systems',
      'Computer Networking',
      'MikroTik Configuration',
      'Network Administration',
      'Fiber Optic Installation',
      'Network Diagnostics',
    ],
  },
  {
    name: 'Office Administration & Productivity',
    items: [
      'Microsoft Word, Excel & PowerPoint',
      'Document Formatting',
      'Administrative Documentation',
      'SOP Documentation',
      'Data Entry & Data Management',
      'Web Research & Information Gathering',
      'Digital Filing & Archiving',
      'Administrative Support',
    ],
  },
];
