'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';

export function FinalCTA() {
  return (
    <section className="py-24 md:py-32 bg-[#08090b] ambient-glow-center border-t border-[#24262d] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-950/10 via-transparent to-transparent" />

      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 text-center relative z-10">
        

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="display-lg font-medium tracking-tight uppercase text-[#fafafa] max-w-4xl mx-auto mb-8"
        >
          LET'S BUILD SOMETHING GREAT TOGETHER
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="body-lg text-[#a1a1aa] max-w-xl mx-auto mb-10"
        >
          Planning a new launch or seeking to upgrade your existing digital systems? Share your scope with us and receive a detailed, fixed-scope proposal within 24 hours.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <Button href="/start-project" variant="primary" size="lg">
            START A PROJECT →
          </Button>
          <Button href="/contact" variant="secondary" size="lg">
            GET IN TOUCH
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
