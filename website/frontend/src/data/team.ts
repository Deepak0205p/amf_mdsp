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
      'Video Production & 3D Motion',
      'Content Creation & Assets'
    ],
    socials: { twitter: '#', linkedin: '#', github: '#' }
  },
  {
    name: 'Aman Yadav',
    role: 'FOUNDER',
    avatar: '',
    services: [
      'Autonomous AI Agents',
      'AI Workflow Automation',
      'Digital Marketing & Campaigns',
      'SEO & Organic Dominance'
    ],
    socials: { twitter: '#', linkedin: '#', github: '#' }
  }
];

export const careersData: CareerOpening[] = [
  {
    id: '1',
    title: 'Senior Creative Technologist (WebGL / GSAP)',
    department: 'Engineering',
    location: 'San Francisco, CA or Remote',
    type: 'Full-time',
    summary: 'Build high-performance 3D WebGL experiences and GSAP scroll-triggered animations for world-class tech brands.'
  },
  {
    id: '2',
    title: 'AI Systems Engineer (LangChain / Python)',
    department: 'AI',
    location: 'Remote (US/EU)',
    type: 'Full-time',
    summary: 'Architect autonomous agent workflows, RAG vector retrieval pipelines, and custom LLM integrations.'
  },
  {
    id: '3',
    title: 'Senior UI/UX Product Designer',
    department: 'Design',
    location: 'London, UK or Remote',
    type: 'Full-time',
    summary: 'Design luxury brand identities, tokenized Figma design systems, and scrollytelling web prototypes.'
  }
];
