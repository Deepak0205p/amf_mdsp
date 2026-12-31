'use client';

import React, { useCallback } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { STUDIO_EMAIL } from '@/data/agency';

interface ContactHubHeroProps {
  formId?: string;
}

const HUB_CENTER = { x: 300, y: 230 };

// 4 radial card anchor points in viewBox 0 0 600 460
const CONNECTORS = [
  'M 300 230 Q 210 190 120 112', // Email (top-left)
  'M 300 230 Q 390 190 480 112', // Project brief (top-right)
  'M 300 230 Q 210 270 120 348', // Send a message (bottom-left)
  'M 300 230 Q 390 270 480 348', // Client portal (bottom-right)
];

function EmailMockup() {
  return (
    <svg viewBox="0 0 140 74" className="w-full h-auto block" fill="none" aria-hidden="true">
      <rect x="0" y="0" width="140" height="74" rx="8" fill="#F8EEE8" />
      <rect x="12" y="12" width="116" height="50" rx="7" fill="#FFFFFF" stroke="#E6D5C8" strokeWidth="1.5" />
      <path d="M16 18 L70 46 L124 18" stroke="#C84000" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="24" y="49" width="44" height="5" rx="2.5" fill="#1B1A19" fillOpacity="0.18" />
      <circle cx="112" cy="49" r="5" fill="#C84000" />
    </svg>
  );
}

function BriefMockup() {
  return (
    <svg viewBox="0 0 140 74" className="w-full h-auto block" fill="none" aria-hidden="true">
      <rect x="0" y="0" width="140" height="74" rx="8" fill="#F8EEE8" />
      <rect x="12" y="10" width="116" height="54" rx="7" fill="#FFFFFF" stroke="#E6D5C8" strokeWidth="1.5" />
      <rect x="22" y="20" width="10" height="10" rx="3" fill="#C84000" />
      <path d="M24.5 25 L26.5 27 L29.8 23" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="38" y="22.5" width="56" height="5" rx="2.5" fill="#1B1A19" />
      <rect x="22" y="36" width="10" height="10" rx="3" fill="#1B1A19" />
      <path d="M24.5 41 L26.5 43 L29.8 39" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="38" y="38.5" width="72" height="5" rx="2.5" fill="#E6D5C8" />
      <rect x="22" y="52" width="42" height="5" rx="2.5" fill="#E6D5C8" />
      <rect x="86" y="49" width="30" height="9" rx="4.5" fill="#C84000" />
    </svg>
  );
}

function MessageMockup() {
  return (
    <svg viewBox="0 0 140 74" className="w-full h-auto block" fill="none" aria-hidden="true">
      <rect x="0" y="0" width="140" height="74" rx="8" fill="#F8EEE8" />
      {/* Incoming dark bubble */}
      <rect x="12" y="13" width="78" height="22" rx="10" fill="#1B1A19" />
      <rect x="22" y="21.5" width="48" height="5" rx="2.5" fill="#FFFFFF" fillOpacity="0.88" />
      {/* Outgoing orange bubble */}
      <rect x="44" y="41" width="84" height="21" rx="10" fill="#C84000" />
      <rect x="55" y="49" width="50" height="5" rx="2.5" fill="#FFFFFF" />
      <circle cx="115" cy="51.5" r="3.5" fill="#FFFFFF" fillOpacity="0.9" />
    </svg>
  );
}

function PortalMockup() {
  return (
    <svg viewBox="0 0 140 74" className="w-full h-auto block" fill="none" aria-hidden="true">
      <rect x="0" y="0" width="140" height="74" rx="8" fill="#1B1A19" />
      {/* Top chrome bar */}
      <circle cx="14" cy="13" r="2.5" fill="#C84000" />
      <circle cx="22" cy="13" r="2.5" fill="#E6D5C8" />
      <circle cx="30" cy="13" r="2.5" fill="#FFFFFF" fillOpacity="0.7" />
      <rect x="42" y="10" width="84" height="6" rx="3" fill="#FFFFFF" fillOpacity="0.14" />
      {/* Left sidebar */}
      <rect x="12" y="26" width="26" height="36" rx="5" fill="#FFFFFF" fillOpacity="0.1" />
      <rect x="17" y="32" width="16" height="4" rx="2" fill="#C84000" />
      <rect x="17" y="41" width="12" height="3.5" rx="1.75" fill="#FFFFFF" fillOpacity="0.45" />
      <rect x="17" y="49" width="14" height="3.5" rx="1.75" fill="#FFFFFF" fillOpacity="0.3" />
      {/* Main panel */}
      <rect x="44" y="26" width="84" height="36" rx="5" fill="#FFFFFF" />
      <rect x="52" y="33" width="38" height="5" rx="2.5" fill="#1B1A19" />
      <rect x="52" y="43" width="66" height="4" rx="2" fill="#E6D5C8" />
      <rect x="52" y="51" width="26" height="6" rx="3" fill="#C84000" />
      <rect x="84" y="51" width="32" height="6" rx="3" fill="#F0E3DA" />
    </svg>
  );
}

