'use client';

import React from 'react';
import { motion } from 'framer-motion';

const values = [
  {
    title: 'BUILT FROM SCRATCH',
    description: 'No recycled WordPress themes or generic templates. Every single screen is hand-crafted to reflect your brand identity and serve your commercial objectives.',
  },
  {
    title: 'ROCK-SOLID SPEED & CODE',
    description: 'Sub-second page loading, clean modern code, and fully responsive layouts that perform seamlessly across all mobile handsets, tablets, and desktops.',
  },
  {
    title: 'PRACTICAL AI AUTOMATION',
    description: 'Real-world AI tools and custom workflow automations that eliminate repetitive manual work and save your operations team hours each week.',
  },
  {
    title: 'DIRECT FOUNDER ACCESS',
    description: 'Work directly with the technical founders executing your build. Regular milestone updates, transparent timelines, and prompt communication—zero agency runarounds.',
  },
];

export function WhyUsSection() {
  return (
    <section className="py-24 md:py-32 bg-[#08090b] border-t border-[#24262d] relative">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
        <div className="mb-16">
          <h2 className="heading-1 font-medium tracking-tight uppercase text-[#fafafa]">
            WHY CLIENTS TRUST US
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="spotlight-card specular-border-t p-8 bg-[#141519] border border-[#24262d] flex flex-col justify-between group"
            >
              <div>
                
                <h3 className="heading-3 uppercase text-[#fafafa] mb-3 group-hover:text-white transition-colors">
                  {item.title}
                </h3>
                <p className="body-sm text-[#a1a1aa]">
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
