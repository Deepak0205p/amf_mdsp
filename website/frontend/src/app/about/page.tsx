'use client';

import React from 'react';
import Image from 'next/image';
import { agencyData } from '@/data/agency';
import { teamData, careersData } from '@/data/team';
import { ScrollReveal } from '@/components/scrollytelling/ScrollReveal';
import { Button } from '@/components/ui/Button';
import { FinalCTA } from '@/components/home/FinalCTA';
import { Sparkles, ArrowRight, Code2, Cpu, Palette, Award, ShieldCheck, Globe, Users, Terminal, Zap, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AboutPage() {
  return (
    <div className="pt-28 pb-16 relative bg-[#08090b] ambient-glow-top overflow-hidden min-h-screen">
      {/* Blueprint Grid Overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none" />

      {/* Ambient Spotlight */}
      <div className="absolute top-28 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-blue-900/10 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        
        {/* Story & Mission Hero */}
        <ScrollReveal className="text-center max-w-4xl mx-auto space-y-6">
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-foreground leading-[1.05] uppercase">
            Crafting Digital Excellence <br />
            <span className="text-white underline decoration-white/30 underline-offset-8">
              From India to the World
            </span>
          </h1>

          <p className="text-lg sm:text-2xl text-paper-400 max-w-3xl mx-auto leading-relaxed font-normal">
            Amber Flow is an independent digital studio founded by engineers and designers. We build high-speed websites, mobile apps, and practical AI automations for ambitious startups and growing businesses.
          </p>
        </ScrollReveal>

        {/* Mission & Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            whileHover={{ y: -4 }}
            className="spotlight-card specular-border-t p-8 bg-[#141519] border border-[#24262d] transition-all duration-300 space-y-4 shadow-2xl relative overflow-hidden"
          >
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Built to Help You Grow
            </h2>
            <p className="text-xs sm:text-sm text-foreground/70 leading-relaxed font-normal">
              Slow websites, cluttered layouts, and fragile code hold good businesses back. Our mission is to build snappy, intuitive, and high-converting digital products that help you stand out, establish strong credibility, and win more customers.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -4 }}
            className="spotlight-card specular-border-t p-8 bg-[#141519] border border-[#24262d] transition-all duration-300 space-y-4 shadow-2xl relative overflow-hidden"
          >
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              100% Founder Ownership
            </h2>
            <p className="text-xs sm:text-sm text-foreground/70 leading-relaxed font-normal">
              We never outsource your critical work to inexperienced third parties. Right from the opening Figma blueprints to high-speed database queries and final server launch, our founding engineers take complete personal responsibility.
            </p>
          </motion.div>
        </div>

        {/* Leadership Team */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight uppercase">
              Meet our team
            </h2>
            <p className="text-xs text-foreground/50 font-mono">Founders and specialists in Web engineering, UI/UX design, AI automations, and growth</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {teamData.map((member) => (
              <motion.div
                key={member.name}
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                className="group spotlight-card specular-border-t p-6 bg-[#141519] border border-[#24262d] transition-all duration-300 space-y-5 text-center shadow-xl relative overflow-hidden"
              >
                {/* Avatar / Monogram */}
                <div className="relative w-24 h-24 mx-auto rounded-full overflow-hidden border-2 border-white/20 shadow-[0_0_20px_rgba(255,255,255,0.08)]">
                  {member.avatar ? (
                    <Image src={member.avatar} alt={member.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" sizes="96px" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#24262f] to-[#141519] text-white font-mono font-bold text-lg tracking-widest">
                      {member.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                    </div>
                  )}
                </div>

                {/* Name & Tag */}
                <div>
                  <h3 className="text-base font-bold text-white group-hover:text-white/80 transition-colors">
                    {member.name}
                  </h3>
                  <div className="flex justify-center mt-2">
                    <span className="text-[10px] font-mono font-bold tracking-[0.2em] text-[#fafafa] bg-white/[0.06] border border-white/20 px-3 py-1 rounded-full uppercase">
                      {member.role}
                    </span>
                  </div>
                </div>

                {/* Responsibilities & Services */}
                <div className="pt-4 border-t border-[#24262d] text-left space-y-2.5">
                  <span className="text-[10px] font-mono tracking-[0.16em] text-[#71717a] uppercase block">
                    EXPERT
                  </span>
                  <ul className="space-y-2">
                    {member.services.map((service) => (
                      <li key={service} className="text-xs text-[#a1a1aa] flex items-center gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-white/40 shrink-0 group-hover:bg-white transition-colors"></span>
                        <span>{service}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        
        <div className="pt-6">
          <FinalCTA />
        </div>

      </div>
    </div>
  );
}

