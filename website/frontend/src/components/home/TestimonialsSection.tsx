'use client';

import React from 'react';
import { motion } from 'framer-motion';

const testimonials = [
  {
    quote:
      'Amber Flow redesigned our platform from scratch. Their brutalist precision and WebGL engineering directly contributed to a 340% increase in investor conversions.',
    author: 'ELENA ROSTOVA',
    role: 'CEO, LUMINA AI',
  },
  {
    quote:
      'The speed of execution was unprecedented. Fixed-scope delivery in 6 weeks with sub-100ms load times across global edge nodes.',
    author: 'MARCUS VANE',
    role: 'HEAD OF PRODUCT, APEX MOTORS',
  },
  {
    quote:
      'Award-caliber aesthetics backed by rigorous engineering. They treat code like craft.',
    author: 'DR. ARIS THORNE',
    role: 'FOUNDER, VORTEX ENERGY',
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-24 md:py-32 bg-[#08090b] border-t border-[#24262d] relative">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="mb-16">
          
          <h2 className="heading-1 font-medium tracking-tight uppercase text-[#fafafa]">
            WHAT LEADERS SAY
          </h2>
        </div>

        {/* Testimonials 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((item, idx) => (
            <motion.div
              key={item.author}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="spotlight-card specular-border-t p-8 bg-[#141519] border border-[#24262d] flex flex-col justify-between group"
            >
              <p className="body-md text-[#a1a1aa] mb-8 group-hover:text-[#fafafa] transition-colors">
                &ldquo;{item.quote}&rdquo;
              </p>

              <div className="pt-6 border-t border-[#24262d] flex items-center justify-between">
                <div>
                  <span className="metadata-label text-[#fafafa] font-bold block">
                    {item.author}
                  </span>
                  <span className="metadata-sublabel text-[#a1a1aa] block mt-1">
                    {item.role}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
