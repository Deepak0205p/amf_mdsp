export interface PhaseProcess {
  title: string;
  description: string;
  points: string[];
  icon:
    | 'compass'
    | 'layout'
    | 'scope'
    | 'wireframe'
    | 'palette'
    | 'review'
    | 'code'
    | 'features'
    | 'speed'
    | 'launch'
    | 'seo'
    | 'handover';
}

export interface RoadmapPhase {
  badge: string;
  number: string;
  title: string;
  summary: string;
  processes: PhaseProcess[];
  youGet: string;
  weNeed: string;
}

export const PHASE_ROADMAPS: Record<string, RoadmapPhase[]> = {
  'website-development': [
    {
      badge: 'Phase 1',
      number: '01',
      title: 'Plan',
      summary: 'We agree on what to build and why before any design starts.',
      processes: [
        {
          title: 'Discovery',
          description: 'We map your business goals, target buyers, and market positioning.',
          points: ['Your goals & KPIs', 'Audience personas', 'Competitor review'],
          icon: 'compass',
        },
        {
          title: 'Sitemap',
          description: 'We organize every page and user path so visitors convert smoothly.',
          points: ['Complete page list', 'Clear navigation flow'],
          icon: 'layout',
        },
        {
          title: 'Scope',
          description: 'We lock exact deliverables, features, and build priorities.',
          points: ['Feature breakdown', 'Milestone priorities'],
          icon: 'scope',
        },
      ],
      youGet: 'Sitemap & locked project scope document',
      weNeed: 'Business details, goals, and reference sites you like',
    },
    {
      badge: 'Phase 2',
      number: '02',
      title: 'Design',
      summary: 'You see and approve the exact look before we write a line of code.',
      processes: [
        {
          title: 'Wireframes',
          description: 'We structure each page layout for clarity, hierarchy, and action.',
          points: ['Section-by-section layouts', 'Content reading order'],
          icon: 'wireframe',
        },
        {
          title: 'Visual design',
          description: 'We apply your brand typography, palette, and crisp UI styling.',
          points: ['Colours & fonts system', 'Desktop & mobile screens'],
          icon: 'palette',
        },
        {
          title: 'Review',
          description: 'We walk through the screens together and refine every detail.',
          points: ['Structured feedback pass', 'Final design sign-off'],
          icon: 'review',
        },
      ],
      youGet: 'Approved desktop & mobile UI designs',
      weNeed: 'Logo, brand assets, and timely feedback',
    },
    {
      badge: 'Phase 3',
      number: '03',
      title: 'Build',
      summary: 'We turn approved designs into a fast, responsive, editable website.',
      processes: [
        {
          title: 'Development',
          description: 'We build clean, accessible, mobile-first pages that load fast.',
          points: ['Pixel-accurate pages', 'Responsive layouts'],
          icon: 'code',
        },
        {
          title: 'Content & features',
          description: 'We connect easy content editing, lead forms, and required tools.',
          points: ['Editing system (CMS)', 'Validated forms', 'Third-party integrations'],
          icon: 'features',
        },
        {
          title: 'Testing',
          description: 'We verify performance, usability, and polish across real devices.',
          points: ['Browsers & mobile QA', 'Speed optimization'],
          icon: 'speed',
        },
      ],
      youGet: 'Interactive live preview link to test',
      weNeed: 'Final text, images, and tool/account access',
    },
    {
      badge: 'Phase 4',
      number: '04',
      title: 'Launch',
      summary: 'We ship safely to production, configure search, and support you.',
      processes: [
        {
          title: 'Go live',
          description: 'We connect your domain and verify SSL security headers.',
          points: ['Custom domain setup', 'HTTPS security'],
          icon: 'launch',
        },
        {
          title: 'Search setup',
          description: 'We prepare your site so Google indexes and reads it cleanly.',
          points: ['Page titles & meta', 'Sitemap submission'],
          icon: 'seo',
        },
        {
          title: 'Handover',
          description: 'We give you full ownership, clear documentation, and support.',
          points: ['Walkthrough training', 'Post-launch support'],
          icon: 'handover',
        },
      ],
      youGet: 'Live website, credentials & handover guide',
      weNeed: 'Domain access & final launch sign-off',
    },
  ],

  'mobile-app-development': [
    {
      badge: 'Phase 1',
      number: '01',
      title: 'Plan',
      summary: 'We define your users, core journeys, and must-have app features.',
      processes: [
        {
          title: 'Product discovery',
          description: 'We clarify your target users, core problem, and business model.',
          points: ['User journeys', 'Must-have feature list', 'Platform targets'],
          icon: 'compass',
        },
        {
          title: 'App flows',
          description: 'We map every screen transition from onboarding to key actions.',
          points: ['Navigation architecture', 'Auth & edge cases'],
          icon: 'layout',
        },
        {
          title: 'Tech scope',
          description: 'We lock backend APIs, offline needs, and store requirements.',
          points: ['API & data spec', 'Release priorities'],
          icon: 'scope',
        },
      ],
      youGet: 'App flow map & feature specification',
      weNeed: 'App goals, target audience, and reference apps',
    },
    {
      badge: 'Phase 2',
      number: '02',
      title: 'Design',
      summary: 'You test a clickable mobile prototype before engineering begins.',
      processes: [
        {
          title: 'Wireframes',
          description: 'We sketch clean thumb-friendly layouts for key user flows.',
          points: ['Core screen layouts', 'Tap hierarchy'],
          icon: 'wireframe',
        },
        {
          title: 'UI design',
          description: 'We craft native-feel iOS and Android screens with your brand style.',
          points: ['Design system', 'Light/dark states'],
          icon: 'palette',
        },
        {
          title: 'Prototype review',
          description: 'You click through the interactive prototype and approve the flow.',
          points: ['Clickable prototype', 'Final feedback pass'],
          icon: 'review',
        },
      ],
      youGet: 'Interactive prototype & approved app screens',
      weNeed: 'Brand kit, logo, and prototype feedback',
    },
    {
      badge: 'Phase 3',
      number: '03',
      title: 'Build',
      summary: 'We develop, integrate, and test the app on real iOS and Android devices.',
      processes: [
        {
          title: 'App development',
          description: 'We build smooth, fast cross-platform screens with clean state.',
          points: ['iOS & Android builds', '60fps interactions'],
          icon: 'code',
        },
        {
          title: 'Backend & features',
          description: 'We wire authentication, push notifications, payments, and APIs.',
          points: ['Auth & OTP', 'Push & offline sync', 'API integrations'],
          icon: 'features',
        },
        {
          title: 'Device testing',
          description: 'We QA performance, battery, and bugs across real devices.',
          points: ['TestFlight & APK builds', 'Bug fixing & tuning'],
          icon: 'speed',
        },
      ],
      youGet: 'Beta app builds on iOS & Android to test',
      weNeed: 'API keys, payment credentials, and test feedback',
    },
    {
      badge: 'Phase 4',
      number: '04',
      title: 'Launch',
      summary: 'We publish to both app stores and keep your app running smoothly.',
      processes: [
        {
          title: 'Store submission',
          description: 'We prepare listings, screenshots, and submit for store review.',
          points: ['App Store & Play Store', 'Privacy & metadata'],
          icon: 'launch',
        },
        {
          title: 'Analytics setup',
          description: 'We track crashes, installs, and key in-app events.',
          points: ['Crash reporting', 'Usage events'],
          icon: 'seo',
        },
        {
          title: 'Handover & support',
          description: 'We transfer builds, source code, and support post-launch updates.',
          points: ['Code & store access', 'Ongoing maintenance'],
          icon: 'handover',
        },
      ],
      youGet: 'Live store listings & full source handover',
      weNeed: 'Apple & Google developer account access',
    },
  ],

  'ai-agents': [
    {
      badge: 'Phase 1',
      number: '01',
      title: 'Discover',
      summary: 'We identify the exact repetitive tasks worth handing to AI.',
      processes: [
        {
          title: 'Task audit',
          description: 'We review your support, sales, and internal workflows for quick wins.',
          points: ['High-ROI use cases', 'Channel selection'],
          icon: 'compass',
        },
        {
          title: 'Conversation design',
          description: 'We define tone, escalation rules, and when humans step in.',
          points: ['Intent mapping', 'Human handoff rules'],
          icon: 'layout',
        },
        {
          title: 'Guardrails scope',
          description: 'We set safety limits, permissions, and success metrics.',
          points: ['Allowed actions', 'Accuracy targets'],
          icon: 'scope',
        },
      ],
      youGet: 'AI agent blueprint & conversation scope',
      weNeed: 'Common customer questions and workflow details',
    },
    {
      badge: 'Phase 2',
      number: '02',
      title: 'Train',
      summary: 'We connect your verified documents, FAQs, and business data.',
      processes: [
        {
          title: 'Data preparation',
          description: 'We clean, organize, and structure your knowledge sources.',
          points: ['SOPs & help docs', 'Chunking & indexing'],
          icon: 'wireframe',
        },
        {
          title: 'Prompt & RAG setup',
          description: 'We ground every reply in your real data with brand-matched tone.',
          points: ['Knowledge base RAG', 'System prompts'],
          icon: 'palette',
        },
        {
          title: 'Tool connections',
          description: 'We connect approved actions like CRM lookups or ticket creation.',
          points: ['CRM & API tools', 'Permission checks'],
          icon: 'review',
        },
      ],
      youGet: 'Trained agent connected to your data',
      weNeed: 'Documents, FAQs, and API/CRM access',
    },
    {
      badge: 'Phase 3',
      number: '03',
      title: 'Test',
      summary: 'We stress-test answers, edge cases, and smooth human handoff.',
      processes: [
        {
          title: 'Scenario testing',
          description: 'We simulate real, tricky, and off-topic user conversations.',
          points: ['Edge-case prompts', 'Fallback checks'],
          icon: 'code',
        },
        {
          title: 'Accuracy review',
          description: 'We score replies and eliminate inaccurate or vague answers.',
          points: ['Factuality checks', 'Tone calibration'],
          icon: 'features',
        },
        {
          title: 'Latency tuning',
          description: 'We optimize response speed so chats feel instant and natural.',
          points: ['Fast reply times', 'Handoff verification'],
          icon: 'speed',
        },
      ],
      youGet: 'QA report & sandbox chat link to try',
      weNeed: 'Feedback on sample agent conversations',
    },
    {
      badge: 'Phase 4',
      number: '04',
      title: 'Launch',
      summary: 'Your agent goes live across channels and keeps getting smarter.',
      processes: [
        {
          title: 'Channel rollout',
          description: 'We deploy the agent to your website, WhatsApp, or internal tools.',
          points: ['Web widget / WhatsApp', 'Live cutover'],
          icon: 'launch',
        },
        {
          title: 'Monitoring',
          description: 'We track resolution rates, logs, and user satisfaction.',
          points: ['Conversation logs', 'Drop-off alerts'],
          icon: 'seo',
        },
        {
          title: 'Continuous tuning',
          description: 'We refine prompts and knowledge as new questions appear.',
          points: ['Team handover', 'Ongoing improvements'],
          icon: 'handover',
        },
      ],
      youGet: 'Live AI agent & monitoring dashboard',
      weNeed: 'Channel credentials & final approval',
    },
  ],

  'ai-automation': [
    {
      badge: 'Phase 1',
      number: '01',
      title: 'Audit',
      summary: 'We pinpoint the manual busywork costing your team hours every week.',
      processes: [
        {
          title: 'Workflow audit',
          description: 'We trace repetitive tasks across emails, sheets, and CRMs.',
          points: ['Time-cost bottlenecks', 'Error-prone steps'],
          icon: 'compass',
        },
        {
          title: 'Tool inventory',
          description: 'We check what apps you use and how they share data today.',
          points: ['Existing stack review', 'API availability'],
          icon: 'layout',
        },
        {
          title: 'ROI priority',
          description: 'We rank automations by time saved and implementation speed.',
          points: ['Quick-win targets', 'Clear phase scope'],
          icon: 'scope',
        },
      ],
      youGet: 'Automation audit & priority roadmap',
      weNeed: 'Overview of daily manual tasks and tools',
    },
    {
      badge: 'Phase 2',
      number: '02',
      title: 'Map',
      summary: 'You see and approve exactly how the new workflow will run.',
      processes: [
        {
          title: 'Trigger mapping',
          description: 'We define the exact events that kick off each automation.',
          points: ['Form & email triggers', 'Schedule events'],
          icon: 'wireframe',
        },
        {
          title: 'Logic blueprint',
          description: 'We diagram branching rules, approvals, and AI parsing steps.',
          points: ['Flowchart diagram', 'Fallback paths'],
          icon: 'palette',
        },
        {
          title: 'Schema approval',
          description: 'You confirm the fields, outputs, and alert destinations.',
          points: ['Data mapping review', 'Sign-off before build'],
          icon: 'review',
        },
      ],
      youGet: 'Approved visual workflow blueprint',
      weNeed: 'Sample files, spreadsheets, and approval',
    },
    {
      badge: 'Phase 3',
      number: '03',
      title: 'Automate',
      summary: 'We connect your tools, add AI parsing, and test failure handling.',
      processes: [
        {
          title: 'Workflow build',
          description: 'We build reliable multi-step flows with webhooks and n8n/APIs.',
          points: ['Connected app nodes', 'CRM & sheet sync'],
          icon: 'code',
        },
        {
          title: 'AI steps',
          description: 'We automate reading PDFs, classifying leads, and drafting replies.',
          points: ['OCR & extraction', 'Smart routing'],
          icon: 'features',
        },
        {
          title: 'Failure testing',
          description: 'We add retries, alerts, and logging so nothing fails silently.',
          points: ['Auto-retry logic', 'Error notifications'],
          icon: 'speed',
        },
      ],
      youGet: 'Tested end-to-end automated workflows',
      weNeed: 'Tool API keys and webhook permissions',
    },
    {
      badge: 'Phase 4',
      number: '04',
      title: 'Run',
      summary: 'We switch it on, train your team, and monitor reliability.',
      processes: [
        {
          title: 'Production switch',
          description: 'We move workflows live with clean run-time safeguards.',
          points: ['Live activation', 'Initial run checks'],
          icon: 'launch',
        },
        {
          title: 'Logs & alerts',
          description: 'We set up clear dashboards so you can spot issues early.',
          points: ['Run history', 'Instant alerts'],
          icon: 'seo',
        },
        {
          title: 'Team training',
          description: 'We walk your team through managing and scaling the setup.',
          points: ['SOP documentation', 'Post-launch support'],
          icon: 'handover',
        },
      ],
      youGet: 'Live automations, SOPs & alert setup',
      weNeed: 'Team contacts for alerts & final sign-off',
    },
  ],

  'video-production': [
    {
      badge: 'Phase 1',
      number: '01',
      title: 'Brief',
      summary: 'We align on the core message, audience, and campaign goal.',
      processes: [
        {
          title: 'Creative brief',
          description: 'We define what viewers should feel, understand, and do next.',
          points: ['Key message', 'Target audience', 'Platform goals'],
          icon: 'compass',
        },
        {
          title: 'Visual direction',
          description: 'We agree on pacing, mood, and style references.',
          points: ['Look & tone refs', 'Duration & formats'],
          icon: 'layout',
        },
        {
          title: 'Deliverables plan',
          description: 'We lock exact cuts, aspect ratios, and revision rounds.',
          points: ['Output list', 'Asset checklist'],
          icon: 'scope',
        },
      ],
      youGet: 'Creative brief & production plan',
      weNeed: 'Brand goals, product details, and style refs',
    },
    {
      badge: 'Phase 2',
      number: '02',
      title: 'Script',
      summary: 'You approve the script, hook, and storyboard before editing begins.',
      processes: [
        {
          title: 'Hook & script',
          description: 'We write a tight, scroll-stopping opening and clear narrative.',
          points: ['Opening hook', 'Voiceover & captions'],
          icon: 'wireframe',
        },
        {
          title: 'Storyboard',
          description: 'We map key shots, motion moments, and on-screen graphics.',
          points: ['Frame-by-frame flow', 'Transition notes'],
          icon: 'palette',
        },
        {
          title: 'Script approval',
          description: 'We refine the story together and lock it for production.',
          points: ['Feedback pass', 'Final lock'],
          icon: 'review',
        },
      ],
      youGet: 'Approved script & visual storyboard',
      weNeed: 'Brand assets, logos, and script feedback',
    },
    {
      badge: 'Phase 3',
      number: '03',
      title: 'Produce',
      summary: 'We create visuals, edit for pacing, and layer crisp sound design.',
      processes: [
        {
          title: 'Motion & edit',
          description: 'We cut footage, animate graphics, and keep energy sharp.',
          points: ['Tight pacing', 'Kinetic typography'],
          icon: 'code',
        },
        {
          title: 'Audio & colour',
          description: 'We mix voiceover, music, SFX, and cohesive colour grading.',
          points: ['Voice & SFX mix', 'Colour grading'],
          icon: 'features',
        },
        {
          title: 'Review cuts',
          description: 'You preview the draft and we polish final frame details.',
          points: ['Captions check', 'Final adjustments'],
          icon: 'speed',
        },
      ],
      youGet: 'Draft cut preview for review',
      weNeed: 'Raw footage (if any) & edit notes',
    },
    {
      badge: 'Phase 4',
      number: '04',
      title: 'Deliver',
      summary: 'You receive crisp, platform-ready exports sized for every channel.',
      processes: [
        {
          title: 'Multi-format export',
          description: 'We render clean masters for web, Reels, Shorts, and YouTube.',
          points: ['16:9, 9:16 & 1:1 cuts', 'High-bitrate files'],
          icon: 'launch',
        },
        {
          title: 'Thumbnails & subs',
          description: 'We include readable subtitles and cover frames where needed.',
          points: ['Caption files', 'Cover options'],
          icon: 'seo',
        },
        {
          title: 'Final handover',
          description: 'We deliver organized cloud folders ready to publish.',
          points: ['Organized masters', 'Usage-ready kit'],
          icon: 'handover',
        },
      ],
      youGet: 'Final video pack for every platform',
      weNeed: 'Final approval on master cut',
    },
  ],

  'content-creation': [
    {
      badge: 'Phase 1',
      number: '01',
      title: 'Research',
      summary: 'We learn your audience, offer, and the angles that earn attention.',
      processes: [
        {
          title: 'Audience insight',
          description: 'We study buyer pain points, questions, and reading habits.',
          points: ['Core personas', 'Common objections'],
          icon: 'compass',
        },
        {
          title: 'Topic research',
          description: 'We find high-intent search and social topics worth owning.',
          points: ['Content gaps', 'Competitor scan'],
          icon: 'layout',
        },
        {
          title: 'Channel scope',
          description: 'We agree on formats for web, LinkedIn, Instagram, or blogs.',
          points: ['Format mix', 'Publishing cadence'],
          icon: 'scope',
        },
      ],
      youGet: 'Research summary & topic angles',
      weNeed: 'Offer details, past top posts, and goals',
    },
    {
      badge: 'Phase 2',
      number: '02',
      title: 'Plan',
      summary: 'You approve the content calendar, headlines, and brand tone.',
      processes: [
        {
          title: 'Editorial calendar',
          description: 'We schedule topics cleanly across weeks and campaigns.',
          points: ['Topic lineup', 'Posting order'],
          icon: 'wireframe',
        },
        {
          title: 'Tone & hooks',
          description: 'We align on voice, headlines, and clear call-to-actions.',
          points: ['Voice guidelines', 'Hook drafts'],
          icon: 'palette',
        },
        {
          title: 'Plan approval',
          description: 'You review and approve the lineup before writing starts.',
          points: ['Quick review', 'Green light'],
          icon: 'review',
        },
      ],
      youGet: 'Approved content calendar & outlines',
      weNeed: 'Brand voice notes & topic sign-off',
    },
    {
      badge: 'Phase 3',
      number: '03',
      title: 'Create',
      summary: 'We write sharp copy and pair it with clean on-brand visuals.',
      processes: [
        {
          title: 'Copywriting',
          description: 'We draft clear, engaging posts, web copy, or articles.',
          points: ['Clear structure', 'Natural SEO keywords'],
          icon: 'code',
        },
        {
          title: 'Visual design',
          description: 'We design matching carousels, graphics, and cover frames.',
          points: ['On-brand layouts', 'Readable typography'],
          icon: 'features',
        },
        {
          title: 'Review & polish',
          description: 'We proofread and apply your feedback before publishing.',
          points: ['Fact & tone check', 'Final polish'],
          icon: 'speed',
        },
      ],
      youGet: 'Ready-to-publish copy & visual assets',
      weNeed: 'Product facts & draft review feedback',
    },
    {
      badge: 'Phase 4',
      number: '04',
      title: 'Publish',
      summary: 'We schedule content smoothly and track what drives engagement.',
      processes: [
        {
          title: 'Scheduling',
          description: 'We queue approved posts cleanly across your chosen channels.',
          points: ['Optimal timing', 'Formatting checks'],
          icon: 'launch',
        },
        {
          title: 'Performance check',
          description: 'We track reach, clicks, saves, and inbound inquiries.',
          points: ['Key metrics', 'Top-post insights'],
          icon: 'seo',
        },
        {
          title: 'Next-cycle refine',
          description: 'We double down on topics that convert your audience.',
          points: ['Actionable takeaways', 'Updated topic ideas'],
          icon: 'handover',
        },
      ],
      youGet: 'Published content & performance summary',
      weNeed: 'Channel access (if we schedule) & sign-off',
    },
  ],

  'ui-ux-design': [
    {
      badge: 'Phase 1',
      number: '01',
      title: 'Research',
      summary: 'We learn what your users need and where current flows create friction.',
      processes: [
        {
          title: 'User discovery',
          description: 'We understand user goals, pain points, and key tasks.',
          points: ['Personas', 'Task priorities'],
          icon: 'compass',
        },
        {
          title: 'UX audit',
          description: 'We spot confusing navigation, clutter, and drop-off points.',
          points: ['Friction review', 'Benchmark scan'],
          icon: 'layout',
        },
        {
          title: 'Design scope',
          description: 'We list exact screens, states, and component deliverables.',
          points: ['Screen inventory', 'Success metrics'],
          icon: 'scope',
        },
      ],
      youGet: 'UX findings & screen inventory',
      weNeed: 'Product access, user insights, and goals',
    },
    {
      badge: 'Phase 2',
      number: '02',
      title: 'Wireframe',
      summary: 'You approve the layout structure and user flow before visual polish.',
      processes: [
        {
          title: 'Information map',
          description: 'We organize menus, screens, and actions logically.',
          points: ['IA hierarchy', 'User flows'],
          icon: 'wireframe',
        },
        {
          title: 'Low-fi layouts',
          description: 'We map clear greyscale blocks focused purely on usability.',
          points: ['Grid structure', 'Action placement'],
          icon: 'palette',
        },
        {
          title: 'Flow approval',
          description: 'We walk through the flows together and refine edge cases.',
          points: ['Feedback pass', 'Structure lock'],
          icon: 'review',
        },
      ],
      youGet: 'Approved wireframes & user flow map',
      weNeed: 'Feedback on navigation & key workflows',
    },
    {
      badge: 'Phase 3',
      number: '03',
      title: 'Design',
      summary: 'We create crisp UI screens, design tokens, and a clickable prototype.',
      processes: [
        {
          title: 'High-fi screens',
          description: 'We apply colour, typography, and clear visual hierarchy.',
          points: ['Desktop & mobile UI', 'Accessible contrast'],
          icon: 'code',
        },
        {
          title: 'UI kit & states',
          description: 'We design reusable components, hover, empty, and error states.',
          points: ['Reusable components', 'Interactive states'],
          icon: 'features',
        },
        {
          title: 'Prototype test',
          description: 'You click through the real flow to catch UX gaps early.',
          points: ['Clickable prototype', 'Usability refinements'],
          icon: 'speed',
        },
      ],
      youGet: 'Polished UI screens & clickable prototype',
      weNeed: 'Brand guidelines & prototype feedback',
    },
    {
      badge: 'Phase 4',
      number: '04',
      title: 'Handover',
      summary: 'We deliver organized, developer-ready files with clear specs.',
      processes: [
        {
          title: 'Spec cleanup',
          description: 'We document spacing, typography, colours, and layout rules.',
          points: ['Design tokens', 'Responsive specs'],
          icon: 'launch',
        },
        {
          title: 'Asset export',
          description: 'We prepare clean icons, illustrations, and exportable media.',
          points: ['SVG & image assets', 'Naming consistency'],
          icon: 'seo',
        },
        {
          title: 'Dev walkthrough',
          description: 'We align with your engineers to ensure accurate build quality.',
          points: ['Handoff call', 'QA design support'],
          icon: 'handover',
        },
      ],
      youGet: 'Developer-ready Figma files & specs',
      weNeed: 'Developer contact for smooth handoff',
    },
  ],

  branding: [
    {
      badge: 'Phase 1',
      number: '01',
      title: 'Discover',
      summary: 'We understand your business story, audience, and market position.',
      processes: [
        {
          title: 'Brand discovery',
          description: 'We uncover your core values, personality, and differentiators.',
          points: ['Brand story', 'Core values'],
          icon: 'compass',
        },
        {
          title: 'Market audit',
          description: 'We study competitor visuals so your brand stands apart cleanly.',
          points: ['Visual landscape', 'Positioning gap'],
          icon: 'layout',
        },
        {
          title: 'Moodboard',
          description: 'We align on visual inspiration, tone, and aesthetic cues.',
          points: ['Style references', 'Creative guardrails'],
          icon: 'scope',
        },
      ],
      youGet: 'Brand positioning brief & moodboard',
      weNeed: 'Business background, values, and likes',
    },
    {
      badge: 'Phase 2',
      number: '02',
      title: 'Explore',
      summary: 'You choose a distinct creative direction from tailored concepts.',
      processes: [
        {
          title: 'Concept sketching',
          description: 'We explore original mark ideas rooted in your positioning.',
          points: ['Distinct directions', 'Meaningful symbols'],
          icon: 'wireframe',
        },
        {
          title: 'Logo options',
          description: 'We present clean logo concepts shown in real-world mockups.',
          points: ['Mark & wordmark', 'Context previews'],
          icon: 'palette',
        },
        {
          title: 'Direction pick',
          description: 'You select the strongest concept and we refine the details.',
          points: ['Refinement round', 'Final approval'],
          icon: 'review',
        },
      ],
      youGet: 'Chosen brand direction & refined logo',
      weNeed: 'Clear feedback on your preferred concept',
    },
    {
      badge: 'Phase 3',
      number: '03',
      title: 'Design',
      summary: 'We build your complete logo, colour palette, typography, and visuals.',
      processes: [
        {
          title: 'Logo system',
          description: 'We finalize primary, stacked, icon, and monochrome lockups.',
          points: ['Grid precision', 'Responsive lockups'],
          icon: 'code',
        },
        {
          title: 'Palette & type',
          description: 'We pair signature colours with expressive, readable fonts.',
          points: ['Accessible contrast', 'Font hierarchy'],
          icon: 'features',
        },
        {
          title: 'Brand collateral',
          description: 'We extend the identity to social kits, cards, or pitch decks.',
          points: ['Social templates', 'Visual consistency'],
          icon: 'speed',
        },
      ],
      youGet: 'Complete visual identity system',
      weNeed: 'Final approval on colours & lockups',
    },
    {
      badge: 'Phase 4',
      number: '04',
      title: 'Deliver',
      summary: 'You receive every file format plus a clear brand usage guide.',
      processes: [
        {
          title: 'Asset library',
          description: 'We export vector and raster files for web, print, and social.',
          points: ['SVG, PNG, PDF & EPS', 'Dark/light variants'],
          icon: 'launch',
        },
        {
          title: 'Brand guidelines',
          description: 'We document logo rules, spacing, colours, and font usage.',
          points: ['Clear PDF guide', 'Do & don’t rules'],
          icon: 'seo',
        },
        {
          title: 'Handover',
          description: 'We organize everything cleanly so your team can launch fast.',
          points: ['Structured cloud kit', 'Launch support'],
          icon: 'handover',
        },
      ],
      youGet: 'Full brand kit & usage guidelines PDF',
      weNeed: 'Final sign-off on identity files',
    },
  ],

  'digital-marketing': [
    {
      badge: 'Phase 1',
      number: '01',
      title: 'Audit',
      summary: 'We review your offer, audience, funnel, and ad budget first.',
      processes: [
        {
          title: 'Offer & funnel audit',
          description: 'We check what converts today and where leads drop off.',
          points: ['Offer clarity', 'Landing page gaps'],
          icon: 'compass',
        },
        {
          title: 'Audience targeting',
          description: 'We map high-intent buyer segments across Google and Meta.',
          points: ['Keyword intent', 'Audience profiles'],
          icon: 'layout',
        },
        {
          title: 'Budget plan',
          description: 'We set realistic spend splits, KPIs, and testing priorities.',
          points: ['Channel allocation', 'Target CPA / ROAS'],
          icon: 'scope',
        },
      ],
      youGet: 'Marketing audit & campaign plan',
      weNeed: 'Offer details, budget, and past ad access',
    },
    {
      badge: 'Phase 2',
      number: '02',
      title: 'Setup',
      summary: 'We build high-converting ads, landing pages, and clean tracking.',
      processes: [
        {
          title: 'Ad creatives & copy',
          description: 'We produce scroll-stopping hooks, visuals, and sharp ad copy.',
          points: ['Multiple hook tests', 'Platform sizing'],
          icon: 'wireframe',
        },
        {
          title: 'Landing page',
          description: 'We align message match so clicks turn into real inquiries.',
          points: ['Focused CTA layout', 'Mobile speed'],
          icon: 'palette',
        },
        {
          title: 'Tracking & pixels',
          description: 'We wire GA4, conversion events, and clean attribution tags.',
          points: ['Conversion tracking', 'Pixel verification'],
          icon: 'review',
        },
      ],
      youGet: 'Ready ads, landing page & verified tracking',
      weNeed: 'Ad account, domain, and brand assets',
    },
    {
      badge: 'Phase 3',
      number: '03',
      title: 'Launch',
      summary: 'Campaigns go live on Google and Meta with active monitoring.',
      processes: [
        {
          title: 'Campaign rollout',
          description: 'We launch structured search and social ad sets smoothly.',
          points: ['Google Search ads', 'Meta ad sets'],
          icon: 'code',
        },
        {
          title: 'Retargeting flows',
          description: 'We bring warm visitors back with tailored follow-up ads.',
          points: ['Warm audiences', 'Lead capture'],
          icon: 'features',
        },
        {
          title: 'Initial tuning',
          description: 'We monitor early clicks and pause underperforming angles fast.',
          points: ['Spend pacing', 'Early signal checks'],
          icon: 'speed',
        },
      ],
      youGet: 'Live campaigns driving qualified clicks',
      weNeed: 'Billing active on ad accounts',
    },
    {
      badge: 'Phase 4',
      number: '04',
      title: 'Improve',
      summary: 'We optimize continuously and report clearly what you got.',
      processes: [
        {
          title: 'A/B testing',
          description: 'We test new hooks, creatives, and audiences systematically.',
          points: ['Creative iteration', 'Cost reduction'],
          icon: 'launch',
        },
        {
          title: 'KPI reporting',
          description: 'We share plain-English summaries of leads, cost, and return.',
          points: ['Lead quality', 'ROAS & CPA'],
          icon: 'seo',
        },
        {
          title: 'Scale winners',
          description: 'We shift budget toward the highest-performing campaigns.',
          points: ['Smart scaling', 'Monthly roadmap'],
          icon: 'handover',
        },
      ],
      youGet: 'Clear KPI reports & optimized growth',
      weNeed: 'Quick feedback on incoming lead quality',
    },
  ],

  seo: [
    {
      badge: 'Phase 1',
      number: '01',
      title: 'Audit',
      summary: 'We find the exact technical and content issues holding your site back.',
      processes: [
        {
          title: 'Technical crawl',
          description: 'We check indexing, broken links, redirects, and site health.',
          points: ['Crawl errors', 'Index coverage'],
          icon: 'compass',
        },
        {
          title: 'Keyword gap review',
          description: 'We find high-intent searches your competitors win today.',
          points: ['Search intent map', 'Quick-win terms'],
          icon: 'layout',
        },
        {
          title: 'Priority plan',
          description: 'We rank fixes by biggest traffic and lead impact.',
          points: ['Impact ranking', 'Clear roadmap'],
          icon: 'scope',
        },
      ],
      youGet: 'SEO audit & prioritized fix list',
      weNeed: 'Search Console & analytics access',
    },
    {
      badge: 'Phase 2',
      number: '02',
      title: 'Fix',
      summary: 'We solve speed, mobile, and crawl problems so Google trusts your site.',
      processes: [
        {
          title: 'Error cleanup',
          description: 'We fix 404s, bad redirects, duplicate tags, and broken links.',
          points: ['Clean URLs', 'Sitemap & robots'],
          icon: 'wireframe',
        },
        {
          title: 'Speed & mobile',
          description: 'We improve Core Web Vitals and responsive usability.',
          points: ['Faster load times', 'Mobile-first checks'],
          icon: 'palette',
        },
        {
          title: 'Schema setup',
          description: 'We add structured data to help earn rich search results.',
          points: ['JSON-LD markup', 'Validation check'],
          icon: 'review',
        },
      ],
      youGet: 'Clean, fast, crawl-ready website',
      weNeed: 'Site/repo access to apply fixes',
    },
    {
      badge: 'Phase 3',
      number: '03',
      title: 'Optimise',
      summary: 'We sharpen target pages and publish helpful rank-ready content.',
      processes: [
        {
          title: 'On-page SEO',
          description: 'We rewrite titles, headings, and meta tags for higher CTR.',
          points: ['Clear H1/H2 structure', 'Meta descriptions'],
          icon: 'code',
        },
        {
          title: 'Internal linking',
          description: 'We connect key pages logically so authority flows cleanly.',
          points: ['Topic clusters', 'Anchor clarity'],
          icon: 'features',
        },
        {
          title: 'Content updates',
          description: 'We create and refresh content matched to real buyer queries.',
          points: ['Helpful articles', 'FAQ coverage'],
          icon: 'speed',
        },
      ],
      youGet: 'Optimized pages & fresh SEO content',
      weNeed: 'Approval on target topics & copy',
    },
    {
      badge: 'Phase 4',
      number: '04',
      title: 'Grow',
      summary: 'We track rankings and qualified leads, then keep refining.',
      processes: [
        {
          title: 'Index check',
          description: 'We verify updated pages are crawled and indexed cleanly.',
          points: ['Google indexing', 'Coverage alerts'],
          icon: 'launch',
        },
        {
          title: 'Rankings & leads',
          description: 'We monitor organic traffic, positions, and real conversions.',
          points: ['Keyword tracking', 'Lead attribution'],
          icon: 'seo',
        },
        {
          title: 'Ongoing refine',
          description: 'We iterate on pages climbing toward top positions.',
          points: ['Monthly insights', 'Next-step tweaks'],
          icon: 'handover',
        },
      ],
      youGet: 'Clear ranking & traffic growth reports',
      weNeed: 'Feedback on organic lead quality',
    },
  ],
};

export function getPhaseRoadmap(slug: string): RoadmapPhase[] | null {
  return PHASE_ROADMAPS[slug] ?? null;
}
