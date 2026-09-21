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
    technologies: [
      'Next.js 14/15',
      'TypeScript',
      'Tailwind CSS',
      'Framer Motion',
      'GSAP ScrollTrigger',
      'Three.js / WebGL',
      'React Server Components',
      'PostgreSQL',
      'Prisma ORM',
      'Redis Cache',
      'Vercel Edge Network',
      'AWS CloudFront'
    ],
    useCases: ['SaaS Marketing Sites', 'Enterprise Flagship Web Apps', 'Creative Agency Portfolios', 'E-commerce Brand Stores'],
    features: ['Instant Page Transitions', 'Scrollytelling Sequences', 'Dynamic Dark/Light Themes', 'Global CDN Caching'],
    faqs: [
      {
        question: 'What modern web technologies do you use for development?',
        answer: 'We build on Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, and GSAP. For compute, persistence, and state, we integrate PostgreSQL, Redis, Vercel Edge Runtime, and AWS infrastructure.'
      },
      {
        question: 'How do you guarantee sub-second load times and Core Web Vitals?',
        answer: 'We use React Server Components to eliminate client-side JavaScript bloat, edge caching with stale-while-revalidate headers, AVIF/WebP image streaming, and dynamic font preloading to achieve sub-0.8s Largest Contentful Paint (LCP).'
      },
      {
        question: 'Can you integrate headless CMS and third-party APIs?',
        answer: 'Yes. We frequently connect headless systems like Sanity, Strapi, Contentful, Shopify Storefront API, and custom REST/GraphQL endpoints with automated incremental static regeneration (ISR).'
      },
      {
        question: 'How long does an end-to-end custom web application take?',
        answer: 'Typical engagements take between 3 to 7 weeks from architectural discovery and Figma signoff to QA testing, accessibility audits, and edge deployment.'
      },
      {
        question: 'Do interactive 3D WebGL animations compromise mobile battery or performance?',
        answer: 'No. We implement adaptive GPU detection, low-power fallback render loops, and framerate-clamping techniques to ensure buttery 60fps animations without draining device batteries.'
      },
      {
        question: 'Who owns the code and IP after project launch?',
        answer: 'You maintain 100% full legal ownership of the complete Git repository, architecture assets, Figma files, and production deployment configurations upon delivery.'
      }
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
    technologies: [
      'React Native',
      'Expo Application Services',
      'TypeScript',
      'Swift (iOS Native)',
      'Kotlin (Android Native)',
      'Firebase Cloud Messaging',
      'GraphQL & Apollo',
      'WatermelonDB / SQLite',
      'Tailwind NativeWind',
      'Zustand State',
      'Sentry Crash Analytics',
      'App Store Connect API'
    ],
    useCases: ['Fintech Mobile Wallets', 'Health & Fitness Trackers', 'On-Demand Marketplaces', 'Social Networking Apps'],
    features: ['60fps Gesture Animations', 'Biometric Authentication', 'Push Notifications', 'Real-time WebSocket Sync'],
    faqs: [
      {
        question: 'Do you submit and manage the Apple App Store and Google Play approvals?',
        answer: 'Yes. We manage the entire store delivery cycle, including provisioning profiles, privacy nutrition labels, compliance reviews, screenshot generation, and Apple/Google review resolution.'
      },
      {
        question: 'How does offline mode function when a user has no connection?',
        answer: 'We build with an offline-first SQLite/WatermelonDB architecture. All mutations and changes queue locally and reconcile automatically with optimistic UI updates once connectivity resumes.'
      },
      {
        question: 'Why React Native instead of two separate native codebases?',
        answer: 'React Native allows a single unified TypeScript codebase for ~90% of business logic and UI, cutting development and maintenance costs in half while using native Swift/Kotlin bridges for device-specific performance.'
      },
      {
        question: 'How are push notifications and deep linking handled?',
        answer: 'We wire APNs and FCM via Firebase or OneSignal with universal deep linking support (branch.io or native universal links), enabling users to click notifications and land directly on relevant in-app screens.'
      },
      {
        question: 'What security standards do you apply for mobile financial or health apps?',
        answer: 'We implement hardware-backed Keychain/Keystore encryption, biometric authentication (FaceID/TouchID), SSL certificate pinning, and code obfuscation to prevent tampering.'
      },
      {
        question: 'How do you monitor app crashes and performance after deployment?',
        answer: 'We integrate Sentry and Datadog for real-time crash symbolication, performance traces, ANR monitoring, and memory consumption profiling in production.'
      }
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
    technologies: [
      'Python 3.11/3.12',
      'LangChain & LangGraph',
      'LlamaIndex',
      'Pinecone Vector DB',
      'Qdrant Cloud',
      'OpenAI GPT-4o',
      'Anthropic Claude 3.5',
      'FastAPI Microservices',
      'Redis Caching & Queue',
      'Docker & Kubernetes',
      'Guardrails AI',
      'Arize Phoenix Tracing'
    ],
    useCases: ['Autonomous Customer Support Agents', 'Financial Data Extraction Agents', 'Sales Outreach & Lead Qualification', 'Internal Knowledge Copilots'],
    features: ['Multi-Step Reasoning', 'Vector Search RAG', 'Tool Calling API Integration', 'Human-in-the-loop Escalation'],
    faqs: [
      {
        question: 'How do you prevent hallucinations and ensure high deterministic precision?',
        answer: 'We construct strict Retrieval-Augmented Generation (RAG) pipelines with hybrid search (dense semantic vectors + BM25 keyword matching), reciprocal rank fusion, relevance score thresholds, and deterministic verification chains.'
      },
      {
        question: 'Can AI agents securely execute read/write actions on our CRM and database?',
        answer: 'Yes. Agents utilize scoped tool-calling protocols with OAuth2.0 authentication, granular role-based permissions, automated parameter validation via Pydantic schemas, and audit log generation for every executed query or write.'
      },
      {
        question: 'How is data privacy handled with proprietary enterprise data?',
        answer: 'We utilize enterprise agreements with zero data retention (ZDR) across OpenAI, Anthropic, and AWS Bedrock. Your internal knowledge base is never used for training foundation models and vector embeddings remain within your VPC.'
      },
      {
        question: 'What happens when an agent encounters an ambiguous or critical edge case?',
        answer: 'We architect human-in-the-loop (HITL) workflows. When model confidence falls below a configured threshold or an action exceeds risk boundaries, the agent automatically pauses, requests human approval via Slack/Teams, and resumes once approved.'
      },
      {
        question: 'How do you benchmark and evaluate agent performance over time?',
        answer: 'We deploy automated LLM-as-a-judge evals and observability platforms (Langfuse, Arize Phoenix) tracking latency, token spend, ground-truth answer correctness, and tool invocation error rates in real time.'
      },
      {
        question: 'Can agents integrate with on-premise or local open-source models like Llama 3?',
        answer: 'Yes. In addition to commercial hosted APIs, we support self-hosted vLLM and Ollama deployments on AWS EC2/RunPod for clients with strict data sovereignty mandates.'
      }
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
    technologies: [
      'n8n Self-Hosted',
      'Make.com (Integromat)',
      'Python Automation Scripts',
      'OpenAI Batch API',
      'Supabase Database',
      'PostgreSQL',
      'Resend Email API',
      'HubSpot & Salesforce APIs',
      'Stripe Webhooks',
      'AWS Lambda Functions',
      'Redis Task Queue',
      'Docker Containers'
    ],
    useCases: ['Automated Lead Qualification', 'Contract & Invoice Parsing', 'Social Content Repurposing', 'Customer Onboarding Sequences'],
    features: ['Zero Data Entry', 'Real-time Webhook Triggers', 'Automatic Failover Alerts', 'Custom Dashboard Analytics'],
    faqs: [
      {
        question: 'Will AI automation replace our existing SaaS tools?',
        answer: 'No. AI automation functions as the connective neural tissue between your existing systems (CRM, ERP, accounting, email). It seamlessly transports and processes data without requiring tool migration.'
      },
      {
        question: 'How do you handle API outages or rate limit failures?',
        answer: 'All mission-critical workflows are architected with exponential backoff retries, dead-letter queues (DLQ), and automated instant alert notifications to Slack/Discord with failure playback logs.'
      },
      {
        question: 'How accurately can AI parse messy PDFs, receipts, and handwritten invoices?',
        answer: 'We leverage multi-modal vision models (GPT-4o vision, Claude 3.5 Sonnet) combined with regex schema validators and confidence scoring, achieving over 99.2% extraction accuracy on complex scanned documents.'
      },
      {
        question: 'Can we self-host our workflow automation infrastructure?',
        answer: 'Yes. We frequently deploy self-hosted enterprise n8n and Python worker instances on your private AWS, GCP, or Hetzner servers to eliminate per-execution cloud fees and keep data entirely in-house.'
      },
      {
        question: 'How long does it take to implement a typical automation pipeline?',
        answer: 'Straightforward integrations take 5-10 business days. Multi-branch enterprise automation pipelines with multi-tier approvals generally launch within 2 to 3 weeks.'
      },
      {
        question: 'How is maintenance and ongoing workflow monitoring managed?',
        answer: 'We supply automated health telemetry, error dashboards, and optional monthly SLA support packages to adapt flows whenever third-party APIs update schemas.'
      }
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
    technologies: [
      'Cinema 4D Studio',
      'Blender 4.x',
      'DaVinci Resolve Studio',
      'Adobe After Effects',
      'Adobe Premiere Pro',
      'Maxon Redshift',
      'Octane Render Engine',
      'Unreal Engine 5.4',
      'Houdini FX',
      'Substance 3D Painter',
      'Logic Pro Audio',
      'Topaz Video AI'
    ],
    useCases: ['Product Launch Videos', 'Brand Showreels', 'SaaS App Walkthroughs', 'Commercial Video Ads'],
    features: ['4K/8K Video Exports', 'Custom Sound Design', 'Photorealistic 3D Renders', 'Multi-Platform Aspect Ratios'],
    faqs: [
      {
        question: 'Can you work with existing CAD, STEP, or industrial 3D models?',
        answer: 'Yes. We ingest industrial CAD formats (STEP, IGES, SolidWorks, OBJ, FBX), perform topology cleanup and UV unwrapping, and apply custom photorealistic PBR materials for high-fidelity product visualization.'
      },
      {
        question: 'How long does a cinematic brand or 3D product video take to produce?',
        answer: 'Standard projects take between 2 to 5 weeks from script approval and 2D/3D animatics to final GPU rendering, audio mastering, and color grading.'
      },
      {
        question: 'Do you deliver custom audio design and licensed sound scoring?',
        answer: 'Yes. Every project includes bespoke sound design, foley work, commercial music licensing, and professional voiceover casting in multiple regional accents.'
      },
      {
        question: 'In what resolutions and aspect ratios do you export deliverables?',
        answer: 'We deliver master ProRes 4444 and optimized H.265/MP4 exports in 4K/8K, packaged in 16:9 (web/broadcast), 9:16 (TikTok/Reels), 1:1, and 4:5 social dimensions.'
      },
      {
        question: 'How many review and revision rounds are included in video engagements?',
        answer: 'We incorporate structured milestone reviews (script, animatic storyboard, 50% render preview, and final grade polish) with Frame.io timecoded collaborative feedback.'
      },
      {
        question: 'Can you create interactive WebGL 3D canvas assets from the video scenes?',
        answer: 'Yes. We frequently export optimized glTF/GLB models and animation sequences from Blender/Cinema 4D directly into Three.js/React Three Fiber for website integration.'
      }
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
    technologies: [
      'Figma Design Suite',
      'Adobe Lightroom Classic',
      'Adobe Photoshop',
      'Adobe InDesign',
      'Midjourney v6.1 Pro',
      'Notion Editorial Engine',
      'Grammarly Business',
      'Clearscope Content SEO',
      'Buffer & Hootsuite',
      'Substack & Beehiiv',
      'Capture One Pro',
      'Canva Enterprise'
    ],
    useCases: ['Product Brand Photography', 'Technical Blog Publishing', 'Social Media Management', 'Investor Pitch Decks'],
    features: ['Channel-Specific Sizing', 'Tone-of-Voice Playbook', 'High-Res Asset Library', 'Modular Templates'],
    faqs: [
      {
        question: 'Do you offer recurring monthly content retainers?',
        answer: 'Yes. We offer quarterly and annual content retainers providing a dedicated monthly quota of editorial articles, social visual assets, email newsletters, and motion graphics.'
      },
      {
        question: 'How do you ensure copy aligns with our unique brand voice and technical terminology?',
        answer: 'We develop an exhaustive Tone-of-Voice Playbook and vocabulary matrix during onboarding, detailing technical terminology, persona psychographics, formatting rules, and prohibited clichés.'
      },
      {
        question: 'Do you coordinate on-site photo and video shoots?',
        answer: 'Yes. We manage end-to-end production including moodboard curation, shot lists, studio booking, lighting, art direction, and post-production color grading.'
      },
      {
        question: 'Can you generate SEO-optimized long-form technical articles?',
        answer: 'Yes. Our technical writers collaborate with SEO analysts using Clearscope and SurferSEO to craft researched, original, authoritative pieces designed to earn organic backlinks and rank for high-intent queries.'
      },
      {
        question: 'Who owns copyright to the images, graphics, and written copy?',
        answer: 'You retain 100% full commercial copyright ownership of all delivered photography, editorial writing, and design templates immediately upon project milestone completion.'
      },
      {
        question: 'How are asset packages formatted for multiple social platforms?',
        answer: 'All visual deliverables are exported in pixel-optimized aspect ratios (LinkedIn document carousels, Instagram 4:5/9:16, X landscape, and web responsive formats) organized in cloud folders.'
      }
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
    technologies: [
      'Figma Enterprise',
      'Rive Interactive 2D',
      'Storybook Design Tokens',
      'Principle for Mac',
      'Miro Journey Maps',
      'Lottie Motion JSON',
      'Maze Usability Analytics',
      'Hotjar Heatmaps',
      'Adobe Illustrator',
      'Tailwind UI Tokens',
      'WCAG Accessibility Audits',
      'Whimsical User Flows'
    ],
    useCases: ['SaaS Product Redesigns', 'Mobile App Interfaces', 'Complex Dashboard Interfaces', 'E-commerce Checkout Flows'],
    features: ['Tokenized Design Systems', 'Clickable Figma Prototypes', 'Auto-Layout Components', 'Dark/Light Variants'],
    faqs: [
      {
        question: 'Do you deliver complete, editable Figma component files?',
        answer: 'Yes. You receive full ownership of clean, structured Figma files utilizing auto-layout, nested variants, tokenized design variables (colors, typography, spacing), and documented component states.'
      },
      {
        question: 'How do you validate usability before code engineering begins?',
        answer: 'We conduct unmoderated and moderated testing sessions using Maze and clickable Figma prototypes, measuring task completion rates, heatmaps, and micro-copy comprehension.'
      },
      {
        question: 'Do your design systems support developer handoff with design tokens?',
        answer: 'Yes. We align Figma variables directly with Tailwind CSS configuration files and Storybook components so engineers can map tokens directly without inspecting individual pixels.'
      },
      {
        question: 'Are your designs compliant with accessibility (WCAG) guidelines?',
        answer: 'All interface screens undergo rigorous WCAG 2.1 AA/AAA contrast, target-size, keyboard navigation, and screen-reader hierarchy audits before design finalization.'
      },
      {
        question: 'Can you design complex data-heavy dashboard tables and charts?',
        answer: 'Yes. We specialize in B2B SaaS dashboards, financial trading desks, and analytics interfaces with custom data visualization hierarchies, density toggles, and filters.'
      },
      {
        question: 'How many distinct design concept directions do you explore?',
        answer: 'We typically explore 2 to 3 foundational mood and layout directions during the wireframing/exploration phase before committing to a singular, cohesive design system.'
      }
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
    technologies: [
      'Adobe Illustrator Vector',
      'Figma Brand Systems',
      'Glyphs Type Foundry',
      'Adobe InDesign',
      'Adobe Photoshop',
      'Cinema 4D Brand Mockups',
      'Blender 3D Logos',
      'Pantone Color Matching',
      'Typeface Licensing',
      'Print Production Pre-press',
      'Pitch Deck Studio',
      'Notion Brand Hub'
    ],
    useCases: ['Startup Brand Launches', 'Enterprise Rebranding', 'Product Sub-branding', 'Category Positioning'],
    features: ['Vector Responsive Logos', 'Digital Brand Guidelines', 'Color Palette Systems', 'Custom Typography Pairing'],
    faqs: [
      {
        question: 'What source files are included in the final brand package delivery?',
        answer: 'We deliver complete vector master files (.AI, .EPS, .SVG), digital exports (.PNG, .WebP with transparency), favicon packages, print-ready pre-press PDFs, and web-ready font licenses.'
      },
      {
        question: 'What is included in the Brand Guidelines Playbook?',
        answer: 'A comprehensive 40+ page interactive digital guidelines portal documenting logo clearance, clearspace rules, secondary color formulas (HEX, RGB, CMYK, Pantone), typographic scales, photographic style guides, and incorrect usage examples.'
      },
      {
        question: 'Can you help us secure trademark registration for the new logo and name?',
        answer: 'We conduct preliminary reverse image searches and trademark clearance scans. We deliver files compliant with USPTO/international IP registry standards and coordinate with your legal counsel.'
      },
      {
        question: 'How long does a full brand identity process take?',
        answer: 'Our identity sprints take 3 to 6 weeks from initial brand strategy workshop to concept exploration, refinement rounds, and collateral production.'
      },
      {
        question: 'Do you design custom typography or wordmarks?',
        answer: 'Yes. We craft bespoke custom-drawn letterforms, logotypes, and ligature sets using Glyphs and vector Bézier curves to guarantee distinct brand defensibility.'
      },
      {
        question: 'Can you design pitch decks and investor presentation templates?',
        answer: 'Yes. We produce editable Figma, Keynote, and Google Slides investor decks formatted with custom infographics, charts, and slide layout templates.'
      }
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
    technologies: [
      'Google Ads & Search 360',
      'Meta Ads Manager',
      'LinkedIn Campaign Manager',
      'Google Analytics 4 (GA4)',
      'Mixpanel Behavioral Analytics',
      'Klaviyo Email & SMS',
      'TripleWhale Attribution',
      'Hotjar & Clarity Heatmaps',
      'PostHog Product Analytics',
      'Server-Side GTM Tracking',
      'Looker Studio Dashboards',
      'Unbounce & Webflow Landing Pages'
    ],
    useCases: ['B2B Lead Generation', 'E-commerce Revenue Scaling', 'SaaS Free-Trial Signups', 'Product Launch Campaigns'],
    features: ['Multi-Touch Attribution', 'A/B Creative Testing', 'Real-time ROI Tracking', 'Automated Email Flows'],
    faqs: [
      {
        question: 'What is the recommended minimum ad budget to test profitably?',
        answer: 'We recommend an initial media spend budget of $3,000 to $10,000 per month. This provides sufficient conversion velocity for ad network machine-learning algorithms to optimize targeting and generate statistical significance.'
      },
      {
        question: 'How do you combat iOS tracking restrictions and cookie degradation?',
        answer: 'We implement server-side Google Tag Manager, Meta Conversions API (CAPI), and first-party attribution modeling via TripleWhale to capture 95%+ of purchase events without relying on third-party browser cookies.'
      },
      {
        question: 'Who produces the creative ad assets (copy, imagery, video)?',
        answer: 'Our in-house creative team produces all ad copy variants, motion hooks, UGC-style video creatives, and stat-driven carousels, refreshing creatives bi-weekly to prevent fatigue.'
      },
      {
        question: 'How frequently will we receive performance reports?',
        answer: 'You receive live 24/7 access to a custom Looker Studio dashboard tracking ROAS, CAC, CPA, and pipeline attribution, alongside weekly written syncs and bi-weekly strategic review calls.'
      },
      {
        question: 'Do you manage conversion rate optimization (CRO) on our landing pages?',
        answer: 'Yes. Paid traffic is only half the battle. We continually A/B test headlines, value propositions, form friction, social proof placement, and CTA buttons to maximize visitor-to-customer conversion.'
      },
      {
        question: 'What contract terms do you require for growth marketing?',
        answer: 'We operate on transparent 90-day initial validation sprints followed by month-to-month retainer agreements with zero lock-in contracts.'
      }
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
    technologies: [
      'Ahrefs Enterprise',
      'SEMrush Pro',
      'Google Search Console',
      'Screaming Frog SEO Spider',
      'SurferSEO NLP Analyzer',
      'Next.js Metadata & OpenGraph',
      'JSON-LD Schema Markup',
      'Sitebulb Crawler',
      'Clearscope Content Optimization',
      'Cloudflare Edge Caching',
      'Google Lighthouse CI',
      'AccuRanker Keyword Tracker'
    ],
    useCases: ['Organic Organic Lead Gen', 'Local & National SEO', 'E-commerce Category Ranking', 'Thought Leadership Search'],
    features: ['Schema Markup Injection', 'Real-time Rank Tracking', 'Automated Sitemap Updates', 'Core Web Vitals Optimization'],
    faqs: [
      {
        question: 'How long before we observe meaningful organic ranking and traffic growth?',
        answer: 'Technical fixes (crawling, indexability, structured data, CWV) often yield improvements within 3 to 6 weeks. Core topic authority and competitive keyword rankings typically compound significantly within 3 to 6 months.'
      },
      {
        question: 'How do you handle programmatic SEO and generative AI content guidelines?',
        answer: 'We adhere strictly to Google Helpful Content Guidelines. Every piece of programmatic or assisted content is grounded in proprietary data, verified by domain experts, and structured with schema markup to deliver genuine user value.'
      },
      {
        question: 'What is included in your technical SEO remediation?',
        answer: 'We resolve crawl depth problems, canonical issues, duplicate content, broken redirect chains, XML sitemaps, robots.txt directives, Hreflang tags for internationalization, and server response TTFB optimizations.'
      },
      {
        question: 'How do you execute backlink building without risking Google algorithmic penalties?',
        answer: 'We practice 100% white-hat digital PR, original industry research studies, thought leadership guest syndication, and editorial outreach. We never purchase PBNs or spam link farms that risk domain penalties.'
      },
      {
        question: 'Do you implement schema markup for rich snippets in Google search results?',
        answer: 'Yes. We inject custom JSON-LD schema (FAQPage, Organization, Product, Article, BreadcrumbList, SoftwareApplication) to capture visual rich snippets and increase SERP click-through rates.'
      },
      {
        question: 'How do we track keyword rankings and attribution?',
        answer: 'We configure daily rank tracking across mobile and desktop devices via AccuRanker and integrate Google Search Console and GA4 into Looker Studio for clear multi-touch organic conversion attribution.'
      }
    ],
    statsHighlight: { metric: '+310%', label: 'Average Organic Search Growth Within 6 Months' }
  }
];
