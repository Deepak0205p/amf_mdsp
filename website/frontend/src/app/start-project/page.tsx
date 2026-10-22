'use client';

import React, { useState, useMemo, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import confetti from 'canvas-confetti';
import gsap from 'gsap';
import { onboardingFormSchema, OnboardingFormData } from '@/lib/validations';
import { countriesData } from '@/data/countries';
import {
  validatePostalCode,
  validateMobileNumber,
  cleanMobileInput,
  getCountryByCode,
  getDistrictsForState,
  getCountryFieldLabels,
} from '@/lib/locationValidation';
import { getDynamicPricingConfig } from '@/lib/dynamicPricing';
import { INDIA_POSTAL_DATA } from '@/data/stateDistrictPostalData';
import { ScrollReveal } from '@/components/scrollytelling/ScrollReveal';
import { ContactHero } from '@/components/contact/ContactHero';
import styles from '@/components/contact/contact.module.css';
import { playSound } from '@/lib/sound';
import { submitLeadToSheet } from '@/lib/submitLead';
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
  Globe,
  Smartphone,
  Video,
  Search,
  Bot,
  PenTool,
  SlidersHorizontal,
  Loader2,
  PlusCircle,
  Edit3,
  ChevronDown,
} from 'lucide-react';
import { motion, AnimatePresence, MotionConfig } from 'framer-motion';

/* Reference-style field primitives (cream/pink palette, pill fields,
   tiny uppercase labels) — pure styling; all register()/hooks untouched. */
const INPUT_CLS =
  'w-full rounded-full border border-studio-charcoal/20 bg-studio-cream px-5 py-3.5 text-sm text-studio-charcoal placeholder:text-studio-charcoal/35 transition-colors duration-200 focus:border-studio-orange focus:outline-none focus:ring-2 focus:ring-studio-orange/25';
const TEXTAREA_CLS =
  'w-full rounded-3xl border border-studio-charcoal/20 bg-studio-cream px-5 py-3.5 text-sm text-studio-charcoal placeholder:text-studio-charcoal/35 transition-colors duration-200 focus:border-studio-orange focus:outline-none focus:ring-2 focus:ring-studio-orange/25';
const SELECT_CLS =
  'w-full appearance-none rounded-full border border-studio-charcoal/20 bg-studio-cream px-5 py-3.5 pr-12 text-sm text-studio-charcoal transition-colors duration-200 focus:border-studio-orange focus:outline-none focus:ring-2 focus:ring-studio-orange/25 cursor-pointer';
const LABEL_CLS =
  'mb-2 block text-[10px] font-mono font-semibold uppercase tracking-[0.2em] text-studio-charcoal/60';
const ERR_CLS = 'mt-1.5 block text-xs font-medium text-studio-orange';

