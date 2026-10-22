'use client';

import React from 'react';
import { MotionConfig } from 'framer-motion';
import { Footer } from '@/components/layout/Footer';
import { ContactHero } from '@/components/contact/ContactHero';
import { ContactRow } from '@/components/contact/ContactRow';
import { ContactEmailLink } from '@/components/contact/ContactEmailLink';
import { SocialLinks } from '@/components/contact/SocialLinks';
import { StudioMeta } from '@/components/contact/StudioMeta';
import { ContactForm } from '@/components/contact/ContactForm';
import { DecorGraphic } from '@/components/contact/DecorGraphic';
import { agencyData } from '@/data/agency';

export default function ContactPage() {
  const metaBlocks = [
    {
      label: 'Location',
      value: agencyData.location,
      note: agencyData.name,
    },
    {
      label: 'Office Hours',
      value: 'Monday–Friday 10:00 – 18:00 IST',
    },
    {
      label: 'Availability',
      value: 'Within 24 business hours',
      note: 'Response time',
    },
  ];

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-studio-cream text-studio-charcoal">
        <div className="relative overflow-hidden pb-24 pt-32 sm:pb-32 sm:pt-40">
          <div className="relative z-10 mx-auto max-w-[1400px] px-6 sm:px-10">

            {/* A. Hero — eyebrow + giant multi-line display headline + subline */}
            <ContactHero
              eyebrow="Get in Touch"
              lines={[
                { text: "LET'S", tone: 'orange' },
                { text: 'TALK', tone: 'orange', offset: 'left' },
                { text: 'BUSINESS', tone: 'charcoal', offset: 'right' },
              ]}
              subline="or drop us a line!"
              wipe
            />

            {/* B. Contact rows — labeled row system (thin rule, label left, large link right) */}
            <section aria-label="Contact details" className="mt-14 sm:mt-20">
              <ContactRow
                label="Direct Studio Email"
                value={agencyData.email}
                href={`mailto:${agencyData.email}`}
                delay={0.35}
              />
              <ContactRow
                label="New Project Brief"
                value="Start your project"
                href="/start-project"
                delay={0.42}
              />
              {/* C. Social / elsewhere links row with arrow icons */}
              <SocialLinks
                label="Elsewhere"
                delay={0.5}
                links={[
                  { label: 'Email Us', href: `mailto:${agencyData.email}` },
                  { label: 'Client Portal', href: 'https://portal.amberflow.space', external: true },
                ]}
              />
            </section>

            {/* D. Studio meta — location / availability / hours blocks */}
            <StudioMeta blocks={metaBlocks} />

            {/* E. Form — same fields & logic, restyled */}
            <section className="mt-16 sm:mt-24" aria-label="Send us a message">
              <div className="mb-8">
                <span className="two26-pill-tag mb-4 inline-block">Send a message</span>
                <h2 className="display-hero text-[clamp(2rem,5vw,3.75rem)] leading-[0.9] text-studio-charcoal">
                  DROP US A <span className="text-studio-orange">LINE</span>
                </h2>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
                <div className="lg:col-span-7">
                  <ContactForm />
                </div>
                <div className="lg:col-span-5 space-y-6">
                  <p className="text-base sm:text-lg leading-relaxed text-studio-charcoal/80">
                    Have a question, need architectural advice, or want to explore working
                    together? Drop us a line above or reach out via email.
                  </p>
                  <div className="rounded-3xl border border-studio-charcoal/15 bg-studio-pink p-6 sm:p-8">
                    <p className="mb-3 text-[10px] font-mono uppercase tracking-[0.2em] text-studio-charcoal/60">
                      Prefer email?
                    </p>
                    <ContactEmailLink
                      href={`mailto:${agencyData.email}`}
                      delay={0.5}
                      className="text-lg font-semibold text-studio-charcoal underline decoration-studio-orange decoration-2 underline-offset-4 transition-colors hover:text-studio-orange sm:text-xl"
                    >
                      {agencyData.email}
                    </ContactEmailLink>
                  </div>
                </div>
              </div>
            </section>

          </div>

          {/* F. Decorative graphic anchored toward the bottom, like the reference overlay */}
          <DecorGraphic />
        </div>

        <Footer />
      </div>
    </MotionConfig>
  );
}
