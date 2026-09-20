'use client';

import React from 'react';
import { motion } from 'framer-motion';

const processSteps = [
  {
    
    title: 'ARCHITECTURE & STRATEGY',
    
    description:
      'Deep dive technical discovery, system architecture blueprints, and brutalist UI design tokens definition.',
  },
  {
    
    title: 'PROTOTYPING & WEBGL ENGINE',
    
    description:
      'Building 3D particle fields, GSAP scroll timelines, and high-fidelity interactive component prototypes.',
  },
  {
    
    title: 'FULL-STACK DEVELOPMENT',
    
    description:
      'Next.js App Router integration, AI agent workflows setup, sub-100ms API endpoints, and QA testing.',
  },
  {
    
    title: 'LAUNCH & OPTIMIZATION',
    
    description:
      'Global CDN deployment, Core Web Vitals audit, Lighthouse 99+ optimization, and post-launch iteration.',
  },
];

export function ProcessTimeline() {
  return (
    <section className="py-24 md:py-32 bg-[#08090b] border-t border-[#24262d] relative">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="mb-16">
          
          <h2 className="heading-1 font-medium tracking-tight uppercase text-[#fafafa]">
            FROM BLUEPRINT TO DEPLOYMENT
          </h2>
        </div>

        {/* Process Steps List */}
        <div className="border-b border-[#24262d]">
          {processSteps.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="py-8 md:py-10 border-t border-[#24262d] grid grid-cols-1 lg:grid-cols-12 gap-6 items-start group hover:bg-[#141519]/60 transition-colors px-4 -mx-4"
            >
              

              <div className="lg:col-span-5">
                <h3 className="heading-3 uppercase text-[#fafafa] group-hover:text-white transition-colors">
                  {item.title}
                </h3>
              </div>

              <div className="lg:col-span-5">
                <p className="body-md text-[#a1a1aa]">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
