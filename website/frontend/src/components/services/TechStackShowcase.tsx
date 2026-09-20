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
  Atom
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

const getTechMeta = (tech: string) => {
  const lower = tech.toLowerCase();
  if (lower.includes('motion') || lower.includes('framer')) return { icon: FramerIcon };
  if (lower.includes('edge') || lower.includes('vercel')) return { icon: VercelIcon };
  if (lower.includes('next')) return { icon: Globe };
  if (lower.includes('type')) return { icon: Code2 };
  if (lower.includes('tailwind')) return { icon: Layers };
  if (lower.includes('gsap')) return { icon: Sparkles };
  if (lower.includes('sql') || lower.includes('data') || lower.includes('prisma') || lower.includes('mongo')) return { icon: Database };
  if (lower.includes('cloud') || lower.includes('aws')) return { icon: Zap };
  if (lower.includes('react')) return { icon: Atom };
  if (lower.includes('python')) return { icon: Terminal };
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
          Stack
        </h2>
      </div>

      {/* Modern Bento-style Animated Tech Cards Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3"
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
