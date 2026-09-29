export interface TeamMember {
  name: string;
  role: string;
  bio?: string;
  avatar: string;
  services: string[];
  socials: {
    twitter?: string;
    linkedin?: string;
    github?: string;
  };
}

export interface CareerOpening {
  id: string;
  title: string;
  department: 'Design' | 'Engineering' | 'AI' | 'Growth';
  location: string;
  type: 'Full-time' | 'Contract';
  summary: string;
}

export const teamData: TeamMember[] = [
  {
    name: 'Deepak Singh Patel',
    role: 'FOUNDER',
    avatar: '',
    services: [
      'Website Development (Next.js)',
      'Mobile App Development',
      'Full-Stack & Cloud Architecture',
      'Performance Optimization'
    ],
    socials: { twitter: '#', linkedin: '#', github: '#' }
  },
  {
    name: 'Pawan Kumar',
    role: 'FOUNDER',
    avatar: '',
    services: [
      'UI/UX Design & Systems',
      'Branding & Visual Identity',
      'Video Production & Motion',
      'Content Creation & Visuals'
    ],
    socials: { twitter: '#', linkedin: '#', github: '#' }
  },
  {
    name: 'Aman Yadav',
    role: 'FOUNDER',
    avatar: '',
    services: [
      'Practical AI Agents',
      'AI Workflow Automation',
      'Digital Marketing & Campaigns',
      'SEO & Organic Growth'
    ],
    socials: { twitter: '#', linkedin: '#', github: '#' }
  }
];

export const careersData: CareerOpening[] = [
  {
    id: '1',
    title: 'Full-Stack Next.js / TypeScript Engineer',
    department: 'Engineering',
    location: 'India (Remote / Hybrid)',
    type: 'Full-time',
    summary: 'Build clean, high-performance web applications and API integrations with Next.js, React, and TypeScript.'
  },
  {
    id: '2',
    title: 'AI & Automation Engineer (Python / n8n)',
    department: 'AI',
    location: 'India (Remote)',
    type: 'Full-time',
    summary: 'Develop custom workflow automations, RAG search pipelines, and practical LLM integrations for client operations.'
  },
  {
    id: '3',
    title: 'UI/UX & Product Designer',
    department: 'Design',
    location: 'India (Remote / Hybrid)',
    type: 'Full-time',
    summary: 'Create clean, intuitive Figma design systems, mobile app interfaces, and modern visual branding for ambitious companies.'
  }
];
