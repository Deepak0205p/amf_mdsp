'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { submitLeadToSheet } from '@/lib/submitLead';
import styles from './contact.module.css';

const FIELD_BASE =
  'w-full rounded-full border border-studio-charcoal/20 bg-studio-cream px-5 py-3.5 text-sm text-studio-charcoal placeholder:text-studio-charcoal/35 transition-colors duration-200 focus:border-studio-orange focus:outline-none focus:ring-2 focus:ring-studio-orange/25';

const LABEL_CLS =
  'mb-2 block text-[10px] font-mono font-semibold uppercase tracking-[0.2em] text-studio-charcoal/60';

/**
 * Contact form — identical fields, state and submit logic as before
 * (name / email / phone / message -> /api/submit-lead via submitLead),
 * restyled with rounded pill fields, tiny uppercase labels and a black
 * pill submit button carrying an orange circular arrow.
 *
 * Motion (reference values):
 *   • focus — the label lifts (y 0 → -3, duration 0.35, ease power2.out)
 *     and an orange ring draws across the field (scaleX 0 → 1, opacity 0 → 1,
 *     duration 0.5, ease power2.out).
 *   • submit button — the reference `.cta-btn`: the orange fill wipes across
 *     (scale 10, duration 0.55, ease power2.out), the arrow loops (-25° over
 *     0.22s / back to 0° over 0.4s with back.out(2.5), repeat forever with a
 *     0.2s delay), the button follows the pointer by 35% of the delta and the
 *     label + arrow by 15% (duration 0.3, ease power2.out), and everything
 *     springs home on leave (duration 0.8, ease elastic.out(1.1, 0.4)).
 */
