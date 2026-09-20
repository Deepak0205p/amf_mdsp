'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';

const projects = [
  {
    title: 'KRONOS AI ENGINE',
    category: 'AI WORKFLOW • WEBGL',
    year: '2026',
    
    summary: 'Autonomous AI workflow platform built with Next.js App Router and real-time WebGL state visualizers.',
    slug: 'kronos-ai',
  },
  {
    title: 'VALKYRIE HYPERCAR',
    category: 'SCROLLYTELLING • 3D CANVAS',
    year: '2026',
    
    summary: 'Custom R3F 3D configurator and interactive scrollytelling web experience for luxury hypercars.',
    slug: 'valkyrie-hypercar',
  },
  {
    title: 'AETHER FINTECH',
    category: 'DESIGN SYSTEM • WEB APP',
    year: '2025',
    
    summary: 'High-frequency institutional fintech trading terminal with sub-10ms WebSockets state synchronization.',
    slug: 'aether-fintech',
  },
];

export function FeaturedWork() {
  return (
    <section className="py-24 md:py-32 bg-[#09090b] border-t border-[#27272a]">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            
            <h2 className="heading-1 font-medium tracking-tight uppercase text-[#fafafa]">
              PROVEN RESULTS  |  PROVEN SPEED
            </h2>
          </div>

          <Button href="/work" variant="secondary" size="md">
            VIEW ALL PROJECTS →
          </Button>
        </div>

        {/* Brutalist Portfolio Grid */}
        <div className="space-y-6">
          {projects.map((project, idx) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="group spotlight-card specular-border-t p-8 md:p-10 bg-[#141519] border border-[#24262d] transition-all duration-300"
            >
              <Link href={`/work/${project.slug}`} className="block">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  <div className="lg:col-span-8">
                    <h3 className="heading-2 uppercase text-[#fafafa] group-hover:text-white transition-colors mb-3">
                      {project.title}
                    </h3>

                    <p className="body-md text-[#a1a1aa] max-w-2xl">
                      {project.summary}
                    </p>
                  </div>

                  <div className="lg:col-span-4 flex flex-col lg:items-end justify-between gap-4 pt-4 lg:pt-0 border-t lg:border-t-0 border-[#24262d]">
                    

                    <span className="text-xs font-mono uppercase tracking-widest text-[#a1a1aa] group-hover:text-[#fafafa] transition-colors">
                      VIEW CASE STUDY →
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
