export type ServiceCategory = 'BUILD' | 'AI' | 'CREATE';

export interface ServiceDetail {
  slug: string;
  title: string;
  category: ServiceCategory;
  tagline: string;
  summary: string;
  heroGraphicType: '3d-mesh' | 'neural' | 'code' | 'lens' | 'canvas' | 'brand';
  overview: string;
  whatWeOffer: {
    title: string;
    description: string;
  }[];
  processSteps: {
    step: string;
    title: string;
    description: string;
  }[];
  technologies: string[];
  useCases: string[];
  features: string[];
  faqs: {
    question: string;
    answer: string;
  }[];
  statsHighlight: {
    metric: string;
    label: string;
  };
}

export const servicesData: ServiceDetail[] = [
  // --- BUILD ---
  {
    slug: 'website-development',
    title: 'Website Development',
    category: 'BUILD',
    tagline: 'High-performance interactive web apps engineered for speed and conversion.',
    summary: 'Custom Next.js & React websites built with pixel perfection, GSAP scrollytelling, ultra-fast server response, and headless CMS integrations.',
    heroGraphicType: 'code',
    overview: 'Our website development team builds high-converting, scrollytelling web experiences. We leverage Next.js App Router, Tailwind CSS, WebGL/Three.js 3D elements, and modern animation engines to craft digital flagships.',
    whatWeOffer: [
      { title: 'Interactive Scrollytelling', description: 'Immersive scroll-driven storytelling sequences with GSAP ScrollTrigger and Framer Motion.' },
      { title: 'Headless Architecture', description: 'Decoupled web apps using Next.js, Sanity, Strapi, or Shopify Storefront APIs for lightning-fast performance.' },
      { title: 'SEO & Web Vitals Optimization', description: '100/100 Google Lighthouse scores, semantic HTML, automatic structured data, and edge caching.' },
      { title: 'Responsive & Accessible Design', description: 'WCAG AA compliant interfaces tested across all mobile, tablet, and ultra-wide displays.' }
    ],
    processSteps: [
      { step: '01', title: 'Discovery & Architecture', description: 'Mapping technical specifications, system design, and scalable component architecture.' },
      { step: '02', title: 'Interface & Design System', description: 'Crafting modular UI primitives, cohesive design tokens, and interactive motion prototypes.' },
      { step: '03', title: 'Engineered Development', description: 'Writing type-safe TypeScript, minimizing bundle footprint, and engineering fluid animations.' },
      { step: '04', title: 'Testing & Optimization', description: 'Rigorous cross-browser validation, accessibility audits, and sub-second Core Web Vitals tuning.' },
      { step: '05', title: 'Deployment & Edge Scale', description: 'Automated CI/CD pipelines to AWS/Vercel with multi-region CDN edge caching.' }
    ],
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'PostgreSQL', 'Vercel Edge'],
    useCases: ['SaaS Marketing Sites', 'Enterprise Flagship Web Apps', 'Creative Agency Portfolios', 'E-commerce Brand Stores'],
    features: ['Instant Page Transitions', 'Scrollytelling Sequences', 'Dynamic Dark/Light Themes', 'Global CDN Caching'],
    faqs: [
      { question: 'What tech stack do you use for website development?', answer: 'We build primarily with Next.js, TypeScript, Tailwind CSS, Framer Motion, and PostgreSQL.' },
      { question: 'How long does a custom website project take?', answer: 'Typical custom web projects range from 3 to 7 weeks depending on scope, scrollytelling depth, and 3D complexity.' },
      { question: 'Do you optimize for mobile performance?', answer: 'Yes, every project is built mobile-first with responsive breakpoints and adaptive animation fallback modes.' }
    ],
    statsHighlight: { metric: '99.8%', label: 'Average Core Web Vitals Performance Score' }
  },
  {
    slug: 'mobile-app-development',
    title: 'Mobile App Development',
    category: 'BUILD',
    tagline: 'Native iOS & Android mobile applications built for seamless touch performance.',
    summary: 'Cross-platform React Native and native mobile applications with smooth 60fps animations, offline sync, and push notification infrastructure.',
    heroGraphicType: '3d-mesh',
    overview: 'We build fluid, consumer-grade and enterprise mobile applications. From intuitive micro-interactions to complex real-time push architectures and offline data syncing.',
    whatWeOffer: [
      { title: 'Cross-Platform React Native', description: 'Single codebase targeting both iOS and Android with near-native performance and shared UI logic.' },
      { title: 'Native iOS & Android Modules', description: 'Custom Swift and Kotlin modules for hardware access, biometric security, and AR capabilities.' },
      { title: 'Offline First Synchronization', description: 'Local database caching and background sync to ensure uninterrupted offline user experience.' },
      { title: 'Push Notification Pipelines', description: 'Segmented automated notification workflows using Firebase and OneSignal integrations.' }
    ],
    processSteps: [
      { step: '01', title: 'Product Architecture', description: 'Defining mobile user flows, API schemas, and data persistence models.' },
      { step: '02', title: 'UI/UX Design', description: 'Designing Apple Human Interface and Android Material Design components.' },
      { step: '03', title: 'Mobile Engineering', description: 'Building modular components with React Native and custom native modules.' },
      { step: '04', title: 'TestFlight & Beta Testing', description: 'Internal and external beta distribution with crash logging analytics.' },
      { step: '05', title: 'App Store Submission', description: 'Handling full Apple App Store and Google Play Store review & release process.' }
    ],
    technologies: ['React Native', 'Expo', 'TypeScript', 'Swift', 'Kotlin', 'Firebase', 'GraphQL', 'Tailwind Native'],
    useCases: ['Fintech Mobile Wallets', 'Health & Fitness Trackers', 'On-Demand Marketplaces', 'Social Networking Apps'],
    features: ['60fps Gesture Animations', 'Biometric Authentication', 'Push Notifications', 'Real-time WebSocket Sync'],
    faqs: [
      { question: 'Do you submit apps to App Store and Google Play?', answer: 'Yes, we manage the entire publishing pipeline including compliance checks, screenshots, metadata, and app reviews.' },
      { question: 'Can the app run offline?', answer: 'Yes, we architect offline-first storage and automatic background sync queues.' }
    ],
    statsHighlight: { metric: '4.9★', label: 'Average App Store Rating Across Client Apps' }
  },

  // --- AI ---
  {
    slug: 'ai-agents',
    title: 'AI Agents',
    category: 'AI',
    tagline: 'Autonomous AI agents that execute complex workflows and customer operations.',
    summary: 'Custom LLM-powered AI agents equipped with tool-calling capabilities, vector databases, long-term memory, and enterprise API integrations.',
    heroGraphicType: 'neural',
    overview: 'We engineer autonomous AI agents capable of reasoning, retrieving enterprise domain knowledge, decision-making, and executing complex tasks end-to-end.',
    whatWeOffer: [
      { title: 'Custom LLM Agent Architectures', description: 'Tailored agentic frameworks using LangChain, LlamaIndex, and OpenAI/Claude APIs.' },
      { title: 'Vector RAG Search Systems', description: 'Retrieval Augmented Generation with Pinecone and Qdrant for accurate enterprise document querying.' },
      { title: 'Tool-Calling & API Integrations', description: 'Agents that safely execute database reads/writes, send emails, process invoices, and interact with CRM software.' },
      { title: 'Guardrails & Safety Engineering', description: 'Multi-layer safety prompt engineering, evaluation benchmarks, and strict output sanitization.' }
    ],
    processSteps: [
      { step: '01', title: 'Workflow Audit', description: 'Identifying manual bottleneck processes suited for autonomous agent execution.' },
      { step: '02', title: 'Knowledge Base Ingestion', description: 'Chunking and indexing internal documentation, logs, and database schemas.' },
      { step: '03', title: 'Agent Logic & Tooling', description: 'Wiring multi-agent orchestration, tools, and context window management.' },
      { step: '04', title: 'Benchmark Testing', description: 'Rigorous accuracy, hallucination prevention, and latency optimization benchmarks.' },
      { step: '05', title: 'Production Deployment', description: 'Deploying agent microservices with monitoring and continuous human-in-the-loop audit logs.' }
    ],
    technologies: ['Python', 'LangChain', 'LlamaIndex', 'Pinecone', 'OpenAI GPT-4o', 'Claude 3.5 Sonnet', 'FastAPI', 'Redis'],
    useCases: ['Autonomous Customer Support Agents', 'Financial Data Extraction Agents', 'Sales Outreach & Lead Qualification', 'Internal Knowledge Copilots'],
    features: ['Multi-Step Reasoning', 'Vector Search RAG', 'Tool Calling API Integration', 'Human-in-the-loop Escalation'],
    faqs: [
      { question: 'How do you prevent AI hallucinations?', answer: 'We implement strict RAG constraints, system prompts, verification chains, and vector score thresholds.' },
      { question: 'Can AI agents connect to our internal CRM/Database?', answer: 'Yes, through secure REST APIs, GraphQL, and OAuth database connectors.' }
    ],
    statsHighlight: { metric: '85%', label: 'Reduction in Manual Operational Handling Time' }
  },
  {
    slug: 'ai-automation',
    title: 'AI Automation',
    category: 'AI',
    tagline: 'End-to-end operational AI workflows that scale business output 10x.',
    summary: 'Automate repetitive document analysis, content pipelines, email processing, and data enrichment using custom AI workflow pipelines.',
    heroGraphicType: 'neural',
    overview: 'We connect your existing stack (Zapier, Make, n8n, custom Python scripts) with state-of-the-art AI models to eliminate manual data entry and routine business friction.',
    whatWeOffer: [
      { title: 'Automated Content & Document Pipelines', description: 'Extracting data from PDFs, receipts, legal contracts, and unstructured media.' },
      { title: 'Smart Email & Lead Routing', description: 'Classifying inbound communications, performing sentiment analysis, and generating tailored draft responses.' },
      { title: 'Custom n8n & Make Workflows', description: 'Resilient webhooks and automated pipeline orchestration across 500+ SaaS apps.' },
      { title: 'Data Enrichment & Scoring', description: 'Automatically enriching prospect profiles with firmographic data and intent signals.' }
    ],
    processSteps: [
      { step: '01', title: 'Discovery & Mapping', description: 'Analyzing existing manual team workflows and identifying automation opportunities.' },
      { step: '02', title: 'Pipeline Architecture', description: 'Designing flow diagrams, error handling strategies, and security protocols.' },
      { step: '03', title: 'Workflow Engineering', description: 'Building custom integrations, prompt chains, and webhook triggers.' },
      { step: '04', title: 'Integration Testing', description: 'Stress-testing edge cases, payload validation, and failover notifications.' },
      { step: '05', title: 'Monitoring & Handoff', description: 'Deploying dashboard monitors and training internal team members.' }
    ],
    technologies: ['n8n', 'Python', 'OpenAI API', 'Make.com', 'Zapier', 'PostgreSQL', 'Webhooks', 'Supabase'],
    useCases: ['Automated Lead Qualification', 'Contract & Invoice Parsing', 'Social Content Repurposing', 'Customer Onboarding Sequences'],
    features: ['Zero Data Entry', 'Real-time Webhook Triggers', 'Automatic Failover Alerts', 'Custom Dashboard Analytics'],
    faqs: [
      { question: 'Will AI automation replace our existing tools?', answer: 'No, it sits on top of your current tools to automate data transfer and repetitive actions.' },
      { question: 'Is our data secure during AI processing?', answer: 'Yes, we use enterprise API endpoints with zero data retention policies.' }
    ],
    statsHighlight: { metric: '10x', label: 'Faster Processing Speed for Complex Workflows' }
  },

  // --- CREATE ---
  {
    slug: 'video-production',
    title: 'Video Production',
    category: 'CREATE',
    tagline: 'Cinematic brand films, product showreels, and high-converting commercial video.',
    summary: 'End-to-end video creation from concept scripting, 3D motion graphics, VFX, high-end color grading, to polished final showreels.',
    heroGraphicType: 'lens',
    overview: 'We craft cinematic visual content designed to capture attention instantly. Whether it is a 3D product launch reveal, brand showreel, or social ad campaign.',
    whatWeOffer: [
      { title: 'Cinematic Brand Films', description: 'High-production narrative films that communicate brand identity and vision.' },
      { title: '3D Product Animations', description: 'Hyper-realistic 3D render animations showing product features, mechanics, and design.' },
      { title: 'Motion Graphics & VFX', description: 'Dynamic typographic motion graphics, UI walkthrough animation, and visual effects.' },
      { title: 'Social Video Campaigns', description: 'Bite-sized, high-converting video ads tailored for Instagram Reels, TikTok, and YouTube Shorts.' }
    ],
    processSteps: [
      { step: '01', title: 'Creative Brief & Concepting', description: 'Developing narrative treatments, moodboards, and script outlines.' },
      { step: '02', title: 'Storyboarding & Pre-Viz', description: 'Visualizing key shots, camera angles, and 3D animatics.' },
      { step: '03', title: 'Production & 3D Render', description: 'Filming studio footage and rendering high-resolution 3D sequences.' },
      { step: '04', title: 'Post-Production & Audio', description: 'Editing cuts, color grading, sound design, and custom voiceover scoring.' },
      { step: '05', title: 'Delivery & Formatting', description: 'Exporting multi-aspect ratio video packages optimized for all digital channels.' }
    ],
    technologies: ['Cinema 4D', 'Blender', 'DaVinci Resolve', 'After Effects', 'Premiere Pro', 'Redshift Render', 'Octane Engine'],
    useCases: ['Product Launch Videos', 'Brand Showreels', 'SaaS App Walkthroughs', 'Commercial Video Ads'],
    features: ['4K/8K Video Exports', 'Custom Sound Design', 'Photorealistic 3D Renders', 'Multi-Platform Aspect Ratios'],
    faqs: [
      { question: 'Can you work with 3D product CAD models?', answer: 'Yes, we import STEP, OBJ, and CAD files to create realistic 3D motion renders.' },
      { question: 'How long does a product video project take?', answer: 'Standard video projects take between 2 and 5 weeks from script to final color export.' }
    ],
    statsHighlight: { metric: '15M+', label: 'Organic Video Views Generated for Clients' }
  },
  {
    slug: 'content-creation',
    title: 'Content Creation',
    category: 'CREATE',
    tagline: 'Strategic visual and written content that elevates brand authority.',
    summary: 'High-quality editorial photography, copywriting, graphics, and multi-channel social media content kits designed for digital dominance.',
    heroGraphicType: 'canvas',
    overview: 'We build content systems that maintain visual consistency and high audience engagement across web, social media, and digital publications.',
    whatWeOffer: [
      { title: 'Editorial Copywriting', description: 'Persuasive landing page copy, technical blog articles, whitepapers, and brand messaging.' },
      { title: 'Brand Photography', description: 'High-end product, lifestyle, and team photography for digital and print assets.' },
      { title: 'Social Content Kits', description: 'Curated graphic templates, carousels, and visual posts for monthly brand publishing.' },
      { title: 'Newsletter & Substack Design', description: 'Custom styled email templates and newsletter graphic assets.' }
    ],
    processSteps: [
      { step: '01', title: 'Content Strategy', description: 'Defining audience personas, content pillars, and tone of voice guidelines.' },
      { step: '02', title: 'Production Planning', description: 'Setting content calendars, shot lists, and editorial copy topics.' },
      { step: '03', title: 'Creation & Shoot', description: 'Photographing assets, writing copy drafts, and designing graphic elements.' },
      { step: '04', title: 'Review & Refinement', description: 'Collaborative client feedback rounds and copy editing.' },
      { step: '05', title: 'Distribution Kit', description: 'Packaging ready-to-publish assets grouped by channel.' }
    ],
    technologies: ['Figma', 'Adobe Creative Cloud', 'Lightroom', 'Copy.ai', 'Notion', 'Buffer', 'Midjourney v6'],
    useCases: ['Product Brand Photography', 'Technical Blog Publishing', 'Social Media Management', 'Investor Pitch Decks'],
    features: ['Channel-Specific Sizing', 'Tone-of-Voice Playbook', 'High-Res Asset Library', 'Modular Templates'],
    faqs: [
      { question: 'Do you provide ongoing monthly content retainer packages?', answer: 'Yes, we offer ongoing retainer partnerships for monthly graphic, video, and copy content.' }
    ],
    statsHighlight: { metric: '3.4x', label: 'Average Social Engagement Increase' }
  },
  {
    slug: 'ui-ux-design',
    title: 'UI/UX Design',
    category: 'CREATE',
    tagline: 'Human-centric user interfaces designed for intuitive conversion and beauty.',
    summary: 'User research, wireframing, interactive Figma design systems, micro-interactions, and usability testing for web & mobile apps.',
    heroGraphicType: 'canvas',
    overview: 'We create intuitive, elegant design systems that reduce user friction and delight customers at every click and gesture.',
    whatWeOffer: [
      { title: 'User Research & Journey Mapping', description: 'Analyzing user behavior, pain points, competitor benchmarking, and workflow maps.' },
      { title: 'Interactive Figma Prototypes', description: 'Clickable high-fidelity prototypes showcasing animation states and flow dynamics.' },
      { title: 'Design Systems & UI Kits', description: 'Comprehensive design tokens, typography, component libraries, and documentation.' },
      { title: 'Usability & Accessibility Audits', description: 'User testing sessions, contrast audits, and interface friction reduction.' }
    ],
    processSteps: [
      { step: '01', title: 'Discovery & Research', description: 'Conducting stakeholder interviews and user persona mapping.' },
      { step: '02', title: 'Wireframing', description: 'Structuring low-fidelity layouts and information hierarchy.' },
      { step: '03', title: 'Visual UI Design', description: 'Crafting high-fidelity UI screens, color palettes, and micro-interactions.' },
      { step: '04', title: 'Prototyping & Testing', description: 'Building interactive Figma prototypes and validating with real users.' },
      { step: '05', title: 'Handoff to Dev', description: 'Exporting pixel-perfect design specs and dev-ready component libraries.' }
    ],
    technologies: ['Figma', 'Principle', 'Rive', 'Storybook', 'Miro', 'Lottie', 'Maze Usability'],
    useCases: ['SaaS Product Redesigns', 'Mobile App Interfaces', 'Complex Dashboard Interfaces', 'E-commerce Checkout Flows'],
    features: ['Tokenized Design Systems', 'Clickable Figma Prototypes', 'Auto-Layout Components', 'Dark/Light Variants'],
    faqs: [
      { question: 'Do you deliver full Figma design files?', answer: 'Yes, you receive complete ownership of organized Figma files with auto-layout components and tokens.' }
    ],
    statsHighlight: { metric: '+142%', label: 'Average User Conversion Lift Post-Redesign' }
  },
  {
    slug: 'branding',
    title: 'Branding',
    category: 'CREATE',
    tagline: 'Unforgettable brand identities engineered for category leadership.',
    summary: 'Strategic identity design including logo systems, visual assets, brand voice, typography, color palettes, and comprehensive brand guidelines.',
    heroGraphicType: 'brand',
    overview: 'We build visual and verbal brand systems that make your company instantly recognizable, authoritative, and magnetic to high-value clients.',
    whatWeOffer: [
      { title: 'Brand Strategy & Positioning', description: 'Defining your core narrative, value proposition, market positioning, and target personas.' },
      { title: 'Visual Identity & Logo Systems', description: 'Crafting responsive logo suites, marks, typography hierarchy, and color palettes.' },
      { title: 'Brand Guidelines Playbook', description: 'Comprehensive digital guidelines covering usage rules, layout grids, and brand assets.' },
      { title: 'Physical & Digital Collateral', description: 'Packaging design, business cards, swag kits, pitch decks, and social media banners.' }
    ],
    processSteps: [
      { step: '01', title: 'Brand Discovery', description: 'Uncovering brand positioning, competitive landscape, and key attributes.' },
      { step: '02', title: 'Concept Directions', description: 'Exploring 3 distinct visual directions with logo marks and moodboards.' },
      { step: '03', title: 'Identity Refinement', description: 'Polishing the chosen concept into a complete visual identity system.' },
      { step: '04', title: 'Brand Guidelines', description: 'Documenting typography, colors, iconography, and usage guidelines.' },
      { step: '05', title: 'Asset Package Delivery', description: 'Exporting vector logo suites, social templates, and print files.' }
    ],
    technologies: ['Adobe Illustrator', 'Figma', 'Photoshop', 'InDesign', 'Glyphs App', 'Blender'],
    useCases: ['Startup Brand Launches', 'Enterprise Rebranding', 'Product Sub-branding', 'Category Positioning'],
    features: ['Vector Responsive Logos', 'Digital Brand Guidelines', 'Color Palette Systems', 'Custom Typography Pairing'],
    faqs: [
      { question: 'What files are included in the final brand package?', answer: 'All source vector files (.AI, .SVG), web formats (.PNG, .WebP), brand guidelines PDF, and font packages.' }
    ],
    statsHighlight: { metric: '100%', label: 'Custom Vector Identity Ownership' }
  },
  {
    slug: 'digital-marketing',
    title: 'Digital Marketing',
    category: 'CREATE',
    tagline: 'Data-driven growth strategies that acquire and retain high-value customers.',
    summary: 'Paid acquisition campaigns (Google, Meta, LinkedIn), conversion rate optimization (CRO), funnel automation, and growth analytics.',
    heroGraphicType: '3d-mesh',
    overview: 'We engineer multi-channel digital growth engines. We combine creative ad production with rigorous audience targeting, multivariate testing, and revenue tracking.',
    whatWeOffer: [
      { title: 'Paid Media Campaigns', description: 'Managing targeted ad campaigns across Meta, Google Search/Display, LinkedIn, and X.' },
      { title: 'Conversion Rate Optimization (CRO)', description: 'A/B testing landing pages, checkout flows, and micro-copy to maximize revenue conversion.' },
      { title: 'Growth Analytics & Dashboards', description: 'Setting up GA4, Mixpanel, and custom attribution dashboards for real-time ROI visibility.' },
      { title: 'Retargeting & Lifecycle Marketing', description: 'Automated email retargeting, SMS flows, and churn reduction campaigns.' }
    ],
    processSteps: [
      { step: '01', title: 'Audit & Benchmark', description: 'Analyzing current marketing metrics, ad accounts, and conversion funnels.' },
      { step: '02', title: 'Growth Strategy', description: 'Defining target CAC, ROAS benchmarks, ad creative angles, and budget allocation.' },
      { step: '03', title: 'Ad Creative & Launch', description: 'Designing high-converting ad imagery, video copy, and launching campaigns.' },
      { step: '04', title: 'Daily Optimization', description: 'Auditing keyword bids, audience exclusions, creative fatigue, and landing page conversions.' },
      { step: '05', title: 'Scale & Reporting', description: 'Scaling budget on winning channels and delivering weekly performance reports.' }
    ],
    technologies: ['Google Ads', 'Meta Ads Manager', 'LinkedIn Campaign Manager', 'GA4', 'Mixpanel', 'Hotjar', 'Klaviyo'],
    useCases: ['B2B Lead Generation', 'E-commerce Revenue Scaling', 'SaaS Free-Trial Signups', 'Product Launch Campaigns'],
    features: ['Multi-Touch Attribution', 'A/B Creative Testing', 'Real-time ROI Tracking', 'Automated Email Flows'],
    faqs: [
      { question: 'What is the minimum ad spend required?', answer: 'We recommend a minimum monthly ad spend of $3,000 to gather statistically significant testing data.' }
    ],
    statsHighlight: { metric: '4.2x', label: 'Average Return On Ad Spend (ROAS)' }
  },
  {
    slug: 'seo',
    title: 'SEO (Search Engine Optimization)',
    category: 'CREATE',
    tagline: 'Dominate organic search rankings and drive sustainable long-term traffic.',
    summary: 'Technical SEO audits, programmatic content creation, high-authority backlink outreach, and keyword dominance strategies.',
    heroGraphicType: 'code',
    overview: 'We build organic search foundations that compound in value over time. From technical site architecture fixes to high-intent content clusters that outrank competitors.',
    whatWeOffer: [
      { title: 'Technical SEO Audits', description: 'Fixing indexing issues, site speed bottlenecks, canonical tags, and structured schema markup.' },
      { title: 'Keyword Strategy & Clustering', description: 'Identifying high-intent commercial keywords and mapping them into comprehensive topic clusters.' },
      { title: 'Programmatic & Editorial Content', description: 'Publishing optimized articles and programmatic landing pages designed for Google top 3 rankings.' },
      { title: 'Authority Backlink Building', description: 'High-authority digital PR and outreach to earn white-hat contextual backlinks.' }
    ],
    processSteps: [
      { step: '01', title: 'Comprehensive SEO Audit', description: 'Scraping site pages, identifying indexing errors, site speed issues, and keyword gaps.' },
      { step: '02', title: 'Technical Remediation', description: 'Implementing schema markup, fixing broken links, and optimizing Core Web Vitals.' },
      { step: '03', title: 'Content Cluster Planning', description: 'Mapping pillar pages and supporting blog articles around high-intent keywords.' },
      { step: '04', title: 'Content Production & On-Page SEO', description: 'Writing and publishing SEO-optimized articles with internal link structures.' },
      { step: '05', title: 'Outreach & Rank Tracking', description: 'Building contextual backlinks and tracking keyword position growth.' }
    ],
    technologies: ['Ahrefs', 'SEMrush', 'Google Search Console', 'Screaming Frog', 'SurferSEO', 'Next.js Metadata API'],
    useCases: ['Organic Organic Lead Gen', 'Local & National SEO', 'E-commerce Category Ranking', 'Thought Leadership Search'],
    features: ['Schema Markup Injection', 'Real-time Rank Tracking', 'Automated Sitemap Updates', 'Core Web Vitals Optimization'],
    faqs: [
      { question: 'How long before we see SEO results?', answer: 'Technical fixes often show improvements in 2-4 weeks, while organic keyword ranking growth typically compounds over 3-6 months.' }
    ],
    statsHighlight: { metric: '+310%', label: 'Average Organic Search Growth Within 6 Months' }
  }
];
