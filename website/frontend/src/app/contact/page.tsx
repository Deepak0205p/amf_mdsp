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
  Globe,
  Smartphone,
  Bot,
  Layers,
  HelpCircle,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const topics = [
  { id: 'Website & 3D WebGL', icon: Globe },
  { id: 'Mobile App Build', icon: Smartphone },
  { id: 'AI Agents & Automation', icon: Bot },
  { id: 'UI/UX & Branding', icon: Layers },
  { id: 'Other Inquiry', icon: HelpCircle },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Website & 3D WebGL',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    playSound('success');
    setSubmitted(true);
    confetti({
      particleCount: 120,
      spread: 75,
      origin: { y: 0.6 },
    });
  };

  return (
    <div className="pt-28 pb-16 relative bg-[#08090b] ambient-glow-top overflow-hidden min-h-screen">
      {/* Blueprint Grid Overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none" />

      {/* Ambient Spotlight */}
      <div className="absolute top-28 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-blue-900/10 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        
        {/* Header */}
        <ScrollReveal className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-[10px] font-mono font-bold tracking-widest uppercase px-3 py-1 rounded-full border border-white/20 bg-white/[0.05] text-white">
            DIRECT COMMUNICATION
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-foreground leading-[1.05] uppercase">
            Let's Talk <br />
            <span className="text-white underline decoration-white/30 underline-offset-8">
              Possibilities.
            </span>
          </h1>
          <p className="text-base sm:text-lg text-paper-400 font-normal leading-relaxed max-w-xl mx-auto">
            Whether you have a fully scoped project or need exploratory consultation on WebGL, Next.js, or AI agents — our directors are here.
          </p>
        </ScrollReveal>

        {/* Centered Main Form Container */}
        <div className="max-w-3xl mx-auto w-full space-y-8">
          
          <div className="p-6 sm:p-10 rounded-3xl bg-[#141519] border border-[#24262d] shadow-2xl relative">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="text-center py-4 sm:py-6 space-y-5"
              >
                {/* Compact Verified Badge matching studio palette */}
                <div className="relative w-16 h-16 mx-auto flex items-center justify-center">
                  <div className="absolute inset-0 rounded-full bg-white/[0.08] blur-xl" />
                  <div
                    className="absolute inset-0 rounded-full border border-dashed border-white/25 animate-spin"
                    style={{ animationDuration: '24s' }}
                  />
                  <div className="relative w-13 h-13 rounded-full bg-gradient-to-b from-[#24262f] to-[#121316] border border-white/30 flex items-center justify-center shadow-[0_0_24px_rgba(255,255,255,0.12)]">
                    <CheckCircle2 className="w-7 h-7 text-white" />
                  </div>
                </div>

                {/* Headline & Thank You */}
                <div className="space-y-1.5">
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white uppercase tracking-tight">
                    Message Dispatched
                  </h2>
                  <p className="text-xs sm:text-sm text-foreground/70 max-w-md mx-auto leading-relaxed">
                    Thank you <strong className="text-white">{formData.name || 'there'}</strong>. We have securely logged your inquiry and our principal director will reply to <strong className="text-white">{formData.email}</strong> within 24 hours.
                  </p>
                </div>

                {/* Compact Snapshot Card */}
                <div className="p-4 rounded-xl bg-white/[0.03] border border-[#24262d] max-w-md mx-auto text-left space-y-2 font-mono text-xs">
                  <div className="flex items-center justify-between border-b border-[#24262d] pb-2">
                    <span className="text-[#71717a] text-[10px] uppercase">INQUIRY TOPIC</span>
                    <span className="text-white font-bold">{formData.subject}</span>
                  </div>
                  <div className="flex items-center justify-between pt-0.5">
                    <span className="text-[#71717a] text-[10px] uppercase">RESPONSE WINDOW</span>
                    <span className="text-white font-bold">&lt; 24 Hours</span>
                  </div>
                </div>

                {/* CTAs */}
                <div className="pt-2 flex flex-col sm:flex-row justify-center gap-3 max-w-xs mx-auto">
                  <Button href="/" variant="primary" size="sm" className="w-full sm:w-auto">
                    Return to Home
                  </Button>
                  <Button href="/services" variant="secondary" size="sm" className="w-full sm:w-auto">
                    Explore Services
                  </Button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h2 className="text-2xl font-extrabold text-white tracking-tight">Send a Direct Message</h2>
                  <p className="text-xs text-foreground/50 mt-1">Guaranteed personal response from a founder in less than 24 hours.</p>
                </div>

                {/* Interactive Topic Selector */}
                <div className="space-y-2">
                  <label className="block text-xs font-mono font-semibold text-white uppercase">
                    Select Inquiry Domain *
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {topics.map((top) => {
                      const Icon = top.icon;
                      const isSelected = formData.subject === top.id;
                      return (
                        <button
                          type="button"
                          key={top.id}
                          onClick={() => {
                            playSound('click');
                            setFormData({ ...formData, subject: top.id });
                          }}
                          className={`p-3 rounded-xl border text-left transition-all duration-200 flex items-center gap-2.5 group ${
                            isSelected
                              ? 'border-white bg-[#1a1b22] text-white shadow-[0_0_20px_rgba(255,255,255,0.06)]'
                              : 'border-[#24262d] bg-[#101114] text-foreground/75 hover:border-white/25 hover:bg-[#141519]'
                          }`}
                        >
                          <div className={`w-7 h-7 rounded-lg border flex items-center justify-center transition-colors shrink-0 ${
                            isSelected ? 'bg-white text-[#09090b] border-white' : 'bg-white/[0.04] border-white/10 text-foreground/50 group-hover:text-white'
                          }`}>
                            <Icon className="w-3.5 h-3.5" />
                          </div>
                          <span className="text-xs font-bold tracking-tight truncate">{top.id}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Name & Email Fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono font-semibold text-white mb-1.5 uppercase">Your Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Alex Mercer"
                      className="w-full px-4 py-3 rounded-none border border-[#24262d] bg-[#101114] text-sm text-white focus:outline-none focus:border-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono font-semibold text-white mb-1.5 uppercase">Your Email *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="alex@company.com"
                      className="w-full px-4 py-3 rounded-none border border-[#24262d] bg-[#101114] text-sm text-white focus:outline-none focus:border-white"
                    />
                  </div>
                </div>

                {/* Phone / WhatsApp Field */}
                <div>
                  <label className="block text-xs font-mono font-semibold text-white mb-1.5 uppercase">Direct Phone / WhatsApp (Optional)</label>
                  <input
                    type="text"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-3 rounded-none border border-[#24262d] bg-[#101114] text-sm text-white focus:outline-none focus:border-white"
                  />
                </div>

                {/* Message Field */}
                <div>
                  <label className="block text-xs font-mono font-semibold text-white mb-1.5 uppercase">Message / Project Details *</label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about your objectives, estimated timeline, or technical challenges..."
                    className="w-full px-4 py-3 rounded-none border border-[#24262d] bg-[#101114] text-sm text-white focus:outline-none focus:border-white"
                  />
                </div>

                {/* Form Footer */}
                <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-xs font-mono text-foreground/50">
                    <ShieldCheck className="w-4 h-4 text-white" />
                    <span>Strict 100% NDA Protection</span>
                  </div>
                  <Button type="submit" variant="primary" size="md">
                    Send Message <Send className="w-4 h-4 ml-1" />
                  </Button>
                </div>
              </form>
            )}
          </div>

          {/* Quick Direct Channels & Project Wizard Prompt */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Direct Emails Card */}
            <div className="p-6 rounded-2xl bg-[#141519] border border-[#24262d] space-y-3">
              <span className="text-[10px] font-mono tracking-widest text-[#71717a] uppercase block">
                DIRECT INBOX
              </span>
              <a
                href="mailto:deepakspatel.dev@gmail.com"
                className="flex items-center justify-between text-xs font-mono text-white hover:text-white/80 transition-colors group"
              >
                <span className="truncate">deepakspatel.dev@gmail.com</span>
                <ArrowRight className="w-3.5 h-3.5 text-foreground/40 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="mailto:pawankumar.61214@gmail.com"
                className="flex items-center justify-between text-xs font-mono text-white hover:text-white/80 transition-colors group"
              >
                <span className="truncate">pawankumar.61214@gmail.com</span>
                <ArrowRight className="w-3.5 h-3.5 text-foreground/40 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="mailto:amanyadav7046302@gmail.com"
                className="flex items-center justify-between text-xs font-mono text-white hover:text-white/80 transition-colors group"
              >
                <span className="truncate">amanyadav7046302@gmail.com</span>
                <ArrowRight className="w-3.5 h-3.5 text-foreground/40 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            {/* Fast-Track Wizard Card */}
            <div className="p-6 rounded-2xl bg-[#141519] border border-[#24262d] flex flex-col justify-between space-y-3">
              <div className="space-y-1">
                <span className="text-[10px] font-mono tracking-widest text-[#71717a] uppercase block flex items-center gap-1.5">
                  <Zap className="w-3 h-3 text-white" /> NEED INSTANT PRICING?
                </span>
                <h3 className="text-sm font-bold text-white">
                  Use our 5-Step Project Wizard
                </h3>
                <p className="text-xs text-[#a1a1aa] font-normal">
                  Select capabilities, set your target budget in INR, and get a roadmap quote.
                </p>
              </div>
              <Button href="/start-project" variant="secondary" size="sm" className="w-full justify-center">
                Launch Project Wizard <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
              </Button>
            </div>

          </div>

          {/* Studio Presence */}
          <div className="p-6 rounded-2xl bg-[#141519] border border-[#24262d] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono">
            <div className="flex items-center gap-3">
              <div className="w-2.5 h-2.5 rounded-full bg-white animate-pulse shrink-0" />
              <div className="text-left">
                <span className="font-bold text-white block">AMBER FLOW DIGITAL STUDIO</span>
                <span className="text-[#a1a1aa] text-[11px]">INDIA • GLOBAL REMOTE COLLABORATION</span>
              </div>
            </div>
            <div className="flex items-center gap-2 text-[#71717a] text-[11px]">
              <Clock className="w-3.5 h-3.5" />
              <span>Typical Response Time: &lt; 2 Hours</span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
