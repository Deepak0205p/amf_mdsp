'use client';

import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { submitLeadToSheet } from '@/lib/submitLead';

const FIELD_BASE =
  'min-h-[48px] w-full rounded-2xl border border-studio-charcoal/20 bg-studio-cream px-4 py-3 text-base text-studio-charcoal placeholder:text-studio-charcoal/40 focus:border-studio-orange focus:outline-none focus:ring-2 focus:ring-studio-orange/25';

const LABEL_CLS =
  'mb-1.5 block text-xs font-mono font-semibold uppercase tracking-[0.18em] text-studio-charcoal/70';

export function ContactFormMobile() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Website Development',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg('');

    try {
      const res = await submitLeadToSheet({
        sheetName: 'project',
        fullName: formData.name,
        email: formData.email,
        phone: formData.phone,
        service: formData.subject,
        message: formData.message,
        source: 'Contact Page',
      });

      if (!res.success) {
        throw new Error('Failed to submit message');
      }

      setSubmitted(true);
    } catch (err: any) {
      setErrorMsg(err.message || 'Something went wrong. Please email us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-start rounded-3xl border border-studio-charcoal/15 bg-studio-pill p-6">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-studio-orange text-white">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h2 className="display-hero mb-2 text-3xl text-studio-orange">
          MESSAGE SENT!
        </h2>
        <p className="mb-6 text-sm leading-relaxed text-studio-charcoal/80">
          Thank you for reaching out, {formData.name}. We will get back to you within 24 hours.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="two26-btn-talk min-h-[48px] w-full justify-between"
        >
          <span>Send another message</span>
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-studio-orange text-white">
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate={false}
      className="flex flex-col gap-4 rounded-3xl border border-studio-charcoal/15 bg-studio-pill p-5"
      aria-label="Contact form"
    >
      {errorMsg && (
        <div
          role="alert"
          className="rounded-2xl border border-studio-orange/30 bg-studio-pink px-4 py-3 text-xs font-medium text-studio-charcoal"
        >
          {errorMsg}
        </div>
      )}

      <div>
        <label htmlFor="contact-name-mobile" className={LABEL_CLS}>
          Name *
        </label>
        <input
          id="contact-name-mobile"
          type="text"
          required
          autoComplete="name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className={FIELD_BASE}
          placeholder="Your name"
        />
      </div>

      <div>
        <label htmlFor="contact-email-mobile" className={LABEL_CLS}>
          Email *
        </label>
        <input
          id="contact-email-mobile"
          type="email"
          required
          autoComplete="email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className={FIELD_BASE}
          placeholder="you@company.com"
        />
      </div>

      <div>
        <label htmlFor="contact-phone-mobile" className={LABEL_CLS}>
          Phone / WhatsApp
        </label>
        <input
          id="contact-phone-mobile"
          type="tel"
          autoComplete="tel"
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          className={FIELD_BASE}
          placeholder="+91 98765 43210"
        />
      </div>

      <div>
        <label htmlFor="contact-message-mobile" className={LABEL_CLS}>
          Message *
        </label>
        <textarea
          id="contact-message-mobile"
          rows={4}
          required
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          className={`${FIELD_BASE} resize-none`}
          placeholder="Tell us about your requirements..."
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="two26-btn-talk mt-2 min-h-[52px] w-full justify-between disabled:opacity-50"
      >
        <span>{isSubmitting ? 'Sending...' : 'Send message'}</span>
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-studio-orange text-white">
          <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
        </span>
      </button>

      <p className="text-center text-xs text-studio-charcoal/55">
        We reply within 24 hours, Monday to Friday.
      </p>
    </form>
  );
}
