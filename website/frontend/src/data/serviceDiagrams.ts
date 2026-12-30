export interface DiagramCard {
  id: string;
  label: string;
  mockup: string;
  description: string;
}

export interface ServiceDiagramConfig {
  slug: string;
  serviceLabel: string;
  hubIcon:
    | 'globe'
    | 'smartphone'
    | 'sparkles'
    | 'workflow'
    | 'video'
    | 'file-text'
    | 'layout'
    | 'award'
    | 'megaphone'
    | 'search';
  alt: string;
  cards: [DiagramCard, DiagramCard, DiagramCard, DiagramCard];
}

export const SERVICE_DIAGRAMS: Record<string, ServiceDiagramConfig> = {
  'website-development': {
    slug: 'website-development',
    serviceLabel: 'Websites',
    hubIcon: 'globe',
    alt: 'Four-step Websites process diagram: 1 Plan with a sitemap tree, 2 Design with a page wireframe turning coloured, 3 Build with a browser showing code lines, 4 Launch with a live site and green tick.',
    cards: [
      { id: 'plan', label: 'Plan', mockup: 'web-sitemap', description: 'Sitemap tree' },
      { id: 'design', label: 'Design', mockup: 'web-wireframe', description: 'Page wireframe turning coloured' },
      { id: 'build', label: 'Build', mockup: 'web-code', description: 'Browser with code lines' },
      { id: 'launch', label: 'Launch', mockup: 'web-launch', description: 'Live site with green tick' },
    ],
  },
  'mobile-app-development': {
    slug: 'mobile-app-development',
    serviceLabel: 'Mobile apps',
    hubIcon: 'smartphone',
    alt: 'Four-step Mobile apps process diagram: 1 Plan with a feature checklist, 2 Design with a phone prototype, 3 Build with two phones syncing, 4 Launch with an app store card.',
    cards: [
      { id: 'plan', label: 'Plan', mockup: 'pending', description: 'Feature checklist' },
      { id: 'design', label: 'Design', mockup: 'pending', description: 'Phone prototype with tap' },
      { id: 'build', label: 'Build', mockup: 'pending', description: 'Two phones syncing' },
      { id: 'launch', label: 'Launch', mockup: 'pending', description: 'App store card with download button' },
    ],
  },
  'ai-agents': {
    slug: 'ai-agents',
    serviceLabel: 'AI agents',
    hubIcon: 'sparkles',
    alt: 'Four-step AI agents process diagram: 1 Discover, 2 Train, 3 Test, 4 Launch.',
    cards: [
      { id: 'discover', label: 'Discover', mockup: 'pending', description: 'Task list with one highlighted' },
      { id: 'train', label: 'Train', mockup: 'pending', description: 'Documents flowing into a node' },
      { id: 'test', label: 'Test', mockup: 'pending', description: 'Chat bubbles with tick' },
      { id: 'launch', label: 'Launch', mockup: 'pending', description: 'Live chat widget' },
    ],
  },
  'ai-automation': {
    slug: 'ai-automation',
    serviceLabel: 'AI automation',
    hubIcon: 'workflow',
    alt: 'Four-step AI automation process diagram: 1 Audit, 2 Map, 3 Automate, 4 Run.',
    cards: [
      { id: 'audit', label: 'Audit', mockup: 'pending', description: 'Clock over messy spreadsheets' },
      { id: 'map', label: 'Map', mockup: 'pending', description: 'Flowchart' },
      { id: 'automate', label: 'Automate', mockup: 'pending', description: 'Connected app nodes' },
      { id: 'run', label: 'Run', mockup: 'pending', description: 'Dashboard with alerts' },
    ],
  },
  'video-production': {
    slug: 'video-production',
    serviceLabel: 'Video production',
    hubIcon: 'video',
    alt: 'Four-step Video production process diagram: 1 Brief, 2 Script, 3 Produce, 4 Deliver.',
    cards: [
      { id: 'brief', label: 'Brief', mockup: 'pending', description: 'Notes card' },
      { id: 'script', label: 'Script', mockup: 'pending', description: 'Storyboard frames' },
      { id: 'produce', label: 'Produce', mockup: 'pending', description: 'Editing timeline' },
      { id: 'deliver', label: 'Deliver', mockup: 'pending', description: 'Three aspect-ratio frames' },
    ],
  },
  'content-creation': {
    slug: 'content-creation',
    serviceLabel: 'Content creation',
    hubIcon: 'file-text',
    alt: 'Four-step Content creation process diagram: 1 Research, 2 Plan, 3 Create, 4 Publish.',
    cards: [
      { id: 'research', label: 'Research', mockup: 'pending', description: 'Search bar and audience avatars' },
      { id: 'plan', label: 'Plan', mockup: 'pending', description: 'Content calendar' },
      { id: 'create', label: 'Create', mockup: 'pending', description: 'Text editor and carousel' },
      { id: 'publish', label: 'Publish', mockup: 'pending', description: 'Post with rising chart' },
    ],
  },
  'ui-ux-design': {
    slug: 'ui-ux-design',
    serviceLabel: 'UI/UX design',
    hubIcon: 'layout',
    alt: 'Four-step UI/UX design process diagram: 1 Research, 2 Wireframe, 3 Design, 4 Handover.',
    cards: [
      { id: 'research', label: 'Research', mockup: 'pending', description: 'User persona card' },
      { id: 'wireframe', label: 'Wireframe', mockup: 'pending', description: 'Grey layout blocks' },
      { id: 'design', label: 'Design', mockup: 'pending', description: 'Colour swatches and screens' },
      { id: 'handover', label: 'Handover', mockup: 'pending', description: 'Component specs' },
    ],
  },
  branding: {
    slug: 'branding',
    serviceLabel: 'Branding',
    hubIcon: 'award',
    alt: 'Four-step Branding process diagram: 1 Discover, 2 Explore, 3 Design, 4 Deliver.',
    cards: [
      { id: 'discover', label: 'Discover', mockup: 'pending', description: 'Moodboard' },
      { id: 'explore', label: 'Explore', mockup: 'pending', description: 'Three logo options' },
      { id: 'design', label: 'Design', mockup: 'pending', description: 'Logo grid, palette, type' },
      { id: 'deliver', label: 'Deliver', mockup: 'pending', description: 'Brand guide and file folder' },
    ],
  },
  'digital-marketing': {
    slug: 'digital-marketing',
    serviceLabel: 'Digital marketing',
    hubIcon: 'megaphone',
    alt: 'Four-step Digital marketing process diagram: 1 Audit, 2 Setup, 3 Launch, 4 Improve.',
    cards: [
      { id: 'audit', label: 'Audit', mockup: 'pending', description: 'Magnifier over chart' },
      { id: 'setup', label: 'Setup', mockup: 'pending', description: 'Ad and landing page' },
      { id: 'launch', label: 'Launch', mockup: 'pending', description: 'Search and social ad cards' },
      { id: 'improve', label: 'Improve', mockup: 'pending', description: 'A/B bars and report' },
    ],
  },
  seo: {
    slug: 'seo',
    serviceLabel: 'SEO',
    hubIcon: 'search',
    alt: 'Four-step SEO process diagram: 1 Audit, 2 Fix, 3 Optimise, 4 Grow.',
    cards: [
      { id: 'audit', label: 'Audit', mockup: 'pending', description: 'Site health score' },
      { id: 'fix', label: 'Fix', mockup: 'pending', description: 'Errors turning into ticks' },
      { id: 'optimise', label: 'Optimise', mockup: 'pending', description: 'Page title and keywords' },
      { id: 'grow', label: 'Grow', mockup: 'pending', description: 'Traffic line rising' },
    ],
  },
};

export function getServiceDiagram(slug: string): ServiceDiagramConfig {
  return SERVICE_DIAGRAMS[slug] ?? SERVICE_DIAGRAMS['website-development'];
}
