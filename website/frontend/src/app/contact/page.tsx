'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ScrollReveal } from '@/components/scrollytelling/ScrollReveal';
import { Button } from '@/components/ui/Button';
import { playSound } from '@/lib/sound';
import confetti from 'canvas-confetti';
import {
  Mail,
  MapPin,
  Clock,
  Sparkles,
  Send,
  ArrowRight,
  ShieldCheck,
  Zap,
  MessageSquare,
  CheckCircle2,
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'New Project Inquiry',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    playSound('success');
    setSubmitted(true);
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
    });
  };

  const offices = [
    {
      city: 'San Francisco',
      type: 'Headquarters & AI Lab',
      address: '550 Montgomery St, Financial District',
      timezone: 'PST (UTC-8)',
      status: 'Open 9:00 AM - 6:00 PM',
    },
    {
      city: 'London',
      type: 'Creative & Motion Studio',
      address: '32 Shoreditch High St, Hackney',
      timezone: 'GMT (UTC+0)',
      status: 'Open 9:00 AM - 6:00 PM',
    },
    {
      city: 'Singapore',
      type: 'Asia-Pacific Engineering Hub',
      address: '1 Marina Boulevard, CBD',
      timezone: 'SGT (UTC+8)',
      status: 'Open 9:00 AM - 6:00 PM',
    },
  ];

  return (
    <div className="pt-28 pb-16 relative bg-[#08090b] ambient-glow-top overflow-hidden min-h-screen">
      {/* Blueprint Grid Overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none" />

      {/* Ambient Spotlight */}
      <div className="absolute top-28 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-blue-900/10 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        
        {/* Header */}
        <ScrollReveal className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-[10px] font-mono font-bold tracking-widest uppercase px-3 py-1 border border-[#24262d] bg-[#141519] text-[#fafafa]">
            DIRECT COMMUNICATION
          </span>
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-foreground leading-[1.05] uppercase">
            Let's Talk <br />
            <span className="text-white underline decoration-white/30 underline-offset-8">
              Possibilities.
            </span>
          </h1>
          <p className="text-base sm:text-xl text-paper-400 font-normal leading-relaxed max-w-2xl mx-auto">
            Whether you have a fully scoped project or need exploratory consultation on WebGL, Next.js or AI agents — our directors are here.
          </p>
        </ScrollReveal>

        {/* Main Grid: Form + Quick Channels */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Contact Form (7 Cols) */}
          <div className="lg:col-span-7 spotlight-card specular-border-t p-7 sm:p-10 bg-[#141519] border border-[#24262d] shadow-2xl space-y-6">
            <div>
              <h2 className="text-2xl font-extrabold text-white tracking-tight">Send a Direct Message</h2>
              <p className="text-xs text-foreground/50 mt-1">Guaranteed response from a principal partner in less than 24 hours.</p>
            </div>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 text-center space-y-4"
              >
                <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto shadow-[0_0_30px_rgba(16,185,129,0.2)]">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-white">Message Dispatched!</h3>
                <p className="text-xs sm:text-sm text-foreground/70 max-w-md mx-auto">
                  Thank you <strong className="text-white">{formData.name}</strong>. We've received your note and will reach out to <strong className="text-white">{formData.email}</strong> shortly.
                </p>
                <div className="pt-2">
                  <Button href="/services" variant="outline" size="sm">
                    Explore Capabilities
                  </Button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono font-semibold text-white mb-1.5 uppercase">Your Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Alex Mercer"
                      className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/[0.04] text-sm text-white focus:outline-none focus:ring-2 focus:ring-signal"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono font-semibold text-white mb-1.5 uppercase">Your Email *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="alex@enterprise.com"
                      className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/[0.04] text-sm text-white focus:outline-none focus:ring-2 focus:ring-signal"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono font-semibold text-white mb-1.5 uppercase">Topic / Inquiry Type</label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 rounded-none border border-[#24262d] bg-[#141519] text-sm text-white focus:outline-none focus:border-white"
                  >
                    <option>New Project Inquiry</option>
                    <option>AI Agent / Workflow Consultation</option>
                    <option>WebGL / 3D Scrollytelling</option>
                    <option>Partnership & Press</option>
                    <option>Careers & Talent</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-mono font-semibold text-white mb-1.5 uppercase">Message / Project Context *</label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about your objectives, estimated timeline, or technical requirements..."
                    className="w-full px-4 py-3 rounded-none border border-[#24262d] bg-[#141519] text-sm text-white focus:outline-none focus:border-white"
                  />
                </div>

                <div className="pt-2 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-mono text-foreground/50">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span>Strict 100% NDA Protection</span>
                  </div>
                  <Button type="submit" variant="primary" size="md">
                    Send Message <Send className="w-4 h-4 ml-1" />
                  </Button>
                </div>
              </form>
            )}
          </div>

          {/* Right: Quick Direct Channels & Scope Advisor (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Direct Channels Card */}
            <div className="p-7 rounded-3xl bg-[#141519] border border-[#24262d] space-y-5 shadow-2xl">
              <h3 className="text-base font-extrabold text-white uppercase tracking-tight">Direct Channels</h3>
              
              <div className="space-y-3 text-xs font-mono">
                <a
                  href="mailto:hello@amberflow.studio"
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-white/[0.03] border border-[#24262d] hover:border-white/30 hover:bg-white/[0.05] text-white transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-white" />
                    <div>
                      <span className="font-bold text-white block">Email Us</span>
                      <span className="text-[#a1a1aa] text-[11px]">hello@amberflow.studio</span>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-foreground/40 group-hover:text-white group-hover:translate-x-1 transition-all" />
                </a>

                <a
                  href="https://t.me"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-white/[0.03] border border-[#24262d] hover:border-emerald-500/40 hover:bg-white/[0.05] text-white transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <MessageSquare className="w-4 h-4 text-emerald-400" />
                    <div>
                      <span className="font-bold text-white block">Telegram Partner Line</span>
                      <span className="text-[#a1a1aa] text-[11px]">@amberflow_partners</span>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-foreground/40 group-hover:text-emerald-400 group-hover:translate-x-1 transition-all" />
                </a>
              </div>
            </div>

            {/* Structured Project Brief Prompt */}
            <div className="p-7 rounded-3xl bg-[#141519] border border-[#24262d] space-y-4 shadow-xl">
              <div className="flex items-center gap-2 text-white text-xs font-mono font-bold uppercase tracking-wider">
                <Zap className="w-4 h-4" /> Ready for Fast Quote?
              </div>
              <h3 className="text-lg font-bold text-white leading-tight">
                Use our 5-Step Project Wizard for immediate pricing & timeline.
              </h3>
              <p className="text-xs text-[#a1a1aa] leading-relaxed font-normal">
                Choose services, set budget tier, and receive a customized technical specification roadmap.
              </p>
              <div className="pt-2">
                <Button href="/start-project" variant="primary" size="sm" className="w-full">
                  Launch Project Wizard <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </div>

          </div>
        </div>

        {/* Global Studio Locations */}
        <div className="space-y-6">
          <div className="text-center max-w-xl mx-auto space-y-1">
            <span className="text-[10px] font-mono font-bold text-foreground/40 uppercase tracking-widest block">GLOBAL NETWORK</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight uppercase">Studio Hubs</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {offices.map((off) => (
              <div key={off.city} className="p-6 rounded-2xl bg-[#141519] border border-[#24262d] hover:border-white/20 transition-all space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-base font-extrabold text-white flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-white" /> {off.city}
                  </h4>
                  <span className="text-[9px] font-mono text-emerald-400 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                    Active
                  </span>
                </div>
                <p className="text-xs font-mono text-[#a1a1aa]">{off.type}</p>
                <p className="text-xs text-[#a1a1aa]">{off.address}</p>
                <div className="pt-2 border-t border-[#24262d] flex items-center justify-between text-[11px] font-mono text-foreground/40">
                  <span>{off.timezone}</span>
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {off.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
