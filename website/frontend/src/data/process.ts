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
    title: 'Understand your business & goals',
    summary: 'Deep-dive alignment on your vision, technical specs, competitive positioning, and target metrics.',
    description: 'Before writing a single line of code or designing a screen, we immerse ourselves in your domain. We conduct stakeholder interviews, audit competitor ecosystems, analyze analytics data, and define explicit KPI success benchmarks.',
    deliverables: [
      'Strategic Discovery Brief',
      'User Personas & Journey Maps',
      'Technical Architecture Blueprint',
      'Project Scope & Timeline Roadmap'
    ],
    keyActivities: [
      'Executive alignment sessions',
      'Competitor audit & market positioning',
      'Analytics & funnel bottleneck analysis',
      'Technical stack evaluation'
    ],
    deepDiveDetails: {
      heading: 'Laying the Unshakable Foundation',
      body: 'Our discovery phase eliminates assumptions. We ask hard questions about unit economics, conversion bottlenecks, target customer psychology, and scalability expectations to craft a precise blueprint.',
      toolsUsed: ['Miro', 'Notion', 'Google Analytics 4', 'Hotjar', 'Figma']
    }
  },
  {
    number: '02',
    duration: '1-2 Weeks',
    phase: 'STRATEGIZE',
    title: 'Plan the right approach',
    summary: 'Crafting the narrative spine, visual direction, technical stack selection, and feature roadmap.',
    description: 'We translate raw discovery insights into an actionable strategy. We establish the narrative arc for scrollytelling, map out wireframe page hierarchies, design content systems, and select the optimal frontend technology stack.',
    deliverables: [
      'Information Architecture (IA)',
      'Wireframes & UX Flowcharts',
      'Moodboards & Motion Concepts',
      'Content Spine & Copywriting Framework'
    ],
    keyActivities: [
      'Page hierarchy mapping',
      'Low-fidelity wireframing',
      'Creative direction & moodboarding',
      'API & backend integration schema'
    ],
    deepDiveDetails: {
      heading: 'Architecting Motion and Narrative',
      body: 'Great scrollytelling requires careful pacing. In this phase, we map every scroll tick to a specific visual trigger, ensuring smooth storytelling that guides users down the conversion funnel naturally.',
      toolsUsed: ['Figma Wireframing', 'Whimsical', 'Loom']
    }
  },
  {
    number: '03',
    duration: '2-3 Weeks',
    phase: 'DESIGN',
    title: 'Create intuitive experiences',
    summary: 'High-fidelity UI screens, interactive 3D elements, tokenized design systems, and micro-animations.',
    description: 'Our design team crafts pixel-perfect, high-end interfaces that command attention. We build full component libraries in Figma, prototype interactive transitions, render 3D visuals, and establish responsive dark/light theme systems.',
    deliverables: [
      'High-Fidelity Figma UI Prototypes',
      'Tokenized Design System & UI Kit',
      'Custom 3D Assets & Micro-animations',
      'Interactive Handoff Specifications'
    ],
    keyActivities: [
      'High-fidelity UI layout design',
      'Figma token & component architecture',
      '3D modeling & shader rendering',
      'Interactive prototype validation'
    ],
    deepDiveDetails: {
      heading: 'Crafting Visual Excellence',
      body: 'We ban generic defaults. Every typography pair, shadow token, glow gradient, and button hover reaction is engineered to give your brand a ultra-premium visual edge.',
      toolsUsed: ['Figma', 'Blender', 'Cinema 4D', 'Rive', 'Adobe Illustrator']
    }
  },
  {
    number: '04',
    duration: '3-5 Weeks',
    phase: 'BUILD',
    title: 'Develop with precision',
    summary: 'Clean Next.js & React code, GSAP ScrollTrigger scrollytelling, Lenis smooth scroll, and API integrations.',
    description: 'Our engineering team turns approved designs into production code. We write modular, strongly typed TypeScript, implement GSAP and Framer Motion scrollytelling sequences, optimize for Core Web Vitals, and build custom API endpoints.',
    deliverables: [
      'Production-Ready Next.js Codebase',
      'GSAP / Lenis Motion Engine Integrations',
      'Headless CMS or Database Connections',
      '100/100 Core Web Vitals Performance'
    ],
    keyActivities: [
      'Component-driven TypeScript coding',
      'GSAP ScrollTrigger scrubbing setup',
      'Responsive & dark mode engineering',
      'Core Web Vitals & accessibility audits'
    ],
    deepDiveDetails: {
      heading: 'Hardware-Accelerated Engineering',
      body: 'We optimize scroll handlers with Lenis and GSAP ticker sync so complex WebGL particle effects and pinned scroll timelines maintain a fluid 60fps across all screens.',
      toolsUsed: ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'GSAP', 'Framer Motion', 'Lenis', 'Vercel']
    }
  },
  {
    number: '05',
    duration: 'Ongoing',
    phase: 'LAUNCH & GROW',
    title: 'Launch, optimize & scale',
    summary: 'Deployment to edge CDNs, SEO indexation, CRO analytics monitoring, and continuous scaling.',
    description: 'We orchestrate smooth domain cutovers to Vercel/AWS global CDNs, verify SEO search engine indexing, hook up real-time analytics monitoring, and partner with you for ongoing conversion rate optimizations.',
    deliverables: [
      'Global Edge CDN Production Launch',
      'Google Search Console & GA4 Setup',
      'Post-Launch Performance Audit Report',
      'Ongoing Growth & Optimization Retainer'
    ],
    keyActivities: [
      'DNS & SSL domain cutover',
      'GA4 event tracking verification',
      'Post-launch stress testing',
      'Iterative CRO A/B testing'
    ],
    deepDiveDetails: {
      heading: 'Compounding Growth After Day One',
      body: 'Launch is just the beginning. We continuously audit user session recordings, heatmaps, and conversion funnels to deploy monthly iterative updates that scale your revenue.',
      toolsUsed: ['Vercel Enterprise', 'Cloudflare', 'Ahrefs', 'Mixpanel', 'GA4']
    }
  }
];
