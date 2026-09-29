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
    tagline: 'Fast, responsive, custom-built websites designed to convert visitors into clients.',
    summary: 'We build modern Next.js & React websites from scratch. Clean code, sub-second load times, mobile perfection, and easy content management.',
    heroGraphicType: 'code',
    overview: 'Your website is the face of your business. We engineer websites that load instantly, work seamlessly on all phones and laptops, and guide your visitors straight toward reaching out or buying. No slow pre-made themes or unnecessary bloat—just solid engineering.',
    whatWeOffer: [
      { title: 'Custom Front-End Engineering', description: 'Pixel-perfect, responsive layouts built with modern Next.js, React, and clean CSS.' },
      { title: 'Easy Content Management', description: 'Simple, intuitive CMS setups (Sanity, Strapi, or headless WordPress) so your team can edit text and images anytime.' },
      { title: 'Sub-Second Speed & SEO', description: 'Engineered for top Google PageSpeed scores, fast loading even on mobile data, and clean metadata.' },
      { title: 'Cross-Device Responsiveness', description: 'Tested thoroughly across budget Android phones, iPhones, tablets, and wide desktop screens.' }
    ],
    processSteps: [
      { step: '01', title: 'Requirements & Architecture', description: 'Understanding your business requirements, target audience, and structuring the pages.' },
      { step: '02', title: 'Design & Visual Review', description: 'Creating clean UI mockups in Figma and iterating based on your direct feedback.' },
      { step: '03', title: 'Development & Integrations', description: 'Writing clean TypeScript, hooking up contact forms, databases, and third-party APIs.' },
      { step: '04', title: 'Speed & Multi-Device Testing', description: 'Checking responsiveness, browser compatibility, and fine-tuning page speed.' },
      { step: '05', title: 'Domain Launch & Handover', description: 'Connecting your custom domain, setting up SSL certificates, and providing 100% source code access.' }
    ],
    technologies: [
      'Next.js 14/15',
      'TypeScript',
      'Tailwind CSS',
      'React Server Components',
      'PostgreSQL',
      'Prisma ORM',
      'Supabase',
      'Sanity CMS',
      'Vercel Hosting',
      'AWS CloudFront'
    ],
    useCases: ['Startup & Company Websites', 'High-Converting Landing Pages', 'B2B Client Portals', 'Modern E-commerce Stores'],
    features: ['Sub-Second Page Loads', 'Mobile-First Layouts', 'Dark / Light Mode Support', 'Clean & Maintainable Code'],
    faqs: [
      {
        question: 'What technologies do you use to build our website?',
        answer: 'We primarily build with Next.js, TypeScript, and modern Tailwind CSS. For backend databases and content management, we work with PostgreSQL, Supabase, and headless CMSs like Sanity so you get top-tier speed and scalability.'
      },
      {
        question: 'How fast will our website load for users in India and globally?',
        answer: 'We optimize every asset, compress images into modern WebP/AVIF formats, and deploy on global edge networks (Vercel / Cloudflare). Pages typically open in less than a second even on 4G mobile networks.'
      },
      {
        question: 'Can my non-technical team update text and photos later?',
        answer: 'Yes, absolutely. We integrate user-friendly content dashboards like Sanity or Strapi. You can easily add blog posts, change testimonials, or update prices with zero technical knowledge.'
      },
      {
        question: 'How long does it take to deliver a custom website?',
        answer: 'Most standard business websites take between 2 to 4 weeks from initial concept discussion to final live launch on your domain.'
      },
      {
        question: 'Who owns the website code and design files once done?',
        answer: 'You own 100% of the code, designs, and assets. Upon project completion, we hand over the full GitHub repository, Figma source files, and hosting credentials directly to you.'
      },
      {
        question: 'Do you provide support after the website goes live?',
        answer: 'Yes. We provide 30 days of complimentary post-launch bug fixing and support, and offer simple monthly maintenance retainers if you need continuous updates.'
      }
    ],
    statsHighlight: { metric: '< 1s', label: 'Average Page Load Time Across Devices' }
  },
  {
    slug: 'mobile-app-development',
    title: 'Mobile App Development',
    category: 'BUILD',
    tagline: 'Reliable, high-performance iOS & Android mobile apps built for scale.',
    summary: 'Cross-platform React Native and Flutter apps with smooth animations, offline support, secure authentication, and hassle-free Play Store & App Store launches.',
    heroGraphicType: '3d-mesh',
    overview: 'We build fast, dependable mobile apps for iOS and Android. Whether you need a customer-facing marketplace, a delivery tracker, or a team collaboration tool, we handle everything from UI design and backend APIs to app store publishing.',
    whatWeOffer: [
      { title: 'Cross-Platform React Native Apps', description: 'A single, high-performance codebase powering both iPhone and Android apps, saving you significant time and development cost.' },
      { title: 'Secure Authentication & Payments', description: 'Smooth OTP sign-ins, Google/Apple login, and seamless payment gateways like Razorpay, Stripe, and UPI.' },
      { title: 'Offline-First & Fast Sync', description: 'Local database caching so your users can navigate even with patchy network connectivity.' },
      { title: 'Push Notifications & Tracking', description: 'Automated push notifications via Firebase to keep users engaged and informed in real time.' }
    ],
    processSteps: [
      { step: '01', title: 'User Journeys & Scope', description: 'Mapping out user flows, screen blueprints, and backend database architecture.' },
      { step: '02', title: 'Figma UI/UX Prototypes', description: 'Designing clean mobile screens tailored to both iOS Human Interface and Android standards.' },
      { step: '03', title: 'Frontend & API Engineering', description: 'Coding the mobile app in React Native, connecting REST/GraphQL APIs, and testing state flow.' },
      { step: '04', title: 'Beta Testing on Real Devices', description: 'Distributing test builds via TestFlight and APKs to test performance on various phone models.' },
      { step: '05', title: 'App Store & Play Store Launch', description: 'Taking care of the complete submission guidelines, privacy policies, and store approvals.' }
    ],
    technologies: [
      'React Native',
      'Expo Application Services',
      'TypeScript',
      'Firebase FCM',
      'Razorpay & Stripe APIs',
      'SQLite / WatermelonDB',
      'Zustand State Management',
      'Node.js & FastAPI Backends',
      'Sentry Error Tracking',
      'App Store Connect & Google Play Console'
    ],
    useCases: ['E-commerce & Quick Commerce Apps', 'Service Booking & Delivery Platforms', 'Fintech & Wallet Apps', 'Internal Field Force Management'],
    features: ['Instant OTP & Biometric Login', 'Integrated Indian Payment Gateways', 'Real-time Push Notifications', 'Smooth 60fps Scrolling'],
    faqs: [
      {
        question: 'Do you help get the app published on Google Play Store and Apple App Store?',
        answer: 'Yes, completely. We help you create and configure developer accounts, prepare screenshots, write store descriptions, ensure privacy compliance, and handle review approvals.'
      },
      {
        question: 'Why do you recommend React Native instead of two separate native apps?',
        answer: 'React Native allows a single high-quality codebase for both iOS and Android. It cuts your development time and cost by almost half, while providing near-native speed and a consistent user experience.'
      },
      {
        question: 'Can you integrate Indian payment gateways like UPI and Razorpay?',
        answer: 'Yes. We have deep experience integrating Razorpay, Cashfree, PhonePe, Paytm, and Stripe for seamless UPI, credit card, netbanking, and recurring subscription payments.'
      },
      {
        question: 'How do you handle testing on different Android phone models?',
        answer: 'We test across multiple screen sizes and hardware specs—from budget Xiaomi, Realme, and Samsung phones to flagships and iPhones—to make sure the app never lags or crashes.'
      },
      {
        question: 'How long does an MVP mobile app usually take?',
        answer: 'A standard cross-platform MVP app generally takes between 4 to 8 weeks depending on the number of features, API complexity, and third-party integrations.'
      },
      {
        question: 'What happens if Apple or Google rejects the first submission?',
        answer: 'App store rejections often come down to minor policy or metadata notes. We diagnose the feedback, update the build or permissions immediately, and re-submit until it is approved at no extra cost.'
      }
    ],
    statsHighlight: { metric: '99.5%', label: 'Crash-Free Session Rate Across Real Devices' }
  },

  // --- AI ---
  {
    slug: 'ai-agents',
    title: 'AI Agents',
    category: 'AI',
    tagline: 'Practical AI agents that handle repetitive customer queries and team workflows.',
    summary: 'Custom AI agents connected to your company data, CRM, and APIs. Capable of understanding customer requests, resolving support queries, and automating tasks 24/7.',
    heroGraphicType: 'neural',
    overview: 'We build custom AI agents that actually solve business bottlenecks—not gimmicky toys. By connecting secure Large Language Models (LLMs) to your internal documents, databases, and communication channels, your team can resolve queries, qualify leads, and process data on autopilot.',
    whatWeOffer: [
      { title: 'Custom Knowledge Base (RAG)', description: 'Connect your PDFs, product manuals, FAQs, and Notion docs so the agent answers with exact, truthful company facts.' },
      { title: 'WhatsApp & Web Support Bots', description: 'Deploy intelligent 24/7 conversational agents directly on WhatsApp, your website, or internal Slack channels.' },
      { title: 'CRM & API Tool-Calling', description: 'Enable agents to look up order status, create support tickets, schedule appointments, and update databases securely.' },
      { title: 'Smart Human Escalation', description: 'When a query is complicated or sensitive, the agent gracefully loops in your human support team with the full chat summary.' }
    ],
    processSteps: [
      { step: '01', title: 'Workflow Audit & Use Case', description: 'Identifying high-volume repetitive queries and tasks that eat up your team’s daily hours.' },
      { step: '02', title: 'Data Cleaning & Indexing', description: 'Structuring your business documents, FAQs, and SOPs into a secure searchable knowledge base.' },
      { step: '03', title: 'Agent Logic & Tool Integration', description: 'Setting guardrails, response tones, and connecting APIs for live database checks.' },
      { step: '04', title: 'Accuracy Testing & Edge Cases', description: 'Simulating hundreds of test conversations to ensure answers are accurate and hallucination-free.' },
      { step: '05', title: 'Deployment & Live Monitoring', description: 'Deploying the agent with live analytics dashboards so you can review real user interactions.' }
    ],
    technologies: [
      'Python & FastAPI',
      'OpenAI GPT-4o',
      'Anthropic Claude 3.5',
      'LangChain & LlamaIndex',
      'Pinecone & Qdrant',
      'WhatsApp Business API',
      'PostgreSQL / pgvector',
      'Docker & AWS',
      'Slack & Teams APIs'
    ],
    useCases: ['24/7 WhatsApp Customer Support', 'Automated Lead Qualification', 'Internal Employee Knowledge Copilot', 'E-commerce Order Status Assistants'],
    features: ['Zero Hallucinations Guarantee', 'WhatsApp & Web Widget Integration', 'Instant Human Handoff', 'Strict Data Privacy'],
    faqs: [
      {
        question: 'How do you make sure the AI does not give wrong or fake information (hallucinations)?',
        answer: 'We use Retrieval-Augmented Generation (RAG). The AI is strictly instructed to only answer using verified documents from your database. If it does not find the exact answer in your approved docs, it politely says it doesn’t know and routes to a human.'
      },
      {
        question: 'Can the AI bot work directly on WhatsApp?',
        answer: 'Yes! In India and globally, WhatsApp is where business happens. We integrate the AI agent directly with the official WhatsApp Business Cloud API so clients can chat in English or Hindi/Hinglish.'
      },
      {
        question: 'Is our company data safe? Will it be used to train OpenAI models?',
        answer: 'No. We use enterprise API tiers with strict zero data retention policies. Your confidential internal documents, customer chats, and data are never used to train public AI models.'
      },
      {
        question: 'What happens when a customer asks a complicated question the AI cannot solve?',
        answer: 'The system has automated human-in-the-loop escalation. The moment the agent detects confusion or an angry customer, it alerts your team via WhatsApp, Slack, or email with a quick summary of the issue.'
      },
      {
        question: 'Can the agent check our live database for tracking orders or bookings?',
        answer: 'Yes. Through secure tool-calling and API keys, the agent can look up order status, check slot availability, create leads in your CRM, or send verification emails.'
      },
      {
        question: 'How long does it take to build and deploy a working AI agent?',
        answer: 'A standard knowledge-based support agent takes about 10 to 14 days. More complex agents with multi-system API integrations typically take 3 to 4 weeks.'
      }
    ],
    statsHighlight: { metric: '75%+', label: 'Routine Customer Inquiries Resolved Without Human Intervention' }
  },
  {
    slug: 'ai-automation',
    title: 'AI Automation',
    category: 'AI',
    tagline: 'Connect your software stack and automate repetitive manual work.',
    summary: 'Eliminate manual data entry, invoice processing, lead qualification, and cross-platform syncs using custom n8n, Make, and Python automation workflows.',
    heroGraphicType: 'neural',
    overview: 'Most growing businesses lose dozens of hours every week copying data between Excel sheets, CRMs, WhatsApp, and email inboxes. We build custom automations that connect your tools together so your operations run smoothly in the background 24/7.',
    whatWeOffer: [
      { title: 'Automated Invoice & Document Extraction', description: 'Extract vendor details, amounts, line items, and GST numbers from PDF invoices and push them straight into accounting.' },
      { title: 'Lead Routing & CRM Sync', description: 'Capture leads from website forms, Google Ads, or Meta ads and automatically push them into WhatsApp and your CRM instantly.' },
      { title: 'Custom n8n & Make Workflows', description: 'Reliable, cost-effective automation pipelines connecting over 500+ web applications without expensive ongoing tool fees.' },
      { title: 'Email & WhatsApp Auto-Responders', description: 'Send instant, personalized confirmations, quotation receipts, and follow-up reminders to prospects.' }
    ],
    processSteps: [
      { step: '01', title: 'Workflow & Friction Audit', description: 'Mapping out where your team wastes time on manual copy-pasting, data entry, and manual follow-ups.' },
      { step: '02', title: 'Pipeline Blueprint', description: 'Selecting the right triggers, error-handling routines, and data structure schemas.' },
      { step: '03', title: 'Automation Engineering', description: 'Building custom webhooks, n8n/Make workflows, and Python parsing scripts.' },
      { step: '04', title: 'Edge-Case & Error Testing', description: 'Stress-testing the pipelines with messy inputs, network dropouts, and duplicate submissions.' },
      { step: '05', title: 'Deployment & Team Training', description: 'Setting up monitoring alerts and showing your team how to view and manage automated runs.' }
    ],
    technologies: [
      'n8n (Self-Hosted)',
      'Make.com',
      'Python Automation Scripts',
      'OpenAI Batch & Vision APIs',
      'PostgreSQL & Supabase',
      'WhatsApp Business API',
      'Google Sheets & Airtable',
      'HubSpot, Zoho & Salesforce APIs',
      'Razorpay & Stripe Webhooks',
      'Docker Containers'
    ],
    useCases: ['GST & Invoice Data Extraction', 'Instant Lead Alerts to WhatsApp/Slack', 'E-commerce Order Sync to Shipping Portals', 'Automated Client Onboarding'],
    features: ['Zero Manual Data Entry', 'Instant Failure Alerts on WhatsApp', 'Self-Hosted to Avoid Per-Task Fees', 'Full Data Privacy'],
    faqs: [
      {
        question: 'Will these automations force us to change our existing tools or software?',
        answer: 'Not at all. Our automations work in the background connecting the software you already use—like Google Sheets, Zoho, Tally, WhatsApp, or Salesforce. Your team doesn’t need to learn an entirely new software.'
      },
      {
        question: 'How do you handle messy or scanned PDF invoices with Indian GST numbers?',
        answer: 'We use modern vision AI models combined with strict regex checks to read scanned or photographed invoices. We accurately extract GSTIN, HSN codes, invoice dates, and line item totals into your accounting sheets.'
      },
      {
        question: 'Why do you often recommend self-hosted n8n over Zapier?',
        answer: 'Zapier gets very expensive quickly as your task count grows into thousands per month. With self-hosted n8n on a simple $10/month cloud server, you can run hundreds of thousands of automation runs with zero per-task fees.'
      },
      {
        question: 'What happens if a third-party website or API goes down temporarily?',
        answer: 'We build automatic retry mechanisms with error handling. If an external service is temporarily unreachable, the automation pauses, retries, and notifies your team on Slack or WhatsApp if manual attention is ever needed.'
      },
      {
        question: 'How quickly can an automation workflow be built and deployed?',
        answer: 'Simple automations (like lead alerts and form routing) are typically live within 3 to 5 business days. Complex multi-step document pipelines usually take 1 to 2 weeks.'
      },
      {
        question: 'Do we get training on how to use and adjust the automations?',
        answer: 'Yes. We provide quick Loom video walkthroughs and a live team handover session so your team knows exactly how the flows work and where to check logs.'
      }
    ],
    statsHighlight: { metric: '10x', label: 'Faster Processing Time for Repetitive Data Tasks' }
  },

  // --- CREATE ---
  {
    slug: 'video-production',
    title: 'Video Production',
    category: 'CREATE',
    tagline: 'High-impact product videos, 3D animations, and social brand showreels.',
    summary: 'From concept scripting, 3D motion design, and product demo reels to punchy social video ads tailored for Instagram Reels, YouTube, and LinkedIn.',
    heroGraphicType: 'lens',
    overview: 'People watch before they read. We create sharp, compelling videos and motion graphics that explain your product in seconds, build instant brand credibility, and convert viewers into customers.',
    whatWeOffer: [
      { title: 'Product Demo & Explainer Videos', description: 'Crisp, easy-to-understand walkthroughs showcasing software features, workflows, and physical hardware.' },
      { title: '3D Product Renders & Motion Design', description: 'Photorealistic 3D visuals highlighting your physical product’s build quality and sleek design details.' },
      { title: 'Social Video Ads & Reels', description: 'Fast-paced, hook-driven video creatives formatted for Instagram Reels, YouTube Shorts, and LinkedIn.' },
      { title: 'Showreels & Company Profiles', description: 'High-energy brand films that present your company’s story, team, and milestones with polish.' }
    ],
    processSteps: [
      { step: '01', title: 'Scripting & Creative Concept', description: 'Writing clear scripts with compelling hooks, key selling points, and visual style ideas.' },
      { step: '02', title: 'Storyboarding & Styleframes', description: 'Visualizing each scene with sketch storyboards and sample color palettes before production.' },
      { step: '03', title: 'Motion Graphics & 3D Rendering', description: 'Animating UI screens, 3D elements, typography, and motion transitions.' },
      { step: '04', title: 'Voiceover & Sound Design', description: 'Pairing engaging voiceovers, sound effects, and licensed background scores.' },
      { step: '05', title: 'Multi-Format Delivery', description: 'Exporting crisp 4K master files formatted in 16:9 for websites and 9:16 for mobile social feeds.' }
    ],
    technologies: [
      'Adobe After Effects',
      'Premiere Pro',
      'Blender 3D',
      'Cinema 4D',
      'DaVinci Resolve',
      'Figma Motion Specs',
      'Logic Pro Audio',
      'Topaz Video AI'
    ],
    useCases: ['Software Product Demos', 'Hardware & Consumer Brand Reveals', 'Performance Marketing Ads', 'Investor Presentation Videos'],
    features: ['High-Definition 4K Exports', 'Custom Sound & Voiceover', 'Mobile 9:16 & Desktop 16:9 Formats', 'Fast Turnaround Times'],
    faqs: [
      {
        question: 'Can you create videos if we do not have raw footage or a camera setup?',
        answer: 'Yes, absolutely! Most of our tech and product videos are created using 3D renders, clean motion graphics, screen recordings, stock assets, and custom vector typography.'
      },
      {
        question: 'Do you provide professional voiceovers in different accents?',
        answer: 'Yes. We arrange professional voiceover artists across Indian English, US, UK, and regional Indian languages, perfectly timed to the video animation.'
      },
      {
        question: 'How long does it take to produce a 60-second product explainer video?',
        answer: 'A standard 60-second explainer or product video typically takes about 2 to 3 weeks from script approval to final sound design and rendering.'
      },
      {
        question: 'In what formats will we receive the final video files?',
        answer: 'We provide full 4K and 1080p MP4 master files, formatted in 16:9 for YouTube and desktop websites, and 9:16 vertical cuts for Instagram Reels, WhatsApp Status, and YouTube Shorts.'
      },
      {
        question: 'How do review and feedback rounds work?',
        answer: 'We share private review links where your team can click and leave exact time-stamped comments on specific seconds. We include 2 rounds of revisions at each major stage to ensure you love the final cut.'
      },
      {
        question: 'Who owns the final video files and background music licenses?',
        answer: 'You receive 100% full commercial ownership of the delivered videos, including full commercial broadcast licenses for all background music and sound effects.'
      }
    ],
    statsHighlight: { metric: '3x', label: 'Higher Engagement on Landing Pages Featuring Video' }
  },
  {
    slug: 'content-creation',
    title: 'Content Creation',
    category: 'CREATE',
    tagline: 'Clear, authentic content that builds trust and drives business conversations.',
    summary: 'Compelling website copywriting, technical blog posts, social media carousels, and client case studies tailored for founders and growing businesses.',
    heroGraphicType: 'canvas',
    overview: 'Good content explains what you do clearly and convinces people why they should work with you. We write plain-speaking, persuasive copy and design clean visual graphics that communicate your real business value without generic marketing fluff.',
    whatWeOffer: [
      { title: 'High-Converting Website Copywriting', description: 'Direct, benefit-focused headlines, service overviews, and CTAs that guide visitors to take action.' },
      { title: 'Case Studies & Success Stories', description: 'In-depth client project write-ups detailing real problems solved, engineering approaches, and measurable results.' },
      { title: 'LinkedIn & Social Media Kits', description: 'Insightful thought leadership posts, visual carousels, and graphics that establish your company’s authority.' },
      { title: 'Technical Blogs & Guides', description: 'Well-researched engineering articles that explain complex tech topics simply and attract organic search traffic.' }
    ],
    processSteps: [
      { step: '01', title: 'Audience & Tone Alignment', description: 'Learning how your customers speak, what questions they ask, and establishing a natural brand tone.' },
      { step: '02', title: 'Content Calendar & Outlines', description: 'Planning core topics, article structures, and visual graphic concepts.' },
      { step: '03', title: 'Writing & Visual Design', description: 'Drafting clear, punchy copy and designing clean, branded visual assets in Figma.' },
      { step: '04', title: 'Review & Polish', description: 'Refining drafts based on your direct feedback and ensuring all technical details are accurate.' },
      { step: '05', title: 'Publishing & Delivery', description: 'Delivering formatted Markdown, Google Docs, and ready-to-post social media assets.' }
    ],
    technologies: [
      'Figma Design Suite',
      'Adobe Illustrator',
      'Notion Content Workspace',
      'Google Docs Collaboration',
      'SurferSEO',
      'Grammarly Business',
      'Canva Enterprise'
    ],
    useCases: ['Website Relaunches', 'LinkedIn Founder Personal Branding', 'B2B Client Case Studies', 'SEO Technical Content'],
    features: ['100% Human Written (No AI Fluff)', 'Brand Voice Guidelines', 'Editable Figma Templates', 'Quick Turnaround'],
    faqs: [
      {
        question: 'Is the content written by real humans or generated by AI?',
        answer: 'Every word is written and researched by real humans. While we use software for grammar checks and SEO research, the actual thoughts, storytelling, and messaging are crafted specifically for your audience.'
      },
      {
        question: 'How do you understand complex or niche technical subjects?',
        answer: 'We conduct short 20-minute discovery calls with your team to capture the exact technical nuances, customer pain points, and specific industry terminology before writing.'
      },
      {
        question: 'Can you help write case studies from our previous client projects?',
        answer: 'Yes! Case studies are one of the highest-converting assets for any business. We interview your team or review project logs to structure clear problem-solution-result stories.'
      },
      {
        question: 'Do you offer monthly content retainers for LinkedIn and blogs?',
        answer: 'Yes. We offer simple monthly retainers where we deliver a steady batch of researched articles, LinkedIn carousels, and newsletter issues every month.'
      },
      {
        question: 'Do you deliver graphics along with the written copy?',
        answer: 'Yes. For social posts and blogs, we design clean, custom Figma graphics and visual carousels so your posts stand out on busy feeds.'
      },
      {
        question: 'Who owns the copyright to the written content?',
        answer: 'You own 100% full commercial copyright to all written articles, social posts, and graphics upon delivery.'
      }
    ],
    statsHighlight: { metric: '100%', label: 'Human-Written, Researched & Fact-Checked Content' }
  },
  {
    slug: 'ui-ux-design',
    title: 'UI/UX Design',
    category: 'CREATE',
    tagline: 'Clean, intuitive web and mobile interfaces your users will love using.',
    summary: 'Thoughtful user research, clean wireframes, interactive Figma design systems, and responsive layouts that make complex software simple to navigate.',
    heroGraphicType: 'canvas',
    overview: 'A good interface doesn’t just look attractive—it makes work effortless. We design digital products and web apps with clear visual hierarchy, simple navigation, and zero unnecessary friction so your users get their job done without getting confused.',
    whatWeOffer: [
      { title: 'User Flows & Wireframing', description: 'Mapping out logical user journeys and page layouts to ensure seamless navigation before touching colors.' },
      { title: 'Modern UI Design in Figma', description: 'Clean, polished screens designed with attention to typography, spacing, contrast, and subtle micro-interactions.' },
      { title: 'Component Design Systems', description: 'Reusable Figma UI kits with organized color palettes, typography scales, buttons, and form inputs.' },
      { title: 'Clickable Prototypes', description: 'Interactive prototypes that let you click through the app on your phone or laptop before a single line of code is written.' }
    ],
    processSteps: [
      { step: '01', title: 'User Research & Goal Setting', description: 'Understanding your user personas, core tasks, and reviewing friction points in current systems.' },
      { step: '02', title: 'Information Architecture & Wireframes', description: 'Sketching simple layouts and structure to validate user flows early.' },
      { step: '03', title: 'High-Fidelity Visual Design', description: 'Designing final polished screens in Figma with consistent colors, fonts, and dark/light modes.' },
      { step: '04', title: 'Interactive Prototype Review', description: 'Testing the screens in a clickable prototype to gather real user feedback.' },
      { step: '05', title: 'Developer Handoff', description: 'Organizing clean Figma assets, auto-layouts, and token specifications for smooth development.' }
    ],
    technologies: [
      'Figma Enterprise',
      'Miro Flowcharts',
      'Whimsical Wireframes',
      'Adobe Illustrator',
      'Tailwind CSS Design Tokens',
      'Rive & Lottie Animations'
    ],
    useCases: ['SaaS Web Dashboards', 'Mobile App Interfaces', 'B2B Admin Portals', 'Customer Onboarding Redesigns'],
    features: ['Full Auto-Layout Figma Files', 'Reusable Design Tokens', 'Clickable Mobile & Desktop Prototypes', 'Accessibility Tested'],
    faqs: [
      {
        question: 'Do we get the full, editable Figma design files?',
        answer: 'Yes, completely. You get full edit access and ownership of all Figma files, organized with clean auto-layouts, reusable components, and documented color/typography styles.'
      },
      {
        question: 'How do you design for both mobile and desktop screens?',
        answer: 'We design responsive layouts. For every key screen, we create desktop, tablet, and mobile versions so developers have clear specifications for every screen size.'
      },
      {
        question: 'Can you redesign our existing software without breaking current workflows?',
        answer: 'Yes. We carefully audit what is currently working for your existing users, identify where they get confused, and systematically modernize the interface without disrupting daily operations.'
      },
      {
        question: 'Do you create interactive prototypes we can show investors or test with users?',
        answer: 'Yes! We link screens into interactive, clickable prototypes in Figma. You can open them on your mobile phone or laptop and experience the app just like the final product.'
      },
      {
        question: 'How long does a typical UI/UX design sprint take?',
        answer: 'A standard website or 10-15 screen MVP app design usually takes between 2 to 4 weeks, including feedback and revision cycles.'
      },
      {
        question: 'How do you ensure developers can build what you design?',
        answer: 'Because our agency has both designers and developers working together, we design with real code constraints in mind—using standard 8px grid systems and Tailwind CSS color tokens.'
      }
    ],
    statsHighlight: { metric: '2-4 Wks', label: 'Average Time From Concept to Developer-Ready Figma Files' }
  },
  {
    slug: 'branding',
    title: 'Branding',
    category: 'CREATE',
    tagline: 'Distinct brand identities that make your company instantly memorable.',
    summary: 'Strategic logo design, cohesive color palettes, typography systems, social templates, and clear brand guidelines that establish trust from day one.',
    heroGraphicType: 'brand',
    overview: 'Your brand is the reputation that precedes you. We design timeless, professional visual identities that help you look credible, stand out in crowded markets, and attract higher-paying clients with confidence.',
    whatWeOffer: [
      { title: 'Logo System & Mark', description: 'Versatile primary logos, secondary marks, and favicons crafted for clear visibility on both mobile screens and print.' },
      { title: 'Color Palette & Typography', description: 'Curated color codes (HEX, RGB, CMYK) and commercial typography pairings that reflect your company’s personality.' },
      { title: 'Brand Guidelines Playbook', description: 'A practical, easy-to-follow guide showing your team how to use logos, fonts, colors, and imagery consistently.' },
      { title: 'Business & Social Collateral', description: 'Business card layouts, letterheads, social media banners, presentation pitch decks, and brand templates.' }
    ],
    processSteps: [
      { step: '01', title: 'Brand Discovery & Positioning', description: 'Discussing your vision, target audience, competitors, and what makes your business unique.' },
      { step: '02', title: 'Creative Concept Exploration', description: 'Presenting 2 to 3 distinct visual directions with moodboards and logo mark concepts.' },
      { step: '03', title: 'Refinement & Selection', description: 'Taking your chosen direction and perfecting every curve, spacing, and font pairing.' },
      { step: '04', title: 'Collateral & Templates', description: 'Designing practical marketing collateral, business cards, pitch decks, and social banners.' },
      { step: '05', title: 'Final Handover & Asset Delivery', description: 'Packaging all vector source files, exports, and digital brand guideline PDFs.' }
    ],
    technologies: [
      'Adobe Illustrator',
      'Figma Brand Suite',
      'Adobe Photoshop',
      'Adobe InDesign',
      'Pitch & Google Slides',
      'Font Foundry Licensing'
    ],
    useCases: ['New Company & Startup Launches', 'Modernizing Established Brands', 'Product Sub-Branding', 'Investor Pitch Deck Polish'],
    features: ['High-Res Vector Formats (.AI, .SVG)', 'Digital Brand Guideline PDF', 'Print-Ready Formats', 'Social Media Starter Kit'],
    faqs: [
      {
        question: 'What file formats will we receive in the final branding package?',
        answer: 'You will receive full master vector files (.AI, .EPS, .SVG), transparent high-resolution PNGs, web-optimized WebPs, favicons, and print-ready CMYK PDFs.'
      },
      {
        question: 'How many different logo options do you show us initially?',
        answer: 'We present 2 to 3 distinct concept directions, each with its own moodboard, logo mark, and typography pairing, so you can choose the approach that best fits your vision.'
      },
      {
        question: 'What is included in the Brand Guidelines document?',
        answer: 'A clear, practical guide showing minimum logo sizes, spacing rules, color codes (HEX, RGB, CMYK), font pairings, photo style examples, and common mistakes to avoid.'
      },
      {
        question: 'Can you also design our investor pitch deck and business cards?',
        answer: 'Yes! We create customizable pitch deck templates in Google Slides or Figma, along with professional business cards, letterheads, and email signature designs.'
      },
      {
        question: 'How long does a complete branding project take?',
        answer: 'A full brand identity package typically takes between 2 to 4 weeks from initial briefing to final asset package delivery.'
      },
      {
        question: 'Who owns the copyright to the final logo and brand designs?',
        answer: 'You own 100% full commercial copyright to your logo and brand assets upon project completion. You can freely register them as trademarks.'
      }
    ],
    statsHighlight: { metric: '100%', label: 'Full Commercial Copyright Ownership Transferred to You' }
  },
  {
    slug: 'digital-marketing',
    title: 'Digital Marketing',
    category: 'CREATE',
    tagline: 'Practical, performance-focused growth campaigns that bring real business leads.',
    summary: 'Targeted Google Ads, Meta (Instagram & Facebook) campaigns, LinkedIn B2B outreach, and landing page optimization focused on genuine ROI.',
    heroGraphicType: '3d-mesh',
    overview: 'Marketing is only useful if it brings paying customers. We don’t chase vanity likes or empty impressions. We create targeted ad campaigns and high-converting landing pages that put your offer directly in front of people actively looking for your solutions.',
    whatWeOffer: [
      { title: 'Google Search & Display Ads', description: 'Capture high-intent prospects searching for your services on Google with cost-efficient keyword bidding.' },
      { title: 'Meta Ads (Instagram & Facebook)', description: 'Eye-catching image and video ads targeted at your ideal customer demographics and interests.' },
      { title: 'Landing Page & Conversion Optimization', description: 'Designing focused landing pages that convert ad clicks into genuine phone calls, form fills, and WhatsApp chats.' },
      { title: 'Transparent Performance Dashboards', description: 'Simple, real-time dashboards showing exactly how much was spent, cost per lead, and revenue generated.' }
    ],
    processSteps: [
      { step: '01', title: 'Account & Competitor Audit', description: 'Reviewing past ad performance, competitor strategies, and setting realistic cost-per-lead targets.' },
      { step: '02', title: 'Audience & Offer Strategy', description: 'Defining specific target audiences, compelling offers, and high-intent keyword lists.' },
      { step: '03', title: 'Ad Creative & Landing Page Build', description: 'Writing punchy ad copy, designing visual creatives, and setting up conversion tracking pixels.' },
      { step: '04', title: 'Campaign Launch & Daily Monitoring', description: 'Monitoring search terms, negative keywords, click-through rates, and daily ad spend.' },
      { step: '05', title: 'Weekly Reporting & Scaling', description: 'Doubling down on winning ad sets, turning off poor performers, and sharing clear weekly reports.' }
    ],
    technologies: [
      'Google Ads & Search Console',
      'Meta Ads Manager',
      'LinkedIn Campaign Manager',
      'Google Analytics 4 (GA4)',
      'Looker Studio Dashboards',
      'Server-Side Meta CAPI',
      'Hotjar & Microsoft Clarity'
    ],
    useCases: ['B2B Qualified Lead Generation', 'Local Service Business Inquiries', 'E-commerce Sales Growth', 'New Product Launch Visibility'],
    features: ['Daily Bid Optimization', 'Conversion Pixel Setup', 'Custom Lead Dashboards', 'No Lock-In Long Term Contracts'],
    faqs: [
      {
        question: 'What is a reasonable starting monthly ad budget?',
        answer: 'For Google or Meta ads in India, an initial ad spend budget of ₹30,000 to ₹75,000/month (or $1,000 - $2,500/month for international markets) is a healthy starting point to gather clear data and generate qualified inquiries.'
      },
      {
        question: 'Who pays for the actual advertising spend on Google and Meta?',
        answer: 'You pay Google and Meta directly through your own credit card or corporate account. You always retain complete ownership and transparency over your billing and ad accounts.'
      },
      {
        question: 'How quickly can we expect to start receiving leads?',
        answer: 'Search campaigns on Google can begin generating inquiries within 3 to 7 days of going live. Over the first month, we refine keywords and negative lists to bring the cost per lead down steadily.'
      },
      {
        question: 'Do you create the ad banners, copy, and videos?',
        answer: 'Yes! Our in-house creative team handles the ad copy, graphic design banners, and short video creatives so you don’t have to hire separate freelancers.'
      },
      {
        question: 'How do we track if leads are actually genuine?',
        answer: 'We configure conversion tracking right into your forms, phone calls, and WhatsApp buttons. You can see exactly which keyword or ad brought each inquiry in your weekly report.'
      },
      {
        question: 'Are we locked into long-term contracts?',
        answer: 'No. We work on simple month-to-month retainers after an initial 60-day sprint. You can pause or adjust your campaign anytime based on your business seasonality.'
      }
    ],
    statsHighlight: { metric: '3.8x', label: 'Average Return On Ad Spend Across Campaigns' }
  },
  {
    slug: 'seo',
    title: 'SEO (Search Engine Optimization)',
    category: 'CREATE',
    tagline: 'Rank higher on Google and build reliable, organic traffic that lasts.',
    summary: 'Technical website SEO, high-intent keyword research, content optimization, and clean link building that brings customers without paying for ads every day.',
    heroGraphicType: 'code',
    overview: 'Paid ads stop the moment you stop spending money, but good SEO keeps delivering qualified leads month after month. We fix technical speed and crawl errors on your website and optimize your content so Google naturally ranks your business at the top.',
    whatWeOffer: [
      { title: 'Technical SEO & Speed Fixes', description: 'Fixing crawl errors, broken links, sitemaps, mobile usability issues, and Google PageSpeed bottlenecks.' },
      { title: 'Commercial Keyword Research', description: 'Finding the exact search queries your prospective clients type into Google when they are ready to purchase.' },
      { title: 'On-Page Content Optimization', description: 'Restructuring your titles, headings, content, and metadata to help search engines understand your authority.' },
      { title: 'Google Business & Local SEO', description: 'Optimizing your Google Business Profile and local directory listings to rank at the top of local map searches.' }
    ],
    processSteps: [
      { step: '01', title: 'Complete Site Audit', description: 'Scanning your website for indexation errors, slow pages, duplicate content, and keyword ranking gaps.' },
      { step: '02', title: 'Technical Remediation', description: 'Implementing schema markup, fixing broken links, and optimizing page load speeds.' },
      { step: '03', title: 'Keyword & Content Mapping', description: 'Identifying high-value search terms and planning where they should live across your pages.' },
      { step: '04', title: 'On-Page Optimization', description: 'Rewriting meta tags, structuring H1/H2 headings, and improving internal linking between pages.' },
      { step: '05', title: 'Rank Tracking & Monthly Growth', description: 'Monitoring keyword positions on Google Search Console and delivering straightforward monthly rank reports.' }
    ],
    technologies: [
      'Google Search Console',
      'Google Analytics 4',
      'Ahrefs',
      'SEMrush',
      'Screaming Frog SEO Spider',
      'Google Lighthouse',
      'JSON-LD Schema Markup'
    ],
    useCases: ['High-Intent B2B Lead Gen', 'Local Business Google Maps Ranking', 'E-commerce Category Searches', 'Service Industry Authority'],
    features: ['100% White-Hat Techniques', 'Structured Schema Markup', 'Google Search Console Integration', 'Monthly Ranking Progress Reports'],
    faqs: [
      {
        question: 'How long does it take for SEO to show measurable results?',
        answer: 'SEO is a compounding long-term investment. Technical fixes and indexing improvements often show initial movement in 4 to 8 weeks, while solid first-page rankings for competitive keywords typically take 3 to 6 months of steady work.'
      },
      {
        question: 'Do you use safe white-hat SEO techniques that won’t get penalized by Google?',
        answer: 'Yes, 100%. We only practice ethical white-hat SEO: clean website code, helpful human-written content, proper schema tags, and genuine industry mentions. We never buy spam backlink farms.'
      },
      {
        question: 'What is included in the technical SEO fixes?',
        answer: 'We resolve slow server response times, fix mobile layout bugs, submit clean XML sitemaps, clean up robots.txt, fix canonical and 404 broken links, and add JSON-LD schema markup.'
      },
      {
        question: 'Can you help our business rank in Google Local Map 3-pack?',
        answer: 'Yes. For businesses serving specific cities or regions, Local SEO is critical. We optimize your Google Business Profile, standardize your address/phone citations across directories, and help you gather authentic client reviews.'
      },
      {
        question: 'How do we track our keyword ranking improvements?',
        answer: 'We connect Google Search Console and provide a clear monthly report showing your exact keyword ranking positions, organic impression growth, and website clicks.'
      },
      {
        question: 'Can we stop doing SEO once our website reaches the first page?',
        answer: 'Search algorithms and competitors are always updating. While top rankings have good staying power, light ongoing maintenance ensures competitors don’t overtake your top positions.'
      }
    ],
    statsHighlight: { metric: '+280%', label: 'Average Organic Traffic Growth Within 6 Months' }
  }
];
