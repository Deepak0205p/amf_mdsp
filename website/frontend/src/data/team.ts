export interface TeamMember {
  name: string;
  role: string;
  bio?: string;
  avatar: string;
  services: string[];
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
    ]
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
    ]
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
    ]
  }
];
