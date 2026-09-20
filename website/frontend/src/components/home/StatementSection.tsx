'use client';

import React from 'react';
import { motion } from 'framer-motion';

export function StatementSection() {
  return (
    <section className="py-24 md:py-32 bg-[#09090b] border-t border-[#27272a]">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
        {/* Asymmetric 7/5 Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column (7 cols) */}
          <div className="lg:col-span-7">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="display-lg font-medium tracking-tight uppercase text-[#fafafa]"
            >
              INTELLIGENCE OPERATIONALIZED
            </motion.h2>
          </div>

          {/* Right Column (5 cols) */}
          <div className="lg:col-span-5">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="body-lg text-[#a1a1aa] mb-8"
            >
              We don&apos;t build generic websites. We engineer high-frequency digital flagships
              that combine WebGL physics, autonomous AI agent execution, and uncompromising brutalist
              typography. Every pixel is calculated; every interaction is intentional.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="grid grid-cols-2 gap-6 pt-6 border-t border-[#27272a]"
            >
              <div>
                
                <span className="text-sm font-medium text-[#fafafa]">ZERO COMPROMISE</span>
              </div>
              <div>
                
                <span className="text-sm font-medium text-[#fafafa]">SUB-100MS LATENCY</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