export default function StartProjectPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [maxVisitedStep, setMaxVisitedStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [selectedCountryCode, setSelectedCountryCode] = useState('');
  const [isManualDistrict, setIsManualDistrict] = useState(false);

  /* --- Reference motion refs (stepper, panel reveal, option cards) ------ */
  const stepperRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const wizardRef = useRef<HTMLDivElement>(null);
  const panelRevealCleanup = useRef<(() => void) | null>(null);
  const badgeCleanup = useRef<(() => void) | null>(null);
  const previousSelection = useRef<string>('');

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    trigger,
    setError,
    clearErrors,
    formState: { errors },
  } = useForm<OnboardingFormData>({
    resolver: zodResolver(onboardingFormSchema),
    mode: 'onBlur',
    defaultValues: {
      services: [],
      customScope: '',
      projectTitle: '',
      projectScope: '',
      targetAudience: '',
      budgetRange: '',
      desiredTimeline: '',
      fullName: '',
      email: '',
      companyName: '',
      country: '',
      state: '',
      district: '',
      fullAddress: '',
      postalCode: '',
      phone: '',
      referralSource: '',
    },
  });

  const formData = watch();
  const selectedCountry = getCountryByCode(selectedCountryCode || formData.country);
  const availableDistricts = getDistrictsForState(selectedCountryCode || formData.country, formData.state);
  const fieldLabels = getCountryFieldLabels(selectedCountryCode || formData.country);

  const isCountrySelected = Boolean(selectedCountryCode || formData.country);
  const isStateSelected = isCountrySelected && Boolean(formData.state);
  const isDistrictSelected = isStateSelected && Boolean(formData.district && formData.district.trim().length > 0);
  const isAddressStageUnlocked = isDistrictSelected || Boolean(formData.postalCode) || Boolean(formData.fullAddress) || Boolean(formData.phone);

  const availableServices = [
    { id: 'Website Development', icon: Globe },
    { id: 'Mobile App Development', icon: Smartphone },
    { id: 'AI Agents', icon: Bot },
    { id: 'AI Automation', icon: Zap },
    { id: 'UI/UX Design', icon: Layers },
    { id: 'Branding', icon: PenTool },
    { id: 'Video Production', icon: Video },
    { id: 'SEO & Performance', icon: Search },
  ];

  // Dynamic Pricing based on Country, State, and District / Area
  const dynamicPricing = useMemo(() => {
    return getDynamicPricingConfig(
      selectedCountryCode || formData.country || 'IN',
      formData.state || '',
      formData.district || ''
    );
  }, [selectedCountryCode, formData.country, formData.state, formData.district]);

  const [isCustomBudget, setIsCustomBudget] = useState(false);
  const [customBudgetValue, setCustomBudgetValue] = useState(dynamicPricing.customDefault);
  const [isCustomTimeline, setIsCustomTimeline] = useState(false);
  const [customTimelineWeeks, setCustomTimelineWeeks] = useState(6);

  // Sync custom budget slider default value when location pricing tier changes
  useEffect(() => {
    setCustomBudgetValue(dynamicPricing.customDefault);
  }, [dynamicPricing.customDefault]);

  const formatTimelineWeeks = (weeks: number) => {
    if (weeks === 1) return '1 Week (Urgent Sprint)';
    if (weeks < 4) return `${weeks} Weeks (Fast-track)`;
    const months = Math.floor(weeks / 4);
    const rem = weeks % 4;
    if (rem === 0) return `${months} Month${months > 1 ? 's' : ''}`;
    return `${months} Month${months > 1 ? 's' : ''} ${rem} Wk${rem > 1 ? 's' : ''}`;
  };

  const budgetRanges = dynamicPricing.budgetRanges;

  const timelines = [
    { time: 'Immediate (< 2 weeks)', label: 'Fast-track priority' },
    { time: '1 - 2 Months', label: 'Standard agile delivery' },
    { time: '3 - 6 Months', label: 'Phased multi-sprint build' },
    { time: 'Flexible / Long-term', label: 'Ongoing partnership' },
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
      const currentCountry = watch('country');
      const currentState = watch('state');
      const currentDistrict = watch('district');
      const currentPostal = watch('postalCode');
      const currentPhone = watch('phone');

      const fieldsToTrigger: (keyof OnboardingFormData)[] = ['fullName', 'email', 'companyName', 'country'];
      if (currentCountry) {
        fieldsToTrigger.push('state');
        if (currentState) {
          fieldsToTrigger.push('district');
          if (currentDistrict) {
            fieldsToTrigger.push('postalCode', 'fullAddress', 'phone');
          }
        }
      }

      const basicValid = await trigger(fieldsToTrigger);

      const hasAllRequiredFields = Boolean(
        currentCountry &&
        currentState &&
        currentDistrict &&
        currentPostal &&
        currentPhone &&
        watch('fullAddress')
      );

      let customValid = true;

      if (currentCountry && currentState && currentDistrict && currentPostal) {
        const postalResult = validatePostalCode(currentCountry, currentState, currentDistrict, currentPostal);
        if (!postalResult.isValid) {
          setError('postalCode', { type: 'manual', message: postalResult.message });
          customValid = false;
        }
      }

      if (currentCountry && currentPhone) {
        const mobileResult = validateMobileNumber(currentCountry, currentPhone);
        if (!mobileResult.isValid) {
          setError('phone', { type: 'manual', message: mobileResult.message });
          customValid = false;
        }
      }

      isValid = basicValid && hasAllRequiredFields && customValid;
    } else if (currentStep === 2) {
      isValid = await trigger('services');
      if (formData.services?.includes('Custom')) {
        const customText = (formData.customScope || '').trim();
        if (customText.length < 3) {
          setError('customScope', {
            type: 'manual',
            message: 'Please tell us briefly what you want to build (at least 3 characters)',
          });
          isValid = false;
        } else {
          clearErrors('customScope');
        }
      }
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

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const onSubmit = async () => {
    setSubmitError('');
    setIsSubmitting(true);

    try {
      const currentCountryObj = getCountryByCode(formData.country);
      const fullPhone = currentCountryObj && !formData.phone.startsWith('+')
        ? `${currentCountryObj.isdCode} ${formData.phone.trim()}`
        : formData.phone.trim();

      await submitLeadToSheet({
        sheetName: 'project',
        ...formData,
        phone: fullPhone,
      });

      playSound('success');
      setSubmitted(true);
      confetti({
        particleCount: 140,
        spread: 80,
        origin: { y: 0.6 },
      });
    } catch (err: any) {
      console.error(err);
      setSubmitError(err.message || 'Something went wrong. Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  /* ======================================================================
     REFERENCE MOTION
     Every value below comes from the reference studio (two26.studio):
       • progress rule  — draws in (scaleX 0 → step / 5, 0.6s, power2.out)
       • step pill      — pops in (opacity 0, scale 0.4, y 20 → 1, 0,
                         0.55s, back.out(2.5))
       • panel content  — masked line reveal (y 115% → 0%, 0.8s,
                         stagger 0.1, back.out(1.6)) + paragraph lines
                         (0.65s, stagger 0.08, back.out(1.4))
       • review rows    — slide in (y 15 → 0, 0.7s, stagger 0.08,
                         back.out(1.5))
       • option cards   — hover lift + check pop (scale 0 → 1, 0.45s,
                         back.out(2.5)) + icon pop (back.out(2))
       • success badge  — pops in (scale 0 → 1, 0.7s, back.out(2.5))
     ====================================================================== */

  const prefersReducedMotion = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // A. The progress rule draws in.
  useEffect(() => {
    const fill = progressRef.current;
    if (!fill) return undefined;

    const target = currentStep / 5;

    if (prefersReducedMotion()) {
      gsap.set(fill, { scaleX: target, transformOrigin: 'left center' });
      return undefined;
    }

    gsap.set(fill, { transformOrigin: 'left center' });
    const tween = gsap.to(fill, {
      scaleX: target,
      duration: 0.6,
      ease: 'power2.out',
      overwrite: 'auto',
    });

    return () => {
      tween.kill();
    };
  }, [currentStep]);

  // B. The active step pill pops in.
  useEffect(() => {
    const stepper = stepperRef.current;
    if (!stepper) return undefined;
    if (prefersReducedMotion()) return undefined;

    const active = stepper.querySelector<HTMLElement>('[data-step-active="true"]');
    if (!active) return undefined;

    const tween = gsap.fromTo(
      active,
      { opacity: 0, scale: 0.4, y: 20 },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 0.55,
        ease: 'back.out(2.5)',
        transformOrigin: 'center center',
        overwrite: 'auto',
      },
    );

    return () => {
      tween.kill();
    };
  }, [currentStep]);

  // C. Option cards lift on hover.
  useEffect(() => {
    const wizard = wizardRef.current;
    if (!wizard) return undefined;
    if (prefersReducedMotion()) return undefined;

    const handleOver = (event: Event) => {
      const target = event.target as HTMLElement | null;
      const card = target?.closest<HTMLElement>('[data-option-card]');
      if (!card || !wizard.contains(card)) return;
      gsap.to(card, { y: -4, duration: 0.35, ease: 'power3.out', overwrite: 'auto' });
    };

    const handleOut = (event: Event) => {
      const pointerEvent = event as PointerEvent;
      const target = pointerEvent.target as HTMLElement | null;
      const card = target?.closest<HTMLElement>('[data-option-card]');
      if (!card || !wizard.contains(card)) return;
      const related = pointerEvent.relatedTarget as Node | null;
      if (related && card.contains(related)) return;
      gsap.to(card, { y: 0, duration: 0.35, ease: 'power3.out', overwrite: 'auto' });
    };

    wizard.addEventListener('pointerover', handleOver);
    wizard.addEventListener('pointerout', handleOut);

    return () => {
      wizard.removeEventListener('pointerover', handleOver);
      wizard.removeEventListener('pointerout', handleOut);
    };
  }, []);

  // D. Newly selected option cards pop their check mark in.
  useEffect(() => {
    const wizard = wizardRef.current;
    if (!wizard) return undefined;
    if (prefersReducedMotion()) return undefined;

    const services = (formData.services || []).map((service) => `service:${service}`);
    const budget = formData.budgetRange
      ? formData.budgetRange.startsWith('Custom:')
        ? 'budget:__custom__'
        : `budget:${formData.budgetRange}`
      : '';
    const timeline = formData.desiredTimeline
      ? formData.desiredTimeline.startsWith('Custom:')
        ? 'timeline:__custom__'
        : `timeline:${formData.desiredTimeline}`
      : '';

    const selection = [...services, budget, timeline].filter(Boolean);
    const key = selection.join('|');
    if (key === previousSelection.current) return undefined;

    const previous = new Set(previousSelection.current ? previousSelection.current.split('|') : []);
    previousSelection.current = key;

    selection.forEach((entry) => {
      if (previous.has(entry)) return;

      const card = wizard.querySelector<HTMLElement>(`[data-option-key="${CSS.escape(entry)}"]`);
      if (!card) return;

      const check = card.querySelector<HTMLElement>('[data-option-check]');
      if (check) {
        gsap.fromTo(
          check,
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.45,
            ease: 'back.out(2.5)',
            transformOrigin: 'center center',
            overwrite: 'auto',
          },
        );

        const icon = check.querySelector<HTMLElement>('[data-option-check-icon]');
        if (icon) {
          gsap.fromTo(
            icon,
            { scale: 0.4, rotation: -6 },
            {
              scale: 1,
              rotation: 0,
              duration: 0.4,
              ease: 'back.out(2)',
              transformOrigin: 'center center',
              overwrite: 'auto',
            },
          );
        }
      } else {
        gsap.fromTo(
          card,
          { scale: 0.98 },
          {
            scale: 1,
            duration: 0.45,
            ease: 'back.out(2.5)',
            transformOrigin: 'center center',
            overwrite: 'auto',
          },
        );
      }
    });
  }, [formData.services, formData.budgetRange, formData.desiredTimeline]);

  // E. The step panel reveals its masked lines (and the review rows).
  const handlePanelRef = useCallback((node: HTMLDivElement | null) => {
    // Unmounts are ignored on purpose: React may detach the old panel and
    // attach the new one in either order, and the reveal must never be
    // cancelled by the outgoing panel's cleanup.
    if (!node) return;

    panelRevealCleanup.current?.();
    panelRevealCleanup.current = null;
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const lines = node.querySelectorAll<HTMLElement>('[data-step-line]');
      if (lines.length) {
        gsap.set(lines, { y: '115%', opacity: 0 });
        gsap.to(lines, {
          y: '0%',
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'back.out(1.6)',
        });
      }

      const paras = node.querySelectorAll<HTMLElement>('[data-step-para]');
      if (paras.length) {
        gsap.set(paras, { y: '115%', opacity: 0 });
        gsap.to(paras, {
          y: '0%',
          opacity: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: 'back.out(1.4)',
          delay: 0.12,
        });
      }

      const rows = node.querySelectorAll<HTMLElement>('[data-review-row]');
      if (rows.length) {
        gsap.set(rows, { opacity: 0, y: 15 });
        gsap.to(rows, {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: 'back.out(1.5)',
        });
      }
    }, node);

    panelRevealCleanup.current = () => ctx.revert();
  }, []);

  // F. The success badge pops in.
  const handleBadgeRef = useCallback((node: HTMLDivElement | null) => {
    if (!node) return;

    badgeCleanup.current?.();
    badgeCleanup.current = null;
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        node,
        { scale: 0, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.7,
          ease: 'back.out(2.5)',
          transformOrigin: 'center center',
        },
      );

      const icon = node.querySelector<HTMLElement>('[data-success-icon]');
      if (icon) {
        gsap.fromTo(
          icon,
          { scale: 0.4, rotation: -8 },
          {
            scale: 1,
            rotation: 0,
            duration: 0.5,
            ease: 'back.out(2)',
            transformOrigin: 'center center',
          },
        );
      }
    }, node);

    badgeCleanup.current = () => ctx.revert();
  }, []);

  // Clean up the pending reveals when the page unmounts.
  useEffect(
    () => () => {
      panelRevealCleanup.current?.();
      badgeCleanup.current?.();
    },
    [],
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-hidden bg-studio-cream pb-16 pt-28 text-studio-charcoal sm:pt-32">
        <div className="mx-auto max-w-[1100px] space-y-12 px-6 sm:px-10 relative z-10">

        {/* Header — reference-style hero: tiny eyebrow + giant multi-line display headline */}
        <ContactHero
          eyebrow="Start a Project"
          lines={[
            { text: "LET'S", tone: 'orange' },
            { text: 'BUILD', tone: 'orange', offset: 'left' },
            { text: 'SOMETHING', tone: 'charcoal', offset: 'right' },
          ]}
          subline="great together"
          mode="lines"
        />

        <ScrollReveal className="max-w-xl space-y-3">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-studio-charcoal/60">
            Project Brief
          </p>
          <p className="text-base leading-relaxed text-studio-charcoal/80 sm:text-lg">
            Share your project details with us below. Our founding engineers will thoroughly study your requirements and share a transparent scope, timeline, and fixed-price proposal within 24 hours.
          </p>
        </ScrollReveal>

        {/* Step Indicator Bar — thin progress rule + black-pill steps with orange accent */}
        {!submitted && (
          <div className="max-w-3xl mx-auto space-y-4" ref={stepperRef}>
            <div className="h-px w-full bg-studio-charcoal/15" aria-hidden="true">
              {/* Reference progress rule — it draws in (scaleX 0 → step / 5). */}
              <div
                ref={progressRef}
                className="h-px w-full origin-left bg-studio-orange"
                style={{ transform: 'scaleX(0)' }}
              />
            </div>
            <ol className="flex flex-wrap items-center justify-center gap-2 sm:justify-between">
              {[1, 2, 3, 4, 5].map((stepNum) => {
                const isActive = stepNum === currentStep;
                const isDone = stepNum < currentStep;
                const canClick = stepNum <= maxVisitedStep;
                const stepLabel =
                  stepNum === 1 ? 'Contact' : stepNum === 2 ? 'Scope' : stepNum === 3 ? 'Budget' : stepNum === 4 ? 'Vision' : 'Review';

                return (
                  <li key={stepNum} className="min-w-[104px] flex-1">
                    <button
                      type="button"
                      onClick={() => jumpToStep(stepNum)}
                      disabled={!canClick}
                      aria-current={isActive ? 'step' : undefined}
                      aria-label={`Step ${stepNum}: ${stepLabel}`}
                      data-step-pill
                      data-step-active={isActive ? 'true' : undefined}
                      className={`flex w-full items-center justify-center gap-2 rounded-full border px-4 py-2.5 text-[11px] font-mono font-semibold uppercase tracking-[0.16em] transition-[color,background-color,border-color,box-shadow] duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-studio-orange ${isActive
                        ? 'border-studio-charcoal bg-studio-charcoal text-studio-pink shadow-[0_8px_20px_rgba(51,51,51,0.18)]'
                        : isDone
                          ? 'border-studio-charcoal/15 bg-studio-pink text-studio-charcoal hover:border-studio-charcoal/40'
                          : canClick
                            ? 'border-studio-charcoal/15 bg-transparent text-studio-charcoal/60 hover:border-studio-charcoal/40 hover:text-studio-charcoal'
                            : 'border-studio-charcoal/10 bg-transparent text-studio-charcoal/30 cursor-not-allowed'
                        }`}
                    >
                      {isDone ? (
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-studio-orange" aria-hidden="true" />
                      ) : (
                        <span
                          className={`h-1.5 w-1.5 shrink-0 rounded-full ${isActive ? 'bg-studio-orange' : 'bg-studio-charcoal/30'}`}
                          aria-hidden="true"
                        />
                      )}
                      {stepLabel}
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        )}

        {/* Centered Main Form Container */}
        <div className="max-w-3xl mx-auto w-full" ref={wizardRef}>
          <div className="p-6 sm:p-10 rounded-3xl border border-studio-charcoal/15 bg-studio-pill relative">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="text-center py-2 sm:py-5 space-y-5"
              >
                {/* Verified Badge matching studio palette */}
                <div ref={handleBadgeRef} className="relative w-16 h-16 mx-auto flex items-center justify-center">
                  <div className="absolute inset-0 rounded-full bg-studio-orange/10 blur-xl" />
                  <div
                    className="absolute inset-0 rounded-full border border-dashed border-studio-orange/40 animate-spin motion-reduce:animate-none"
                    style={{ animationDuration: '24s' }}
                  />
                  <div className="relative w-14 h-14 rounded-full bg-studio-orange flex items-center justify-center shadow-[0_10px_28px_rgba(255,84,0,0.3)]">
                    <CheckCircle2 className="w-7 h-7 text-white" data-success-icon />
                  </div>
                </div>

                {/* Headline & Thank You */}
                <div className="space-y-2">
                  <h2 className="display-hero text-[clamp(1.6rem,4.5vw,2.75rem)] leading-[0.95] text-studio-orange">
                    Project Details Received
                  </h2>
                  <p className="text-xs sm:text-sm text-studio-charcoal/75 max-w-md mx-auto leading-relaxed">
                    Thank you <strong className="text-studio-charcoal">{formData.fullName || 'there'}</strong>! We have received your project details for{' '}
                    <strong className="text-studio-charcoal">{formData.companyName || 'your business'}</strong>. Our founders will review your scope and get in touch within 24 hours.
                  </p>
                </div>

                {/* Compact Snapshot Card — label + value row system */}
                <div className="max-w-md mx-auto rounded-3xl border border-studio-charcoal/15 bg-studio-cream text-left">
                  <div className="flex items-center justify-between gap-4 border-b border-studio-charcoal/10 px-5 py-3.5">
                    <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-studio-charcoal/55">RESPONSE WINDOW</span>
                    <span className="text-[11px] font-bold text-studio-charcoal">&lt; 24 Hours</span>
                  </div>
                  <div className="flex items-center justify-between gap-4 border-b border-studio-charcoal/10 px-5 py-3.5">
                    <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-studio-charcoal/55">SERVICES</span>
                    <span className="truncate text-xs font-semibold text-studio-charcoal">
                      {formData.services?.length ? `${formData.services.length} Capabilities` : 'General Scope'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-4 px-5 py-3.5">
                    <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-studio-charcoal/55">TARGET BUDGET</span>
                    <span className="truncate text-xs font-bold text-studio-charcoal">
                      {formData.budgetRange || 'Bespoke Quote'}
                    </span>
                  </div>
                </div>

                {/* CTAs */}
                <div className="pt-1 flex flex-col sm:flex-row justify-center gap-3 max-w-xs mx-auto">
                  <Link
                    href="/"
                    className="two26-btn-talk group w-full justify-between !py-2 sm:w-auto"
                  >
                    <span>Return to Home</span>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-studio-orange text-white transition-transform duration-300 group-hover:translate-x-0.5">
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </Link>
                  <Link
                    href="/services"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-studio-charcoal/25 px-5 py-3 text-sm font-medium text-studio-charcoal transition-colors duration-300 hover:border-studio-charcoal hover:bg-studio-pink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-studio-orange sm:w-auto"
                  >
                    Explore Services
                  </Link>
                </div>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit(onSubmit)}
                onKeyDown={(e) => {
                  // Prevent Enter key in text inputs from submitting form early
                  if (e.key === 'Enter' && (e.target as HTMLElement).tagName !== 'TEXTAREA') {
                    e.preventDefault();
                    if (currentStep < 5) {
                      nextStep();
                    }
                  }
                }}
              >
                <AnimatePresence mode="wait">

                  {/* STEP 1: Contact Info */}
                  {currentStep === 1 && (
                    <motion.div
                      key="step1"
                      ref={handlePanelRef}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ ease: [0.16, 1, 0.3, 1] }}
                      className="space-y-6"
                    >
                      <div>
                        <h2 className="display-hero text-[clamp(1.5rem,3.5vw,2.25rem)] leading-[0.95] text-studio-charcoal">
                          <span className={styles.revealMask}>
                            <span className={styles.revealLine} data-step-line>Tell us about yourself</span>
                          </span>
                        </h2>
                        <p className="mt-2 text-xs leading-relaxed text-studio-charcoal/60 sm:text-sm">
                          <span className={styles.revealMask}>
                            <span className={styles.revealLine} data-step-para>Please provide your contact and address details so our founders can get in touch with you.</span>
                          </span>
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="sp-fullName" className={LABEL_CLS}>Full Name</label>
                          <input
                            {...register('fullName')}
                            id="sp-fullName"
                            type="text"
                            placeholder="Your full name"
                            className={INPUT_CLS}
                          />
                          {errors.fullName && <p className={ERR_CLS}>{errors.fullName.message}</p>}
                        </div>

                        <div>
                          <label htmlFor="sp-email" className={LABEL_CLS}>Email</label>
                          <input
                            {...register('email')}
                            id="sp-email"
                            type="email"
                            placeholder="you@company.com"
                            className={INPUT_CLS}
                          />
                          {errors.email && <p className={ERR_CLS}>{errors.email.message}</p>}
                        </div>

                        <div className="sm:col-span-2">
                          <label htmlFor="sp-companyName" className={LABEL_CLS}>Company</label>
                          <input
                            {...register('companyName')}
                            id="sp-companyName"
                            type="text"
                            placeholder="Your company (optional)"
                            className={INPUT_CLS}
                          />
                          {errors.companyName && <p className={ERR_CLS}>{errors.companyName.message}</p>}
                        </div>




                        {/* Country Dropdown */}
                        <div className={isCountrySelected ? "sm:col-span-1" : "sm:col-span-2"}>
                          <label htmlFor="sp-country" className={LABEL_CLS}>Country</label>
                          <div className="relative">
                            <select
                              {...register('country', {
                                onChange: (e) => {
                                  const code = e.target.value;
                                  setSelectedCountryCode(code);
                                  setValue('country', code, { shouldValidate: true });
                                  setValue('state', '', { shouldValidate: false });
                                  setValue('district', '', { shouldValidate: false });
                                  setValue('postalCode', '', { shouldValidate: false });
                                  setIsManualDistrict(false);
                                  clearErrors(['postalCode', 'phone', 'state', 'district']);
                                  if (watch('postalCode')) trigger('postalCode');
                                  if (watch('phone')) trigger('phone');
                                },
                              })}
                              id="sp-country"
                              className={SELECT_CLS}
                              defaultValue=""
                            >
                              <option value="" disabled className="bg-studio-cream text-studio-charcoal/50">
                                Select Country
                              </option>
                              {countriesData.map((c) => (
                                <option key={c.code} value={c.code} className="bg-studio-cream text-studio-charcoal">
                                  {c.name} ({c.isdCode})
                                </option>
                              ))}
                            </select>
                            <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-studio-charcoal/45" aria-hidden="true" />
                          </div>
                          {errors.country && <p className={ERR_CLS}>{errors.country.message}</p>}
                        </div>

                        {/* State / Region Dropdown (Only appears once country is selected) */}
                        {isCountrySelected && (
                          <motion.div
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.2 }}
                            className="sm:col-span-1"
                          >
                            <label htmlFor="sp-state" className={LABEL_CLS}>
                              {fieldLabels.stateLabel}
                            </label>
                            <div className="relative">
                              <select
                                {...register('state', {
                                  onChange: (e) => {
                                    const st = e.target.value;
                                    setValue('state', st, { shouldValidate: true });
                                    setValue('district', '', { shouldValidate: false });
                                    setValue('postalCode', '', { shouldValidate: false });
                                    setIsManualDistrict(false);
                                    clearErrors(['district', 'postalCode']);
                                    if (watch('postalCode')) trigger('postalCode');
                                  },
                                })}
                                id="sp-state"
                                className={SELECT_CLS}
                                defaultValue=""
                                value={formData.state || ''}
                              >
                                <option value="" disabled className="bg-studio-cream text-studio-charcoal/50">
                                  {fieldLabels.statePlaceholder}
                                </option>
                                {(countriesData.find((c) => c.code === (selectedCountryCode || formData.country))?.states || []).map((st) => (
                                  <option key={st} value={st} className="bg-studio-cream text-studio-charcoal">
                                    {st}
                                  </option>
                                ))}
                              </select>
                              <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-studio-charcoal/45" aria-hidden="true" />
                            </div>
                            {errors.state && <p className={ERR_CLS}>{errors.state.message}</p>}
                          </motion.div>
                        )}

                        {/* District / City (Only appears once state is selected) */}
                        {isStateSelected && (
                          <motion.div
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.2 }}
                            className="sm:col-span-1"
                          >
                            <div className="flex items-center justify-between gap-3 mb-2">
                              <label htmlFor="sp-district" className={LABEL_CLS}>
                                {fieldLabels.districtLabel}
                              </label>
                              {availableDistricts.length > 0 && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    setIsManualDistrict(!isManualDistrict);
                                    setValue('district', '', { shouldValidate: false });
                                  }}
                                  className="shrink-0 text-[10px] font-mono font-semibold uppercase tracking-[0.14em] text-studio-orange underline underline-offset-2 hover:text-studio-charcoal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-studio-orange"
                                >
                                  {isManualDistrict ? 'Choose from list' : '+ Enter manually'}
                                </button>
                              )}
                            </div>

                            {availableDistricts.length > 0 && !isManualDistrict ? (
                              <div className="relative">
                                <select
                                  {...register('district', {
                                    onChange: (e) => {
                                      const dist = e.target.value;
                                      if (dist === '__manual__') {
                                        setIsManualDistrict(true);
                                        setValue('district', '', { shouldValidate: false });
                                      } else {
                                        setValue('district', dist, { shouldValidate: true });
                                        if (watch('postalCode')) trigger('postalCode');
                                      }
                                    },
                                  })}
                                  id="sp-district"
                                  className={SELECT_CLS}
                                  value={formData.district || ''}
                                >
                                  <option value="" disabled className="bg-studio-cream text-studio-charcoal/50">
                                    {fieldLabels.districtPlaceholder}
                                  </option>
                                  {availableDistricts.map((d) => (
                                    <option key={d} value={d} className="bg-studio-cream text-studio-charcoal">
                                      {d}
                                    </option>
                                  ))}
                                  <option value="__manual__" className="bg-studio-cream text-studio-orange">
                                    + Other District (Enter manually)
                                  </option>
                                </select>
                                <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-studio-charcoal/45" aria-hidden="true" />
                              </div>
                            ) : (
                              <input
                                {...register('district', {
                                  onChange: () => {
                                    if (watch('postalCode')) trigger('postalCode');
                                  },
                                })}
                                id="sp-district"
                                type="text"
                                placeholder={fieldLabels.districtPlaceholder}
                                className={INPUT_CLS}
                              />
                            )}
                            {errors.district && <p className={ERR_CLS}>{errors.district.message}</p>}
                          </motion.div>
                        )}

                        {/* Postal / PIN / ZIP Code (Only appears once district is selected/entered) */}
                        {isAddressStageUnlocked && (
                          <motion.div
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.2 }}
                            className="sm:col-span-1"
                          >
                            <label htmlFor="sp-postalCode" className={LABEL_CLS}>
                              {fieldLabels.postalLabel.replace(/\s*\([^)]*\)/g, '')}
                            </label>
                            <input
                              {...register('postalCode', {
                                onChange: () => {
                                  if (errors.postalCode) trigger('postalCode');
                                },
                              })}
                              id="sp-postalCode"
                              type="text"
                              placeholder={
                                (selectedCountryCode || formData.country) === 'IN'
                                  ? formData.district
                                    ? `e.g. ${INDIA_POSTAL_DATA[formData.state]?.districts.find(d => d.name === formData.district)?.prefixes[0] || '482'}001`
                                    : 'e.g. 482001'
                                  : fieldLabels.postalPlaceholder.replace(/\s*\([^)]*\)/g, '')
                              }
                              className={`${INPUT_CLS} uppercase`}
                            />
                            {errors.postalCode && <p className={ERR_CLS}>{errors.postalCode.message}</p>}
                          </motion.div>
                        )}

                        {/* Full Address (Only appears once district is selected/entered) */}
                        {isAddressStageUnlocked && (
                          <motion.div
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.2 }}
                            className="sm:col-span-2"
                          >
                            <label htmlFor="sp-fullAddress" className={LABEL_CLS}>
                              {fieldLabels.addressLabel.replace(/\s*\([^)]*\)/g, '')}
                            </label>
                            <textarea
                              {...register('fullAddress')}
                              id="sp-fullAddress"
                              rows={2}
                              placeholder={fieldLabels.addressPlaceholder}
                              className={`${TEXTAREA_CLS} resize-none`}
                            />
                            {errors.fullAddress && <p className={ERR_CLS}>{errors.fullAddress.message}</p>}
                          </motion.div>
                        )}

                        {/* Direct Mobile / WhatsApp (Only appears once district is selected/entered) */}
                        {isAddressStageUnlocked && (
                          <motion.div
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.2 }}
                            className="sm:col-span-2"
                          >
                            <label htmlFor="sp-phone" className={LABEL_CLS}>
                              {fieldLabels.phoneLabel.replace(/\s*\([^)]*\)/g, '')}
                            </label>
                            <div className="flex items-stretch">
                              {/* ISD Badge */}
                              <div className="flex shrink-0 items-center justify-center rounded-l-full border border-r-0 border-studio-charcoal/20 bg-studio-pink px-4 text-xs font-mono font-bold text-studio-charcoal select-none min-w-[70px]">
                                {selectedCountry ? selectedCountry.isdCode : 'ISD'}
                              </div>
                              <input
                                {...register('phone', {
                                  onChange: (e) => {
                                    let val = e.target.value;
                                    if (selectedCountryCode || formData.country) {
                                      val = cleanMobileInput(selectedCountryCode || formData.country, val);
                                    } else {
                                      val = val.replace(/\D/g, '');
                                    }
                                    e.target.value = val;
                                    if (errors.phone) trigger('phone');
                                  },
                                })}
                                id="sp-phone"
                                type="tel"
                                placeholder={fieldLabels.phonePlaceholder.replace(/\s*\([^)]*\)/g, '')}
                                className={`${INPUT_CLS} flex-1 rounded-l-none rounded-r-full border-l-0 font-mono`}
                              />
                            </div>
                            {errors.phone && <p className={ERR_CLS}>{errors.phone.message}</p>}
                          </motion.div>
                        )}
                      </div>
                    </motion.div>
                  )}

                  {/* STEP 2: Capabilities */}
                  {currentStep === 2 && (
                    <motion.div
                      key="step2"
                      ref={handlePanelRef}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ ease: [0.16, 1, 0.3, 1] }}
                      className="space-y-6"
                    >
                      <div>
                        <h2 className="display-hero text-[clamp(1.5rem,3.5vw,2.25rem)] leading-[0.95] text-studio-charcoal">
                          <span className={styles.revealMask}>
                            <span className={styles.revealLine} data-step-line>What do you want to build?</span>
                          </span>
                        </h2>
                        <p className="mt-2 text-xs leading-relaxed text-studio-charcoal/60 sm:text-sm">
                          <span className={styles.revealMask}>
                            <span className={styles.revealLine} data-step-para>Select one or more services you need for your project.</span>
                          </span>
                        </p>
                        {errors.services && (
                          <p className="mt-2 text-xs font-semibold text-studio-orange" role="alert">{errors.services.message}</p>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {availableServices.map((srv) => {
                          const Icon = srv.icon;
                          const isSelected = formData.services?.includes(srv.id);

                          return (
                            <div
                              key={srv.id}
                              role="button"
                              tabIndex={0}
                              aria-pressed={isSelected}
                              data-option-card
                              data-option-key={`service:${srv.id}`}
                              onClick={() => handleServiceToggle(srv.id)}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                  e.preventDefault();
                                  handleServiceToggle(srv.id);
                                }
                              }}
                              className={`relative p-4 sm:px-5 sm:py-4 rounded-2xl border transition-[color,background-color,border-color,box-shadow] duration-200 cursor-pointer flex items-center justify-between group overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-studio-orange ${isSelected
                                ? 'border-studio-orange bg-studio-pink text-studio-charcoal shadow-[0_12px_30px_rgba(255,84,0,0.10)]'
                                : 'border-studio-charcoal/15 bg-studio-cream text-studio-charcoal/80 hover:border-studio-charcoal/40 hover:bg-studio-pink/50'
                                }`}
                            >
                              {/* Accent highlight when selected */}
                              {isSelected && (
                                <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-studio-orange/60 to-transparent" />
                              )}

                              <div className="flex items-center gap-3.5">
                                <div
                                  className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-[color,background-color,border-color,box-shadow] duration-200 ${isSelected
                                    ? 'bg-studio-charcoal text-studio-pink border-studio-charcoal shadow-[0_0_12px_rgba(51,51,51,0.18)]'
                                    : 'bg-white/70 border-studio-charcoal/15 text-studio-charcoal/50 group-hover:text-studio-charcoal group-hover:border-studio-charcoal/40'
                                    }`}
                                >
                                  <Icon className="w-4 h-4" />
                                </div>
                                <span className="text-sm font-bold tracking-tight">{srv.id}</span>
                              </div>

                              <div className="shrink-0 flex items-center">
                                {isSelected ? (
                                  <div className="w-5 h-5 rounded-full bg-studio-orange flex items-center justify-center" data-option-check>
                                    <CheckCircle2 className="w-4 h-4 text-white" data-option-check-icon />
                                  </div>
                                ) : (
                                  <div className="w-5 h-5 rounded-full border border-studio-charcoal/25 group-hover:border-studio-charcoal/60 transition-colors" />
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      {/* Custom Option Card */}
                      <div className="pt-2">
                        {(() => {
                          const isCustomSelected = formData.services?.includes('Custom');
                          return (
                            <div className="space-y-3">
                              <div
                                role="button"
                                tabIndex={0}
                                aria-pressed={isCustomSelected}
                                data-option-card
                                data-option-key="service:Custom"
                                onClick={() => {
                                  handleServiceToggle('Custom');
                                  if (isCustomSelected) {
                                    clearErrors('customScope');
                                  }
                                }}
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter' || e.key === ' ') {
                                    e.preventDefault();
                                    handleServiceToggle('Custom');
                                    if (isCustomSelected) {
                                      clearErrors('customScope');
                                    }
                                  }
                                }}
                                className={`relative p-4 sm:px-5 sm:py-4 rounded-2xl border transition-[color,background-color,border-color,box-shadow] duration-200 cursor-pointer flex items-center justify-between group overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-studio-orange ${isCustomSelected
                                  ? 'border-studio-orange bg-studio-pink text-studio-charcoal shadow-[0_12px_30px_rgba(255,84,0,0.10)]'
                                  : 'border-studio-charcoal/15 bg-studio-cream text-studio-charcoal/80 hover:border-studio-charcoal/40 hover:bg-studio-pink/50'
                                  }`}
                              >
                                {isCustomSelected && (
                                  <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-studio-orange/60 to-transparent" />
                                )}

                                <div className="flex items-center gap-3.5">
                                  <div
                                    className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-[color,background-color,border-color,box-shadow] duration-200 ${isCustomSelected
                                      ? 'bg-studio-charcoal text-studio-pink border-studio-charcoal shadow-[0_0_12px_rgba(51,51,51,0.18)]'
                                      : 'bg-white/70 border-studio-charcoal/15 text-studio-charcoal/50 group-hover:text-studio-charcoal group-hover:border-studio-charcoal/40'
                                      }`}
                                  >
                                    <PlusCircle className="w-4 h-4" />
                                  </div>
                                  <span className="text-sm font-bold tracking-tight">Custom</span>
                                </div>

                                <div className="shrink-0 flex items-center">
                                  {isCustomSelected ? (
                                    <div className="w-5 h-5 rounded-full bg-studio-orange flex items-center justify-center" data-option-check>
                                      <CheckCircle2 className="w-4 h-4 text-white" data-option-check-icon />
                                    </div>
                                  ) : (
                                    <div className="w-5 h-5 rounded-full border border-studio-charcoal/25 group-hover:border-studio-charcoal/60 transition-colors" />
                                  )}
                                </div>
                              </div>

                              {/* Custom Requirement Input Area */}
                              <AnimatePresence>
                                {isCustomSelected && (
                                  <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                    transition={{ duration: 0.2 }}
                                    className="p-5 rounded-3xl bg-studio-cream border border-studio-charcoal/15 space-y-2.5 overflow-hidden "
                                  >
                                    <div className="flex items-center justify-between">
                                      <label htmlFor="sp-customScope" className="text-[10px] font-mono font-semibold text-studio-charcoal/60 uppercase tracking-[0.2em] flex items-center gap-1.5">
                                        <Edit3 className="w-3.5 h-3.5 text-studio-orange" aria-hidden="true" /> What do you need?
                                      </label>
                                    </div>
                                    <textarea
                                      {...register('customScope', {
                                        onChange: (e) => {
                                          if (errors.customScope && e.target.value.trim().length >= 3) {
                                            clearErrors('customScope');
                                          }
                                        },
                                      })}
                                      id="sp-customScope"
                                      rows={3}
                                      placeholder="Describe your custom requirement or what you want us to build..."
                                      className={`${TEXTAREA_CLS} resize-none`}
                                    />
                                    {errors.customScope && (
                                      <p className={ERR_CLS} role="alert">{errors.customScope.message}</p>
                                    )}
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>
                          );
                        })()}
                      </div>
                    </motion.div>
                  )}

                  {/* STEP 3: Budget & Timeline */}
                  {currentStep === 3 && (
                    <motion.div
                      key="step3"
                      ref={handlePanelRef}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ ease: [0.16, 1, 0.3, 1] }}
                      className="space-y-7"
                    >


                      <div className="space-y-7">
                        {/* Budget Section */}
                        <div className="space-y-3">
                          <label className="block text-[10px] font-mono font-semibold text-studio-charcoal/60 uppercase tracking-[0.2em]">
                            BUDGET
                          </label>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {budgetRanges.map((b) => {
                              const isSelected = formData.budgetRange === b.range && !isCustomBudget;
                              return (
                                <button
                                  type="button"
                                  key={b.range}
                                  aria-pressed={isSelected}
                                  data-option-card
                                  data-option-key={`budget:${b.range}`}
                                  onClick={() => {
                                    playSound('click');
                                    setIsCustomBudget(false);
                                    setValue('budgetRange', b.range, { shouldValidate: true });
                                  }}
                                  className={`relative p-4 sm:px-5 sm:py-4 rounded-2xl border transition-[color,background-color,border-color,box-shadow] duration-200 text-left group overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-studio-orange ${isSelected
                                    ? 'border-studio-orange bg-studio-pink text-studio-charcoal shadow-[0_12px_30px_rgba(255,84,0,0.10)]'
                                    : 'border-studio-charcoal/15 bg-studio-cream text-studio-charcoal/80 hover:border-studio-charcoal/40 hover:bg-studio-pink/50'
                                    }`}
                                >
                                  {isSelected && (
                                    <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-studio-orange/60 to-transparent" />
                                  )}
                                  <span className="block text-sm font-bold text-studio-charcoal tracking-tight">{b.range}</span>
                                </button>
                              );
                            })}
                          </div>

                          {/* Custom Budget Slider Trigger */}
                          <button
                            type="button"
                            aria-pressed={isCustomBudget}
                            data-option-card
                            data-option-key="budget:__custom__"
                            onClick={() => {
                              playSound('click');
                              const next = !isCustomBudget;
                              setIsCustomBudget(next);
                              if (next) {
                                setValue('budgetRange', `Custom: ${dynamicPricing.formatPrice(customBudgetValue)}`, { shouldValidate: true });
                              }
                            }}
                            className={`w-full p-3.5 sm:p-4 rounded-2xl border transition-[color,background-color,border-color,box-shadow] duration-200 text-left flex items-center justify-between group overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-studio-orange ${isCustomBudget
                              ? 'border-studio-orange bg-studio-pink text-studio-charcoal shadow-[0_12px_30px_rgba(255,84,0,0.10)]'
                              : 'border-studio-charcoal/15 bg-studio-cream text-studio-charcoal/80 hover:border-studio-charcoal/40 hover:bg-studio-pink/50'
                              }`}
                          >
                            <div className="flex items-center gap-3.5">
                              <div className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-colors ${isCustomBudget ? 'bg-studio-charcoal text-studio-pink border-studio-charcoal' : 'bg-white/70 border-studio-charcoal/15 text-studio-charcoal/50 group-hover:text-studio-charcoal group-hover:border-studio-charcoal/40'
                                }`}>
                                <SlidersHorizontal className="w-4 h-4" />
                              </div>
                              <span className="text-sm font-bold block">Custom</span>
                            </div>

                            <div className="shrink-0 flex items-center">
                              {isCustomBudget ? (
                                <div className="w-5 h-5 rounded-full bg-studio-orange flex items-center justify-center" data-option-check>
                                  <CheckCircle2 className="w-4 h-4 text-white" data-option-check-icon />
                                </div>
                              ) : (
                                <div className="w-5 h-5 rounded-full border border-studio-charcoal/25 group-hover:border-studio-charcoal/60 transition-colors" />
                              )}
                            </div>
                          </button>

                          {/* Interactive Budget Slider Drawer */}
                          <AnimatePresence>
                            {isCustomBudget && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className="p-5 rounded-3xl bg-studio-cream border border-studio-charcoal/15 space-y-3.5  overflow-hidden"
                              >
                                <div className="flex items-center justify-between">
                                  <span className="text-[10px] font-mono font-semibold text-studio-charcoal/60 uppercase tracking-[0.2em]">Target Budget</span>
                                  <span className="text-base sm:text-lg font-black font-mono text-studio-charcoal">
                                    {dynamicPricing.formatPrice(customBudgetValue)}
                                  </span>
                                </div>
                                <input
                                  type="range"
                                  aria-label="Target budget"
                                  min={dynamicPricing.customMin}
                                  max={dynamicPricing.customMax}
                                  step={dynamicPricing.customStep}
                                  value={customBudgetValue}
                                  onChange={(e) => {
                                    const val = Number(e.target.value);
                                    setCustomBudgetValue(val);
                                    setValue('budgetRange', `Custom: ${dynamicPricing.formatPrice(val)}`, { shouldValidate: true });
                                  }}
                                  className={styles.range}
                                />
                                <div className="flex justify-between text-[10px] font-mono text-studio-charcoal/45">
                                  <span>{dynamicPricing.sliderLabels.min} (Min)</span>
                                  <span>{dynamicPricing.sliderLabels.mid}</span>
                                  <span>{dynamicPricing.sliderLabels.max}</span>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>

                          {errors.budgetRange && (
                            <p className={ERR_CLS} role="alert">{errors.budgetRange.message}</p>
                          )}
                        </div>

                        {/* Timeline Section */}
                        <div className="space-y-3 pt-2">
                          <div className="flex items-center justify-between">
                            <label className="block text-[10px] font-mono font-semibold text-studio-charcoal/60 uppercase tracking-[0.2em]">
                              Timeline
                            </label>

                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {timelines.map((t) => {
                              const isSelected = formData.desiredTimeline === t.time && !isCustomTimeline;
                              return (
                                <button
                                  type="button"
                                  key={t.time}
                                  aria-pressed={isSelected}
                                  data-option-card
                                  data-option-key={`timeline:${t.time}`}
                                  onClick={() => {
                                    playSound('click');
                                    setIsCustomTimeline(false);
                                    setValue('desiredTimeline', t.time, { shouldValidate: true });
                                  }}
                                  className={`relative p-4 sm:px-5 sm:py-4 rounded-2xl border transition-[color,background-color,border-color,box-shadow] duration-200 text-left group overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-studio-orange ${isSelected
                                    ? 'border-studio-orange bg-studio-pink text-studio-charcoal shadow-[0_12px_30px_rgba(255,84,0,0.10)]'
                                    : 'border-studio-charcoal/15 bg-studio-cream text-studio-charcoal/80 hover:border-studio-charcoal/40 hover:bg-studio-pink/50'
                                    }`}
                                >
                                  {isSelected && (
                                    <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-studio-orange/60 to-transparent" />
                                  )}
                                  <span className="block text-sm font-bold text-studio-charcoal tracking-tight">{t.time}</span>
                                  <span className="mt-0.5 block text-[11px] text-studio-charcoal/55">{t.label}</span>
                                </button>
                              );
                            })}
                          </div>

                          {/* Custom Timeline Slider Trigger */}
                          <button
                            type="button"
                            aria-pressed={isCustomTimeline}
                            data-option-card
                            data-option-key="timeline:__custom__"
                            onClick={() => {
                              playSound('click');
                              const next = !isCustomTimeline;
                              setIsCustomTimeline(next);
                              if (next) {
                                setValue('desiredTimeline', `Custom: ${formatTimelineWeeks(customTimelineWeeks)}`, { shouldValidate: true });
                              }
                            }}
                            className={`w-full p-3.5 sm:p-4 rounded-2xl border transition-[color,background-color,border-color,box-shadow] duration-200 text-left flex items-center justify-between group overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-studio-orange ${isCustomTimeline
                              ? 'border-studio-orange bg-studio-pink text-studio-charcoal shadow-[0_12px_30px_rgba(255,84,0,0.10)]'
                              : 'border-studio-charcoal/15 bg-studio-cream text-studio-charcoal/80 hover:border-studio-charcoal/40 hover:bg-studio-pink/50'
                              }`}
                          >
                            <div className="flex items-center gap-3.5">
                              <div className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-colors ${isCustomTimeline ? 'bg-studio-charcoal text-studio-pink border-studio-charcoal' : 'bg-white/70 border-studio-charcoal/15 text-studio-charcoal/50 group-hover:text-studio-charcoal group-hover:border-studio-charcoal/40'
                                }`}>
                                <SlidersHorizontal className="w-4 h-4" />
                              </div>
                              <div>
                                <span className="text-sm font-bold block">Custom</span>

                              </div>
                            </div>

                            <div className="shrink-0 flex items-center">
                              {isCustomTimeline ? (
                                <div className="w-5 h-5 rounded-full bg-studio-orange flex items-center justify-center" data-option-check>
                                  <CheckCircle2 className="w-4 h-4 text-white" data-option-check-icon />
                                </div>
                              ) : (
                                <div className="w-5 h-5 rounded-full border border-studio-charcoal/25 group-hover:border-studio-charcoal/60 transition-colors" />
                              )}
                            </div>
                          </button>

                          {/* Interactive Timeline Slider Drawer */}
                          <AnimatePresence>
                            {isCustomTimeline && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className="p-5 rounded-3xl bg-studio-cream border border-studio-charcoal/15 space-y-3.5  overflow-hidden"
                              >
                                <div className="flex items-center justify-between">
                                  <span className="text-[10px] font-mono font-semibold text-studio-charcoal/60 uppercase tracking-[0.2em]">Target Timeline</span>
                                  <span className="text-base sm:text-lg font-black font-mono text-studio-charcoal">
                                    {formatTimelineWeeks(customTimelineWeeks)}
                                  </span>
                                </div>
                                <input
                                  type="range"
                                  aria-label="Target timeline in weeks"
                                  min={1}
                                  max={24}
                                  step={1}
                                  value={customTimelineWeeks}
                                  onChange={(e) => {
                                    const val = Number(e.target.value);
                                    setCustomTimelineWeeks(val);
                                    setValue('desiredTimeline', `Custom: ${formatTimelineWeeks(val)}`, { shouldValidate: true });
                                  }}
                                  className={styles.range}
                                />
                                <div className="flex justify-between text-[10px] font-mono text-studio-charcoal/45">
                                  <span>1 Week (Urgent)</span>
                                  <span>12 Weeks (3 Mo)</span>
                                  <span>24 Weeks (6 Mo)</span>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>

                          {errors.desiredTimeline && (
                            <p className={ERR_CLS} role="alert">{errors.desiredTimeline.message}</p>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* STEP 4: Project Scope */}
                  {currentStep === 4 && (
                    <motion.div
                      key="step4"
                      ref={handlePanelRef}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ ease: [0.16, 1, 0.3, 1] }}
                      className="space-y-6"
                    >
                      <div>
                        <h2 className="display-hero text-[clamp(1.5rem,3.5vw,2.25rem)] leading-[0.95] text-studio-charcoal">
                          <span className={styles.revealMask}>
                            <span className={styles.revealLine} data-step-line>Project Details</span>
                          </span>
                        </h2>
                        <p className="mt-2 text-xs leading-relaxed text-studio-charcoal/60 sm:text-sm">
                          <span className={styles.revealMask}>
                            <span className={styles.revealLine} data-step-para>Share project objectives, features, and reference links.</span>
                          </span>
                        </p>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <label htmlFor="sp-projectTitle" className={LABEL_CLS}>
                            Title
                          </label>
                          <input
                            {...register('projectTitle')}
                            id="sp-projectTitle"
                            type="text"
                            placeholder="e.g. Amber Flow Website Redesign"
                            className={INPUT_CLS}
                          />
                          {errors.projectTitle && (
                            <p className={ERR_CLS} role="alert">{errors.projectTitle.message}</p>
                          )}
                        </div>

                        <div>
                          <label htmlFor="sp-projectScope" className={LABEL_CLS}>
                            Description
                          </label>
                          <textarea
                            {...register('projectScope')}
                            id="sp-projectScope"
                            rows={4}
                            placeholder="Describe main objectives, required animations/integrations, and target launch criteria..."
                            className={TEXTAREA_CLS}
                          />
                          {errors.projectScope && (
                            <p className={ERR_CLS} role="alert">{errors.projectScope.message}</p>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* STEP 5: Review & Submit */}
                  {currentStep === 5 && (
                    <motion.div
                      key="step5"
                      ref={handlePanelRef}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ ease: [0.16, 1, 0.3, 1] }}
                      className="space-y-6"
                    >
                      <div>
                        <h2 className="display-hero text-[clamp(1.5rem,3.5vw,2.25rem)] leading-[0.95] text-studio-charcoal">
                          <span className={styles.revealMask}>
                            <span className={styles.revealLine} data-step-line>Review Your Details &amp; Submit</span>
                          </span>
                        </h2>
                        <p className="mt-2 text-xs leading-relaxed text-studio-charcoal/60 sm:text-sm">
                          <span className={styles.revealMask}>
                            <span className={styles.revealLine} data-step-para>Please double check your details before sending them over to our founders.</span>
                          </span>
                        </p>
                      </div>

                      <div className="rounded-3xl border border-studio-charcoal/15 bg-studio-cream divide-y divide-studio-charcoal/10">
                        <div className="p-5" data-review-row>
                          <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                            <span className="text-[10px] font-mono font-semibold uppercase tracking-[0.2em] text-studio-charcoal/55 sm:w-[42%] sm:shrink-0">Selected Capabilities</span>
                            <p className="flex-1 text-sm font-semibold text-studio-charcoal sm:text-right">{formData.services?.join(', ') || 'None selected'}</p>
                          </div>
                          {formData.customScope && (
                            <div className="mt-3 rounded-2xl bg-studio-pink p-4">
                              <span className="font-bold block text-[10px] uppercase tracking-[0.2em] text-studio-charcoal/60 font-mono">Custom Requirement</span>
                              <p className="mt-1 text-xs leading-relaxed text-studio-charcoal/85">{formData.customScope}</p>
                            </div>
                          )}
                        </div>

                        <div className="flex flex-col gap-1 p-5 sm:flex-row sm:items-start sm:justify-between sm:gap-6" data-review-row>
                          <span className="text-[10px] font-mono font-semibold uppercase tracking-[0.2em] text-studio-charcoal/55 sm:w-[42%] sm:shrink-0">Project Title</span>
                          <p className="flex-1 text-sm font-semibold text-studio-charcoal sm:text-right">{formData.projectTitle || 'Untitled'}</p>
                        </div>

                        <div className="flex flex-col gap-1 p-5 sm:flex-row sm:items-start sm:justify-between sm:gap-6" data-review-row>
                          <span className="text-[10px] font-mono font-semibold uppercase tracking-[0.2em] text-studio-charcoal/55 sm:w-[42%] sm:shrink-0">Budget &amp; Timeline</span>
                          <p className="flex-1 text-sm font-semibold text-studio-charcoal sm:text-right">{formData.budgetRange || 'Not set'} • {formData.desiredTimeline || 'Not set'}</p>
                        </div>

                        <div className="flex flex-col gap-1 p-5 sm:flex-row sm:items-start sm:justify-between sm:gap-6" data-review-row>
                          <span className="text-[10px] font-mono font-semibold uppercase tracking-[0.2em] text-studio-charcoal/55 sm:w-[42%] sm:shrink-0">Scope Summary</span>
                          <p className="flex-1 text-xs leading-relaxed text-studio-charcoal/75 sm:text-right">{formData.projectScope || 'No detailed scope provided.'}</p>
                        </div>

                        <div className="flex flex-col gap-1 p-5 sm:flex-row sm:items-start sm:justify-between sm:gap-6" data-review-row>
                          <span className="text-[10px] font-mono font-semibold uppercase tracking-[0.2em] text-studio-charcoal/55 sm:w-[42%] sm:shrink-0">Contact</span>
                          <p className="flex-1 text-sm text-studio-charcoal sm:text-right"><strong>{formData.fullName}</strong> ({formData.email})</p>
                        </div>

                        <div className="flex flex-col gap-1 p-5 sm:flex-row sm:items-start sm:justify-between sm:gap-6" data-review-row>
                          <span className="text-[10px] font-mono font-semibold uppercase tracking-[0.2em] text-studio-charcoal/55 sm:w-[42%] sm:shrink-0">Company</span>
                          <p className="flex-1 text-sm text-studio-charcoal sm:text-right"><strong>{formData.companyName}</strong></p>
                        </div>

                        <div className="flex flex-col gap-1 p-5 sm:flex-row sm:items-start sm:justify-between sm:gap-6" data-review-row>
                          <span className="text-[10px] font-mono font-semibold uppercase tracking-[0.2em] text-studio-charcoal/55 sm:w-[42%] sm:shrink-0">Address</span>
                          <p className="flex-1 text-sm text-studio-charcoal sm:text-right">{[formData.fullAddress, formData.district, formData.state, countriesData.find(c => c.code === formData.country)?.name, formData.postalCode].filter(Boolean).join(', ')}</p>
                        </div>

                        <div className="flex flex-col gap-1 p-5 sm:flex-row sm:items-start sm:justify-between sm:gap-6" data-review-row>
                          <span className="text-[10px] font-mono font-semibold uppercase tracking-[0.2em] text-studio-charcoal/55 sm:w-[42%] sm:shrink-0">Phone</span>
                          <p className="flex-1 text-sm font-mono text-studio-charcoal sm:text-right">{countriesData.find(c => c.code === formData.country)?.isdCode} {formData.phone}</p>
                        </div>
                      </div>
                    </motion.div>
                  )}

                </AnimatePresence>

                {/* Error Banner */}
                {submitError && (
                  <div role="alert" className="mt-4 rounded-2xl border border-studio-orange/30 bg-studio-pink px-4 py-3 text-xs font-medium text-studio-charcoal">
                    {submitError}
                  </div>
                )}

                {/* Wizard Nav Controls */}
                <div className="mt-8 pt-5 border-t border-studio-charcoal/15 flex items-center justify-between">
                  {currentStep > 1 ? (
                    <button
                      type="button"
                      onClick={prevStep}
                      disabled={isSubmitting}
                      className="group inline-flex items-center gap-2 rounded-full border border-studio-charcoal/20 px-4 py-2.5 text-[11px] font-mono font-bold uppercase tracking-[0.16em] text-studio-charcoal/70 transition-colors duration-300 hover:border-studio-charcoal hover:text-studio-charcoal disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-studio-orange"
                    >
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-studio-charcoal text-studio-pink transition-transform duration-300 group-hover:-translate-x-0.5" aria-hidden="true">
                        <ArrowLeft className="w-3.5 h-3.5" />
                      </span>
                      Back
                    </button>
                  ) : <div />}

                  {currentStep < 5 ? (
                    <button
                      type="button"
                      onClick={nextStep}
                      disabled={isSubmitting}
                      className="two26-btn-talk group disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-studio-orange"
                    >
                      <span>Next Step</span>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-studio-orange text-white transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true">
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="two26-btn-talk group disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-studio-orange"
                    >
                      <span>{isSubmitting ? 'Submitting Brief...' : 'Submit Brief'}</span>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-studio-orange text-white transition-transform duration-300 group-hover:rotate-45" aria-hidden="true">
                        {isSubmitting ? (
                          <Loader2 className="h-4 w-4 animate-spin motion-reduce:animate-none" />
                        ) : (
                          <Send className="h-4 w-4" />
                        )}
                      </span>
                    </button>
                  )}
                </div>
              </form>
            )}
          </div>

        </div>
      </div>
      </div>
    </MotionConfig>
  );
}
