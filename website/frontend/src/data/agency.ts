export interface AgencyInfo {
  name: string;
  tagline: string;
  description: string;
  foundedYear: number;
  location: string;
  email: string;
  phone: string;
  socials: {
    twitter: string;
    github: string;
    linkedin: string;
    instagram: string;
    dribbble: string;
  };
  stats: {
    projectsCompleted: number;
    awardsWon: number;
    clientSatisfactionRate: number;
    teamMembers: number;
  };
  values: {
    title: string;
    description: string;
    icon: string;
  }[];
}

export const agencyData: AgencyInfo = {
  name: "AMBER FLOW",
  tagline: "Custom websites, mobile apps, and practical AI automations that actually help your business grow.",
  description:
    "Amber Flow is an independent digital studio based in India. We partner with founders, business owners, and growing enterprises across India and globally. We build lightning-fast websites, robust mobile apps, and custom AI automations with clean code, modern design, and 100% transparent communication.",
  foundedYear: 2024,
  location: "India • Serving Clients Globally",
  email: "amberflow2026@gmail.com",
  phone: "+91 98765 43210",
  socials: {
    twitter: "https://twitter.com",
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    instagram: "https://instagram.com",
    dribbble: "https://dribbble.com",
  },
  stats: {
    projectsCompleted: 48,
    awardsWon: 12,
    clientSatisfactionRate: 99.2,
    teamMembers: 8,
  },
  values: [
    {
      title: "Built From Scratch",
      description: "No readymade themes or copied templates. Every screen, animation, and flow is crafted custom to suit your business requirements.",
      icon: "Sparkles",
    },
    {
      title: "Clean, Scalable Code",
      description: "We take immense pride in our engineering. Fast loading speeds, robust TypeScript, and clean architecture that scales effortlessly as you grow.",
      icon: "Code2",
    },
    {
      title: "Practical AI & Automations",
      description: "No useless AI gimmicks. We build smart workflows and AI agents that automate routine tasks and save your team real working hours daily.",
      icon: "Cpu",
    },
    {
      title: "Focused on Real Business ROI",
      description: "A great website shouldn't just look fancy—it must build trust, generate qualified inquiries, and drive genuine revenue growth.",
      icon: "TrendingUp",
    },
  ],
};
