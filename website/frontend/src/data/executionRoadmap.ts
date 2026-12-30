export interface RoadmapStep {
  title: string;
  description: string;
}

export const DEFAULT_EXECUTION_STEPS: RoadmapStep[] = [
  { title: 'Plan', description: 'We agree on your goals, scope and timeline.' },
  { title: 'Design', description: 'You see and approve the direction before we build.' },
  { title: 'Build', description: 'We develop and test everything with you.' },
  { title: 'Launch', description: 'We go live and support you.' },
];

export const EXECUTION_ROADMAP_BY_SLUG: Record<string, RoadmapStep[]> = {
  'website-development': [
    { title: 'Plan', description: 'We agree on your goals, pages and timeline.' },
    { title: 'Design', description: 'You see and approve the look before we build.' },
    { title: 'Build', description: 'We develop a fast, mobile-friendly site you can edit.' },
    { title: 'Launch', description: 'We test, go live and support you.' },
  ],
  'mobile-app-development': [
    { title: 'Plan', description: 'We define your users and must-have features.' },
    { title: 'Design', description: 'You try a clickable prototype.' },
    { title: 'Build', description: 'We develop and test the app with you.' },
    { title: 'Launch', description: 'We publish to the app stores and support you.' },
  ],
  'ai-agents': [
    { title: 'Discover', description: 'We find the tasks worth handing to AI.' },
    { title: 'Train', description: 'We connect your documents and data.' },
    { title: 'Test', description: 'We check answers and human handover.' },
    { title: 'Launch', description: 'The agent goes live and keeps improving.' },
  ],
  'ai-automation': [
    { title: 'Audit', description: 'We find the manual work costing you time.' },
    { title: 'Map', description: 'You approve how the new workflow will run.' },
    { title: 'Automate', description: 'We connect your tools and test failures.' },
    { title: 'Run', description: 'We train your team and monitor it.' },
  ],
  'video-production': [
    { title: 'Brief', description: 'We agree on the message and audience.' },
    { title: 'Script', description: 'You approve the script and storyboard.' },
    { title: 'Produce', description: 'We create, edit and add sound.' },
    { title: 'Deliver', description: 'You get versions for each platform.' },
  ],
  'content-creation': [
    { title: 'Research', description: 'We learn your audience and offer.' },
    { title: 'Plan', description: 'You approve topics and tone.' },
    { title: 'Create', description: 'We write and design, then you review.' },
    { title: 'Publish', description: 'We schedule content and track results.' },
  ],
  'ui-ux-design': [
    { title: 'Research', description: 'We learn what your users need.' },
    { title: 'Wireframe', description: 'You approve the structure and flow.' },
    { title: 'Design', description: 'We create screens and a clickable prototype.' },
    { title: 'Handover', description: 'We test and deliver developer-ready files.' },
  ],
  branding: [
    { title: 'Discover', description: 'We understand your business and market.' },
    { title: 'Explore', description: 'You choose a creative direction.' },
    { title: 'Design', description: 'We build your logo, colours and fonts.' },
    { title: 'Deliver', description: 'You get all files and a usage guide.' },
  ],
  'digital-marketing': [
    { title: 'Audit', description: 'We check your offer, audience and budget.' },
    { title: 'Setup', description: 'We build ads, landing page and tracking.' },
    { title: 'Launch', description: 'Campaigns go live on Google and Meta.' },
    { title: 'Improve', description: 'We optimise and report what you got.' },
  ],
  seo: [
    { title: 'Audit', description: 'We find what is holding your site back.' },
    { title: 'Fix', description: 'We solve speed and crawl problems.' },
    { title: 'Optimise', description: 'We improve pages and publish content.' },
    { title: 'Grow', description: 'We track rankings and leads, then refine.' },
  ],
};

export function getExecutionSteps(slug: string): RoadmapStep[] {
  return EXECUTION_ROADMAP_BY_SLUG[slug] ?? DEFAULT_EXECUTION_STEPS;
}
