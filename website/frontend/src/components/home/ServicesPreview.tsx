'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/Button';

const serviceCategories = [
  {
    id: 'build',
    label: 'BUILD',
    title: 'HIGH-FREQUENCY WEB APPLICATIONS',
    description:
      'Next.js App Router, WebGL particle physics, and GSAP scrollytelling. Engineered for sub-second load times and award-winning aesthetic precision.',
    capabilities: ['Custom R3F & WebGL Engines', 'App Router Architecture', 'Performance Optimization', 'Full-Stack Integration'],
  },
  {
    id: 'ai',
    label: 'AI AGENTS',
    title: 'AUTONOMOUS WORKFLOW AGENTS',
    description:
      'Custom LLM agent pipelines, vector RAG search indexers, and autonomous backend execution logic that scale your operations 10x without headcount.',
    capabilities: ['Multi-Agent Orchestration', 'Vector RAG Infrastructure', 'Custom Tooling & APIs', 'Automated QA & Evaluation'],
  },
  {
    id: 'create',
    label: 'CREATE',
    title: 'BRAND & VISUAL IDENTITY SYSTEMS',
    description:
      'Swiss brutalist visual identity, typography systems, and 3D motion design that elevate your brand into an undeniable market leader.',
    capabilities: ['Brutalist Design Systems', '3D Motion Graphics', 'Design-to-Code Frameworks', 'Interactive Prototypes'],
  },
];

export function ServicesPreview() {
  const [activeTab, setActiveTab] = useState(serviceCategories[0].id);
  const currentCategory = serviceCategories.find((c) => c.id === activeTab)!;

  return (
    <section className="py-20 md:py-24 bg-[#09090b] border-t border-[#27272a]">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2 className="heading-1 font-medium tracking-tight uppercase text-[#fafafa]">
              ENGINEERING WITHOUT COMPROMISE
            </h2>
          </div>

          <Button href="/services" variant="secondary" size="md">
            VIEW ALL SERVICES →
          </Button>
        </div>

        {/* Animated Tabs Header */}
        <div className="flex border-b border-[#27272a] mb-8 overflow-x-auto scrollbar-none">
          {serviceCategories.map((cat) => {
            const isActive = activeTab === cat.id;

            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`relative py-4 px-6 text-[12px] font-mono uppercase tracking-[0.12em] transition-colors whitespace-nowrap focus:outline-none ${
                  isActive ? 'text-[#fafafa] font-bold' : 'text-[#a1a1aa] hover:text-[#fafafa]'
                }`}
              >
                {cat.label}
                {isActive && (
                  <motion.div
                    layoutId="services-tab-underline"
                    className="absolute bottom-0 left-0 right-0 h-[1px] bg-[#fafafa]"
                    transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Animated Tab Content Remount */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentCategory.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="spotlight-card specular-border-t p-6 sm:p-8 md:p-9 bg-[#141519] border border-[#24262d]"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-7 space-y-4">
                <h3 className="text-2xl sm:text-3xl font-extrabold uppercase text-[#fafafa] tracking-tight">
                  {currentCategory.title}
                </h3>
                <p className="text-sm sm:text-base text-[#a1a1aa] leading-relaxed">
                  {currentCategory.description}
                </p>

                <div className="pt-2">
                  <Button href={`/services#${currentCategory.id}`} variant="primary" size="md">
                    EXPLORE MODULE →
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-[#24262d] pt-5 lg:pt-0 lg:pl-8">
                <ul className="space-y-2.5">
                  {currentCategory.capabilities.map((cap, idx) => (
                    <li key={idx} className="flex items-center gap-2.5 text-sm text-[#fafafa]">
                      <span className="w-1.5 h-1.5 bg-blue-500 rounded-full shrink-0" />
                      <span className="font-mono text-xs uppercase tracking-wide">{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
