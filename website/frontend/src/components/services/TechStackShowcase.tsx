'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Code2, 
  Cpu, 
  Database, 
  Globe, 
  Layers, 
  Sparkles, 
  Terminal, 
  Zap, 
  Box, 
  Atom,
  Server,
  Cloud,
  Smartphone,
  Video,
  PenTool,
  Search,
  BarChart3,
  Flame,
  Shield,
  Palette,
  Workflow
} from 'lucide-react';

interface TechStackShowcaseProps {
  technologies: string[];
}

const FramerIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M4 0h16v8h-8zM4 8h8l8 8H4zM4 16h8v8z" />
  </svg>
);

const VercelIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 1155 1000" fill="currentColor" className={className}>
    <path d="m577.3 0 577.4 1000H0z" />
  </svg>
);

const ThreeJsIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polygon points="12 2 3 19.5 21 19.5" />
    <line x1="12" y1="2" x2="12" y2="13" />
    <line x1="3" y1="19.5" x2="12" y2="13" />
    <line x1="21" y1="19.5" x2="12" y2="13" />
    <polygon points="12 13 3 19.5 12 16.5" fill="currentColor" fillOpacity="0.2" />
    <polygon points="12 13 21 19.5 12 16.5" fill="currentColor" fillOpacity="0.4" />
  </svg>
);

const GsapIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M8 3h6v6.5a1.5 1.5 0 0 0 .5 1.1l3.2 3.1a4 4 0 0 1 1.2 2.8 4.5 4.5 0 0 1-4.5 4.5c-1.8 0-3.4-.9-4.2-2.5L7 13.5V3z" fill="currentColor" fillOpacity="0.18" />
    <path d="M4 7h2" />
    <path d="M3 11h3" />
    <path d="M4 15h2" />
  </svg>
);

const getTechMeta = (tech: string) => {
  const lower = tech.toLowerCase();
  if (lower.includes('motion') || lower.includes('framer')) return { icon: FramerIcon };
  if (lower.includes('edge') || lower.includes('vercel')) return { icon: VercelIcon };
  if (lower.includes('three') || lower.includes('webgl') || lower.includes('canvas')) return { icon: ThreeJsIcon };
  if (lower.includes('gsap') || lower.includes('scrolltrigger')) return { icon: GsapIcon };
  if (lower.includes('next')) return { icon: Globe };
  if (lower.includes('type') || lower.includes('script')) return { icon: Code2 };
  if (lower.includes('tailwind') || lower.includes('css')) return { icon: Layers };
  if (lower.includes('sql') || lower.includes('data') || lower.includes('prisma') || lower.includes('mongo') || lower.includes('redis') || lower.includes('vector') || lower.includes('pinecone') || lower.includes('qdrant') || lower.includes('supabase')) return { icon: Database };
  if (lower.includes('cloud') || lower.includes('aws') || lower.includes('cloudflare')) return { icon: Cloud };
  if (lower.includes('react native') || lower.includes('expo') || lower.includes('swift') || lower.includes('kotlin') || lower.includes('mobile')) return { icon: Smartphone };
  if (lower.includes('react')) return { icon: Atom };
  if (lower.includes('python') || lower.includes('fastapi') || lower.includes('node') || lower.includes('api')) return { icon: Terminal };
  if (lower.includes('langchain') || lower.includes('llamaindex') || lower.includes('openai') || lower.includes('claude') || lower.includes('llm') || lower.includes('gemini') || lower.includes('groq') || lower.includes('rag')) return { icon: Cpu };
  if (lower.includes('n8n') || lower.includes('make') || lower.includes('zapier') || lower.includes('workflow') || lower.includes('webhook')) return { icon: Workflow };
  if (lower.includes('video') || lower.includes('cinema') || lower.includes('blender') || lower.includes('davinci') || lower.includes('after effects') || lower.includes('premiere') || lower.includes('render') || lower.includes('redshift') || lower.includes('octane')) return { icon: Video };
  if (lower.includes('figma') || lower.includes('illustrator') || lower.includes('photoshop') || lower.includes('indesign') || lower.includes('design') || lower.includes('brand') || lower.includes('rive') || lower.includes('storybook')) return { icon: PenTool };
  if (lower.includes('seo') || lower.includes('ahrefs') || lower.includes('semrush') || lower.includes('screaming') || lower.includes('console') || lower.includes('search')) return { icon: Search };
  if (lower.includes('ads') || lower.includes('analytics') || lower.includes('ga4') || lower.includes('mixpanel') || lower.includes('hotjar') || lower.includes('klaviyo') || lower.includes('meta')) return { icon: BarChart3 };
  if (lower.includes('firebase')) return { icon: Flame };
  if (lower.includes('security') || lower.includes('auth') || lower.includes('guardrail')) return { icon: Shield };
  return { icon: Box };
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 16, scale: 0.95 },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: { type: 'spring', damping: 20, stiffness: 120 }
  },
};

export const TechStackShowcase: React.FC<TechStackShowcaseProps> = ({ technologies }) => {
  return (
    <div className="space-y-6 pt-2">
      {/* Section Header */}
      <div className="border-b border-[#24262d] pb-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight uppercase">
          Technologies & Infrastructure Stack
        </h2>
        <p className="text-xs sm:text-sm text-[#a1a1aa] mt-1 font-normal">
          Battle-tested engineering tooling, frameworks, and cloud infrastructure powering this capability.
        </p>
      </div>

      {/* Modern Bento-style Animated Tech Cards Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3"
      >
        {technologies.map((tech) => {
          const meta = getTechMeta(tech);
          const Icon = meta.icon;

          return (
            <motion.div
              key={tech}
              variants={cardVariants}
              whileHover={{ 
                y: -3, 
                scale: 1.02,
                transition: { type: 'spring', stiffness: 400, damping: 17 } 
              }}
              className="group relative overflow-hidden rounded-2xl bg-[#141519] border border-[#24262d] p-3.5 flex items-center gap-3 transition-colors duration-300 hover:border-white/30 cursor-default"
            >
              {/* Subtle top specular border highlight */}
              <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-60 group-hover:opacity-100 transition-opacity" />

              {/* Hover gradient glow */}
              <div className="absolute -right-6 -top-6 w-20 h-20 bg-white/[0.03] group-hover:bg-white/[0.08] rounded-full blur-xl pointer-events-none transition-all duration-300" />

              {/* Icon on left */}
              <div className="w-9 h-9 shrink-0 rounded-lg bg-white/[0.04] border border-[#24262d] flex items-center justify-center text-white/70 group-hover:text-white group-hover:border-white/20 transition-all duration-300 relative z-10">
                <Icon className="w-4 h-4" />
              </div>

              {/* Tech Name beside the icon */}
              <p className="text-sm font-semibold text-white tracking-tight group-hover:text-white relative z-10 leading-tight">
                {tech}
              </p>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
};
