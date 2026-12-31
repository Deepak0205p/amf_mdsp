'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bot,
  Check,
  CheckCircle2,
  Clock,
  Compass,
  Copy,
  Globe,
  Mail,
  MapPin,
  Megaphone,
  Palette,
  RefreshCw,
  Smartphone,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { servicesData } from '@/data/services';
import { STUDIO_EMAIL } from '@/data/agency';
import { submitLeadToSheet } from '@/lib/submitLead';
import { MobileFooter } from '@/mobile/layout/Footer';
import { MOBILE_SPRING_EASE, MobilePreFooterCta, MobileReveal } from '@/mobile/services/MobileMotion';

interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

const WIZARD_STEPS = [
  { id: 'goals', label: 'Goals', title: 'What are you building?' },
  { id: 'scope', label: 'Scope', title: 'Where are you starting from?' },
  { id: 'budget', label: 'Budget', title: 'What is your rough budget?' },
  { id: 'send', label: 'Send', title: 'Tell us how to reach you' },
] as const;

const GOAL_OPTIONS = [
  { id: 'Website Development', label: 'Website', sub: 'Fast custom site', Icon: Globe },
  { id: 'Mobile App Development', label: 'Mobile App', sub: 'iOS & Android', Icon: Smartphone },
  { id: 'AI Agents', label: 'AI & Agents', sub: 'Workflows & bots', Icon: Bot },
  { id: 'Branding', label: 'Brand & UI', sub: 'Identity & design', Icon: Palette },
  { id: 'Digital Marketing', label: 'Growth & SEO', sub: 'Reach & leads', Icon: Megaphone },
  { id: 'General Inquiry', label: 'Something Else', sub: 'Let’s figure it out', Icon: Compass },
];

const SCOPE_OPTIONS = [
  { id: 'New build', label: 'New build from scratch', sub: 'Starting with an idea or brief', Icon: Sparkles },
  { id: 'Redesign', label: 'Redesign & upgrade', sub: 'Improving an existing site or app', Icon: RefreshCw },
  { id: 'Add features', label: 'Add features or AI', sub: 'Extending what already works', Icon: Wrench },
  { id: 'Audit', label: 'Audit & consulting', sub: 'Strategy, speed, or architecture', Icon: Compass },
];

const BUDGET_OPTIONS = [
  { id: 'Under $1.5k / ₹1L', label: 'Under ₹1L', sub: 'Starter / focused scope' },
  { id: '$1.5k – $4k / ₹1L–₹3L', label: '₹1L – ₹3L', sub: 'Full website or MVP' },
  { id: '$4k+ / ₹3L+', label: '₹3L+', sub: 'Custom app or AI system' },
  { id: 'Flexible / Not sure yet', label: 'Not sure yet', sub: 'Let’s scope it together' },
];

const NEXT_STEPS = [
  {
    num: '01',
    title: 'You send a message',
    description: 'Share what you want to build, your goals, or any questions you have.',
  },
  {
    num: '02',
    title: 'We reply within 24 business hours',
    description: 'You hear back directly from our team with clear next steps.',
  },
  {
    num: '03',
    title: 'We discuss your project',
    description: 'We align on scope, direction, timeline, and how we can work together.',
  },
];

const INPUT_CLASS =
  'w-full min-h-[48px] rounded-xl border border-[#171717]/20 bg-[#F8EEE8]/70 px-4 py-3 font-montreal text-base text-[#171717] placeholder:text-[#5C524B]/70 transition-[border-color,background-color,box-shadow] duration-200 focus:border-[#171717]/35 focus:bg-[#FFFFFF] focus:shadow-[0_0_0_4px_rgba(200,62,0,0.10)] focus:outline-none';

const LABEL_CLASS =
  'mb-1.5 block font-montreal text-[13px] font-semibold tracking-[0.02em] text-[#171717]';

