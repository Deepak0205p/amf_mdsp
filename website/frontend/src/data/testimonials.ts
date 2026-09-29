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
      'Amber Flow rebuilt our entire web presence on Next.js in less than 4 weeks. The site is buttery smooth, loads in under a second, and our client inquiries doubled in the very first month.',
    author: 'Rohan Mehta',
    role: 'Co-Founder & CEO',
    company: 'Veloce Logistics (Bengaluru)',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
    metric: '+110%',
    metricLabel: 'Inbound Qualified Leads',
    logoSvgText: 'VELOCE',
  },
  {
    id: '2',
    quote:
      'Deepak, Pawan, and Aman are true craftsmen. They took complete ownership of our brand UI and mobile app design. Direct communication on WhatsApp, zero fluff, and on-time delivery.',
    author: 'Pooja Sharma',
    role: 'Head of Growth',
    company: 'Nyra D2C Lifestyle (Delhi-NCR)',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop',
    metric: '+65%',
    metricLabel: 'Mobile Checkout Conversion',
    logoSvgText: 'NYRA',
  },
  {
    id: '3',
    quote:
      'Their custom AI workflow automated our customer support triage and lead classification. What used to take our team 3 hours every morning now happens instantly in the background.',
    author: 'Vikramaditya Nair',
    role: 'Founder',
    company: 'FinLeap Technologies (Mumbai)',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop',
    metric: '18 hrs',
    metricLabel: 'Weekly Team Hours Saved',
    logoSvgText: 'FINLEAP',
  },
  {
    id: '4',
    quote:
      'Finding an agency that understands both world-class design and complex full-stack engineering is rare. Working with Amber Flow felt like having our own high-speed in-house dev team.',
    author: 'Tariq Al-Mansoor',
    role: 'Managing Partner',
    company: 'Apex Global Ventures (Dubai / India)',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop',
    metric: '99.9%',
    metricLabel: 'Uptime & Reliability',
    logoSvgText: 'APEX',
  },
];
