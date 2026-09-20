export type ProjectCategory =
  | 'Websites'
  | 'Apps'
  | 'AI Solutions'
  | 'Branding'
  | 'Video'
  | 'Content'
  | 'Marketing'
  | 'UI/UX';

export interface CaseStudy {
  slug: string;
  title: string;
  client: string;
  category: ProjectCategory;
  year: string;
  thumbnail: string;
  tagline: string;
  description: string;
  featured: boolean;
  metrics: {
    label: string;
    value: string;
  }[];
  overview: string;
  challenge: string;
  strategy: string;
  solution: string;
  results: string[];
  technologies: string[];
  testimonial?: {
    quote: string;
    author: string;
    role: string;
    company: string;
  };
  gallery: {
    title: string;
    aspectRatio: string;
    colorGrad: string;
    image: string;
  }[];
}

export const projectsData: CaseStudy[] = [
  {
    slug: 'lumina-ai-platform',
    title: 'Lumina AI Copilot Platform',
    client: 'Lumina Technologies',
    category: 'AI Solutions',
    year: '2024',
    thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop',
    tagline: 'Autonomous AI Copilot transforming enterprise document intelligence.',
    description: 'We built Lumina’s flagship web platform and agentic AI search engine, enabling Fortune 500 teams to query complex technical manuals in milliseconds.',
    featured: true,
    metrics: [
      { label: 'Latency Reduction', value: '78%' },
      { label: 'Active Enterprise Users', value: '120K+' },
      { label: 'Series B Funding Raised', value: '$45M' },
    ],
    overview: 'Lumina needed a modern scrollytelling web flagship and an intelligent AI agent copilot to demonstrate their breakthrough document retrieval capabilities to enterprise buyers.',
    challenge: 'Existing document search tools suffered from slow indexing speed, inaccurate retrieval (hallucinations), and clunky UI dashboards that turned off non-technical executives.',
    strategy: 'We designed a high-impact obsidian dark WebGL landing experience with GSAP scroll scrubbing to explain Lumina’s neural indexer, paired with a sleek React UI shell for their SaaS platform.',
    solution: 'Engineered a Next.js 14 WebGL application integrated with LlamaIndex vector retrieval, custom dark/light theme switching, and real-time interactive agent demonstrations.',
    results: [
      'Increased enterprise demo booking conversion rate by 184%',
      'Achieved 99.9% uptime across 120,000 monthly active users',
      'Awarded Site of the Day on Awwwards and FWA of the Month',
    ],
    technologies: ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'GSAP', 'Three.js', 'Python', 'Pinecone', 'LangChain'],
    testimonial: {
      quote: 'Amber Flow delivered beyond our wildest expectations. The scrollytelling experience made our complex AI technology instantly clear to enterprise investors.',
      author: 'Dr. Elena Rostova',
      role: 'Chief Technology Officer',
      company: 'Lumina Technologies',
    },
    gallery: [
      { title: 'Neural Vector Search Dashboard', aspectRatio: 'video', colorGrad: 'from-violet-900/60 via-purple-900/40 to-black', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop' },
      { title: 'Interactive Scrollytelling Architecture', aspectRatio: 'video', colorGrad: 'from-indigo-900/60 via-blue-900/40 to-black', image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1000&auto=format&fit=crop' },
      { title: 'Mobile Analytics Interface', aspectRatio: 'square', colorGrad: 'from-cyan-900/60 via-teal-900/40 to-black', image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=1000&auto=format&fit=crop' },
    ],
  },
  {
    slug: 'apex-hypercar-experience',
    title: 'Apex Hypercar Digital Experience',
    client: 'Apex Motors',
    category: 'Websites',
    year: '2024',
    thumbnail: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200&auto=format&fit=crop',
    tagline: 'Interactive 3D configurator and scrollytelling flagship for all-electric hypercar.',
    description: 'An immersive 3D automotive experience featuring smooth Lenis scrolling, real-time lighting customizations, and 60fps WebGL canvas renders.',
    featured: true,
    metrics: [
      { label: 'Pre-Orders Generated', value: '$85M' },
      { label: 'Avg Time on Site', value: '4m 32s' },
      { label: 'Global Press Features', value: '65+' },
    ],
    overview: 'Apex Motors required a digital showcase for their upcoming electric hypercar that felt like a cinematic film rather than a static vehicle specs page.',
    challenge: 'High-polygon 3D CAD vehicle models can cause web lag and frame drops on mobile devices if not compressed and optimized with extreme care.',
    strategy: 'We implemented progressive 3D texture loading, GSAP ScrollTrigger camera scrubbing, and a seamless visual transition system from macro car details to full chassis explosion renders.',
    solution: 'Built a custom WebGL viewer utilizing Three.js and React Spring, coupled with a high-performance Next.js SSR shell.',
    results: [
      'Sold out initial pre-order allocation within 48 hours of site launch',
      'Over 2.5 million unique site visits in the first week',
      'Recognized by Webby Awards for Best Visual Design',
    ],
    technologies: ['React 18', 'Next.js', 'Three.js / WebGL', 'GSAP ScrollTrigger', 'Lenis Scroll', 'Tailwind CSS'],
    testimonial: {
      quote: 'The 3D configurator created by Amber Flow was pivotal in securing pre-orders globally. It is pure digital art.',
      author: 'Marcus Vance',
      role: 'Head of Global Marketing',
      company: 'Apex Motors',
    },
    gallery: [
      { title: 'Chassis Explosion View', aspectRatio: 'video', colorGrad: 'from-slate-900/60 via-zinc-900/40 to-black', image: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?q=80&w=1000&auto=format&fit=crop' },
      { title: 'Custom Paint Configurator', aspectRatio: 'video', colorGrad: 'from-amber-950/60 via-neutral-900/40 to-black', image: 'https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?q=80&w=1000&auto=format&fit=crop' },
    ],
  },
  {
    slug: 'pulse-fintech-app',
    title: 'Pulse Next-Gen Mobile Banking',
    client: 'Pulse Financial Inc.',
    category: 'Apps',
    year: '2023',
    thumbnail: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?q=80&w=1200&auto=format&fit=crop',
    tagline: 'Neobank app delivering micro-investing and automated wealth portfolios.',
    description: 'Complete mobile app UI/UX redesign and React Native frontend development for a fast-growing neobank serving 500k Gen-Z users.',
    featured: true,
    metrics: [
      { label: 'App Store Rating', value: '4.9★' },
      { label: 'Day-30 Retention', value: '+42%' },
      { label: 'Monthly Volume', value: '$310M' },
    ],
    overview: 'Pulse Financial wanted to break away from sterile traditional banking apps with a vibrant, tactile mobile experience featuring haptic micro-feedback and instant transfer gestures.',
    challenge: 'Integrating complex financial account charts, live stock feeds, and crypto balances without overwhelming mobile screen real estate.',
    strategy: 'We created modular gesture cards, fluid dark mode themes, and streamlined biometric step approvals.',
    solution: 'Developed a cross-platform React Native app with native iOS Swift modules for secure FaceID authentication.',
    results: [
      'App Store rating jumped from 3.8 to 4.9 stars',
      'User onboard time reduced from 9 minutes to under 90 seconds',
    ],
    technologies: ['React Native', 'Expo', 'TypeScript', 'Tailwind Native', 'Node.js', 'PostgreSQL'],
    gallery: [
      { title: 'Home Wealth Dashboard', aspectRatio: 'square', colorGrad: 'from-emerald-950/60 via-teal-950/40 to-black', image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1000&auto=format&fit=crop' },
      { title: 'Instant Card Transfer Flow', aspectRatio: 'square', colorGrad: 'from-green-950/60 via-emerald-900/40 to-black', image: 'https://images.unsplash.com/photo-1642543492481-44e81e3914a7?q=80&w=1000&auto=format&fit=crop' },
    ],
  },
  {
    slug: 'chronos-luxury-watch-rebrand',
    title: 'Chronos Swiss Watchmakers Rebrand',
    client: 'Chronos Geneva',
    category: 'Branding',
    year: '2024',
    thumbnail: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1200&auto=format&fit=crop',
    tagline: 'Reinventing a 120-year-old Swiss horology brand for the digital era.',
    description: 'Brand strategy, visual identity design, custom typography, 3D watch reveal films, and global ecommerce platform.',
    featured: false,
    metrics: [
      { label: 'Direct E-Commerce Sales', value: '+215%' },
      { label: 'Brand Valuation Lift', value: '3.5x' },
    ],
    overview: 'Chronos required a master brand overhaul to honor their traditional mechanical watchmaking heritage while captivating modern collectors.',
    challenge: 'Balancing timeless luxury Swiss craftsmanship aesthetics with modern responsive digital design requirements.',
    strategy: 'We designed a minimalist monochromatic brand identity paired with editorial serifs and gold warm metallic accents.',
    solution: 'Delivered a complete brand guidelines book, custom vector typography set, 4K video renders, and Next.js Shopify storefront.',
    results: [
      'Expanded international distribution across 18 new luxury markets',
    ],
    technologies: ['Figma', 'Adobe Illustrator', 'Cinema 4D', 'Next.js', 'Shopify Storefront API'],
    gallery: [
      { title: 'Brand Guidelines Playbook', aspectRatio: 'video', colorGrad: 'from-neutral-900/60 via-stone-900/40 to-black', image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1000&auto=format&fit=crop' },
    ],
  },
  {
    slug: 'vortex-video-showreel',
    title: 'Vortex Energy Cinematic Launch Film',
    client: 'Vortex Clean Energy',
    category: 'Video',
    year: '2023',
    thumbnail: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?q=80&w=1200&auto=format&fit=crop',
    tagline: '3D animated launch film explaining zero-emission fusion turbines.',
    description: 'A 2-minute photorealistic 3D animated commercial film premiered at the Global Climate Innovation Summit.',
    featured: false,
    metrics: [
      { label: 'Video Views', value: '4.8M+' },
      { label: 'Lead Inquiries', value: '1,400+' },
    ],
    overview: 'Vortex Energy needed to convey their revolutionary plasma fusion technology to global investors in an engaging visual video narrative.',
    challenge: 'Explaining high-level physics concepts without boring the audience or using overly dense jargon.',
    strategy: 'We crafted a dramatic cinematic storyline using 3D particle simulations, spatial sound engineering, and voiceover pacing.',
    solution: 'Rendered full 4K 3D animation using Blender and Octane Engine with DaVinci Resolve color master.',
    results: [
      'Secured key institutional clean energy partner contracts following launch',
    ],
    technologies: ['Blender', 'Octane Render', 'DaVinci Resolve', 'After Effects'],
    gallery: [
      { title: '3D Turbine Particle Sequence', aspectRatio: 'video', colorGrad: 'from-cyan-950/60 via-blue-950/40 to-black', image: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?q=80&w=1000&auto=format&fit=crop' },
    ],
  },
  {
    slug: 'strata-design-system',
    title: 'Strata Cloud Enterprise Design System',
    client: 'Strata Cloud Systems',
    category: 'UI/UX',
    year: '2024',
    thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop',
    tagline: 'Unified multi-product UI/UX design system for DevOps teams.',
    description: 'Comprehensive Figma design tokens, accessible React components, and interaction guidelines for a multi-cloud dashboard.',
    featured: false,
    metrics: [
      { label: 'Dev Shipping Speed', value: '3x Faster' },
      { label: 'Component Reusability', value: '94%' },
    ],
    overview: 'Strata Cloud had 5 disparate developer tools with mismatched UI patterns, causing user confusion and slow product releases.',
    challenge: 'Standardizing 200+ complex data grid, chart, and code editor components across different engineering teams.',
    strategy: 'We engineered a tokenized design system in Figma with auto-layout variables and matched React/Tailwind component mirrors.',
    solution: 'Delivered an interactive Storybook component library with accessibility specs and dark/light mode tokens.',
    results: [
      'Reduced design-to-engineering handoff friction by 70%',
    ],
    technologies: ['Figma', 'Storybook', 'Tailwind CSS', 'React', 'TypeScript'],
    gallery: [
      { title: 'Tokenized Component Matrix', aspectRatio: 'video', colorGrad: 'from-slate-900/60 via-indigo-950/40 to-black', image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=1000&auto=format&fit=crop' },
    ],
  },
];
