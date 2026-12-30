export interface PhaseProcess {
  title: string;
  points: string[];
}

export interface RoadmapPhase {
  badge: string;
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
      title: 'Plan',
      summary: 'We agree on what to build and why.',
      processes: [
        {
          title: 'Discovery',
          points: ['your goals', 'your audience', 'competitor review'],
        },
        {
          title: 'Sitemap',
          points: ['page list', 'navigation'],
        },
        {
          title: 'Scope',
          points: ['features', 'priorities'],
        },
      ],
      youGet: 'sitemap and scope document',
      weNeed: 'business details, examples you like',
    },
    {
      badge: 'Phase 2',
      title: 'Design',
      summary: 'You see it before we build it.',
      processes: [
        {
          title: 'Wireframes',
          points: ['page layouts', 'content order'],
        },
        {
          title: 'Visual design',
          points: ['colours and fonts', 'desktop and mobile screens'],
        },
        {
          title: 'Review',
          points: ['your feedback', 'final approval'],
        },
      ],
      youGet: 'approved designs',
      weNeed: 'logo, brand assets, feedback',
    },
    {
      badge: 'Phase 3',
      title: 'Build',
      summary: 'We turn the design into a working site.',
      processes: [
        {
          title: 'Development',
          points: ['pages', 'responsive layouts'],
        },
        {
          title: 'Content and features',
          points: ['editing system', 'forms', 'integrations'],
        },
        {
          title: 'Testing',
          points: ['browsers and devices', 'speed'],
        },
      ],
      youGet: 'a preview link to try',
      weNeed: 'text, images, account access',
    },
    {
      badge: 'Phase 4',
      title: 'Launch',
      summary: 'We go live and support you.',
      processes: [
        {
          title: 'Go live',
          points: ['domain', 'security (HTTPS)'],
        },
        {
          title: 'Search setup',
          points: ['page titles', 'sitemap submission'],
        },
        {
          title: 'Handover',
          points: ['training', 'support'],
        },
      ],
      youGet: 'live website and access details',
      weNeed: 'domain access, final sign-off',
    },
  ],
};

export function getPhaseRoadmap(slug: string): RoadmapPhase[] | null {
  return PHASE_ROADMAPS[slug] ?? null;
}
