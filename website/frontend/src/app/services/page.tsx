'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { servicesData, ServiceCategory } from '@/data/services';
import { ScrollReveal } from '@/components/scrollytelling/ScrollReveal';
import { Button } from '@/components/ui/Button';
import { FinalCTA } from '@/components/home/FinalCTA';
import {
  Layers,
  Cpu,
  Palette,
  ArrowRight,
  CheckCircle2,
  Terminal,
  Zap,
  ShieldCheck,
  Sparkles,
  LucideIcon,
  ArrowUpRight,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const categories: {
  id: ServiceCategory | 'ALL';
  label: string;
  short: string;
  icon: LucideIcon;
}[] = [
  { id: 'ALL', label: 'All Capabilities', short: 'ALL', icon: Layers },
  { id: 'BUILD', label: 'Engineering & Apps', short: 'ENG', icon: Layers },
  { id: 'AI', label: 'AI & Autonomous Agents', short: 'AI', icon: Cpu },
  { id: 'CREATE', label: 'Design & Visual Systems', short: 'DES', icon: Palette },
];

export default function ServicesOverviewPage() {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory | 'ALL'>('ALL');

  const filteredServices =
    activeCategory === 'ALL'
      ? servicesData
      : servicesData.filter((s) => s.category === activeCategory);

  return (
    <div className="pt-28 pb-16 relative bg-[#08090b] ambient-glow-top overflow-hidden min-h-screen">
      {/* Blueprint Grid Overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none" />

      {/* Ambient Spotlight */}
      <div className="absolute top-28 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-blue-900/10 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        {/* Main Hero Header */}
        <div className="text-center max-w-4xl mx-auto space-y-6">
          <ScrollReveal>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight leading-[1.05] text-foreground uppercase">
              Engineered for <br />
              <span className="text-white underline decoration-white/30 underline-offset-8">
                Category Leaders
              </span>
            </h1>

            <p className="mt-6 text-base sm:text-xl text-paper-400 max-w-2xl mx-auto leading-relaxed">
              Delivers integrated digital execution across scalable web engineering, multi-agent AI automation, and comprehensive brand system bridging high-performance technical infrastructure with modern creative direction.
            </p>
          </ScrollReveal>

          {/* Interactive Category Filter Pills */}
          <ScrollReveal delay={0.15}>
            <div className="flex flex-wrap justify-center gap-3 pt-4">
              {categories.map((cat) => {
                const Icon = cat.icon;
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className="relative flex items-center gap-2 px-5 py-2.5 text-xs sm:text-[13px] font-semibold transition-all duration-300 overflow-hidden"
                    style={{
                      background: isActive ? '#141519' : 'rgba(255,255,255,0.03)',
                      border: isActive ? '1px solid rgba(255,255,255,0.4)' : '1px solid rgba(255,255,255,0.08)',
                      color: isActive ? '#FFFFFF' : 'rgba(255,255,255,0.5)',
                    }}
                  >
                    <Icon className="w-4 h-4 text-white" />
                    <span className="font-mono text-[10px] font-bold tracking-widest uppercase opacity-60">
                      {cat.short}
                    </span>
                    <span>{cat.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="services-cat-indicator"
                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-white"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </ScrollReveal>
        </div>

        {/* Services Cards Grid */}
        <AnimatePresence mode="popLayout">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-7"
          >
            {filteredServices.map((service) => {
              return (
                <motion.div
                  key={service.slug}
                  whileHover={{ y: -4 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                  className="group spotlight-card specular-border-t relative flex flex-col justify-between p-6 sm:p-7 bg-[#141519] border border-[#24262d] transition-all duration-300 shadow-xl overflow-hidden"
                  data-cursor="SERVICE"
                >
                  <div className="space-y-4">
                    {/* Title & Overview */}
                    <div className="space-y-3.5">
                      <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight group-hover:text-white transition-colors uppercase">
                        {service.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-[#a1a1aa] leading-relaxed font-normal">
                        {service.overview}
                      </p>
                    </div>

                    {/* Deliverables Checklist */}
                    <div className="space-y-2 pt-1">
                      <h4 className="text-[11px] font-mono font-bold uppercase tracking-wider text-white">
                        EXPERTISE:
                      </h4>
                      <div className="space-y-2">
                        {service.whatWeOffer.slice(0, 3).map((item, i) => (
                          <div key={i} className="flex items-start gap-2.5 text-xs text-foreground/80">
                            <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400 mt-0.5" />
                            <span className="leading-snug">
                              <strong className="text-white font-semibold">{item.title}:</strong> {item.description}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card Footer: CTA without top divider and with tighter spacing */}
                  <div className="pt-5 flex items-center justify-start">
                    <Button href={`/services/${service.slug}`} variant="primary" size="sm">
                      Explore Capability <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
                    </Button>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* Global Conversion Anchor */}
        <div className="pt-12">
          <FinalCTA />
        </div>
      </div>
    </div>
  );
}

