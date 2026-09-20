'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import confetti from 'canvas-confetti';
import { onboardingFormSchema, OnboardingFormData } from '@/lib/validations';
import { ScrollReveal } from '@/components/scrollytelling/ScrollReveal';
import { Button } from '@/components/ui/Button';
import { playSound } from '@/lib/sound';
import {
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Layers,
  Cpu,
  Palette,
  Sparkles,
  Send,
  Clock,
  ShieldCheck,
  Zap,
  HelpCircle,
  FileCheck,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function StartProjectPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [maxVisitedStep, setMaxVisitedStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    trigger,
    formState: { errors },
  } = useForm<OnboardingFormData>({
    resolver: zodResolver(onboardingFormSchema),
    defaultValues: {
      services: [],
      projectTitle: '',
      projectScope: '',
      targetAudience: '',
      budgetRange: '',
      desiredTimeline: '',
      fullName: '',
      email: '',
      companyName: '',
      phone: '',
      referralSource: '',
    },
  });

  const formData = watch();

  const availableServices = [
    { id: 'Website Development', category: 'BUILD', icon: Layers, tag: 'Next.js & WebGL' },
    { id: 'Mobile App Development', category: 'BUILD', icon: Layers, tag: 'React Native & iOS' },
    { id: 'AI Agents', category: 'AI', icon: Cpu, tag: 'LangChain & RAG' },
    { id: 'AI Automation', category: 'AI', icon: Cpu, tag: 'n8n & LLM Pipelines' },
    { id: 'UI/UX Design', category: 'CREATE', icon: Palette, tag: 'Figma Design System' },
    { id: 'Branding', category: 'CREATE', icon: Palette, tag: 'Identity & Typography' },
    { id: 'Video Production', category: 'CREATE', icon: Palette, tag: '3D VFX & Motion' },
    { id: 'SEO & Performance', category: 'CREATE', icon: Palette, tag: 'Core Web Vitals' },
  ];

  const budgetRanges = [
    '$10,000 - $25,000',
    '$25,000 - $50,000',
    '$50,000 - $100,000',
    '$100,000+',
  ];

  const timelines = [
    'Immediate (< 2 weeks)',
    '1 - 2 Months',
    '3 - 6 Months',
    'Flexible / Long-term',
  ];

  const handleServiceToggle = (serviceId: string) => {
    playSound('click');
    const current = formData.services || [];
    const next = current.includes(serviceId)
      ? current.filter((s) => s !== serviceId)
      : [...current, serviceId];
    setValue('services', next, { shouldValidate: true });
  };

  const jumpToStep = async (stepNum: number) => {
    if (stepNum <= maxVisitedStep) {
      playSound('tick');
      setCurrentStep(stepNum);
    }
  };

  const nextStep = async () => {
    let isValid = false;
    if (currentStep === 1) {
      isValid = await trigger(['fullName', 'email', 'companyName']);
    } else if (currentStep === 2) {
      isValid = await trigger('services');
    } else if (currentStep === 3) {
      isValid = await trigger(['budgetRange', 'desiredTimeline']);
    } else if (currentStep === 4) {
      isValid = await trigger(['projectTitle', 'projectScope']);
    }

    if (isValid || currentStep === 5) {
      playSound('tick');
      const next = Math.min(currentStep + 1, 5);
      setCurrentStep(next);
      setMaxVisitedStep((prev) => Math.max(prev, next));
    }
  };

  const prevStep = () => {
    playSound('tick');
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const onSubmit = () => {
    playSound('success');
    setSubmitted(true);
    confetti({
      particleCount: 140,
      spread: 80,
      origin: { y: 0.6 },
    });
  };

  return (
    <div className="pt-28 pb-16 relative bg-[#08090b] ambient-glow-top overflow-hidden min-h-screen">
      {/* Blueprint Grid Overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none" />

      {/* Ambient Spotlight */}
      <div className="absolute top-28 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-blue-900/10 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        
        {/* Header */}
        <ScrollReveal className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-[10px] font-mono font-bold tracking-widest uppercase px-3 py-1 rounded-full border border-white/20 bg-white/[0.05] text-white">
            5-STEP ONBOARDING WIZARD
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-foreground leading-[1.05] uppercase">
            Let's Build Something <br />
            <span className="text-white underline decoration-white/30 underline-offset-8">
              Extraordinary.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-paper-400 font-normal leading-relaxed max-w-xl mx-auto">
            Tell us about your objectives. We will deliver a comprehensive project scope, timeline, and fixed proposal within 24 hours.
          </p>
        </ScrollReveal>

        {/* Step Indicator Bar */}
        {!submitted && (
          <div className="flex items-center justify-between gap-2 max-w-3xl mx-auto px-2">
            {[1, 2, 3, 4, 5].map((stepNum) => {
              const isActive = stepNum === currentStep;
              const isDone = stepNum < currentStep;
              const canClick = stepNum <= maxVisitedStep;

              return (
                <button
                  type="button"
                  key={stepNum}
                  onClick={() => jumpToStep(stepNum)}
                  disabled={!canClick}
                  className={`flex-1 flex flex-col items-center group focus:outline-none transition-all ${
                    canClick ? 'cursor-pointer' : 'cursor-not-allowed opacity-50'
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-2xl flex items-center justify-center font-mono font-bold text-xs transition-all duration-300 ${
                      isActive
                        ? 'bg-white text-[#09090b] scale-110 shadow-lg'
                        : isDone
                        ? 'bg-emerald-500 text-white'
                        : 'bg-white/[0.04] text-paper-400 border border-[#24262d] group-hover:border-white/30'
                    }`}
                  >
                    {isDone ? <CheckCircle2 className="w-5 h-5" /> : stepNum}
                  </div>
                  <span className={`text-[11px] font-mono mt-2 hidden sm:block uppercase tracking-wider font-semibold ${
                    isActive ? 'text-white' : isDone ? 'text-white/80' : 'text-foreground/40'
                  }`}>
                    {stepNum === 1 && '1. Contact'}
                    {stepNum === 2 && '2. Scope'}
                    {stepNum === 3 && '3. Budget'}
                    {stepNum === 4 && '4. Vision'}
                    {stepNum === 5 && '5. Review'}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Main 2-Column Grid: Form + Live Brief Summary Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Form Container (7 Cols on desktop) */}
          <div className="lg:col-span-8 p-6 sm:p-10 rounded-3xl bg-[#141519] border border-[#24262d] shadow-2xl relative">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12 space-y-6"
              >
                <div className="w-20 h-20 rounded-2xl bg-white/[0.05] border border-white/20 text-white flex items-center justify-center mx-auto">
                  <Sparkles className="w-10 h-10" />
                </div>
                <h2 className="text-3xl font-extrabold text-white uppercase tracking-tight">Project Brief Received!</h2>
                <p className="text-sm text-foreground/70 max-w-md mx-auto leading-relaxed">
                  Thank you <strong className="text-white">{formData.fullName}</strong>. Our technical director has received your brief for <strong className="text-white">{formData.companyName}</strong> and will email your roadmap & quote within 24 hours.
                </p>
                <div className="pt-4 flex justify-center gap-4">
                  <Button href="/" variant="primary">
                    Return to Home
                  </Button>
                  <Button href="/work" variant="secondary">
                    Explore Work
                  </Button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)}>
                <AnimatePresence mode="wait">
                  
                  {/* STEP 1: Contact Info */}
                  {currentStep === 1 && (
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ ease: [0.16, 1, 0.3, 1] }}
                      className="space-y-6"
                    >
                      <div>
                        <h2 className="text-2xl font-extrabold text-white tracking-tight">1. Who are we working with?</h2>
                        <p className="text-xs text-foreground/50 mt-1">Start with basic contact details so we know where to send your proposal.</p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-mono font-semibold text-white mb-1.5 uppercase">Full Name *</label>
                          <input
                            {...register('fullName')}
                            type="text"
                            placeholder="Jane Doe"
                            className="w-full px-4 py-3 rounded-none border border-[#24262d] bg-[#141519] text-sm text-white focus:outline-none focus:border-white"
                          />
                          {errors.fullName && <p className="text-xs text-rose-500 mt-1">{errors.fullName.message}</p>}
                        </div>

                        <div>
                          <label className="block text-xs font-mono font-semibold text-white mb-1.5 uppercase">Work Email *</label>
                          <input
                            {...register('email')}
                            type="email"
                            placeholder="jane@company.com"
                            className="w-full px-4 py-3 rounded-none border border-[#24262d] bg-[#141519] text-sm text-white focus:outline-none focus:border-white"
                          />
                          {errors.email && <p className="text-xs text-rose-500 mt-1">{errors.email.message}</p>}
                        </div>

                        <div className="sm:col-span-2">
                          <label className="block text-xs font-mono font-semibold text-white mb-1.5 uppercase">Company / Organization *</label>
                          <input
                            {...register('companyName')}
                            type="text"
                            placeholder="Acme Corp"
                            className="w-full px-4 py-3 rounded-none border border-[#24262d] bg-[#141519] text-sm text-white focus:outline-none focus:border-white"
                          />
                          {errors.companyName && <p className="text-xs text-rose-500 mt-1">{errors.companyName.message}</p>}
                        </div>

                        <div className="sm:col-span-2">
                          <label className="block text-xs font-mono font-semibold text-white mb-1.5 uppercase">Direct Phone / WhatsApp (Optional)</label>
                          <input
                            {...register('phone')}
                            type="text"
                            placeholder="+1 (555) 019-2834"
                            className="w-full px-4 py-3 rounded-none border border-[#24262d] bg-[#141519] text-sm text-white focus:outline-none focus:border-white"
                          />
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* STEP 2: Capabilities */}
                  {currentStep === 2 && (
                    <motion.div
                      key="step2"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ ease: [0.16, 1, 0.3, 1] }}
                      className="space-y-6"
                    >
                      <div>
                        <h2 className="text-2xl font-extrabold text-white tracking-tight">2. What capabilities do you need?</h2>
                        <p className="text-xs text-foreground/50 mt-1">Select one or multiple core capabilities for your build.</p>
                        {errors.services && (
                          <p className="text-xs text-rose-500 font-semibold mt-1">{errors.services.message}</p>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {availableServices.map((srv) => {
                          const Icon = srv.icon;
                          const isSelected = formData.services?.includes(srv.id);

                          return (
                            <div
                              key={srv.id}
                              onClick={() => handleServiceToggle(srv.id)}
                              className={`p-4 rounded-2xl border transition-all duration-200 cursor-pointer flex items-center justify-between group ${
                                isSelected
                                  ? 'border-white bg-white/[0.08] text-white font-semibold'
                                  : 'border-[#24262d] bg-white/[0.03] text-foreground/70 hover:border-white/20 hover:bg-white/[0.05]'
                              }`}
                            >
                              <div className="flex items-center gap-3">
                                <div className={`p-2 rounded-xl border ${
                                  isSelected ? 'bg-white text-[#09090b] border-white' : 'bg-white/[0.05] border-white/10 text-foreground/50'
                                }`}>
                                  <Icon className="w-4 h-4" />
                                </div>
                                <div>
                                  <span className="text-sm font-bold block">{srv.id}</span>
                                  <span className="text-[10px] font-mono text-[#a1a1aa]">{srv.tag}</span>
                                </div>
                              </div>
                              {isSelected ? (
                                <CheckCircle2 className="w-5 h-5 text-white shrink-0" />
                              ) : (
                                <div className="w-5 h-5 rounded-full border border-white/20 shrink-0" />
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}

                  {/* STEP 3: Budget & Timeline */}
                  {currentStep === 3 && (
                    <motion.div
                      key="step3"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ ease: [0.16, 1, 0.3, 1] }}
                      className="space-y-6"
                    >
                      <div>
                        <h2 className="text-2xl font-extrabold text-white tracking-tight">3. Budget & Target Timeline</h2>
                        <p className="text-xs text-foreground/50 mt-1">Help us calibrate scope and squad sizing accurately.</p>
                      </div>

                      <div className="space-y-6">
                        <div>
                          <label className="block text-xs font-mono font-semibold text-white mb-2 uppercase">Estimated Investment Range *</label>
                          <div className="grid grid-cols-2 gap-3">
                            {budgetRanges.map((b) => {
                              const isSelected = formData.budgetRange === b;
                              return (
                                <button
                                  type="button"
                                  key={b}
                                  onClick={() => {
                                    playSound('click');
                                    setValue('budgetRange', b, { shouldValidate: true });
                                  }}
                                  className={`p-4 rounded-2xl border text-xs font-mono font-bold transition-all text-left ${
                                    isSelected
                                      ? 'border-white bg-white/[0.08] text-white'
                                      : 'border-[#24262d] bg-white/[0.03] text-foreground/70 hover:border-white/20'
                                  }`}
                                >
                                  <span className="block text-sm text-white">{b}</span>
                                  <span className="text-[10px] font-normal text-[#a1a1aa] mt-0.5 block">Fixed Milestone Pricing</span>
                                </button>
                              );
                            })}
                          </div>
                          {errors.budgetRange && (
                            <p className="text-xs text-rose-500 mt-1">{errors.budgetRange.message}</p>
                          )}
                        </div>

                        <div>
                          <label className="block text-xs font-mono font-semibold text-white mb-2 uppercase">Target Delivery Window *</label>
                          <div className="grid grid-cols-2 gap-3">
                            {timelines.map((t) => {
                              const isSelected = formData.desiredTimeline === t;
                              return (
                                <button
                                  type="button"
                                  key={t}
                                  onClick={() => {
                                    playSound('click');
                                    setValue('desiredTimeline', t, { shouldValidate: true });
                                  }}
                                  className={`p-4 rounded-2xl border text-xs font-mono font-bold transition-all text-left ${
                                    isSelected
                                      ? 'border-emerald-500 bg-emerald-500/10 text-emerald-400'
                                      : 'border-[#24262d] bg-white/[0.03] text-foreground/70 hover:border-white/20'
                                  }`}
                                >
                                  <span className="block text-sm text-white">{t}</span>
                                  <span className="text-[10px] font-normal text-[#a1a1aa] mt-0.5 block">Fast-track available</span>
                                </button>
                              );
                            })}
                          </div>
                          {errors.desiredTimeline && (
                            <p className="text-xs text-rose-500 mt-1">{errors.desiredTimeline.message}</p>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* STEP 4: Project Scope */}
                  {currentStep === 4 && (
                    <motion.div
                      key="step4"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ ease: [0.16, 1, 0.3, 1] }}
                      className="space-y-6"
                    >
                      <div>
                        <h2 className="text-2xl font-extrabold text-white tracking-tight">4. Project Vision & Context</h2>
                        <p className="text-xs text-foreground/50 mt-1">Share project objectives, features, and reference links.</p>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <label className="block text-xs font-mono font-semibold text-white mb-1.5 uppercase">
                            Project Name / Title *
                          </label>
                          <input
                            {...register('projectTitle')}
                            type="text"
                            placeholder="e.g. Lumina AI Platform Redesign"
                            className="w-full px-4 py-3 rounded-none border border-[#24262d] bg-[#141519] text-sm text-white focus:outline-none focus:border-white"
                          />
                          {errors.projectTitle && (
                            <p className="text-xs text-rose-500 mt-1">{errors.projectTitle.message}</p>
                          )}
                        </div>

                        <div>
                          <label className="block text-xs font-mono font-semibold text-white mb-1.5 uppercase">
                            Scope & Key Deliverables *
                          </label>
                          <textarea
                            {...register('projectScope')}
                            rows={4}
                            placeholder="Describe main objectives, required animations/integrations, and target launch criteria..."
                            className="w-full px-4 py-3 rounded-none border border-[#24262d] bg-[#141519] text-sm text-white focus:outline-none focus:border-white"
                          />
                          {errors.projectScope && (
                            <p className="text-xs text-rose-500 mt-1">{errors.projectScope.message}</p>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* STEP 5: Review & Submit */}
                  {currentStep === 5 && (
                    <motion.div
                      key="step5"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ ease: [0.16, 1, 0.3, 1] }}
                      className="space-y-6"
                    >
                      <div>
                        <h2 className="text-2xl font-extrabold text-white tracking-tight">5. Review Brief & Submit</h2>
                        <p className="text-xs text-foreground/50 mt-1">Verify brief details before dispatching to our engineering leadership.</p>
                      </div>

                      <div className="p-6 rounded-2xl bg-white/[0.03] border border-[#24262d] space-y-4 text-xs font-mono">
                        <div>
                          <span className="font-bold text-white uppercase block">Selected Capabilities:</span>
                          <p className="font-semibold text-white mt-0.5">{formData.services?.join(', ') || 'None selected'}</p>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <span className="font-bold text-white uppercase block">Project Title:</span>
                            <p className="font-semibold text-white mt-0.5">{formData.projectTitle || 'Untitled'}</p>
                          </div>
                          <div>
                            <span className="font-bold text-white uppercase block">Budget & Timeline:</span>
                            <p className="font-semibold text-white mt-0.5">{formData.budgetRange || 'Not set'} • {formData.desiredTimeline || 'Not set'}</p>
                          </div>
                        </div>

                        <div>
                          <span className="font-bold text-white uppercase block">Scope Summary:</span>
                          <p className="text-[#a1a1aa] mt-0.5 font-sans text-xs">{formData.projectScope || 'No detailed scope provided.'}</p>
                        </div>

                        <div className="pt-3 border-t border-[#24262d] flex flex-col sm:flex-row justify-between text-foreground/60 gap-2">
                          <span>Contact: <strong className="text-white">{formData.fullName}</strong> ({formData.email})</span>
                          <span>Company: <strong className="text-white">{formData.companyName}</strong></span>
                        </div>
                      </div>
                    </motion.div>
                  )}

                </AnimatePresence>

                {/* Wizard Nav Controls */}
                <div className="mt-8 pt-5 border-t border-[#24262d] flex items-center justify-between">
                  {currentStep > 1 ? (
                    <button
                      type="button"
                      onClick={prevStep}
                      className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-foreground/60 hover:text-white p-2 rounded-lg transition-colors"
                    >
                      <ArrowLeft className="w-4 h-4" /> Back
                    </button>
                  ) : <div />}

                  {currentStep < 5 ? (
                    <Button type="button" onClick={nextStep} variant="primary" size="md">
                      Next Step <ArrowRight className="w-4 h-4 ml-1" />
                    </Button>
                  ) : (
                    <Button type="submit" variant="primary" size="md">
                      Submit Brief <Send className="w-4 h-4 ml-1" />
                    </Button>
                  )}
                </div>
              </form>
            )}
          </div>

          {/* Right Sidebar: Live Brief Summary & Guarantees (4 Cols) */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Live Brief Card */}
            <div className="p-7 rounded-3xl bg-[#141519] border border-[#24262d] space-y-5 shadow-2xl">
              <div className="flex items-center justify-between border-b border-[#24262d] pb-3">
                <span className="text-xs font-mono font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                  <FileCheck className="w-4 h-4" /> Live Brief Summary
                </span>
                <span className="text-[10px] font-mono text-foreground/40">Step {currentStep} of 5</span>
              </div>

              <div className="space-y-3.5 text-xs font-mono">
                <div>
                  <span className="text-foreground/40 block text-[10px] uppercase">Client / Company</span>
                  <p className="text-white font-semibold">{formData.companyName || formData.fullName || '—'}</p>
                </div>

                <div>
                  <span className="text-foreground/40 block text-[10px] uppercase">Selected Capabilities</span>
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {formData.services && formData.services.length > 0 ? (
                      formData.services.map((s) => (
                        <span key={s} className="px-2 py-0.5 rounded bg-white/[0.08] border border-white/20 text-[10px] text-white font-bold">
                          {s}
                        </span>
                      ))
                    ) : (
                      <span className="text-foreground/40 italic">None selected yet</span>
                    )}
                  </div>
                </div>

                <div>
                  <span className="text-foreground/40 block text-[10px] uppercase">Budget Tier</span>
                  <p className="text-emerald-400 font-bold">{formData.budgetRange || '—'}</p>
                </div>

                <div>
                  <span className="text-foreground/40 block text-[10px] uppercase">Target Timeline</span>
                  <p className="text-amber-400 font-bold">{formData.desiredTimeline || '—'}</p>
                </div>
              </div>
            </div>

            {/* Studio Guarantees */}
            <div className="p-7 rounded-3xl bg-[#141519] border border-[#24262d] space-y-4">
              <span className="text-xs font-mono font-bold text-white uppercase tracking-wider block">
                Studio Guarantees
              </span>
              
              <div className="space-y-3 text-xs font-mono text-foreground/70">
                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-white shrink-0" />
                  <span>Proposal & spec delivered in &lt; 24h</span>
                </div>
                <div className="flex items-center gap-3">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Mutual NDA signed before kick-off</span>
                </div>
                <div className="flex items-center gap-3">
                  <Zap className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Direct Slack/Telegram channel access</span>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
