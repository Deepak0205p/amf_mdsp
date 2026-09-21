'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { ArrowRight, CheckCircle2, Sparkles, Layers, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

interface HeroSplitProps {
  category?: string;
  title: string;
  subtitle: string;
  ctaText?: string;
  ctaHref?: string;
  secondaryCtaText?: string;
  secondaryCtaHref?: string;
  stats?: { label: string; value: string }[];
  visualImageSrc?: string;
  visualImageAlt?: string;
}

export function HeroSplit({
  category = 'SPECIALIZED CAPABILITY',
  title,
  subtitle,
  ctaText = 'Start a Project',
  ctaHref = '/start-project',
  secondaryCtaText = 'View Services',
  secondaryCtaHref = '/services',
  stats = [
    { label: 'Core Web Vitals', value: '99.8%' },
    { label: 'Conversion Lift', value: '+142%' },
    { label: 'Avg ROAS', value: '4.2x' },
  ],
  visualImageSrc,
  visualImageAlt = 'Service graphic representation',
}: HeroSplitProps) {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden bg-background border-b border-border">
      {/* Hairline Grid Overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-25 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column (Z-Pattern Top-Left Start) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            <Badge variant="glow" className="mb-2">
              <Sparkles className="w-3.5 h-3.5 mr-1.5 text-signal" />
              {category}
            </Badge>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.08] text-foreground">
              {title}
            </h1>

            <p className="text-base sm:text-lg text-paper-400 leading-relaxed max-w-2xl">
              {subtitle}
            </p>

            {/* CTAs following Z-pattern diagonal trajectory */}
            <div className="pt-4 flex flex-col sm:flex-row items-center gap-3.5 w-full sm:w-auto">
              <Button href={ctaHref} variant="glow" size="lg" className="w-full sm:w-auto justify-center min-h-[48px]">
                {ctaText} <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
              {secondaryCtaText && (
                <Button href={secondaryCtaHref} variant="outline" size="lg" className="w-full sm:w-auto justify-center min-h-[48px]">
                  {secondaryCtaText}
                </Button>
              )}
            </div>

            {/* Mini Trust Signals */}
            <div className="pt-6 flex items-center gap-6 text-xs text-paper-400 font-mono border-t border-border/60">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-moss" />
                <span>WCAG 2.1 AA Compliant</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-signal" />
                <span>Fixed Scope Proposal in 24h</span>
              </div>
            </div>
          </motion.div>

          {/* Right Visual Panel (Z-Pattern Top-Right Target) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-border shadow-signal-glow relative overflow-hidden bg-card/80">
              {/* Responsive Visual Asset Crop using <picture> tag support */}
              <div className="relative aspect-video sm:aspect-square w-full rounded-2xl overflow-hidden bg-secondary border border-border/60 mb-6">
                {visualImageSrc ? (
                  <picture>
                    <source media="(max-width: 639px)" srcSet={visualImageSrc} />
                    <source media="(min-width: 640px)" srcSet={visualImageSrc} />
                    <Image
                      src={visualImageSrc}
                      alt={visualImageAlt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </picture>
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-signal/10 via-secondary to-background">
                    <Layers className="w-12 h-12 text-signal mb-3 animate-pulse" />
                    <span className="text-xs font-mono font-bold text-foreground uppercase tracking-widest">TECHNICAL SPECIFICATION</span>
                    <span className="text-[11px] font-mono text-paper-400 mt-1">Responsive Scrollytelling Component</span>
                  </div>
                )}
              </div>

              {/* Stats Highlights Panel */}
              <div className="grid grid-cols-3 gap-3 pt-2">
                {stats.map((st, i) => (
                  <div key={i} className="p-3 rounded-xl bg-background/70 border border-border text-center">
                    <span className="text-lg font-black text-signal block">{st.value}</span>
                    <span className="text-[10px] font-mono text-paper-400 uppercase tracking-tight block mt-0.5">{st.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
