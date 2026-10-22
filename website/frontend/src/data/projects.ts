export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  tech: string[];
  year: string;
}

export const projectsData: ProjectItem[] = [
  {
    id: 'apexflow',
    title: 'ApexFlow Cloud Platform',
    category: 'Full-Stack Web App',
    description: 'High-throughput enterprise SaaS platform engineered with Next.js, Go backend microservices, and sub-second real-time dashboards.',
    tech: ['Next.js 14', 'TypeScript', 'Tailwind', 'Go', 'PostgreSQL'],
    year: '2026',
  },
  {
    id: 'kuro-ai',
    title: 'Kuro Autonomous AI Agents',
    category: 'AI Automation & Agents',
    description: 'Practical background AI worker pipeline connecting multi-channel customer inquiries directly to internal databases with automated reasoning.',
    tech: ['Python', 'LangChain', 'FastAPI', 'Redis', 'OpenAI'],
    year: '2026',
  },
  {
    id: 'veloce-mobile',
    title: 'Veloce Global Fintech App',
    category: 'Mobile Application',
    description: 'Universal cross-platform financial management app featuring offline sync, biometric security, and ultra-smooth 60fps gesture animations.',
    tech: ['React Native', 'Expo', 'Node.js', 'Biometrics', 'Zustand'],
    year: '2026',
  },
  {
    id: 'luxe-commerce',
    title: 'Luxe Craft Headless Storefront',
    category: 'Headless E-Commerce',
    description: 'Boutique direct-to-consumer store with instant server-rendered catalog filtering, dynamic currency switching, and sub-500ms checkout flow.',
    tech: ['Next.js', 'Shopify Storefront API', 'Stripe', 'Edge Caching'],
    year: '2026',
  },
];
