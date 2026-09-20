'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { processData } from '@/data/process';
import { ScrollReveal } from '@/components/scrollytelling/ScrollReveal';
import { Button } from '@/components/ui/Button';
import { FinalCTA } from '@/components/home/FinalCTA';
import { ArrowRight, CheckCircle2, Wrench, Clock, FileText, ChevronRight, Sparkles, Terminal, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ProcessDetailPage() {
  const [selectedStepIndex, setSelectedStepIndex] = useState(0);
  const activeStep = processData[selectedStepIndex];

  return (
    <div className="pt-28 pb-16 relative bg-[#08090b] ambient-glow-top overflow-hidden min-h-screen">
      {/* Blueprint Grid Overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none" />

      {/* Ambient Spotlight */}
      <div className="absolute top-28 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-blue-900/10 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        
        {/* Header */}
        <ScrollReveal className="text-center max-w-4xl mx-auto space-y-6">
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-foreground leading-[1.05] uppercase">
            Interactive Process <br />
            <span className="text-white underline decoration-white/30 underline-offset-8">
              Blueprint
            </span>
          </h1>

          <p className="text-lg sm:text-2xl text-paper-400 max-w-3xl mx-auto leading-relaxed font-normal">
            Our delivery framework eliminates risk before it compounds combining structured milestone gates, collaborative handoffs, and high-velocity code reviews to guarantee production-ready results
          </p>
        </ScrollReveal>

        {/* Interactive Master Selector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Step Selector Sidebar */}
          <div className="lg:col-span-4 space-y-3">
            <p className="text-xs font-mono font-bold uppercase tracking-wider text-[#a1a1aa] mb-2">PHASES:</p>
            {processData.map((step, idx) => {
              const isActive = idx === selectedStepIndex;
              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setSelectedStepIndex(idx)}
                  className="w-full text-left p-4 sm:p-5 rounded-2xl border transition-all duration-300 flex items-center justify-between group cursor-pointer overflow-hidden relative"
                  style={{
                    background: isActive ? '#141519' : 'rgba(255,255,255,0.02)',
                    borderColor: isActive ? '#ffffff' : '#24262d',
                    boxShadow: isActive ? '0 10px 30px rgba(0,0,0,0.5)' : 'none',
                  }}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeStepLineDetail"
                      className="absolute left-0 top-0 bottom-0 w-1 bg-white"
                    />
                  )}

                  <div className="flex items-center gap-3.5 pl-1">
                    
                    <div>
                      <h3 className={`text-sm font-bold transition-colors ${isActive ? 'text-white' : 'text-foreground/70 group-hover:text-white'}`}>
                        {step.phase}
                      </h3>
                      <p className="text-xs text-foreground/40 line-clamp-1">{step.title}</p>
                    </div>
                  </div>

                  <ChevronRight className={`w-4 h-4 transition-all duration-300 ${isActive ? 'text-white translate-x-1' : 'text-foreground/20 group-hover:text-white'}`} />
                </button>
              );
            })}
          </div>

          {/* Detailed Stage Viewport */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedStepIndex}
                initial={{ opacity: 0, scale: 0.98, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98, y: -10 }}
                transition={{ duration: 0.25 }}
                className="p-8 sm:p-12 rounded-3xl bg-[#141519] border border-[#24262d] shadow-2xl space-y-8 relative overflow-hidden"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#24262d] pb-6">
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">{activeStep.title}</h2>
                    <p className="text-xs text-[#a1a1aa] mt-1 font-mono">{activeStep.summary}</p>
                  </div>
                  
                </div>

                {/* Deep Dive Details */}
                <div className="space-y-3">
                  <h3 className="text-xl font-extrabold text-white tracking-tight">{activeStep.deepDiveDetails.heading}</h3>
                  <p className="text-xs sm:text-sm text-[#a1a1aa] leading-relaxed font-normal">{activeStep.deepDiveDetails.body}</p>
                </div>

                {/* Primary Tools */}
                <div className="space-y-3">
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-white flex items-center gap-2">
                    <Wrench className="w-3.5 h-3.5 text-white" />
                    TOOLS
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {activeStep.deepDiveDetails.toolsUsed.map((tool) => (
                      <span key={tool} className="px-3.5 py-1.5 rounded-xl bg-white/[0.04] border border-[#24262d] text-xs font-mono font-semibold text-foreground/80">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Deliverables Grid */}
                <div className="space-y-3 pt-4 border-t border-[#24262d]">
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-2">
                    <FileText className="w-3.5 h-3.5 text-emerald-400" />
                    GUARANTEED DOCUMENTS:
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {activeStep.deliverables.map((del, i) => (
                      <div key={i} className="p-3.5 rounded-xl bg-white/[0.03] border border-[#24262d] text-xs font-semibold text-white flex items-center gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>{del}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Final Conversion Anchor */}
        <div className="pt-6">
          <FinalCTA />
        </div>

      </div>
    </div>
  );
}