interface HubCardItem {
  id: string;
  label: string;
  sublabel: string;
  href: string;
  isScroll?: boolean;
  positionClass: string;
  floatDelay: string;
  Mockup: React.ComponentType;
}

const HUB_CARDS: HubCardItem[] = [
  {
    id: 'email',
    label: 'Email',
    sublabel: STUDIO_EMAIL,
    href: `mailto:${STUDIO_EMAIL}`,
    positionClass: 'top-3 left-0',
    floatDelay: '0s',
    Mockup: EmailMockup,
  },
  {
    id: 'brief',
    label: 'Project brief',
    sublabel: 'Start a project',
    href: '/start-project/',
    positionClass: 'top-3 right-0',
    floatDelay: '-1.5s',
    Mockup: BriefMockup,
  },
  {
    id: 'message',
    label: 'Send a message',
    sublabel: 'Jump to form',
    href: '#contact-form',
    isScroll: true,
    positionClass: 'bottom-3 left-0',
    floatDelay: '-3s',
    Mockup: MessageMockup,
  },
  {
    id: 'portal',
    label: 'Client portal',
    sublabel: 'Sign in',
    href: '/login/',
    positionClass: 'bottom-3 right-0',
    floatDelay: '-4.5s',
    Mockup: PortalMockup,
  },
];

