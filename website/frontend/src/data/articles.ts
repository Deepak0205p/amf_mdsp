export type InsightCategory =
  | 'All Articles'
  | 'AI'
  | 'Design'
  | 'Development'
  | 'Marketing'
  | 'Business'
  | 'Industry';

export interface Article {
  slug: string;
  title: string;
  category: InsightCategory;
  publishDate: string;
  readTime: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  thumbnail: string;
  summary: string;
  content: string[];
  tags: string[];
  featured?: boolean;
}

export const articlesData: Article[] = [
  {
    slug: 'future-of-scrollytelling-in-web-design',
    title: 'The Future of Scrollytelling: How Interactive Scroll Sequences Drive 3x Higher Conversion',
    category: 'Design',
    publishDate: 'Aug 10, 2024',
    readTime: '6 min read',
    author: {
      name: 'Julian Thorne',
      role: 'Creative Director',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
    },
    thumbnail: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=1200&auto=format&fit=crop',
    summary: 'Static websites are dying. Learn how GSAP ScrollTrigger, Lenis smooth scrolling, and spatial visual hierarchy convert passive visitors into active buyers.',
    featured: true,
    tags: ['UX Design', 'GSAP', 'Next.js', 'Conversion Rate'],
    content: [
      'In an age of dwindling attention spans, traditional static landing pages struggle to maintain user engagement past the hero section. Scrollytelling turns a website into an interactive narrative journey where every scroll input rewards the user with visually satisfying motion.',
      'By scrubbing animations directly against scroll position rather than triggering automated video loops, users retain complete tactile control over the storytelling pacing. This interactive agency builds subconscious brand trust and elevates perceived product value.',
      'When engineering scrollytelling web apps, performance is paramount. Combining Lenis smooth scrolling with GSAP ScrollTrigger ensures 60fps frame rates while avoiding scroll-jacking pitfalls.',
    ],
  },
  {
    slug: 'building-autonomous-ai-agents-with-nextjs-and-langchain',
    title: 'Building Autonomous AI Agents with Next.js 14, LangChain, and Vector Databases',
    category: 'AI',
    publishDate: 'Jul 28, 2024',
    readTime: '8 min read',
    author: {
      name: 'Sophia Chen',
      role: 'Head of AI Engineering',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200&auto=format&fit=crop',
    },
    thumbnail: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1200&auto=format&fit=crop',
    summary: 'A complete technical architectural breakdown of deploying production-ready AI agents capable of multi-step tool execution and RAG vector search.',
    featured: true,
    tags: ['AI Agents', 'LangChain', 'Python', 'Vector DB'],
    content: [
      'AI chatbots are evolving into goal-driven autonomous agents capable of querying internal enterprise APIs, extracting structured data, and taking automated actions.',
      'In this article, we examine how to structure LangChain agent tool-calling loops with strict TypeScript types, Pinecone vector indexing, and Next.js App Router streaming endpoints.',
    ],
  },
  {
    slug: 'optimizing-core-web-vitals-for-nextjs-app-router',
    title: 'Optimizing Core Web Vitals to 100/100 on Next.js 14 App Router',
    category: 'Development',
    publishDate: 'Jul 15, 2024',
    readTime: '5 min read',
    author: {
      name: 'Marcus Vance',
      role: 'Principal Engineer',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
    },
    thumbnail: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop',
    summary: 'Step-by-step techniques for achieving sub-second Largest Contentful Paint (LCP) and zero Cumulative Layout Shift (CLS) in complex animated React sites.',
    featured: false,
    tags: ['Performance', 'Next.js', 'Core Web Vitals', 'React'],
    content: [
      'Page speed directly correlates with Google search rankings and ad conversion rates. We explore dynamic code splitting, image webp/avif optimizations, font subsetting, and Lenis scroll cleanup.',
    ],
  },
  {
    slug: 'mastering-brand-positioning-for-tech-startups',
    title: 'Mastering Brand Positioning: How Tech Startups Stand Out in Crowded Markets',
    category: 'Marketing',
    publishDate: 'Jun 30, 2024',
    readTime: '7 min read',
    author: {
      name: 'Julian Thorne',
      role: 'Creative Director',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
    },
    thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop',
    summary: 'Why feature lists don’t sell products—and how crafting a powerful category narrative positions your company as the obvious market leader.',
    featured: false,
    tags: ['Branding', 'Strategy', 'Marketing', 'Startup'],
    content: [
      'Copycat products fail because they compete on features instead of perspective. Defining an opinionated brand narrative transforms customer perception from commodity to indispensable partner.',
    ],
  },
  {
    slug: 'the-roi-of-custom-design-systems-in-enterprise',
    title: 'The ROI of Custom Design Systems: Scaling Product Output 3x Faster',
    category: 'Business',
    publishDate: 'Jun 12, 2024',
    readTime: '6 min read',
    author: {
      name: 'Sophia Chen',
      role: 'Head of AI Engineering',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200&auto=format&fit=crop',
    },
    thumbnail: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?q=80&w=1200&auto=format&fit=crop',
    summary: 'How investing in tokenized Figma libraries and React component mirrors eliminates design debt and cuts shipping timelines in half.',
    featured: false,
    tags: ['Design Systems', 'Figma', 'UI/UX', 'Enterprise'],
    content: [
      'Engineering teams waste hundreds of hours recreating buttons, modals, and data tables. Tokenized design systems unify product design and reduce cross-functional friction.',
    ],
  },
  {
    slug: 'ai-automation-playbook-for-modern-creative-agencies',
    title: 'AI Automation Playbook: Streamlining Agency Workflows with n8n and LLMs',
    category: 'Industry',
    publishDate: 'May 24, 2024',
    readTime: '9 min read',
    author: {
      name: 'Marcus Vance',
      role: 'Principal Engineer',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
    },
    thumbnail: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop',
    summary: 'A blueprint for replacing manual client reporting, asset tagging, and proposal generation with automated AI pipelines.',
    featured: false,
    tags: ['AI Automation', 'n8n', 'Agency Growth', 'Productivity'],
    content: [
      'Automating internal operational workflows frees up creative talent to focus on high-leverage design and engineering execution.',
    ],
  },
];
