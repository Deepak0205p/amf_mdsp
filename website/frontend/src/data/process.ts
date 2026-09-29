export interface ProcessStep {
  number: string;
  phase: string;
  title: string;
  summary: string;
  description: string;
  deliverables: string[];
  duration: string;
  keyActivities: string[];
  deepDiveDetails: {
    heading: string;
    body: string;
    toolsUsed: string[];
  };
}

export const processData: ProcessStep[] = [
  {
    number: '01',
    duration: '1-2 Weeks',
    phase: 'DISCOVER',
    title: 'Understand Your Business & Goals',
    summary: 'A direct deep-dive into your business model, target audience, technical needs, and key milestones.',
    description: 'Before writing a single line of code or designing any screen, we sit down with you to understand your real business goals. We look at your competitors, analyze what your customers actually care about, and define clear deliverables and timelines.',
    deliverables: [
      'Project Scope & Technical Roadmap',
      'User Personas & Customer Journey Maps',
      'System Architecture Blueprint',
      'Clear Timelines & Milestones'
    ],
    keyActivities: [
      'Direct discussions with key decision-makers',
      'Competitor audit and positioning review',
      'Analytics and conversion bottleneck analysis',
      'Tech stack selection and feasibility check'
    ],
    deepDiveDetails: {
      heading: 'Starting With Total Clarity',
      body: 'No guesswork. We ask the right questions about your business, what your customers look for, and what technical scale you need so everyone is 100% aligned from day one.',
      toolsUsed: ['Notion', 'Miro', 'Google Analytics 4', 'Figma']
    }
  },
  {
    number: '02',
    duration: '1-2 Weeks',
    phase: 'STRATEGIZE',
    title: 'Plan The Architecture & User Flow',
    summary: 'Organizing site structure, wireframes, messaging hierarchy, and technical architecture.',
    description: 'We turn initial discussions into a clear action plan. We map out simple, logical user journeys, build wireframes to review layouts, and choose the most reliable, cost-effective tech stack for your project.',
    deliverables: [
      'Information Architecture & Sitemap',
      'Wireframes & User Flow Diagrams',
      'Design Moodboard & Visual Direction',
      'Content Structure & Copy Guidelines'
    ],
    keyActivities: [
      'Page structure and navigation planning',
      'Low-fidelity wireframing and reviews',
      'Design direction alignment',
      'API and database architecture planning'
    ],
    deepDiveDetails: {
      heading: 'Structure First, Visuals Second',
      body: 'A great product needs an intuitive flow. We ensure your visitors can find what they need in seconds, understand your value immediately, and take action without friction.',
      toolsUsed: ['Figma', 'Whimsical', 'Loom']
    }
  },
  {
    number: '03',
    duration: '2-3 Weeks',
    phase: 'DESIGN',
    title: 'Design Clean, Modern UI & UX',
    summary: 'High-fidelity screens, cohesive component design systems, and thoughtful interactive prototypes.',
    description: 'Our design team creates sleek, polished interfaces tailored to your brand. We design complete component systems in Figma, preview real interactions with prototypes, and ensure flawless usability on both mobile and desktop screens.',
    deliverables: [
      'High-Fidelity Figma Screens (Mobile & Desktop)',
      'Design System with Colors, Fonts & Components',
      'Interactive Prototypes for Review',
      'Ready-to-Code Developer Specifications'
    ],
    keyActivities: [
      'Modern UI layout and visual styling',
      'Mobile-first responsive design adaptation',
      'Micro-interactions and subtle animations',
      'Client feedback and design iterations'
    ],
    deepDiveDetails: {
      heading: 'Clean, Purposeful Aesthetics',
      body: 'We stay away from cluttered, over-the-top designs. Every layout, color choice, and button is created to build trust with your visitors and make your product effortless to use.',
      toolsUsed: ['Figma', 'Adobe Illustrator', 'Rive']
    }
  },
  {
    number: '04',
    duration: '3-5 Weeks',
    phase: 'BUILD',
    title: 'Clean Engineering & Integration',
    summary: 'Production-ready Next.js code, responsive design, fast page load speeds, and robust backend integrations.',
    description: 'Our development team brings designs to life with clean, modular code. We build with modern TypeScript, optimize for high Google PageSpeed scores, integrate custom APIs and databases, and conduct thorough multi-device testing.',
    deliverables: [
      'Clean, Well-Documented Codebase (Next.js / React)',
      'CMS or Database Integrations (PostgreSQL / Sanity / Supabase)',
      'Fast Load Times (Sub-second page speeds)',
      'Cross-Browser & Cross-Device Compatibility'
    ],
    keyActivities: [
      'Type-safe frontend development',
      'API, database, and auth integrations',
      'Responsive testing across phones, tablets, and laptops',
      'Performance, security, and accessibility checks'
    ],
    deepDiveDetails: {
      heading: 'Built To Scale Without Headaches',
      body: 'We write clean, readable code that any good engineer can easily maintain. No messy shortcuts, no heavy bloated libraries—just solid, reliable software built to last.',
      toolsUsed: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Vercel']
    }
  },
  {
    number: '05',
    duration: 'Ongoing',
    phase: 'LAUNCH & GROW',
    title: 'Smooth Launch & Continuous Support',
    summary: 'Domain cutover, SEO setup, analytics tracking, and dependable ongoing support.',
    description: 'We manage your production launch from start to finish—configuring DNS, SSL certificates, search engine verification, and analytics. After launch, we stay by your side for updates, new features, and performance tuning.',
    deliverables: [
      'Flawless Live Production Deployment',
      'Google Search Console & Analytics Integration',
      'Handover Documentation & Complete Code Ownership',
      'Ongoing Technical Support & Maintenance'
    ],
    keyActivities: [
      'Live domain, DNS, and SSL deployment',
      'Analytics and event tracking setup',
      'Pre-launch and post-launch verification check',
      'Ongoing feature rollouts and optimization'
    ],
    deepDiveDetails: {
      heading: 'Partners For The Long Run',
      body: 'We don’t disappear after launch. We provide full code ownership, help train your team on managing content, and remain available whenever you want to add new capabilities or scale up.',
      toolsUsed: ['Vercel', 'AWS', 'Cloudflare', 'Google Search Console', 'GA4']
    }
  }
];
