'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';

const ThreeHeroCanvas = dynamic(
  () => import('@/components/home/ThreeHeroCanvas').then((mod) => mod.default || mod),
  { ssr: false }
);

export function HeroSection() {
  const headlineText = "WE ENGINEER WHAT'S NEXT";
  const words = headlineText.split(' ');

  return (
    <section className="relative min-h-screen flex flex-col justify-between pt-32 pb-16 bg-[#08090b] ambient-glow-top overflow-hidden border-b border-[#24262d]">
      {/* 3D WebGL Particle Field Background */}
      <ThreeHeroCanvas />

      {/* Subtle Specular Ambient Radial Backdrop */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_top_center,_var(--tw-gradient-stops))] from-blue-950/15 via-transparent to-transparent" />

      {/* Hero Central Content */}
      <div className="relative z-10 max-w-[1400px] w-full mx-auto px-5 sm:px-8 my-auto">
        <div className="max-w-5xl">
          {/* Eyebrow Label */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="mb-6 inline-flex flex-wrap items-center gap-3"
          >

          </motion.div>

          {/* Masked Headline Reveal */}
          <h1 className="display-xl font-medium tracking-tight uppercase text-[#fafafa] mb-8 flex flex-wrap gap-x-4 gap-y-2">
            {words.map((word, idx) => (
              <span key={idx} className="inline-block overflow-hidden pb-1">
                <motion.span
                  initial={{ y: '110%' }}
                  animate={{ y: '0%' }}
                  transition={{
                    duration: 0.6,
                    delay: idx * 0.08,
                    ease: [0.25, 0.46, 0.45, 0.94],
                  }}
                  className="inline-block"
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          {/* Muted Body Copy */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="body-lg max-w-2xl text-[#a1a1aa] mb-10"
          >
            Lightning-fast custom websites, mobile applications, and smart AI automations tailored for ambitious
            founders and modern Indian &amp; global businesses. No readymade templates, no vague promises—just dependable engineering that brings measurable business results.
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="flex flex-wrap items-center gap-4"
          >
            <Button href="/start-project" variant="primary" size="lg">
              START A PROJECT →
            </Button>
            <Button href="/services" variant="secondary" size="lg">
              VIEW SERVICES
            </Button>
          </motion.div>
        </div>
      </div>

    </section>
  );
}