export function ContactPageMobile() {
  const prefersReduced = useReducedMotion();

  // Wizard state (0 = Goals, 1 = Scope, 2 = Budget, 3 = Send / Form)
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [goal, setGoal] = useState('');
  const [scope, setScope] = useState('');
  const [budget, setBudget] = useState('');

  // Form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Copy email toast
  const [copiedToast, setCopiedToast] = useState(false);

  const goToStep = (next: number) => {
    setDirection(next > step ? 1 : -1);
    setStep(next);
  };

  const handleSelectGoal = (value: string) => {
    setGoal(value);
    setService(value);
    goToStep(1);
  };

  const handleSelectScope = (value: string) => {
    setScope(value);
    goToStep(2);
  };

  const handleSelectBudget = (value: string) => {
    setBudget(value);
    goToStep(3);
  };

  const validateField = (field: keyof FieldErrors, val: string): string | undefined => {
    if (field === 'name' && !val.trim()) return 'Please enter your name.';
    if (field === 'email') {
      if (!val.trim()) return 'Please enter your email address.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim())) {
        return 'Please enter a valid email address.';
      }
    }
    if (field === 'message' && !val.trim()) {
      return 'Please tell us a little about your project.';
    }
    return undefined;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');

    const nextErrors: FieldErrors = {
      name: validateField('name', name),
      email: validateField('email', email),
      message: validateField('message', message),
    };
    const filtered: FieldErrors = {};
    if (nextErrors.name) filtered.name = nextErrors.name;
    if (nextErrors.email) filtered.email = nextErrors.email;
    if (nextErrors.message) filtered.message = nextErrors.message;

    setErrors(filtered);
    if (Object.keys(filtered).length > 0) {
      const firstId = filtered.name
        ? 'm-contact-name'
        : filtered.email
          ? 'm-contact-email'
          : 'm-contact-message';
      document.getElementById(firstId)?.focus();
      return;
    }

    const summaryPrefix = [
      scope ? `Scope: ${scope}` : '',
      budget ? `Budget: ${budget}` : '',
    ]
      .filter(Boolean)
      .join(' | ');

    const fullMessage = summaryPrefix
      ? `[${summaryPrefix}]\n\n${message.trim()}`
      : message.trim();

    setIsSubmitting(true);
    try {
      const res = await submitLeadToSheet({
        sheetName: 'project',
        fullName: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        service: service || goal || 'General Inquiry',
        message: fullMessage,
        source: 'Contact Page (Mobile Wizard)',
      });
      if (!res.success) {
        throw new Error('Could not send your message right now. Please try again or email us directly.');
      }
      setSubmitted(true);
    } catch (err: unknown) {
      setSubmitError(
        err instanceof Error && err.message
          ? err.message
          : 'Something went wrong. Please email us directly at hello@amberflow.space.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_EMAIL);
    } catch {
      const temp = document.createElement('textarea');
      temp.value = STUDIO_EMAIL;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
    }
    setCopiedToast(true);
    window.setTimeout(() => setCopiedToast(false), 2200);
  };

  const handleResetAll = () => {
    setSubmitted(false);
    setSubmitError('');
    setErrors({});
    setName('');
    setEmail('');
    setPhone('');
    setService('');
    setMessage('');
    setGoal('');
    setScope('');
    setBudget('');
    goToStep(0);
  };

  const currentMeta = WIZARD_STEPS[step];

  return (
    <div className="min-h-screen bg-[#F8EEE8] text-[#171717] overflow-x-clip">
      {/* ============ HERO ============ */}
      <section
        className="relative px-4 sm:px-6 pb-5 sm:pb-7"
        style={{ paddingTop: 'calc(env(safe-area-inset-top, 0px) + 5rem)' }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[-20%] top-8 h-56 w-56 rounded-full opacity-40 blur-3xl"
          style={{
            background: 'radial-gradient(circle, rgba(255,84,0,0.28) 0%, transparent 70%)',
          }}
        />
        <div className="relative z-10">
          <span className="inline-flex items-center gap-2 font-nichrome text-xs font-bold uppercase tracking-[0.16em] text-[#C83E00] mb-2.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF5400]" aria-hidden="true" />
            Quick Inquiry
          </span>
          <h1 className="font-nichrome text-[clamp(2.45rem,11vw,3.5rem)] font-bold uppercase leading-[0.94] tracking-[-0.025em] text-[#171717] m-0">
            <span className="text-[#C83E00]">Let&rsquo;s talk</span> business
          </h1>
          <p className="mt-3 font-montreal text-[15px] sm:text-[16px] leading-relaxed text-[#333333] max-w-xl m-0">
            Answer 3 quick taps or skip straight to the form — we reply within 24 business hours.
          </p>
        </div>
      </section>

      {/* ============ APP-LIKE STEPPER / WIZARD (Goals → Scope → Budget → Send) ============ */}
      <section aria-label="Project inquiry wizard" className="px-4 sm:px-6 pb-6">
        <div className="rounded-3xl border border-[#171717]/[0.12] bg-[#FFFFFF] p-5 sm:p-6 shadow-[0_14px_32px_-16px_rgba(23,23,23,0.18)] overflow-hidden">
          {submitted ? (
            <div role="status" aria-live="polite" className="py-4 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#C83E00] text-[#FFFFFF]">
                <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
              </div>
              <h2 className="font-nichrome text-2xl font-bold uppercase tracking-[-0.015em] text-[#171717] m-0">
                Message received
              </h2>
              <p className="mt-2 font-montreal text-sm leading-relaxed text-[#5C524B] m-0">
                Thank you for reaching out, {name}. Our team will reply within 24 business hours.
              </p>
              <button
                type="button"
                onClick={handleResetAll}
                className="mt-6 inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-[#171717] px-6 font-montreal text-sm font-semibold text-[#FFFFFF] active:scale-[0.97] active:brightness-95 transition-all duration-150 ease-out"
              >
                <span>Send another message</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <>
              {/* Top progress bar: Back + Dots + Skip */}
              <div className="mb-5 flex items-center justify-between gap-2">
                {step > 0 ? (
                  <button
                    type="button"
                    onClick={() => goToStep(step - 1)}
                    className="inline-flex min-h-[44px] items-center gap-1.5 -ml-2 px-2.5 rounded-xl font-montreal text-xs font-semibold text-[#171717] active:bg-[#F0E3DA] active:scale-[0.97] transition-all duration-150"
                  >
                    <ArrowLeft className="h-4 w-4 text-[#C83E00]" aria-hidden="true" />
                    <span>Back</span>
                  </button>
                ) : (
                  <span className="font-nichrome text-xs font-bold uppercase tracking-[0.14em] text-[#C83E00]">
                    Step 1 of 4
                  </span>
                )}

                {/* Progress dots */}
                <div className="flex items-center gap-1.5" role="tablist" aria-label="Inquiry steps">
                  {WIZARD_STEPS.map((s, idx) => {
                    const active = idx === step;
                    const done = idx < step;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        aria-label={`Step ${idx + 1}: ${s.label}`}
                        onClick={() => goToStep(idx)}
                        className="inline-flex h-8 w-auto min-w-[20px] items-center justify-center p-1"
                      >
                        <span
                          className={`block h-2 rounded-full transition-all duration-200 ${
                            active
                              ? 'w-6 bg-[#C83E00]'
                              : done
                                ? 'w-2 bg-[#171717]'
                                : 'w-2 bg-[#171717]/20'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>

                {step < 3 ? (
                  <button
                    type="button"
                    onClick={() => goToStep(3)}
                    className="inline-flex min-h-[44px] items-center px-2 -mr-2 font-montreal text-xs font-semibold text-[#5C524B] active:text-[#C83E00]"
                  >
                    Skip
                  </button>
                ) : (
                  <span className="w-10" aria-hidden="true" />
                )}
              </div>

              {/* Animated step content */}
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={currentMeta.id}
                  initial={{ opacity: 0, x: prefersReduced ? 0 : direction * 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: prefersReduced ? 0 : direction * -24 }}
                  transition={{ duration: prefersReduced ? 0.14 : 0.24, ease: MOBILE_SPRING_EASE }}
                >
                  <span className="block font-nichrome text-[11px] font-bold uppercase tracking-[0.16em] text-[#C83E00] mb-1">
                    {currentMeta.label}
                  </span>
                  <h2 className="font-nichrome text-[1.6rem] font-bold uppercase leading-[1.02] tracking-[-0.015em] text-[#171717] m-0 mb-4">
                    {currentMeta.title}
                  </h2>

                  {/* STEP 1: GOALS */}
                  {step === 0 && (
                    <div className="grid grid-cols-2 gap-2.5">
                      {GOAL_OPTIONS.map((opt) => {
                        const Icon = opt.Icon;
                        const active = goal === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => handleSelectGoal(opt.id)}
                            className={`flex min-h-[96px] flex-col items-start justify-between rounded-2xl border p-3.5 text-left active:scale-[0.97] active:brightness-95 transition-all duration-150 ease-out ${
                              active
                                ? 'border-[#C83E00] bg-[#171717] text-[#FFFFFF]'
                                : 'border-[#171717]/[0.12] bg-[#F8EEE8]/70 text-[#171717]'
                            }`}
                          >
                            <span
                              className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                                active ? 'bg-[#FF5400] text-[#171717]' : 'bg-[#FFFFFF] text-[#C83E00]'
                              }`}
                            >
                              <Icon className="h-4 w-4 stroke-[2.2]" aria-hidden="true" />
                            </span>
                            <div>
                              <span className="block font-nichrome text-[15px] font-bold uppercase leading-tight">
                                {opt.label}
                              </span>
                              <span
                                className={`mt-0.5 block font-montreal text-[11px] ${
                                  active ? 'text-white/75' : 'text-[#5C524B]'
                                }`}
                              >
                                {opt.sub}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {/* STEP 2: SCOPE */}
                  {step === 1 && (
                    <div className="flex flex-col gap-2.5">
                      {SCOPE_OPTIONS.map((opt) => {
                        const Icon = opt.Icon;
                        const active = scope === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => handleSelectScope(opt.id)}
                            className={`flex min-h-[64px] w-full items-center gap-3.5 rounded-2xl border p-3.5 text-left active:scale-[0.97] active:brightness-95 transition-all duration-150 ease-out ${
                              active
                                ? 'border-[#C83E00] bg-[#171717] text-[#FFFFFF]'
                                : 'border-[#171717]/[0.12] bg-[#F8EEE8]/70 text-[#171717]'
                            }`}
                          >
                            <span
                              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                                active ? 'bg-[#FF5400] text-[#171717]' : 'bg-[#FFFFFF] text-[#C83E00]'
                              }`}
                            >
                              <Icon className="h-4 w-4 stroke-[2.2]" aria-hidden="true" />
                            </span>
                            <div className="min-w-0 flex-1">
                              <span className="block font-nichrome text-[15px] font-bold uppercase leading-tight">
                                {opt.label}
                              </span>
                              <span
                                className={`mt-0.5 block font-montreal text-xs ${
                                  active ? 'text-white/75' : 'text-[#5C524B]'
                                }`}
                              >
                                {opt.sub}
                              </span>
                            </div>
                            <ArrowRight
                              className={`h-4 w-4 shrink-0 ${active ? 'text-[#FF5400]' : 'text-[#5C524B]'}`}
                              aria-hidden="true"
                            />
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {/* STEP 3: BUDGET */}
                  {step === 2 && (
                    <div className="flex flex-col gap-2.5">
                      {BUDGET_OPTIONS.map((opt) => {
                        const active = budget === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => handleSelectBudget(opt.id)}
                            className={`flex min-h-[60px] w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left active:scale-[0.97] active:brightness-95 transition-all duration-150 ease-out ${
                              active
                                ? 'border-[#C83E00] bg-[#171717] text-[#FFFFFF]'
                                : 'border-[#171717]/[0.12] bg-[#F8EEE8]/70 text-[#171717]'
                            }`}
                          >
                            <div>
                              <span className="block font-nichrome text-[17px] font-bold uppercase leading-tight">
                                {opt.label}
                              </span>
                              <span
                                className={`mt-0.5 block font-montreal text-xs ${
                                  active ? 'text-white/75' : 'text-[#5C524B]'
                                }`}
                              >
                                {opt.sub}
                              </span>
                            </div>
                            <ArrowRight
                              className={`h-4 w-4 shrink-0 ${active ? 'text-[#FF5400]' : 'text-[#C83E00]'}`}
                              aria-hidden="true"
                            />
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {/* STEP 4: SEND (Full Contact Form with native <select> for Service) */}
                  {step === 3 && (
                    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
                      {(goal || scope || budget) && (
                        <div className="flex flex-wrap gap-1.5 rounded-xl bg-[#F8EEE8] p-2.5">
                          {goal && (
                            <span className="inline-flex items-center rounded-full bg-[#171717] px-3 py-1 font-montreal text-[11px] font-medium text-[#FFFFFF]">
                              {goal}
                            </span>
                          )}
                          {scope && (
                            <span className="inline-flex items-center rounded-full bg-[#FFFFFF] border border-[#171717]/15 px-3 py-1 font-montreal text-[11px] font-medium text-[#171717]">
                              {scope}
                            </span>
                          )}
                          {budget && (
                            <span className="inline-flex items-center rounded-full bg-[#FFFFFF] border border-[#171717]/15 px-3 py-1 font-montreal text-[11px] font-medium text-[#171717]">
                              {budget}
                            </span>
                          )}
                        </div>
                      )}

                      {submitError && (
                        <div
                          role="alert"
                          className="rounded-xl border border-[#C83E00]/40 bg-[#F8EEE8] px-4 py-3 font-montreal text-sm font-medium text-[#7A2400]"
                        >
                          {submitError}
                        </div>
                      )}

                      <div>
                        <label htmlFor="m-contact-name" className={LABEL_CLASS}>
                          Name <span className="text-[#C83E00]">*</span>
                        </label>
                        <input
                          id="m-contact-name"
                          type="text"
                          autoComplete="name"
                          enterKeyHint="next"
                          value={name}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? 'm-name-error' : undefined}
                          onChange={(e) => {
                            setName(e.target.value);
                            if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                          }}
                          onBlur={() => {
                            if (name) setErrors((p) => ({ ...p, name: validateField('name', name) }));
                          }}
                          placeholder="Your full name"
                          className={`${INPUT_CLASS} ${errors.name ? 'border-[#C83E00]' : ''}`}
                        />
                        {errors.name && (
                          <p id="m-name-error" role="alert" className="mt-1 font-montreal text-xs font-medium text-[#C83E00] m-0">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="m-contact-email" className={LABEL_CLASS}>
                          Email <span className="text-[#C83E00]">*</span>
                        </label>
                        <input
                          id="m-contact-email"
                          type="email"
                          autoComplete="email"
                          inputMode="email"
                          autoCapitalize="none"
                          spellCheck={false}
                          enterKeyHint="next"
                          value={email}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'm-email-error' : undefined}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                          }}
                          onBlur={() => {
                            if (email) setErrors((p) => ({ ...p, email: validateField('email', email) }));
                          }}
                          placeholder="you@company.com"
                          className={`${INPUT_CLASS} ${errors.email ? 'border-[#C83E00]' : ''}`}
                        />
                        {errors.email && (
                          <p id="m-email-error" role="alert" className="mt-1 font-montreal text-xs font-medium text-[#C83E00] m-0">
                            {errors.email}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="m-contact-phone" className={LABEL_CLASS}>
                          Phone
                        </label>
                        <input
                          id="m-contact-phone"
                          type="tel"
                          autoComplete="tel"
                          inputMode="tel"
                          enterKeyHint="next"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98765 43210"
                          className={INPUT_CLASS}
                        />
                      </div>

                      <div>
                        <label htmlFor="m-contact-service" className={LABEL_CLASS}>
                          Service
                        </label>
                        <select
                          id="m-contact-service"
                          value={service}
                          onChange={(e) => setService(e.target.value)}
                          className={`${INPUT_CLASS} appearance-auto`}
                        >
                          <option value="">Select a service (optional)</option>
                          {servicesData.map((svc) => (
                            <option key={svc.slug} value={svc.title}>
                              {svc.title}
                            </option>
                          ))}
                          <option value="General Inquiry">General Inquiry</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="m-contact-message" className={LABEL_CLASS}>
                          Message <span className="text-[#C83E00]">*</span>
                        </label>
                        <textarea
                          id="m-contact-message"
                          rows={4}
                          value={message}
                          aria-invalid={Boolean(errors.message)}
                          aria-describedby={errors.message ? 'm-message-error' : undefined}
                          onChange={(e) => {
                            setMessage(e.target.value);
                            if (errors.message) setErrors((p) => ({ ...p, message: undefined }));
                          }}
                          onBlur={() => {
                            if (message) setErrors((p) => ({ ...p, message: validateField('message', message) }));
                          }}
                          placeholder="Tell us about your project, goals, or timeline..."
                          className={`${INPUT_CLASS} min-h-[128px] resize-y ${
                            errors.message ? 'border-[#C83E00]' : ''
                          }`}
                        />
                        {errors.message && (
                          <p id="m-message-error" role="alert" className="mt-1 font-montreal text-xs font-medium text-[#C83E00] m-0">
                            {errors.message}
                          </p>
                        )}
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="mt-1 inline-flex min-h-[54px] w-full items-center justify-between rounded-full bg-[#171717] pl-6 pr-2 font-montreal text-[15px] font-semibold text-[#FFFFFF] disabled:opacity-60 active:scale-[0.97] active:brightness-95 transition-all duration-150 ease-out"
                      >
                        <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FF5400] text-[#171717]">
                          <ArrowUpRight className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
                        </span>
                      </button>
                    </form>
                  )}
                </motion.div>
              </AnimatePresence>
            </>
          )}
        </div>
      </section>

      {/* ============ STUDIO DETAILS: tap-to-copy email, mailto:, locations ============ */}
      <section aria-labelledby="m-studio-details-heading" className="px-4 py-4">
        <MobileReveal>
          <div className="rounded-3xl border border-[#171717]/[0.12] bg-[#FFFFFF] p-5 shadow-[0_10px_26px_-14px_rgba(23,23,23,0.14)]">
            <h2
              id="m-studio-details-heading"
              className="font-nichrome text-xl font-bold uppercase tracking-[-0.01em] text-[#171717] m-0 mb-4"
            >
              Studio Details
            </h2>

            <div className="flex flex-col divide-y divide-[#171717]/[0.08]">
              {/* Email + tap-to-copy */}
              <div className="flex flex-col gap-2.5 pb-4">
                <a
                  href={`mailto:${STUDIO_EMAIL}`}
                  className="flex min-h-[48px] items-center gap-3.5 active:scale-[0.99] transition-transform"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F0E3DA] text-[#C83E00]">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <span className="block font-montreal text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5C524B]">
                      Direct Email
                    </span>
                    <span className="block font-montreal text-[15px] font-semibold text-[#171717] break-all">
                      {STUDIO_EMAIL}
                    </span>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-[#171717]/[0.14] bg-[#F8EEE8] font-montreal text-sm font-semibold text-[#171717] active:scale-[0.97] active:brightness-95 transition-all duration-150 ease-out"
                >
                  {copiedToast ? (
                    <>
                      <Check className="h-4 w-4 text-[#1F8A4C]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-[#C83E00]" aria-hidden="true" />
                      <span>Tap to copy email</span>
                    </>
                  )}
                </button>
              </div>

              {/* Response time */}
              <div className="flex min-h-[56px] items-center gap-3.5 py-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F0E3DA] text-[#C83E00]">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <span className="block font-montreal text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5C524B]">
                    Response Time
                  </span>
                  <span className="block font-montreal text-[15px] font-semibold text-[#171717]">
                    Reply within 24 business hours
                  </span>
                </div>
              </div>

              {/* Location */}
              <div className="flex min-h-[56px] items-center gap-3.5 pt-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F0E3DA] text-[#C83E00]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <span className="block font-montreal text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5C524B]">
                    Location
                  </span>
                  <span className="block font-montreal text-[15px] font-semibold text-[#171717]">
                    Jabalpur &amp; Bhopal
                  </span>
                </div>
              </div>
            </div>
          </div>
        </MobileReveal>
      </section>

      {/* ============ WHAT HAPPENS NEXT: vertical numbered timeline ============ */}
      <section aria-labelledby="m-next-steps-heading" className="px-4 py-6">
        <MobileReveal>
          <h2
            id="m-next-steps-heading"
            className="font-nichrome text-[1.85rem] font-bold uppercase leading-[0.98] tracking-[-0.02em] text-[#171717] m-0 mb-5"
          >
            What happens <span className="text-[#C83E00]">next</span>
          </h2>
        </MobileReveal>

        <div className="relative">
          {/* Continuous connecting line centered straight through numbered circles */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[19px] top-6 bottom-6 w-[2px] bg-[#C83E00]/35"
          />

          <ol className="flex flex-col gap-4 list-none m-0 p-0">
            {NEXT_STEPS.map((item, idx) => (
              <MobileReveal key={item.num} delay={idx * 0.08}>
                <li className="relative flex items-start gap-3.5">
                  <span
                    className={`relative z-10 mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-nichrome text-sm font-bold tabular-nums ${
                      idx === 1
                        ? 'bg-[#C83E00] text-[#FFFFFF]'
                        : 'bg-[#171717] text-[#FFFFFF]'
                    }`}
                  >
                    {item.num}
                  </span>
                  <div className="min-w-0 flex-1 rounded-2xl border border-[#171717]/[0.10] bg-[#FFFFFF] p-4 shadow-[0_6px_18px_-12px_rgba(23,23,23,0.14)]">
                    <h3 className="font-nichrome text-[1.1rem] font-bold uppercase leading-tight text-[#171717] m-0">
                      {item.title}
                    </h3>
                    <p className="mt-1 font-montreal text-[13px] leading-relaxed text-[#5C524B] m-0">
                      {item.description}
                    </p>
                  </div>
                </li>
              </MobileReveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ============ FINAL CTA & COLLAPSIBLE FOOTER ============ */}
      <MobilePreFooterCta />
      <MobileFooter />

      {/* ============ COPIED TOAST ============ */}
      <AnimatePresence>
        {copiedToast && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: prefersReduced ? 0 : 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: prefersReduced ? 0 : 18 }}
            transition={{ duration: prefersReduced ? 0.12 : 0.22, ease: MOBILE_SPRING_EASE }}
            className="fixed left-1/2 -translate-x-1/2 z-50 inline-flex items-center gap-2 rounded-full bg-[#171717] px-5 py-3 font-montreal text-sm font-semibold text-[#FFFFFF] shadow-[0_12px_28px_-8px_rgba(23,23,23,0.45)]"
            style={{ bottom: 'calc(env(safe-area-inset-bottom, 0px) + 1.25rem)' }}
          >
            <Check className="h-4 w-4 text-[#FF5400]" aria-hidden="true" />
            <span>Copied {STUDIO_EMAIL}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
