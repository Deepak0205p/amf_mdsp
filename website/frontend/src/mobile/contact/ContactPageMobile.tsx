'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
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
  Smartphone,
} from 'lucide-react';
import { servicesData } from '@/data/services';
import { STUDIO_EMAIL } from '@/data/agency';
import { submitLeadToSheet } from '@/lib/submitLead';
import { MobileFooter } from '@/mobile/layout/Footer';
import {
  MOBILE_SPRING_EASE,
  MobilePreFooterCta,
  MobileReveal,
  MobileSectionMark,
} from '@/mobile/services/MobileMotion';

interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

const GOAL_OPTIONS = [
  { id: 'Website Development', label: 'Website', Icon: Globe },
  { id: 'Mobile App Development', label: 'Mobile App', Icon: Smartphone },
  { id: 'AI Agents', label: 'AI & Agents', Icon: Bot },
  { id: 'Branding', label: 'Brand & UI', Icon: Palette },
  { id: 'Digital Marketing', label: 'Growth & SEO', Icon: Megaphone },
  { id: 'General Inquiry', label: 'Something else', Icon: Compass },
];

const BUDGET_OPTIONS = [
  { id: 'Under ₹1L', label: '< ₹1L' },
  { id: '₹1L – ₹3L', label: '₹1L – ₹3L' },
  { id: '₹3L+', label: '₹3L+' },
  { id: 'Not sure yet', label: 'Not sure' },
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
  'w-full min-h-[50px] rounded-xl border border-[#171717]/20 bg-[#F8EEE8]/70 px-4 py-3 font-montreal text-base text-[#171717] placeholder:text-[#5C524B]/70 transition-[border-color,background-color,box-shadow] duration-200 focus:border-[#171717]/35 focus:bg-[#FFFFFF] focus:shadow-[0_0_0_4px_rgba(200,62,0,0.10)] focus:outline-none';

const LABEL_CLASS = 'mb-1.5 block font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-[#171717]';

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 font-montreal text-[13px] font-semibold whitespace-nowrap active:scale-[0.97] transition-all duration-150 ease-out ${
        active
          ? 'border-[#171717] bg-[#171717] text-[#FFFFFF]'
          : 'border-[#171717]/[0.16] bg-[#FFFFFF] text-[#171717]'
      }`}
    >
      {children}
    </button>
  );
}

export function ContactPageMobile() {
  const prefersReduced = useReducedMotion();

  // Context chips
  const [goal, setGoal] = useState('');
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

  const validateField = (field: keyof FieldErrors, val: string): string | undefined => {
    if (field === 'name' && !val.trim()) return 'Please enter your name.';
    if (field === 'email') {
      if (!val.trim()) return 'Please enter your email address.';
      if (!/^\S@\S+\.\S+$/.test(val.trim())) {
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

    const filtered: FieldErrors = {
      name: validateField('name', name),
      email: validateField('email', email),
      message: validateField('message', message),
    };
    if (!filtered.name) delete filtered.name;
    if (!filtered.email) delete filtered.email;
    if (!filtered.message) delete filtered.message;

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
      goal ? `Goal: ${goal}` : '',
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
        source: 'Contact Page (Mobile)',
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
    setBudget('');
  };

  return (
    <div className="min-h-screen bg-[#F8EEE8] text-[#171717] overflow-x-clip">
      {/* ============ HERO ============ */}
      <section
        className="relative px-4 sm:px-6 pb-7"
        style={{ paddingTop: 'calc(env(safe-area-inset-top, 0px) + 5rem)' }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[-30%] top-6 h-56 w-56 rounded-full opacity-30 blur-3xl"
          style={{
            background: 'radial-gradient(circle, rgba(255,84,0,0.24) 0%, transparent 70%)',
          }}
        />
        <div className="relative z-10">
          <div className="mb-4 flex items-center justify-between gap-3">
            <span className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-[#5C524B]">
              Contact
            </span>
            <span className="font-mono text-[10px] font-medium tracking-[0.16em] text-[#C83E00]">
              REPLY IN 24H
            </span>
          </div>
          <div className="mb-5 h-px w-full bg-[#171717]/[0.14]" aria-hidden="true" />

          <h1 className="font-nichrome text-[clamp(2.7rem,12.5vw,4.25rem)] font-bold uppercase leading-[0.9] tracking-[-0.03em] text-[#171717] m-0 [text-wrap:balance]">
            <span className="text-[#C83E00]">Let&rsquo;s talk</span> business
          </h1>
          <p className="mt-4 max-w-[36ch] font-montreal text-[15px] sm:text-[16px] leading-relaxed text-[#333333] m-0">
            Two quick taps for context, then your details — we reply within 24 business hours.
          </p>
        </div>
      </section>

      {/* ============ INQUIRY — form-first, single card, no wizard friction ============ */}
      <section aria-label="Project inquiry" className="px-4 sm:px-6 pb-6">
        <div className="rounded-3xl border border-[#171717]/[0.12] bg-[#FFFFFF] p-5 sm:p-6 shadow-[0_14px_32px_-16px_rgba(23,23,23,0.18)]">
          {submitted ? (
            <div role="status" aria-live="polite" className="py-6 text-center">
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
            <form onSubmit={handleSubmit} noValidate className="flex flex-col">
              {/* 01 — What do you need? */}
              <div>
                <div className="mb-3 flex items-center gap-2.5">
                  <span className="font-mono text-[10px] font-medium tracking-[0.18em] text-[#C83E00] tabular-nums">
                    01
                  </span>
                  <span className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[#5C524B]">
                    What do you need?
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {GOAL_OPTIONS.map((opt) => {
                    const Icon = opt.Icon;
                    const active = goal === opt.id;
                    return (
                      <Chip
                        key={opt.id}
                        active={active}
                        onClick={() => {
                          setGoal(active ? '' : opt.id);
                          setService(active ? '' : opt.id);
                        }}
                      >
                        <Icon
                          className={`h-3.5 w-3.5 stroke-[2.2] ${active ? 'text-[#FF5400]' : 'text-[#C83E00]'}`}
                          aria-hidden="true"
                        />
                        <span>{opt.label}</span>
                      </Chip>
                    );
                  })}
                </div>
              </div>

              {/* 02 — Budget (optional) */}
              <div className="mt-6">
                <div className="mb-3 flex items-center gap-2.5">
                  <span className="font-mono text-[10px] font-medium tracking-[0.18em] text-[#C83E00] tabular-nums">
                    02
                  </span>
                  <span className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[#5C524B]">
                    Budget — optional
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {BUDGET_OPTIONS.map((opt) => (
                    <Chip
                      key={opt.id}
                      active={budget === opt.id}
                      onClick={() => setBudget(budget === opt.id ? '' : opt.id)}
                    >
                      <span>{opt.label}</span>
                    </Chip>
                  ))}
                </div>
              </div>

              <div className="my-6 h-px w-full bg-[#171717]/[0.10]" aria-hidden="true" />

              {/* 03 — Your details */}
              <div className="mb-4 flex items-center gap-2.5">
                <span className="font-mono text-[10px] font-medium tracking-[0.18em] text-[#C83E00] tabular-nums">
                  03
                </span>
                <span className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[#5C524B]">
                  Your details
                </span>
              </div>

              <div className="flex flex-col gap-4">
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

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                      className={INPUT_CLASS}
                    >
                      <option value="">Select (optional)</option>
                      {servicesData.map((svc) => (
                        <option key={svc.slug} value={svc.title}>
                          {svc.title}
                        </option>
                      ))}
                      <option value="General Inquiry">General Inquiry</option>
                    </select>
                  </div>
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
              </div>
            </form>
          )}
        </div>
      </section>

      {/* ============ STUDIO DETAILS ============ */}
      <section aria-labelledby="m-studio-details-heading" className="px-4 py-2 sm:px-6">
        <MobileReveal>
          <div className="rounded-3xl border border-[#171717]/[0.12] bg-[#FFFFFF] p-5 shadow-[0_10px_26px_-14px_rgba(23,23,23,0.14)]">
            <MobileSectionMark index="04" label="Studio Details" />

            <h2 id="m-studio-details-heading" className="sr-only">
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
                    <span className="block font-mono text-[9.5px] font-medium uppercase tracking-[0.18em] text-[#5C524B]">
                      Direct email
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
                  <span className="block font-mono text-[9.5px] font-medium uppercase tracking-[0.18em] text-[#5C524B]">
                    Response time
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
                  <span className="block font-mono text-[9.5px] font-medium uppercase tracking-[0.18em] text-[#5C524B]">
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

      {/* ============ WHAT HAPPENS NEXT ============ */}
      <section aria-labelledby="m-next-steps-heading" className="px-4 py-7 sm:px-6">
        <MobileSectionMark index="05" label="What happens next" />

        <h2 id="m-next-steps-heading" className="sr-only">
          What happens next
        </h2>

        <div className="relative">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[19px] top-6 bottom-6 w-[2px] bg-[#C83E00]/35"
          />

          <ol className="flex flex-col gap-4 list-none m-0 p-0">
            {NEXT_STEPS.map((item, idx) => (
              <li key={item.num} className="relative flex items-start gap-3.5">
                <span
                  className={`relative z-10 mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-medium tabular-nums ${
                    idx === 1
                      ? 'bg-[#C83E00] text-[#FFFFFF]'
                      : 'bg-[#171717] text-[#FFFFFF]'
                  }`}
                >
                  {item.num}
                </span>
                <MobileReveal delay={idx * 0.08} className="min-w-0 flex-1">
                  <div className="rounded-2xl border border-[#171717]/[0.10] bg-[#FFFFFF] p-4 shadow-[0_6px_18px_-12px_rgba(23,23,23,0.14)]">
                    <h3 className="font-nichrome text-[1.1rem] font-bold uppercase leading-tight text-[#171717] m-0">
                      {item.title}
                    </h3>
                    <p className="mt-1 font-montreal text-[13px] leading-relaxed text-[#5C524B] m-0">
                      {item.description}
                    </p>
                  </div>
                </MobileReveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ============ CTA & FOOTER ============ */}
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
