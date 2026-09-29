'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/Button';

const serviceCategories = [
  {
    id: 'build',
    label: 'BUILD',
    title: 'MODERN WEBSITES & WEB APPS',
    description:
      'High-speed Next.js websites and custom web applications built with clean code, smooth animations, and solid SEO so your brand stands out and converts visitors.',
    capabilities: ['Next.js 14/15 & React', 'Smooth Interactive Animations', 'Speed & SEO Optimization', 'Full-Stack Database & APIs'],
  },
  {
    id: 'ai',
    label: 'AI AGENTS',
    title: 'AI AGENTS & SMART AUTOMATION',
    description:
      'Custom AI agents and automated workflows tailored to handle repetitive tasks, customer inquiries, and data operations—saving your team hours every single week.',
    capabilities: ['Custom AI Agents', 'Workflow & Lead Automation', 'LLM & API Integrations', 'Smart Support & CRM Bots'],
  },
  {
    id: 'create',
    label: 'CREATE',
    title: 'BRAND IDENTITY & UI/UX DESIGN',
    description:
      'Clean, modern brand identities and UI/UX design systems crafted to build instant credibility and make your business unforgettable.',
    capabilities: ['Modern UI/UX Design Systems', 'Logo & Visual Identity', 'Figma Clickable Prototypes', 'Marketing & Social Visuals'],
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
              WHAT WE CAN BUILD FOR YOU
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
