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
};

export function getPhaseRoadmap(slug: string): RoadmapPhase[] | null {
  return PHASE_ROADMAPS[slug] ?? null;
}