export function ContactHubHero({ formId = 'contact-form' }: ContactHubHeroProps) {
  const scrollToForm = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => {
      const el = document.getElementById(formId);
      if (el) {
        e.preventDefault();
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
        const nameInput = el.querySelector<HTMLInputElement>('input');
        if (nameInput) {
          window.setTimeout(() => nameInput.focus({ preventScroll: true }), prefersReduced ? 0 : 450);
        }
      }
    },
    [formId]
  );

  return (
    <section
      aria-labelledby="contact-hero-heading"
      className="af-contact-hero w-full max-w-[1400px] mx-auto px-5 sm:px-10 pt-24 sm:pt-28 pb-10 sm:pb-14"
    >
      <div className="grid grid-cols-1 xl:grid-cols-[50%_1fr] items-center gap-10 xl:gap-8">
        {/* Left Column: Eyebrow, H1, one line, CTA button, email link */}
        <div className="min-w-0">
          <span
            className="inline-flex items-center rounded-full bg-[#F0E3DA] border border-[#171717]/10 px-3.5 py-1.5 font-montreal text-xs font-semibold uppercase tracking-[0.14em] mb-5"
            style={{ color: '#C83E00' }}
          >
            Get in touch
          </span>

          <h1
            id="contact-hero-heading"
            className="font-nichrome font-bold uppercase tracking-[-0.02em] leading-[0.98] text-[clamp(2.65rem,9vw,4.9rem)] xl:text-[clamp(3.3rem,4.6vw,4.85rem)] xl:scale-y-[1.12] xl:origin-top-left m-0"
          >
            <span className="block" style={{ color: '#C83E00' }}>
              Let&rsquo;s talk
            </span>
            <span className="block" style={{ color: '#171717' }}>
              business
            </span>
          </h1>

          <p
            className="mt-5 xl:mt-7 max-w-lg font-montreal text-[15px] sm:text-[17px] leading-relaxed m-0"
            style={{ color: '#333333' }}
          >
            Tell us what you are building and we will reply within 24 business hours.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={scrollToForm}
              className="group inline-flex h-[52px] items-center gap-3 rounded-full bg-[#171717] pl-6 pr-2 font-montreal text-[15px] font-semibold text-[#FFFFFF] transition-colors duration-200 hover:bg-[#C83E00] cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C83E00] focus-visible:outline-offset-4"
            >
              <span>Send a message</span>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FF5400] text-[#171717] transition-transform duration-200 group-hover:rotate-45">
                <ArrowUpRight className="h-4 w-4 stroke-[2.4]" aria-hidden="true" />
              </span>
            </button>

            <a
              href={`mailto:${STUDIO_EMAIL}`}
              className="inline-flex h-[52px] items-center justify-center rounded-full border-2 border-[#8A827D] bg-transparent px-6 font-montreal text-[15px] font-medium text-[#171717] transition-colors duration-200 hover:border-[#171717] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C83E00] focus-visible:outline-offset-4"
              style={{ color: '#171717' }}
            >
              {STUDIO_EMAIL}
            </a>
          </div>
        </div>

        {/* Right Column — Desktop/Tablet: Hub-and-spoke diagram matching /services/ */}
        <div
          className="hidden md:block relative w-full max-w-[600px] h-[460px] mx-auto xl:ml-auto xl:mr-0 select-none"
          aria-label="Quick contact channels connected to Amber Flow"
        >
          {/* Rings, dotted orbit, curved beige lines + moving orange dash */}
          <svg
            viewBox="0 0 600 460"
            className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
            fill="none"
            aria-hidden="true"
          >
            {/* Outer beige orbit ring */}
            <g className="ch-spin ch-rev">
              <circle cx={HUB_CENTER.x} cy={HUB_CENTER.y} r="176" stroke="#E6D5C8" strokeWidth="2" />
              <circle cx={HUB_CENTER.x} cy={HUB_CENTER.y + 176} r="6.5" fill="#1B1A19" />
              <circle cx={HUB_CENTER.x - 176} cy={HUB_CENTER.y} r="6.5" fill="#C84000" />
            </g>

            {/* Inner dotted orange orbit */}
            <g className="ch-spin">
              <circle
                cx={HUB_CENTER.x}
                cy={HUB_CENTER.y}
                r="108"
                stroke="#C84000"
                strokeWidth="2"
                strokeDasharray="4 11"
              />
              <circle cx={HUB_CENTER.x + 108} cy={HUB_CENTER.y} r="7" fill="#C84000" />
            </g>

            {/* Curved connectors + animated moving orange dash */}
            {CONNECTORS.map((d, idx) => (
              <g key={idx}>
                <path
                  d={d}
                  stroke="#E6D5C8"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <path
                  d={d}
                  pathLength={100}
                  stroke="#C84000"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeDasharray="8 92"
                  className="ch-pulse"
                  style={{ animationDelay: `${-idx * 0.65}s` }}
                />
              </g>
            ))}

            {/* Soft pulsing ripples around center hub */}
            <circle cx={HUB_CENTER.x} cy={HUB_CENTER.y} r="54" fill="#C84000" className="ch-ripple" />
            <circle
              cx={HUB_CENTER.x}
              cy={HUB_CENTER.y}
              r="54"
              fill="#C84000"
              className="ch-ripple"
              style={{ animationDelay: '-1.5s' }}
            />
          </svg>

          {/* Center orange "A" hub */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
          >
            <div className="ch-beat flex h-24 w-24 items-center justify-center rounded-full bg-[#C84000] shadow-[0_14px_32px_-8px_rgba(200,64,0,0.45)]">
              <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none">
                <path
                  d="M16 49 L32 14 L48 49 M22.5 36.5 H41.5"
                  stroke="#FFFFFF"
                  strokeWidth="6.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          {/* 4 clickable floating cards */}
          {HUB_CARDS.map((card) => {
            const Mockup = card.Mockup;
            const inner = (
              <>
                <div className="overflow-hidden rounded-xl">
                  <Mockup />
                </div>
                <div className="mt-2.5 flex items-center justify-between gap-2 px-1">
                  <div className="min-w-0">
                    <span
                      className="block font-nichrome text-[15px] font-bold uppercase tracking-[0.01em] leading-tight truncate"
                      style={{ color: '#171717' }}
                    >
                      {card.label}
                    </span>
                    <span
                      className="block font-montreal text-[11px] leading-tight truncate mt-0.5"
                      style={{ color: '#4A423C' }}
                    >
                      {card.sublabel}
                    </span>
                  </div>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F0E3DA] text-[#C83E00] transition-colors duration-200 group-hover:bg-[#C83E00] group-hover:text-[#FFFFFF]">
                    <ArrowUpRight className="h-3.5 w-3.5 stroke-[2.4]" aria-hidden="true" />
                  </span>
                </div>
              </>
            );

            const cls = `group block w-[198px] rounded-2xl border border-[#171717]/[0.12] bg-[#FFFFFF] p-2.5 transition-shadow duration-200 shadow-[inset_0_2px_8px_rgba(23,23,23,0.04),0_14px_30px_-10px_rgba(23,23,23,0.14),0_4px_10px_-2px_rgba(23,23,23,0.06)] hover:shadow-[0_20px_38px_-12px_rgba(200,64,0,0.22)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C83E00] focus-visible:outline-offset-4`;

            return (
              <div
                key={card.id}
                className={`absolute z-20 ${card.positionClass}`}
              >
                <div className="ch-float" style={{ animationDelay: card.floatDelay }}>
                  {card.isScroll ? (
                    <a href={card.href} onClick={scrollToForm} className={cls}>
                      {inner}
                    </a>
                  ) : card.href.startsWith('mailto:') ? (
                    <a href={card.href} className={cls}>
                      {inner}
                    </a>
                  ) : (
                    <Link href={card.href} className={cls}>
                      {inner}
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile (< md): 2x2 grid of clickable cards */}
        <div className="md:hidden grid grid-cols-2 gap-3 w-full">
          {HUB_CARDS.map((card) => {
            const Mockup = card.Mockup;
            const cls =
              'group flex flex-col justify-between rounded-2xl border border-[#171717]/[0.12] bg-[#FFFFFF] p-2.5 shadow-[0_10px_22px_-12px_rgba(23,23,23,0.14)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C83E00] focus-visible:outline-offset-2';
            const inner = (
              <>
                <div className="overflow-hidden rounded-lg">
                  <Mockup />
                </div>
                <div className="mt-2 flex items-center justify-between gap-1.5 px-0.5">
                  <span
                    className="font-nichrome text-[13px] font-bold uppercase tracking-[0.01em] leading-tight truncate"
                    style={{ color: '#171717' }}
                  >
                    {card.label}
                  </span>
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F0E3DA] text-[#C83E00]">
                    <ArrowUpRight className="h-3 w-3 stroke-[2.4]" aria-hidden="true" />
                  </span>
                </div>
              </>
            );

            return card.isScroll ? (
              <a key={card.id} href={card.href} onClick={scrollToForm} className={cls}>
                {inner}
              </a>
            ) : card.href.startsWith('mailto:') ? (
              <a key={card.id} href={card.href} className={cls}>
                {inner}
              </a>
            ) : (
              <Link key={card.id} href={card.href} className={cls}>
                {inner}
              </Link>
            );
          })}
        </div>
      </div>

      <style>{`
        .af-contact-hero .ch-spin {
          transform-origin: 300px 230px;
          animation: ch-spin 28s linear infinite;
        }
        .af-contact-hero .ch-rev {
          animation-duration: 42s;
          animation-direction: reverse;
        }
        .af-contact-hero .ch-pulse {
          animation: ch-pulse 2.6s linear infinite;
        }
        .af-contact-hero .ch-beat {
          animation: ch-beat 2.6s ease-in-out infinite;
        }
        .af-contact-hero .ch-ripple {
          transform-origin: 300px 230px;
          animation: ch-ripple 3s ease-out infinite;
        }
        .af-contact-hero .ch-float {
          animation: ch-float 6s ease-in-out infinite;
        }
        @keyframes ch-spin {
          to { transform: rotate(360deg); }
        }
        @keyframes ch-pulse {
          from { stroke-dashoffset: 100; }
          to { stroke-dashoffset: 0; }
        }
        @keyframes ch-beat {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.06); }
        }
        @keyframes ch-ripple {
          0% { opacity: 0.28; transform: scale(1); }
          100% { opacity: 0; transform: scale(1.9); }
        }
        @keyframes ch-float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-9px); }
        }
        @media (prefers-reduced-motion: reduce) {
          .af-contact-hero .ch-spin,
          .af-contact-hero .ch-pulse,
          .af-contact-hero .ch-beat,
          .af-contact-hero .ch-ripple,
          .af-contact-hero .ch-float {
            animation: none !important;
          }
          .af-contact-hero * {
            transition: none !important;
          }
        }
      `}</style>
    </section>
  );
}
