'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import confetti from 'canvas-confetti';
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
import { Button } from '@/components/ui/Button';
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
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function StartProjectPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [maxVisitedStep, setMaxVisitedStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [selectedCountryCode, setSelectedCountryCode] = useState('');
  const [isManualDistrict, setIsManualDistrict] = useState(false);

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

  return (
    <div className="pt-28 pb-16 relative bg-[#08090b] ambient-glow-top overflow-hidden min-h-screen">
      {/* Blueprint Grid Overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none" />

      {/* Ambient Spotlight */}
      <div className="absolute top-28 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-blue-900/10 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">

        {/* Header */}
        <ScrollReveal className="text-center max-w-3xl mx-auto space-y-4">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-foreground leading-[1.05] uppercase">
            Let's Build Something <br />
            <span className="text-white underline decoration-white/30 underline-offset-8">
              Great Together
            </span>
          </h1>

          <p className="text-base sm:text-lg text-paper-400 font-normal leading-relaxed max-w-xl mx-auto">
            Share your project details with us below. Our founding engineers will thoroughly study your requirements and share a transparent scope, timeline, and fixed-price proposal within 24 hours.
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
                  className={`flex-1 flex flex-col items-center group focus:outline-none transition-all ${canClick ? 'cursor-pointer' : 'cursor-not-allowed opacity-50'
                    }`}
                >
                  <div
                    className={`w-10 h-10 rounded-2xl flex items-center justify-center font-mono font-bold text-xs transition-all duration-300 ${isActive
                      ? 'bg-white text-[#09090b] scale-110 shadow-lg'
                      : isDone
                        ? 'bg-emerald-500 text-white'
                        : 'bg-white/[0.04] text-paper-400 border border-[#24262d] group-hover:border-white/30'
                      }`}
                  >
                    {isDone ? <CheckCircle2 className="w-5 h-5" /> : stepNum}
                  </div>
                  <span className={`text-[11px] font-mono mt-2 hidden sm:block uppercase tracking-wider font-semibold ${isActive ? 'text-white' : isDone ? 'text-white/80' : 'text-foreground/40'
                    }`}>
                    {stepNum === 1 && 'Contact'}
                    {stepNum === 2 && 'Scope'}
                    {stepNum === 3 && 'Budget'}
                    {stepNum === 4 && 'Vision'}
                    {stepNum === 5 && 'Review'}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Centered Main Form Container */}
        <div className="max-w-3xl mx-auto w-full">
          <div className="p-6 sm:p-10 rounded-3xl bg-[#141519] border border-[#24262d] shadow-2xl relative">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="text-center py-2 sm:py-5 space-y-5"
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
                    Project Details Received
                  </h2>
                  <p className="text-xs sm:text-sm text-foreground/70 max-w-md mx-auto leading-relaxed">
                    Thank you <strong className="text-white">{formData.fullName || 'there'}</strong>! We have received your project details for{' '}
                    <strong className="text-white">{formData.companyName || 'your business'}</strong>. Our founders will review your scope and get in touch within 24 hours.
                  </p>
                </div>

                {/* Compact Snapshot Card */}
                <div className="p-4 rounded-xl bg-white/[0.03] border border-[#24262d] max-w-md mx-auto text-left space-y-2.5 font-mono text-xs">
                  <div className="flex items-center justify-between border-b border-[#24262d] pb-2">
                    <span className="text-[#71717a] text-[10px] uppercase tracking-wider">RESPONSE WINDOW</span>
                    <span className="text-white font-bold text-[11px]">&lt; 24 Hours</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3 pt-0.5">
                    <div>
                      <span className="text-[#71717a] text-[10px] uppercase block">SERVICES</span>
                      <span className="text-white font-medium truncate block text-xs">
                        {formData.services?.length ? `${formData.services.length} Capabilities` : 'General Scope'}
                      </span>
                    </div>
                    <div>
                      <span className="text-[#71717a] text-[10px] uppercase block">TARGET BUDGET</span>
                      <span className="text-white font-bold truncate block text-xs">
                        {formData.budgetRange || 'Bespoke Quote'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* CTAs */}
                <div className="pt-1 flex flex-col sm:flex-row justify-center gap-3 max-w-xs mx-auto">
                  <Button href="/" variant="primary" size="sm" className="w-full sm:w-auto">
                    Return to Home
                  </Button>
                  <Button href="/services" variant="secondary" size="sm" className="w-full sm:w-auto">
                    Explore Services
                  </Button>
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
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ ease: [0.16, 1, 0.3, 1] }}
                      className="space-y-6"
                    >
                      <div>
                        <h2 className="text-2xl font-extrabold text-white tracking-tight">Tell us about yourself</h2>
                        <p className="text-xs text-foreground/50 mt-1">Please provide your contact and address details so our founders can get in touch with you.</p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-mono font-semibold text-white mb-1.5 uppercase">Full Name</label>
                          <input
                            {...register('fullName')}
                            type="text"
                            placeholder="Raj Kumar"
                            className="w-full px-4 py-3 rounded-none border border-[#24262d] bg-[#141519] text-sm text-white focus:outline-none focus:border-white"
                          />
                          {errors.fullName && <p className="text-xs text-rose-500 mt-1">{errors.fullName.message}</p>}
                        </div>

                        <div>
                          <label className="block text-xs font-mono font-semibold text-white mb-1.5 uppercase">Email</label>
                          <input
                            {...register('email')}
                            type="email"
                            placeholder="rajk@company.com"
                            className="w-full px-4 py-3 rounded-none border border-[#24262d] bg-[#141519] text-sm text-white focus:outline-none focus:border-white"
                          />
                          {errors.email && <p className="text-xs text-rose-500 mt-1">{errors.email.message}</p>}
                        </div>

                        <div className="sm:col-span-2">
                          <label className="block text-xs font-mono font-semibold text-white mb-1.5 uppercase">Company</label>
                          <input
                            {...register('companyName')}
                            type="text"
                            placeholder="Acme Corp"
                            className="w-full px-4 py-3 rounded-none border border-[#24262d] bg-[#141519] text-sm text-white focus:outline-none focus:border-white"
                          />
                          {errors.companyName && <p className="text-xs text-rose-500 mt-1">{errors.companyName.message}</p>}
                        </div>




                        {/* Country Dropdown */}
                        <div className={isCountrySelected ? "sm:col-span-1" : "sm:col-span-2"}>
                          <label className="block text-xs font-mono font-semibold text-white mb-1.5 uppercase">Country</label>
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
                            className="w-full px-4 py-3 rounded-none border border-[#24262d] bg-[#141519] text-sm text-white focus:outline-none focus:border-white appearance-none cursor-pointer"
                            defaultValue=""
                          >
                            <option value="" disabled className="bg-[#141519] text-[#71717a]">
                              Select Country
                            </option>
                            {countriesData.map((c) => (
                              <option key={c.code} value={c.code} className="bg-[#141519] text-white">
                                {c.name} ({c.isdCode})
                              </option>
                            ))}
                          </select>
                          {errors.country && <p className="text-xs text-rose-500 mt-1">{errors.country.message}</p>}
                        </div>

                        {/* State / Region Dropdown (Only appears once country is selected) */}
                        {isCountrySelected && (
                          <motion.div
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.2 }}
                            className="sm:col-span-1"
                          >
                            <label className="block text-xs font-mono font-semibold text-white mb-1.5 uppercase">
                              {fieldLabels.stateLabel}
                            </label>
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
                              className="w-full px-4 py-3 rounded-none border border-[#24262d] bg-[#141519] text-sm text-white focus:outline-none focus:border-white appearance-none cursor-pointer"
                              defaultValue=""
                              value={formData.state || ''}
                            >
                              <option value="" disabled className="bg-[#141519] text-[#71717a]">
                                {fieldLabels.statePlaceholder}
                              </option>
                              {(countriesData.find((c) => c.code === (selectedCountryCode || formData.country))?.states || []).map((st) => (
                                <option key={st} value={st} className="bg-[#141519] text-white">
                                  {st}
                                </option>
                              ))}
                            </select>
                            {errors.state && <p className="text-xs text-rose-500 mt-1">{errors.state.message}</p>}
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
                            <div className="flex items-center justify-between mb-1.5">
                              <label className="block text-xs font-mono font-semibold text-white uppercase">
                                {fieldLabels.districtLabel}
                              </label>
                              {availableDistricts.length > 0 && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    setIsManualDistrict(!isManualDistrict);
                                    setValue('district', '', { shouldValidate: false });
                                  }}
                                  className="text-[10px] font-mono text-amber-400 hover:text-amber-300 underline underline-offset-2"
                                >
                                  {isManualDistrict ? 'Choose from list' : '+ Enter manually'}
                                </button>
                              )}
                            </div>

                            {availableDistricts.length > 0 && !isManualDistrict ? (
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
                                className="w-full px-4 py-3 rounded-none border border-[#24262d] bg-[#141519] text-sm text-white focus:outline-none focus:border-white appearance-none cursor-pointer"
                                value={formData.district || ''}
                              >
                                <option value="" disabled className="bg-[#141519] text-[#71717a]">
                                  {fieldLabels.districtPlaceholder}
                                </option>
                                {availableDistricts.map((d) => (
                                  <option key={d} value={d} className="bg-[#141519] text-white">
                                    {d}
                                  </option>
                                ))}
                                <option value="__manual__" className="bg-[#141519] text-amber-400">
                                  + Other District (Enter manually)
                                </option>
                              </select>
                            ) : (
                              <input
                                {...register('district', {
                                  onChange: () => {
                                    if (watch('postalCode')) trigger('postalCode');
                                  },
                                })}
                                type="text"
                                placeholder={fieldLabels.districtPlaceholder}
                                className="w-full px-4 py-3 rounded-none border border-[#24262d] bg-[#141519] text-sm text-white focus:outline-none focus:border-white"
                              />
                            )}
                            {errors.district && <p className="text-xs text-rose-500 mt-1">{errors.district.message}</p>}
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
                            <label className="block text-xs font-mono font-semibold text-white uppercase mb-1.5">
                              {fieldLabels.postalLabel.replace(/\s*\([^)]*\)/g, '')}
                            </label>
                            <input
                              {...register('postalCode', {
                                onChange: () => {
                                  if (errors.postalCode) trigger('postalCode');
                                },
                              })}
                              type="text"
                              placeholder={
                                (selectedCountryCode || formData.country) === 'IN'
                                  ? formData.district
                                    ? `e.g. ${INDIA_POSTAL_DATA[formData.state]?.districts.find(d => d.name === formData.district)?.prefixes[0] || '482'}001`
                                    : 'e.g. 482001'
                                  : fieldLabels.postalPlaceholder.replace(/\s*\([^)]*\)/g, '')
                              }
                              className="w-full px-4 py-3 rounded-none border border-[#24262d] bg-[#141519] text-sm text-white focus:outline-none focus:border-white uppercase"
                            />
                            {errors.postalCode && <p className="text-xs text-rose-500 mt-1">{errors.postalCode.message}</p>}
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
                            <label className="block text-xs font-mono font-semibold text-white mb-1.5 uppercase">
                              {fieldLabels.addressLabel.replace(/\s*\([^)]*\)/g, '')}
                            </label>
                            <textarea
                              {...register('fullAddress')}
                              rows={2}
                              placeholder={fieldLabels.addressPlaceholder}
                              className="w-full px-4 py-3 rounded-none border border-[#24262d] bg-[#141519] text-sm text-white focus:outline-none focus:border-white resize-none"
                            />
                            {errors.fullAddress && <p className="text-xs text-rose-500 mt-1">{errors.fullAddress.message}</p>}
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
                            <label className="block text-xs font-mono font-semibold text-white uppercase mb-1.5">
                              {fieldLabels.phoneLabel.replace(/\s*\([^)]*\)/g, '')}
                            </label>
                            <div className="flex items-stretch">
                              {/* ISD Badge */}
                              <div className="flex items-center justify-center px-4 border border-r-0 border-[#24262d] bg-[#0e0f12] text-xs font-mono text-white font-bold select-none min-w-[70px]">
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
                                type="tel"
                                placeholder={fieldLabels.phonePlaceholder.replace(/\s*\([^)]*\)/g, '')}
                                className="flex-1 px-4 py-3 rounded-none border border-[#24262d] bg-[#141519] text-sm text-white focus:outline-none focus:border-white font-mono"
                              />
                            </div>
                            {errors.phone && <p className="text-xs text-rose-500 mt-1">{errors.phone.message}</p>}
                          </motion.div>
                        )}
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
                        <h2 className="text-2xl font-extrabold text-white tracking-tight">What do you want to build?</h2>
                        <p className="text-xs text-foreground/50 mt-1">Select one or more services you need for your project.</p>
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
                              className={`relative p-4 sm:px-5 sm:py-4 rounded-2xl border transition-all duration-200 cursor-pointer flex items-center justify-between group overflow-hidden ${isSelected
                                ? 'border-white bg-[#1a1b22] text-white shadow-[0_0_24px_rgba(255,255,255,0.06)]'
                                : 'border-[#24262d] bg-[#101114] text-foreground/75 hover:border-white/25 hover:bg-[#141519]'
                                }`}
                            >
                              {/* Specular highlight when selected */}
                              {isSelected && (
                                <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/40 to-transparent" />
                              )}

                              <div className="flex items-center gap-3.5">
                                <div
                                  className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-all duration-200 ${isSelected
                                    ? 'bg-white text-[#09090b] border-white shadow-[0_0_12px_rgba(255,255,255,0.2)]'
                                    : 'bg-white/[0.04] border-white/10 text-foreground/50 group-hover:text-white group-hover:border-white/20'
                                    }`}
                                >
                                  <Icon className="w-4 h-4" />
                                </div>
                                <span className="text-sm font-bold tracking-tight">{srv.id}</span>
                              </div>

                              <div className="shrink-0 flex items-center">
                                {isSelected ? (
                                  <div className="w-5 h-5 rounded-full bg-white flex items-center justify-center">
                                    <CheckCircle2 className="w-4 h-4 text-[#09090b]" />
                                  </div>
                                ) : (
                                  <div className="w-5 h-5 rounded-full border border-white/20 group-hover:border-white/40 transition-colors" />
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
                                onClick={() => {
                                  handleServiceToggle('Custom');
                                  if (isCustomSelected) {
                                    clearErrors('customScope');
                                  }
                                }}
                                className={`relative p-4 sm:px-5 sm:py-4 rounded-2xl border transition-all duration-200 cursor-pointer flex items-center justify-between group overflow-hidden ${isCustomSelected
                                  ? 'border-white bg-[#1a1b22] text-white shadow-[0_0_24px_rgba(255,255,255,0.06)]'
                                  : 'border-[#24262d] bg-[#101114] text-foreground/75 hover:border-white/25 hover:bg-[#141519]'
                                  }`}
                              >
                                {isCustomSelected && (
                                  <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/40 to-transparent" />
                                )}

                                <div className="flex items-center gap-3.5">
                                  <div
                                    className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-all duration-200 ${isCustomSelected
                                      ? 'bg-white text-[#09090b] border-white shadow-[0_0_12px_rgba(255,255,255,0.2)]'
                                      : 'bg-white/[0.04] border-white/10 text-foreground/50 group-hover:text-white group-hover:border-white/20'
                                      }`}
                                  >
                                    <PlusCircle className="w-4 h-4" />
                                  </div>
                                  <span className="text-sm font-bold tracking-tight">Custom</span>
                                </div>

                                <div className="shrink-0 flex items-center">
                                  {isCustomSelected ? (
                                    <div className="w-5 h-5 rounded-full bg-white flex items-center justify-center">
                                      <CheckCircle2 className="w-4 h-4 text-[#09090b]" />
                                    </div>
                                  ) : (
                                    <div className="w-5 h-5 rounded-full border border-white/20 group-hover:border-white/40 transition-colors" />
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
                                    className="p-5 rounded-2xl bg-[#141519] border border-white/20 space-y-2.5 overflow-hidden shadow-xl"
                                  >
                                    <div className="flex items-center justify-between">
                                      <label className="text-xs font-mono font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                                        <Edit3 className="w-3.5 h-3.5" /> What do you need?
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
                                      rows={3}
                                      placeholder="Describe your custom requirement or what you want us to build..."
                                      className="w-full px-4 py-3 rounded-none border border-[#24262d] bg-[#0c0d10] text-sm text-white focus:outline-none focus:border-white resize-none transition-colors"
                                    />
                                    {errors.customScope && (
                                      <p className="text-xs text-rose-500 font-semibold">{errors.customScope.message}</p>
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
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ ease: [0.16, 1, 0.3, 1] }}
                      className="space-y-7"
                    >


                      <div className="space-y-7">
                        {/* Budget Section */}
                        <div className="space-y-3">
                          <label className="block text-xs font-mono font-semibold text-white uppercase tracking-wider">
                            BUDGET
                          </label>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {budgetRanges.map((b) => {
                              const isSelected = formData.budgetRange === b.range && !isCustomBudget;
                              return (
                                <button
                                  type="button"
                                  key={b.range}
                                  onClick={() => {
                                    playSound('click');
                                    setIsCustomBudget(false);
                                    setValue('budgetRange', b.range, { shouldValidate: true });
                                  }}
                                  className={`relative p-4 sm:px-5 sm:py-4 rounded-2xl border transition-all duration-200 text-left group overflow-hidden ${isSelected
                                    ? 'border-white bg-[#1a1b22] text-white shadow-[0_0_24px_rgba(255,255,255,0.06)]'
                                    : 'border-[#24262d] bg-[#101114] text-foreground/75 hover:border-white/25 hover:bg-[#141519]'
                                    }`}
                                >
                                  {isSelected && (
                                    <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/40 to-transparent" />
                                  )}
                                  <span className="block text-sm font-bold text-white tracking-tight">{b.range}</span>
                                </button>
                              );
                            })}
                          </div>

                          {/* Custom Budget Slider Trigger */}
                          <button
                            type="button"
                            onClick={() => {
                              playSound('click');
                              const next = !isCustomBudget;
                              setIsCustomBudget(next);
                              if (next) {
                                setValue('budgetRange', `Custom: ${dynamicPricing.formatPrice(customBudgetValue)}`, { shouldValidate: true });
                              }
                            }}
                            className={`w-full p-3.5 sm:p-4 rounded-2xl border transition-all duration-200 text-left flex items-center justify-between group overflow-hidden ${isCustomBudget
                              ? 'border-white bg-[#1a1b22] text-white shadow-[0_0_24px_rgba(255,255,255,0.06)]'
                              : 'border-[#24262d] bg-[#101114] text-foreground/75 hover:border-white/25 hover:bg-[#141519]'
                              }`}
                          >
                            <div className="flex items-center gap-3.5">
                              <div className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-colors ${isCustomBudget ? 'bg-white text-[#09090b] border-white' : 'bg-white/[0.04] border-white/10 text-foreground/50 group-hover:text-white'
                                }`}>
                                <SlidersHorizontal className="w-4 h-4" />
                              </div>
                              <span className="text-sm font-bold block">Custom</span>
                            </div>

                            <div className="shrink-0 flex items-center">
                              {isCustomBudget ? (
                                <div className="w-5 h-5 rounded-full bg-white flex items-center justify-center">
                                  <CheckCircle2 className="w-4 h-4 text-[#09090b]" />
                                </div>
                              ) : (
                                <div className="w-5 h-5 rounded-full border border-white/20 group-hover:border-white/40 transition-colors" />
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
                                className="p-5 rounded-2xl bg-[#141519] border border-white/20 space-y-3.5 shadow-xl overflow-hidden"
                              >
                                <div className="flex items-center justify-between">
                                  <span className="text-xs font-mono text-[#a1a1aa] uppercase tracking-wider">Target Budget</span>
                                  <span className="text-base sm:text-lg font-black font-mono text-white">
                                    {dynamicPricing.formatPrice(customBudgetValue)}
                                  </span>
                                </div>
                                <input
                                  type="range"
                                  min={dynamicPricing.customMin}
                                  max={dynamicPricing.customMax}
                                  step={dynamicPricing.customStep}
                                  value={customBudgetValue}
                                  onChange={(e) => {
                                    const val = Number(e.target.value);
                                    setCustomBudgetValue(val);
                                    setValue('budgetRange', `Custom: ${dynamicPricing.formatPrice(val)}`, { shouldValidate: true });
                                  }}
                                  className="w-full accent-white cursor-pointer h-2 bg-[#24262d] rounded-lg"
                                />
                                <div className="flex justify-between text-[10px] font-mono text-[#71717a]">
                                  <span>{dynamicPricing.sliderLabels.min} (Min)</span>
                                  <span>{dynamicPricing.sliderLabels.mid}</span>
                                  <span>{dynamicPricing.sliderLabels.max}</span>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>

                          {errors.budgetRange && (
                            <p className="text-xs text-rose-500 mt-1">{errors.budgetRange.message}</p>
                          )}
                        </div>

                        {/* Timeline Section */}
                        <div className="space-y-3 pt-2">
                          <div className="flex items-center justify-between">
                            <label className="block text-xs font-mono font-semibold text-white uppercase tracking-wider">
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
                                  onClick={() => {
                                    playSound('click');
                                    setIsCustomTimeline(false);
                                    setValue('desiredTimeline', t.time, { shouldValidate: true });
                                  }}
                                  className={`relative p-4 sm:px-5 sm:py-4 rounded-2xl border transition-all duration-200 text-left group overflow-hidden ${isSelected
                                    ? 'border-white bg-[#1a1b22] text-white shadow-[0_0_24px_rgba(255,255,255,0.06)]'
                                    : 'border-[#24262d] bg-[#101114] text-foreground/75 hover:border-white/25 hover:bg-[#141519]'
                                    }`}
                                >
                                  {isSelected && (
                                    <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/40 to-transparent" />
                                  )}
                                  <span className="block text-sm font-bold text-white tracking-tight">{t.time}</span>

                                </button>
                              );
                            })}
                          </div>

                          {/* Custom Timeline Slider Trigger */}
                          <button
                            type="button"
                            onClick={() => {
                              playSound('click');
                              const next = !isCustomTimeline;
                              setIsCustomTimeline(next);
                              if (next) {
                                setValue('desiredTimeline', `Custom: ${formatTimelineWeeks(customTimelineWeeks)}`, { shouldValidate: true });
                              }
                            }}
                            className={`w-full p-3.5 sm:p-4 rounded-2xl border transition-all duration-200 text-left flex items-center justify-between group overflow-hidden ${isCustomTimeline
                              ? 'border-white bg-[#1a1b22] text-white shadow-[0_0_24px_rgba(255,255,255,0.06)]'
                              : 'border-[#24262d] bg-[#101114] text-foreground/75 hover:border-white/25 hover:bg-[#141519]'
                              }`}
                          >
                            <div className="flex items-center gap-3.5">
                              <div className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-colors ${isCustomTimeline ? 'bg-white text-[#09090b] border-white' : 'bg-white/[0.04] border-white/10 text-foreground/50 group-hover:text-white'
                                }`}>
                                <SlidersHorizontal className="w-4 h-4" />
                              </div>
                              <div>
                                <span className="text-sm font-bold block">Custom</span>

                              </div>
                            </div>

                          </button>

                          {/* Interactive Timeline Slider Drawer */}
                          <AnimatePresence>
                            {isCustomTimeline && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className="p-5 rounded-2xl bg-[#141519] border border-white/20 space-y-3.5 shadow-xl overflow-hidden"
                              >
                                <div className="flex items-center justify-between">
                                  <span className="text-xs font-mono text-[#a1a1aa] uppercase tracking-wider">Target Timeline</span>

                                </div>
                                <input
                                  type="range"
                                  min={1}
                                  max={24}
                                  step={1}
                                  value={customTimelineWeeks}
                                  onChange={(e) => {
                                    const val = Number(e.target.value);
                                    setCustomTimelineWeeks(val);
                                    setValue('desiredTimeline', `Custom: ${formatTimelineWeeks(val)}`, { shouldValidate: true });
                                  }}
                                  className="w-full accent-white cursor-pointer h-2 bg-[#24262d] rounded-lg"
                                />
                                <div className="flex justify-between text-[10px] font-mono text-[#71717a]">
                                  <span>1 Week (Urgent)</span>
                                  <span>12 Weeks (3 Mo)</span>
                                  <span>24 Weeks (6 Mo)</span>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>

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
                        <h2 className="text-2xl font-extrabold text-white tracking-tight">Project Details</h2>
                        <p className="text-xs text-foreground/50 mt-1">Share project objectives, features, and reference links.</p>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <label className="block text-xs font-mono font-semibold text-white mb-1.5 uppercase">
                            Title
                          </label>
                          <input
                            {...register('projectTitle')}
                            type="text"
                            placeholder="e.g. Amber Flow Website Redesign"
                            className="w-full px-4 py-3 rounded-none border border-[#24262d] bg-[#141519] text-sm text-white focus:outline-none focus:border-white"
                          />
                          {errors.projectTitle && (
                            <p className="text-xs text-rose-500 mt-1">{errors.projectTitle.message}</p>
                          )}
                        </div>

                        <div>
                          <label className="block text-xs font-mono font-semibold text-white mb-1.5 uppercase">
                            Description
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
                        <h2 className="text-2xl font-extrabold text-white tracking-tight">Review Your Details & Submit</h2>
                        <p className="text-xs text-foreground/50 mt-1">Please double check your details before sending them over to our founders.</p>
                      </div>

                      <div className="p-6 rounded-2xl bg-white/[0.03] border border-[#24262d] space-y-4 text-xs font-mono">
                        <div>
                          <span className="font-bold text-white uppercase block">Selected Capabilities:</span>
                          <p className="font-semibold text-white mt-0.5">{formData.services?.join(', ') || 'None selected'}</p>
                          {formData.customScope && (
                            <div className="mt-2.5 p-3 rounded-xl bg-white/[0.04] border border-[#24262d] text-white">
                              <span className="font-bold block text-[10px] uppercase text-[#a1a1aa] font-mono">Custom Requirement:</span>
                              <p className="mt-1 text-xs text-white/90 font-sans">{formData.customScope}</p>
                            </div>
                          )}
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

                        <div className="flex flex-col text-foreground/60 gap-1">
                          <span>Address: <strong className="text-white">{[formData.fullAddress, formData.district, formData.state, countriesData.find(c => c.code === formData.country)?.name, formData.postalCode].filter(Boolean).join(', ')}</strong></span>
                          <span>Phone: <strong className="text-white">{countriesData.find(c => c.code === formData.country)?.isdCode} {formData.phone}</strong></span>
                        </div>
                      </div>
                    </motion.div>
                  )}

                </AnimatePresence>

                {/* Error Banner */}
                {submitError && (
                  <div className="mt-4 p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-mono">
                    {submitError}
                  </div>
                )}

                {/* Wizard Nav Controls */}
                <div className="mt-8 pt-5 border-t border-[#24262d] flex items-center justify-between">
                  {currentStep > 1 ? (
                    <button
                      type="button"
                      onClick={prevStep}
                      disabled={isSubmitting}
                      className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-foreground/60 hover:text-white p-2 rounded-lg transition-colors disabled:opacity-50"
                    >
                      <ArrowLeft className="w-4 h-4" /> Back
                    </button>
                  ) : <div />}

                  {currentStep < 5 ? (
                    <Button type="button" onClick={nextStep} variant="primary" size="md">
                      Next Step <ArrowRight className="w-4 h-4 ml-1" />
                    </Button>
                  ) : (
                    <Button type="submit" variant="primary" size="md" disabled={isSubmitting}>
                      {isSubmitting ? (
                        <>
                          Submitting Brief... <Loader2 className="w-4 h-4 ml-1 animate-spin" />
                        </>
                      ) : (
                        <>
                          Submit Brief <Send className="w-4 h-4 ml-1" />
                        </>
                      )}
                    </Button>
                  )}
                </div>
              </form>
            )}
          </div>



        </div>

      </div>
    </div>
  );
}
