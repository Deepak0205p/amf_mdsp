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
  tagline: "We build digital products and websites that actually grow your business.",
  description:
    "Amber Flow is an independent digital studio based in India, working with founders, startups, and growing businesses globally. We build high-speed websites, mobile apps, and custom AI automations with clean code, modern design, and zero unnecessary fluff.",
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
      description: "No generic templates or shortcuts. Every screen, animation, and interaction is designed custom to match your business goals.",
      icon: "Sparkles",
    },
    {
      title: "Clean, Scalable Code",
      description: "We take immense pride in our engineering. Fast loading speeds, rock-solid TypeScript, and architecture that scales smoothly.",
      icon: "Code2",
    },
    {
      title: "Practical AI & Automation",
      description: "We don't do AI for buzzwords. We build smart workflows and AI agents that actually save your team hours every single day.",
      icon: "Cpu",
    },
    {
      title: "Focused on Results",
      description: "A good website shouldn't just look impressive—it should bring you qualified leads, build client trust, and drive real revenue.",
      icon: "TrendingUp",
    },
  ],
};
