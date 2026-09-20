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
  tagline: "We build digital experiences that move brands forward.",
  description:
    "Amber Flow is a global creative studio at the intersection of high-end design, advanced engineering, and artificial intelligence. We partner with ambitious tech companies, visionary brands, and category leaders.",
  foundedYear: 2021,
  location: "San Francisco • London • Remote",
  email: "hello@amberflow.studio",
  phone: "+1 (415) 890-2341",
  socials: {
    twitter: "https://twitter.com",
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    instagram: "https://instagram.com",
    dribbble: "https://dribbble.com",
  },
  stats: {
    projectsCompleted: 140,
    awardsWon: 32,
    clientSatisfactionRate: 99.4,
    teamMembers: 24,
  },
  values: [
    {
      title: "Radical Aesthetics",
      description: "We refuse generic templates. Every pixels, motion layer, and micro-interaction is custom engineered.",
      icon: "Sparkles",
    },
    {
      title: "Engineered Precision",
      description: "Code quality is our pride. Ultra-fast page loads, accessible UI, and robust scalable architecture.",
      icon: "Code2",
    },
    {
      title: "AI First Innovation",
      description: "We harness AI models and intelligent automations to magnify creative output and business efficiency.",
      icon: "Cpu",
    },
    {
      title: "Outcome Obsessed",
      description: "We don't just deliver pretty pixels; we drive conversions, user engagement, and measurable revenue growth.",
      icon: "TrendingUp",
    },
  ],
};