export function ContactForm() {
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

  const formRef = useRef<HTMLFormElement>(null);
  const submitRef = useRef<HTMLButtonElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const arrowRef = useRef<HTMLSpanElement>(null);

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

  /* --- Field focus treatment ------------------------------------------- */
  useEffect(() => {
    const form = formRef.current;
    if (!form) return undefined;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    const ctx = gsap.context(() => {
      const labels = new Map<string, HTMLElement>();
      form.querySelectorAll<HTMLLabelElement>('label[for]').forEach((label) => {
        labels.set(label.htmlFor, label);
      });

      const handleFocusIn = (event: FocusEvent) => {
        const field = event.target as HTMLElement;
        if (!field || !field.id) return;

        const label = labels.get(field.id);
        if (label) {
          gsap.to(label, {
            y: -3,
            color: '#ff5400',
            duration: 0.35,
            ease: 'power2.out',
            overwrite: 'auto',
          });
        }

        const rule = field.parentElement?.querySelector<HTMLElement>('[data-field-rule]');
        if (rule) {
          gsap.to(rule, {
            opacity: 1,
            scaleX: 1,
            duration: 0.5,
            ease: 'power2.out',
            overwrite: 'auto',
          });
        }
      };

      const handleFocusOut = (event: FocusEvent) => {
        const field = event.target as HTMLElement;
        if (!field || !field.id) return;

        const label = labels.get(field.id);
        if (label) {
          gsap.to(label, {
            y: 0,
            color: 'rgba(51, 51, 51, 0.6)',
            duration: 0.3,
            ease: 'power2.out',
            overwrite: 'auto',
          });
        }

        const rule = field.parentElement?.querySelector<HTMLElement>('[data-field-rule]');
        if (rule) {
          gsap.to(rule, {
            opacity: 0,
            scaleX: 0,
            duration: 0.3,
            ease: 'power2.in',
            overwrite: 'auto',
          });
        }
      };

      form.addEventListener('focusin', handleFocusIn);
      form.addEventListener('focusout', handleFocusOut);

      return () => {
        form.removeEventListener('focusin', handleFocusIn);
        form.removeEventListener('focusout', handleFocusOut);
      };
    }, form);

    return () => ctx.revert();
  }, []);

  /* --- Magnetic submit button (reference `.cta-btn`) --------------------- */
  useEffect(() => {
    const btn = submitRef.current;
    if (!btn) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (prefersReducedMotion || !finePointer) return undefined;

    const fill = fillRef.current;
    const label = labelRef.current;
    const arrow = arrowRef.current;
    const inner = [label, arrow].filter((el): el is HTMLElement => el !== null);

    let arrowLoop: gsap.core.Timeline | null = null;

    if (fill) gsap.set(fill, { transformOrigin: 'center center' });
    // Own the transform so the global `.two26-btn-talk:hover` scale never
    // fights the magnetic follow.
    gsap.set(btn, { x: 0, y: 0, scale: 1 });

    const handleEnter = () => {
      // A) orange fill wipe
      if (fill) {
        gsap.to(fill, {
          scale: 10,
          duration: 0.55,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      }

      // B) looping arrow bounce
      if (arrow) {
        gsap.set(arrow, { transformOrigin: 'center center' });
        if (arrowLoop) arrowLoop.kill();

        arrowLoop = gsap.timeline({ repeat: -1, repeatDelay: 0.2 });
        arrowLoop
          .to(arrow, {
            rotation: -25,
            duration: 0.22,
            ease: 'power2.out',
          })
          .to(arrow, {
            rotation: 0,
            duration: 0.4,
            ease: 'back.out(2.5)',
          });
      }
    };

    const handleMove = (event: MouseEvent) => {
      // C) magnetic follow, measured from the button's TRUE centre
      const rect = btn.getBoundingClientRect();
      const currentX = Number(gsap.getProperty(btn, 'x')) || 0;
      const currentY = Number(gsap.getProperty(btn, 'y')) || 0;

      const originCenterX = rect.left - currentX + rect.width / 2;
      const originCenterY = rect.top - currentY + rect.height / 2;

      const deltaX = event.clientX - originCenterX;
      const deltaY = event.clientY - originCenterY;

      gsap.to(btn, {
        x: deltaX * 0.35,
        y: deltaY * 0.35,
        duration: 0.3,
        ease: 'power2.out',
        overwrite: 'auto',
      });

      if (inner.length) {
        gsap.to(inner, {
          x: deltaX * 0.15,
          y: deltaY * 0.15,
          duration: 0.3,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      }
    };

    const handleLeave = () => {
      if (arrowLoop) {
        arrowLoop.kill();
        arrowLoop = null;
      }

      if (arrow) {
        gsap.to(arrow, {
          rotation: 0,
          duration: 0.35,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      }

      gsap.to(btn, {
        x: 0,
        y: 0,
        duration: 0.8,
        ease: 'elastic.out(1.1, 0.4)',
        overwrite: 'auto',
      });

      if (inner.length) {
        gsap.to(inner, {
          x: 0,
          y: 0,
          duration: 0.8,
          ease: 'elastic.out(1.1, 0.4)',
          overwrite: 'auto',
        });
      }

      if (fill) {
        gsap.to(fill, {
          scale: 1,
          duration: 0.45,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      }
    };

    btn.addEventListener('mouseenter', handleEnter);
    btn.addEventListener('mousemove', handleMove);
    btn.addEventListener('mouseleave', handleLeave);

    return () => {
      btn.removeEventListener('mouseenter', handleEnter);
      btn.removeEventListener('mousemove', handleMove);
      btn.removeEventListener('mouseleave', handleLeave);
      if (arrowLoop) arrowLoop.kill();
      const targets = [btn, fill, label, arrow].filter((el): el is HTMLElement => el !== null);
      gsap.killTweensOf(targets);
    };
  }, []);

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col items-start rounded-3xl border border-studio-charcoal/15 bg-studio-pill p-8 sm:p-12"
      >
        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-studio-orange text-white">
          <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
        </div>
        <h2 className="display-hero mb-3 text-[clamp(2rem,5vw,3.5rem)] text-studio-orange">
          MESSAGE SENT!
        </h2>
        <p className="mb-8 max-w-md text-sm leading-relaxed text-studio-charcoal/75">
          Thank you for reaching out, {formData.name}. We will get back to you within 24 hours.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="two26-btn-talk group"
        >
          <span>Send another message</span>
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-studio-orange text-white transition-transform duration-300 group-hover:rotate-45">
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </button>
      </motion.div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate={false}
      className="rounded-3xl border border-studio-charcoal/15 bg-studio-pill p-6 sm:p-10"
      aria-label="Contact form"
    >
      <AnimatePresence>
        {errorMsg && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            role="alert"
            className="mb-6 overflow-hidden"
          >
            <div className="rounded-2xl border border-studio-orange/30 bg-studio-pink px-4 py-3 text-xs font-medium text-studio-charcoal">
              {errorMsg}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className={`${LABEL_CLS} ${styles.fieldLabel}`}>
            Name *
          </label>
          <div className={styles.fieldRoot}>
            <input
              id="contact-name"
              type="text"
              required
              autoComplete="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className={FIELD_BASE}
              placeholder="Your name"
            />
            <span className={styles.fieldRule} data-field-rule aria-hidden="true" />
          </div>
        </div>
        <div>
          <label htmlFor="contact-email" className={`${LABEL_CLS} ${styles.fieldLabel}`}>
            Email *
          </label>
          <div className={styles.fieldRoot}>
            <input
              id="contact-email"
              type="email"
              required
              autoComplete="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className={FIELD_BASE}
              placeholder="you@company.com"
            />
            <span className={styles.fieldRule} data-field-rule aria-hidden="true" />
          </div>
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="contact-phone" className={`${LABEL_CLS} ${styles.fieldLabel}`}>
          Phone / WhatsApp
        </label>
        <div className={styles.fieldRoot}>
          <input
            id="contact-phone"
            type="tel"
            autoComplete="tel"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className={FIELD_BASE}
            placeholder="+91 98765 43210"
          />
          <span className={styles.fieldRule} data-field-rule aria-hidden="true" />
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="contact-message" className={`${LABEL_CLS} ${styles.fieldLabel}`}>
          Message *
        </label>
        <div className={styles.fieldRoot}>
          <textarea
            id="contact-message"
            rows={4}
            required
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className={`${FIELD_BASE} resize-none rounded-3xl`}
            placeholder="Tell us about your requirements..."
          />
          <span
            className={`${styles.fieldRule} ${styles.fieldRuleArea}`}
            data-field-rule
            aria-hidden="true"
          />
        </div>
      </div>

      <button
        ref={submitRef}
        type="submit"
        disabled={isSubmitting}
        className="two26-btn-talk group relative mt-7 w-full justify-between overflow-hidden !py-2 disabled:opacity-50"
      >
        {/* A) orange fill — behind the label + arrow, clipped by the pill */}
        <span ref={fillRef} className={styles.ctaFill} aria-hidden="true" />
        <span ref={labelRef} className={styles.ctaLabel}>
          {isSubmitting ? 'Sending...' : 'Send message'}
        </span>
        <span ref={arrowRef} className={styles.ctaArrow} aria-hidden="true">
          <ArrowUpRight className="h-5 w-5" />
        </span>
      </button>

      <p className={`${styles.formHint} mt-4 text-center text-[11px] text-studio-charcoal/50`}>
        We reply within 24 hours, Monday to Friday.
      </p>
    </form>
  );
}
