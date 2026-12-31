'use client';

import React, { useState } from 'react';
import { ArrowUpRight, Check, CheckCircle2, Clock, Copy, Mail, MapPin, MessageSquare } from 'lucide-react';
import { servicesData } from '@/data/services';
import { STUDIO_EMAIL } from '@/data/agency';
import { submitLeadToSheet } from '@/lib/submitLead';

interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

const INPUT_BASE =
  'w-full rounded-xl border border-[#171717]/20 bg-[#F8EEE8]/70 px-4 py-3 font-montreal text-[15px] text-[#171717] placeholder:text-[#5C524B]/70 transition-colors duration-150 focus:border-[#C83E00] focus:bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#C83E00]/20';

const LABEL_BASE =
  'mb-1.5 block font-montreal text-[13px] font-semibold tracking-[0.02em] text-[#171717]';

export function ContactFormSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedService, setSelectedService] = useState<string>('');
  const [message, setMessage] = useState('');

  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};
    if (!name.trim()) next.name = 'Please enter your name.';
    if (!email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!message.trim()) {
      next.message = 'Please tell us a little about your project.';
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      const firstId = validationErrors.name
        ? 'contact-name'
        : validationErrors.email
          ? 'contact-email'
          : 'contact-message';
      document.getElementById(firstId)?.focus();
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await submitLeadToSheet({
        sheetName: 'project',
        fullName: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        service: selectedService || 'General Inquiry',
        message: message.trim(),
        source: 'Contact Page',
      });

      if (!res.success) {
        throw new Error('Could not send your message right now. Please try again or email us directly.');
      }

      setSubmitted(true);
    } catch (err: unknown) {
      const msg =
        err instanceof Error && err.message
          ? err.message
          : 'Something went wrong. Please email us directly at hello@amberflow.space.';
      setSubmitError(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      const temp = document.createElement('textarea');
      temp.value = STUDIO_EMAIL;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setSubmitError('');
    setErrors({});
    setName('');
    setEmail('');
    setPhone('');
    setSelectedService('');
    setMessage('');
  };

  return (
    <section
      id="contact-form"
      aria-labelledby="contact-form-heading"
      className="w-full max-w-[1400px] mx-auto px-5 sm:px-10 py-10 sm:py-14 scroll-mt-24"
    >
      <div className="mb-8">
        <h2
          id="contact-form-heading"
          className="font-nichrome font-bold uppercase tracking-[-0.02em] leading-[0.98] text-[clamp(2rem,4.2vw,3.4rem)] m-0"
          style={{ color: '#171717' }}
        >
          Send a <span style={{ color: '#C83E00' }}>message</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[60%_1fr] gap-6 lg:gap-8 items-start">
        {/* Left 60%: Form Card */}
        <div>
          {submitted ? (
            <div
              role="status"
              aria-live="polite"
              className="rounded-2xl border border-[#171717]/[0.12] bg-[#FFFFFF] p-7 sm:p-10 shadow-[inset_0_2px_10px_rgba(23,23,23,0.04),0_14px_30px_-10px_rgba(23,23,23,0.12)]"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#C83E00] text-[#FFFFFF]">
                <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3
                className="font-nichrome text-2xl sm:text-3xl font-bold uppercase tracking-[-0.015em] m-0 mb-2"
                style={{ color: '#171717' }}
              >
                Message received
              </h3>
              <p
                className="font-montreal text-[15px] leading-relaxed m-0 mb-6 max-w-md"
                style={{ color: '#333333' }}
              >
                Thank you for reaching out, {name}. We will reply within 24 business hours.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex h-12 items-center gap-2.5 rounded-full bg-[#171717] px-6 font-montreal text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#C83E00] cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C83E00] focus-visible:outline-offset-4"
              >
                <span>Send another message</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              aria-label="Contact form"
              className="rounded-2xl border border-[#171717]/[0.12] bg-[#FFFFFF] p-6 sm:p-8 shadow-[inset_0_2px_10px_rgba(23,23,23,0.04),0_14px_30px_-10px_rgba(23,23,23,0.12)]"
            >
              {submitError && (
                <div
                  role="alert"
                  className="mb-5 rounded-xl border border-[#C83E00]/40 bg-[#F8EEE8] px-4 py-3 font-montreal text-sm font-medium"
                  style={{ color: '#7A2400' }}
                >
                  {submitError}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                <div>
                  <label htmlFor="contact-name" className={LABEL_BASE} style={{ color: '#171717' }}>
                    Name <span style={{ color: '#C83E00' }}>*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    className={`${INPUT_BASE} ${errors.name ? 'border-[#C83E00]' : ''}`}
                    placeholder="Your full name"
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="mt-1.5 font-montreal text-xs font-medium m-0"
                      style={{ color: '#C83E00' }}
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className={LABEL_BASE} style={{ color: '#171717' }}>
                    Email <span style={{ color: '#C83E00' }}>*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    className={`${INPUT_BASE} ${errors.email ? 'border-[#C83E00]' : ''}`}
                    placeholder="you@company.com"
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="mt-1.5 font-montreal text-xs font-medium m-0"
                      style={{ color: '#C83E00' }}
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-4 sm:mt-5">
                <label htmlFor="contact-phone" className={LABEL_BASE} style={{ color: '#171717' }}>
                  Phone / WhatsApp{' '}
                  <span className="font-normal" style={{ color: '#5C524B' }}>
                    (optional)
                  </span>
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className={INPUT_BASE}
                  placeholder="+91 98765 43210"
                />
              </div>

              {/* Optional Service Chips (all 10 services) */}
              <fieldset className="mt-5 border-0 p-0 m-0">
                <legend className={`${LABEL_BASE} mb-2.5`} style={{ color: '#171717' }}>
                  Service{' '}
                  <span className="font-normal" style={{ color: '#5C524B' }}>
                    (optional)
                  </span>
                </legend>
                <div className="flex flex-wrap gap-2">
                  {servicesData.map((svc) => {
                    const active = selectedService === svc.title;
                    return (
                      <button
                        key={svc.slug}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSelectedService(active ? '' : svc.title)}
                        className={`rounded-full border px-3.5 py-1.5 font-montreal text-xs font-medium transition-colors duration-150 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C83E00] focus-visible:outline-offset-2 ${
                          active
                            ? 'border-[#171717] bg-[#171717] text-[#FFFFFF]'
                            : 'border-[#171717]/15 bg-[#F8EEE8] text-[#171717] hover:border-[#171717]/40'
                        }`}
                      >
                        {svc.title}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <div className="mt-5">
                <label htmlFor="contact-message" className={LABEL_BASE} style={{ color: '#171717' }}>
                  Message <span style={{ color: '#C83E00' }}>*</span>
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  className={`${INPUT_BASE} resize-y min-h-[120px] ${errors.message ? 'border-[#C83E00]' : ''}`}
                  placeholder="Tell us about your project, goals, or questions..."
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    role="alert"
                    className="mt-1.5 font-montreal text-xs font-medium m-0"
                    style={{ color: '#C83E00' }}
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="group mt-6 inline-flex h-[54px] w-full items-center justify-between rounded-full bg-[#171717] pl-6 pr-2 font-montreal text-[15px] font-semibold text-[#FFFFFF] transition-colors duration-200 hover:bg-[#C83E00] disabled:opacity-60 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C83E00] focus-visible:outline-offset-4"
              >
                <span>{isSubmitting ? 'Sending...' : 'Send message'}</span>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FF5400] text-[#171717]">
                  <ArrowUpRight className="h-4 w-4 stroke-[2.4]" aria-hidden="true" />
                </span>
              </button>
            </form>
          )}
        </div>

        {/* Right 40%: Single Consolidated Contact Details Card */}
        <aside
          aria-label="Direct contact details"
          className="rounded-2xl border border-[#171717]/[0.12] bg-[#FFFFFF] p-6 sm:p-8 shadow-[inset_0_2px_10px_rgba(23,23,23,0.04),0_14px_30px_-10px_rgba(23,23,23,0.12)]"
        >
          <h3
            className="font-nichrome text-xl sm:text-2xl font-bold uppercase tracking-[-0.01em] m-0 mb-6"
            style={{ color: '#171717' }}
          >
            Studio details
          </h3>

          <ul className="space-y-5 list-none m-0 p-0">
            {/* Email + Copy button */}
            <li className="flex items-start gap-3.5 pb-5 border-b border-[#171717]/10">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F0E3DA] text-[#C83E00]">
                <Mail className="h-4 w-4 stroke-[2.2]" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <span
                  className="block font-montreal text-xs font-semibold uppercase tracking-[0.12em] mb-1"
                  style={{ color: '#5C524B' }}
                >
                  Email
                </span>
                <a
                  href={`mailto:${STUDIO_EMAIL}`}
                  className="block font-montreal text-[15px] font-semibold break-all hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C83E00] focus-visible:outline-offset-2 rounded"
                  style={{ color: '#171717' }}
                >
                  {STUDIO_EMAIL}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-live="polite"
                  className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-[#171717]/20 bg-[#F8EEE8] px-3.5 py-1.5 font-montreal text-xs font-semibold text-[#171717] transition-colors hover:border-[#171717] hover:bg-[#FFFFFF] cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C83E00] focus-visible:outline-offset-2"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#1F8A4C]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#C83E00]" aria-hidden="true" />
                      <span>Copy email</span>
                    </>
                  )}
                </button>
              </div>
            </li>

            {/* Working Hours */}
            <li className="flex items-start gap-3.5 pb-5 border-b border-[#171717]/10">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F0E3DA] text-[#C83E00]">
                <Clock className="h-4 w-4 stroke-[2.2]" aria-hidden="true" />
              </span>
              <div>
                <span
                  className="block font-montreal text-xs font-semibold uppercase tracking-[0.12em] mb-1"
                  style={{ color: '#5C524B' }}
                >
                  Hours
                </span>
                <p
                  className="font-montreal text-[15px] font-semibold m-0"
                  style={{ color: '#171717' }}
                >
                  Mon–Fri 10:00–18:00 IST
                </p>
              </div>
            </li>

            {/* Response time */}
            <li className="flex items-start gap-3.5 pb-5 border-b border-[#171717]/10">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F0E3DA] text-[#C83E00]">
                <MessageSquare className="h-4 w-4 stroke-[2.2]" aria-hidden="true" />
              </span>
              <div>
                <span
                  className="block font-montreal text-xs font-semibold uppercase tracking-[0.12em] mb-1"
                  style={{ color: '#5C524B' }}
                >
                  Response time
                </span>
                <p
                  className="font-montreal text-[15px] font-semibold m-0"
                  style={{ color: '#171717' }}
                >
                  Reply within 24 business hours
                </p>
              </div>
            </li>

            {/* Location */}
            <li className="flex items-start gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F0E3DA] text-[#C83E00]">
                <MapPin className="h-4 w-4 stroke-[2.2]" aria-hidden="true" />
              </span>
              <div>
                <span
                  className="block font-montreal text-xs font-semibold uppercase tracking-[0.12em] mb-1"
                  style={{ color: '#5C524B' }}
                >
                  Location
                </span>
                <p
                  className="font-montreal text-[15px] font-semibold m-0"
                  style={{ color: '#171717' }}
                >
                  Jabalpur &amp; Mumbai
                </p>
              </div>
            </li>
          </ul>
        </aside>
      </div>
    </section>
  );
}
