'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { projectsData } from '@/data/projects';
import { ScrollReveal } from '@/components/scrollytelling/ScrollReveal';
import { Button } from '@/components/ui/Button';
import { FinalCTA } from '@/components/home/FinalCTA';
import { ArrowUpRight, Sparkles, Terminal, Zap, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function WorkPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All Categories');

  const categories = [
    'All Categories',
    'Websites',
    'Apps',
    'AI Solutions',
    'Branding',
    'Video',
    'UI/UX',
  ];

  const filteredProjects =
    selectedCategory === 'All Categories'
      ? projectsData
      : projectsData.filter((p) => p.category === selectedCategory);

  return (
    <div className="pt-28 pb-16 relative bg-[#08090b] ambient-glow-top overflow-hidden min-h-screen">
      {/* Blueprint Grid Overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none" />

      {/* Ambient Radial Spotlights */}
      <div className="absolute top-32 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-blue-900/10 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        {/* Main Hero Header */}
        <div className="text-center max-w-4xl mx-auto space-y-6">
          <ScrollReveal>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-foreground leading-[1.05] uppercase">
              Work That Defines <br />
              <span className="text-white underline decoration-white/30 underline-offset-8">
                Categories
              </span>
            </h1>

            <p className="mt-6 text-base sm:text-xl text-paper-400 max-w-2xl mx-auto leading-relaxed">
              Explore our archive of scrollytelling web flagships, mobile app architectures, autonomous AI portals, and visual brand systems.
            </p>
          </ScrollReveal>

          {/* Category Filters */}
          <ScrollReveal delay={0.15}>
            <div className="flex flex-wrap justify-center gap-2.5 pt-4">
              {categories.map((cat) => {
                const isActive = selectedCategory === cat;
                

                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className="px-4 py-2.5 text-xs font-mono font-bold uppercase tracking-wider transition-all duration-300 select-none flex items-center gap-2"
                    style={{
                      background: isActive ? '#141519' : 'rgba(255,255,255,0.03)',
                      border: isActive ? '1px solid rgba(255,255,255,0.4)' : '1px solid rgba(255,255,255,0.08)',
                      color: isActive ? '#FFFFFF' : 'rgba(255,255,255,0.6)',
                    }}
                  >
                    <span>{cat}</span>
                    
                  </button>
                );
              })}
            </div>
          </ScrollReveal>
        </div>

        {/* Projects Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {filteredProjects.map((project) => (
              <motion.div
                key={project.slug}
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                className="group spotlight-card specular-border-t relative bg-[#141519] border border-[#24262d] transition-all duration-500 shadow-2xl overflow-hidden flex flex-col justify-between"
                data-cursor="VIEW"
              >
                {/* Corner Ambient Glow */}
                <div className="absolute -top-24 -right-24 w-48 h-48 bg-signal/20 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                {/* Thumbnail Image Container */}
                <div className="relative aspect-[16/10] overflow-hidden border-b border-[#24262d]">
                  <Image
                    src={project.thumbnail}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#08090b]/80 via-transparent to-transparent opacity-90" />

                  {/* Top Badges */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold tracking-widest uppercase px-3 py-1 rounded-full border border-white/20 bg-black/60 backdrop-blur-md text-white">
                      {project.category}
                    </span>
                    <span className="text-[11px] font-mono text-[#a1a1aa] px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10">
                      {project.client} • {project.year}
                    </span>
                  </div>
                </div>

                {/* Details Body */}
                <div className="p-7 sm:p-8 space-y-6 flex-grow flex flex-col justify-between">
                  <div className="space-y-3">
                    <h3 className="text-2xl font-extrabold text-white group-hover:text-white/80 transition-colors tracking-tight">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#a1a1aa] leading-relaxed font-normal">
                      {project.description}
                    </p>
                  </div>

                  {/* Metrics Badges */}
                  <div className="grid grid-cols-3 gap-2.5 pt-4 border-t border-[#24262d]">
                    {project.metrics.map((m, idx) => (
                      <div key={idx} className="bg-white/[0.03] p-3 rounded-xl border border-[#24262d] text-center">
                        <p className="text-sm sm:text-base font-black text-white font-mono tracking-tight">{m.value}</p>
                        <p className="text-[9px] font-mono text-[#a1a1aa] uppercase tracking-wider line-clamp-1 mt-0.5">{m.label}</p>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2">
                    <Button href={`/work/${project.slug}`} variant="primary" size="md" className="w-full">
                      Explore Case Study <ArrowUpRight className="w-4 h-4 ml-1" />
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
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

