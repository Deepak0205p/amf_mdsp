'use client';

import React from 'react';
import Link from 'next/link';
import { processData } from '@/data/process';
import { ScrollReveal } from '@/components/scrollytelling/ScrollReveal';
import { Button } from '@/components/ui/Button';
import { FinalCTA } from '@/components/home/FinalCTA';
import { CheckCircle2, ArrowRight, Compass, Layers, Palette, Code2, Rocket, Sparkles, Terminal, Zap, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ProcessSummaryPage() {
  const icons = [Compass, Layers, Palette, Code2, Rocket];

  return (
    <div className="pt-28 pb-16 relative bg-[#08090b] ambient-glow-top overflow-hidden min-h-screen">
      {/* Blueprint Grid Overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none" />

      {/* Ambient Spotlights */}
      <div className="absolute top-28 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-blue-900/10 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        
        {/* Header */}
        <ScrollReveal className="text-center max-w-4xl mx-auto space-y-6">
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-foreground leading-[1.05] uppercase">
            Execution <br />
            <span className="text-white underline decoration-white/30 underline-offset-8">
              Framework
            </span>
          </h1>

          <p className="text-lg sm:text-2xl text-paper-400 max-w-3xl mx-auto leading-relaxed font-normal">
            A battle-tested 5-step methodology refined over 45+ successful digital project rollouts. Where creative vision meets disciplined engineering and punctual delivery.
          </p>

          <div className="pt-2">
            <Button href="/process/detail" variant="primary" size="lg">
              Interactive Process <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </ScrollReveal>

        {/* 5 Step Overview Stack */}
        <div className="space-y-8">
          {processData.map((step, idx) => {
            const Icon = icons[idx] || Compass;

            return (
              <motion.div
                key={step.number}
                whileHover={{ y: -4 }}
                transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                className="group p-8 sm:p-10 rounded-3xl bg-[#141519] border border-[#24262d] hover:border-white/40 transition-all duration-300 space-y-6 shadow-2xl relative overflow-hidden"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#24262d] pb-6">
                  <div className="flex items-center gap-4">
                    
                    <div>
                      <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight group-hover:text-white/80 transition-colors">
                        {step.title}
                      </h2>
                    </div>
                  </div>

                  
                </div>

                <p className="text-xs sm:text-sm text-[#a1a1aa] leading-relaxed font-normal">
                  {step.description}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                  <div className="space-y-2.5">
                    <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-white">
                      EXPERTISE:
                    </h3>
                    {step.deliverables.map((del, i) => (
                      <div key={i} className="flex items-center gap-2.5 text-xs text-foreground/90 font-semibold p-2.5 rounded-xl bg-white/[0.03] border border-[#24262d]">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>{del}</span>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-2.5">
                    <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-paper-400">
                      STRATEGIC PILLARS:
                    </h3>
                    {step.keyActivities.map((act, i) => (
                      <div key={i} className="flex items-center gap-2.5 text-xs text-foreground/60 p-2.5 rounded-xl bg-white/[0.02] border border-[#24262d]/60">
                        <span className="w-1.5 h-1.5 rounded-full bg-white shrink-0" />
                        <span>{act}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Final Conversion Anchor */}
        <div className="pt-6">
          <FinalCTA />
        </div>

      </div>
    </div>
  );
}

