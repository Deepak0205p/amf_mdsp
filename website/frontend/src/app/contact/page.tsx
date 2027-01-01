import React from 'react';
import type { Metadata } from 'next';
import { Send, Clock, MessagesSquare } from 'lucide-react';
import { ContactHubHero } from '@/components/contact/ContactHubHero';
import { ContactFormSection } from '@/components/contact/ContactFormSection';
import { MagneticCta } from '@/components/ui/MagneticCta';
import { Footer } from '@/components/layout/Footer';
import { ContactView } from '@/components/contact/ContactView';
import { STUDIO_EMAIL } from '@/data/agency';

export const metadata: Metadata = {
  title: 'Contact — Amber Flow',
  description:
    'Start a project with Amber Flow Studio. Tell us what you are building and we will reply within 24 business hours.',
  alternates: { canonical: '/contact' },
  openGraph: {
    title: 'Contact — Amber Flow',
    description:
      'Start a project with Amber Flow Studio. Reply within 24 business hours.',
    url: 'https://amberflow.space/contact',
    type: 'website',
  },
};

const NEXT_STEPS = [
  {
    id: 'send',
    Icon: Send,
    title: 'You send a message',
    description: 'Share what you want to build, your goals, or any questions you have.',
  },
  {
    id: 'reply',
    Icon: Clock,
    title: 'We reply within 24 business hours',
    description: 'You hear back directly from our team with clear next steps.',
  },
  {
    id: 'discuss',
    Icon: MessagesSquare,
    title: 'We discuss your project',
    description: 'We align on scope, direction, and how we can work together.',
  },
];

export default function ContactPage() {
  return (
    <ContactView>
    <div className="min-h-screen bg-[#F8EEE8] text-[#171717] overflow-x-hidden">
      {/* Section 1: Hero with Hub Diagram & 4 Clickable Channel Cards */}
      <ContactHubHero formId="contact-form" />

      {/* Section 2: Form (60%) & Single Studio Details Card (40%) */}
      <ContactFormSection />

      {/* Section 3: What Happens Next — smooth zig-zag roadmap, no serial numbers */}
      <section
        aria-labelledby="what-happens-next-heading"
        className="w-full max-w-[1400px] 2xl:max-w-[1560px] mx-auto px-5 sm:px-10 py-10 sm:py-16 2xl:py-20"
      >
        <div className="mb-10">
          <h2
            id="what-happens-next-heading"
            className="font-nichrome font-bold uppercase tracking-[-0.02em] leading-[0.98] text-[clamp(2rem,4vw,3.2rem)] 2xl:text-[3.6rem] m-0"
            style={{ color: '#171717' }}
          >
            What happens <span style={{ color: '#C83E00' }}>next</span>
          </h2>
        </div>

        <div className="relative">
          {/* Desktop smooth curving zig-zag connector behind the 3 staggered cards */}
          <svg
            viewBox="0 0 1200 260"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none hidden md:block absolute inset-0 h-full w-full"
            fill="none"
          >
            <path
              d="M 190 78 C 360 78, 410 182, 600 182 C 790 182, 840 78, 1010 78"
              stroke="#C83E00"
              strokeOpacity="0.45"
              strokeWidth="2.5"
              strokeDasharray="8 8"
              strokeLinecap="round"
            />
          </svg>

          {/* Mobile vertical dashed connector */}
          <div
            aria-hidden="true"
            className="pointer-events-none md:hidden absolute left-7 top-8 bottom-8 border-l-2 border-dashed border-[#C83E00]/45"
          />

          <ol className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 list-none m-0 p-0">
            {NEXT_STEPS.map((step, idx) => {
              const Icon = step.Icon;
              const isMiddle = idx === 1;
              return (
                <li
                  key={step.id}
                  className={`flex md:block items-start gap-4 ${isMiddle ? 'md:mt-16 lg:mt-20' : 'md:mt-0'}`}
                >
                  <div className="af-card-elevate w-full rounded-2xl border border-[#171717]/[0.12] bg-[#FFFFFF] p-6 sm:p-7 shadow-[inset_0_2px_8px_rgba(23,23,23,0.04),0_14px_28px_-12px_rgba(23,23,23,0.12)]">
                    <span
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-xl mb-4 ${
                        isMiddle
                          ? 'bg-[#C83E00] text-[#FFFFFF]'
                          : 'bg-[#F0E3DA] text-[#C83E00]'
                      }`}
                    >
                      <Icon className="h-5 w-5 stroke-[2.2]" aria-hidden="true" />
                    </span>
                    <h3
                      className="font-nichrome text-lg sm:text-xl font-bold uppercase tracking-[-0.01em] leading-tight m-0 mb-2"
                      style={{ color: '#171717' }}
                    >
                      {step.title}
                    </h3>
                    <p
                      className="font-montreal text-sm leading-relaxed m-0"
                      style={{ color: '#333333' }}
                    >
                      {step.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Section 4: Closing CTA matching /services/ */}
      <section
        aria-labelledby="contact-cta-heading"
        className="w-full min-h-[480px] px-6 py-20 bg-[#F7EEE8] text-[#333230] flex flex-col items-center justify-center text-center overflow-x-hidden"
      >
        <h2
          id="contact-cta-heading"
          className="font-nichrome font-bold uppercase text-[#333230] text-[clamp(34px,6vw,72px)] leading-[1.02] tracking-[-0.03em] max-w-[1152px] mb-10 m-0"
          style={{ fontFamily: 'var(--font-nichrome), "Inter Tight", sans-serif' }}
        >
          Have a project in mind?
          <span className="block" style={{ color: '#B83B00' }}>
            Let&rsquo;s talk.
          </span>
        </h2>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <MagneticCta
            href="/start-project"
            label="Start a project"
            className="text-[1.125rem] h-16 px-2 pl-7"
          />

          <a
            href={`mailto:${STUDIO_EMAIL}`}
            className="inline-flex h-16 items-center justify-center rounded-full border-2 border-[#8A827D] bg-transparent px-8 font-montreal text-[17px] font-normal text-[#333230] transition-colors duration-200 hover:border-[#333230] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[#333230] focus-visible:outline-offset-4"
            style={{ color: '#333230' }}
          >
            {STUDIO_EMAIL}
          </a>
        </div>
      </section>

      <Footer />
    </div>
    </ContactView>
  );
}
