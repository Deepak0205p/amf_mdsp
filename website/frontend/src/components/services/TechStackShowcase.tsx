'use client';

import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import {
  Code2, 
  Cpu, 
  Database, 
  Globe, 
  Layers, 
  Terminal, 
  Box, 
  Atom,
  Cloud,
  Smartphone,
  Video,
  PenTool,
  Search,
  BarChart3,
  Flame,
  Shield,
  Workflow
} from 'lucide-react';
import { SectionHeading } from './SectionHeading';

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
      staggerChildren: 0.05,
      delayChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { type: 'spring', damping: 22, stiffness: 130 }
  },
};

/**
 * The reference's "what we do" pill fill — the orange squiggle that draws
 * itself behind a pill on hover (two26.studio `.do-cms--pill` / `.do-pill-fill`).
 */
const SQUIGGLE_PATH =
  'M275.442 89.5C275.442 89.5 315.942 46.9995 298.942 28C263.713 -11.373 199.942 117 178.442 89.5C159.869 65.7436 223.442 40.9995 209.942 19C185.09 -21.5005 106.942 115 83.9422 89.5C64.5454 67.9953 122.442 36.4999 106.942 19C80.2505 -11.1362 41.4424 89.5 14.4422 64.5C-2.00465 49.2716 32.4422 10 32.4422 10';

export const TechStackShowcase: React.FC<TechStackShowcaseProps> = ({ technologies }) => {
  const rootRef = useRef<HTMLDivElement>(null);

  /* Reference hover: the squiggle draws in (strokeDashoffset → 0) while the
     stroke grows from 0 to 200 over 0.95s / power2.inOut. */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const cleanupFns: Array<() => void> = [];

    const ctx = gsap.context(() => {
      const cards = Array.from(root.querySelectorAll<HTMLElement>('[data-tech-card]'));

      cards.forEach((card) => {
        const path = card.querySelector<SVGPathElement>('[data-tech-fill-path]');
        if (!path) return;

        const length = path.getTotalLength ? path.getTotalLength() : 1000;
        path.style.strokeDasharray = `${length} ${length}`;
        path.style.strokeDashoffset = `${length}`;
        gsap.set(path, { strokeWidth: 0 });

        const tl = gsap.timeline({ paused: true });
        tl.to(
          path,
          {
            strokeDashoffset: 0,
            strokeWidth: 200,
            duration: 0.95,
            ease: 'power2.inOut',
          },
          0
        );

        const handleEnter = () => tl.timeScale(1).play();
        const handleLeave = () => tl.timeScale(1.1).reverse();

        card.addEventListener('mouseenter', handleEnter);
        card.addEventListener('mouseleave', handleLeave);

        cleanupFns.push(() => {
          card.removeEventListener('mouseenter', handleEnter);
          card.removeEventListener('mouseleave', handleLeave);
          tl.kill();
        });
      });
    }, root);

    return () => {
      cleanupFns.forEach((fn) => fn());
      ctx.revert();
    };
  }, []);

  return (
    <div ref={rootRef} className="pt-2">
      {/* Section Header — eyebrow + display heading + thin rule */}
      <div className="border-b border-studio-charcoal/15 pb-6 mb-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
        <div>
          <span className="block font-montreal text-xs sm:text-sm uppercase tracking-[0.18em] font-medium text-studio-charcoal/70 mb-4">
            Toolbox
          </span>
          <h2>
            <SectionHeading
              className="font-nichrome uppercase text-studio-charcoal leading-[0.92] tracking-[-0.02em] text-[clamp(1.8rem,3.8vw,3rem)]"
              lineClassName="text-studio-charcoal"
            >
              Technologies &amp; Infrastructure Stack
            </SectionHeading>
          </h2>
        </div>
        <p className="font-montreal text-xs sm:text-sm text-studio-charcoal/70 leading-relaxed max-w-xs">
          Battle-tested engineering tooling, frameworks, and cloud infrastructure powering this capability.
        </p>
      </div>

      {/* Rounded pill-tag cards grid */}
      <motion.ul
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-3 list-none m-0 p-0"
      >
        {technologies.map((tech) => {
          const meta = getTechMeta(tech);
          const Icon = meta.icon;

          return (
            <motion.li
              key={tech}
              variants={cardVariants}
              whileHover={{ y: -3, transition: { type: 'spring', stiffness: 400, damping: 17 } }}
              data-tech-card
              className="group relative flex items-center gap-3 rounded-2xl overflow-hidden border border-studio-charcoal/12 bg-studio-pill px-4 py-3.5 transition-colors duration-300 hover:border-studio-orange"
            >
              {/* Reference squiggle fill — draws in on hover */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center"
              >
                <svg
                  width="100%"
                  height="100%"
                  viewBox="0 0 314 104"
                  preserveAspectRatio="none"
                  fill="none"
                >
                  <path
                    data-tech-fill-path
                    d={SQUIGGLE_PATH}
                    stroke="#FF5400"
                    strokeWidth="200"
                    strokeLinecap="round"
                    /* Hidden until GSAP measures the real path length. */
                    style={{ strokeWidth: 0, strokeDasharray: 2000, strokeDashoffset: 2000 }}
                  />
                </svg>
              </span>

              <span className="relative z-10 w-9 h-9 shrink-0 rounded-full bg-studio-cream border border-studio-orange/40 text-studio-orange flex items-center justify-center transition-colors duration-300 group-hover:bg-studio-orange group-hover:text-studio-cream group-hover:border-studio-orange">
                <Icon className="w-4 h-4" />
              </span>
              <p className="relative z-10 font-montreal text-sm font-medium text-studio-charcoal tracking-tight leading-tight m-0 transition-colors duration-300 group-hover:text-studio-cream">
                {tech}
              </p>
            </motion.li>
          );
        })}
      </motion.ul>
    </div>
  );
};
