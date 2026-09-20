export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
  metric: string;
  metricLabel: string;
  logoSvgText: string;
}

export const testimonialsData: Testimonial[] = [
  {
    id: '1',
    quote:
      'Amber Flow transformed our static SaaS site into an electric, high-converting scrollytelling flagship. Our enterprise demo bookings jumped by 184% within three weeks of launch.',
    author: 'Dr. Elena Rostova',
    role: 'Chief Technology Officer',
    company: 'Lumina AI',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop',
    metric: '+184%',
    metricLabel: 'Enterprise Demo Conversions',
    logoSvgText: 'LUMINA',
  },
  {
    id: '2',
    quote:
      'The 3D hypercar configurator and GSAP animations were pivotal in selling out our initial vehicle pre-order run. They operate at the pinnacle of digital craftsmanship.',
    author: 'Marcus Vance',
    role: 'Head of Global Marketing',
    company: 'Apex Motors',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop',
    metric: '$85M',
    metricLabel: 'Pre-Orders Generated',
    logoSvgText: 'APEX',
  },
  {
    id: '3',
    quote:
      'Working with Amber Flow felt like having an elite team of Silicon Valley product designers and senior engineers inside our slack channels. Flawless execution from day one.',
    author: 'Sarah Jenkins',
    role: 'VP of Product',
    company: 'Pulse Fintech',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200&auto=format&fit=crop',
    metric: '4.9★',
    metricLabel: 'App Store Rating',
    logoSvgText: 'PULSE',
  },
  {
    id: '4',
    quote:
      'Our rebrand and web launch with Amber Flow positioned us as the undisputed market leader in Swiss horology e-commerce. Their attention to motion and detail is unmatched.',
    author: 'Henri Laurent',
    role: 'Managing Director',
    company: 'Chronos Geneva',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop',
    metric: '+215%',
    metricLabel: 'Direct E-Commerce Sales',
    logoSvgText: 'CHRONOS',
  },
];
