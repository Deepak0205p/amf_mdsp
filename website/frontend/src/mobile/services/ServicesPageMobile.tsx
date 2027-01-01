'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Mail } from 'lucide-react';
import { servicesData, ServiceCategory } from '@/data/services';
import { STUDIO_EMAIL } from '@/data/agency';
import { MobileFooter } from '@/mobile/layout/Footer';
import {
  MobilePreFooterCta,
  MobileReveal,
  MobileSectionMark,
} from './MobileMotion';

const FILTER_TABS: { id: ServiceCategory | 'ALL'; label: string }[] = [
  { id: 'ALL', label: 'All' },
  { id: 'BUILD', label: 'Engineering' },
  { id: 'AI', label: 'AI & Agents' },
  { id: 'CREATE', label: 'Design & Visual' },
];

const CATEGORY_LABEL: Record<ServiceCategory, string> = {
  BUILD: 'Engineering & Apps',
  AI: 'AI & Agents',
  CREATE: 'Design & Visual Systems',
};

const TICKER_ITEMS = [
  'Websites',
  'Mobile Apps',
  'AI Agents',
  'Automations',
  'UI/UX Design',
  'Branding',
  'Video',
  'Content',
  'Marketing',
  'SEO',
];

export function ServicesPageMobile() {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory | 'ALL'>('ALL');
  const prefersReduced = useReducedMotion();

  const filteredServices = useMemo(
    () =>
      activeCategory === 'ALL'
        ? servicesData
        : servicesData.filter((s) => s.category === activeCategory),
    [activeCategory],
  );

  return (
    <div className="min-h-screen bg-[#F8EEE8] text-[#171717] overflow-x-clip">
      {/* ============ HERO — editorial cover: mono eyebrow, oversized display, tight CTAs ============ */}
      <section
        className="relative px-4 sm:px-6 pb-8"
        style={{ paddingTop: 'calc(env(safe-area-inset-top, 0px) + 5rem)' }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[-30%] top-4 h-64 w-64 rounded-full opacity-30 blur-3xl"
          style={{
            background: 'radial-gradient(circle, rgba(255,84,0,0.24) 0%, transparent 70%)',
          }}
        />

        <div className="relative z-10">
          <div className="mb-4 flex items-center justify-between gap-3">
            <span className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-[#5C524B]">
              Amber Flow — Capabilities
            </span>
            <span className="font-mono text-[10px] font-medium tracking-[0.16em] text-[#C83E00] tabular-nums">
              AF—{new Date().getFullYear()}
            </span>
          </div>
          <div className="mb-5 h-px w-full bg-[#171717]/[0.14]" aria-hidden="true" />

          <h1 className="font-nichrome text-[clamp(2.7rem,12.5vw,4.25rem)] font-bold uppercase leading-[0.9] tracking-[-0.03em] text-[#171717] m-0 [text-wrap:balance]">
            <span className="text-[#C83E00]">Engineered</span> for ambitious businesses
          </h1>

          <p className="mt-4 max-w-[34ch] font-montreal text-[15px] sm:text-[16px] leading-relaxed text-[#333333] m-0">
            Custom websites, mobile apps, practical AI agents, and brand systems — clearly scoped,
            cleanly built, and 100% owned by you.
          </p>

          <div className="mt-6 flex flex-col sm:flex-row gap-2.5 sm:gap-3">
            <Link
              href="/start-project"
              className="af-shine inline-flex min-h-[54px] w-full sm:w-auto sm:min-w-[220px] items-center justify-between gap-4 rounded-full bg-[#171717] pl-6 pr-2 font-montreal text-[15px] font-semibold text-[#FFFFFF] shadow-[0_10px_24px_-10px_rgba(23,23,23,0.4)] active:scale-[0.97] active:brightness-95 transition-all duration-150 ease-out"
            >
              <span>Start a Project</span>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FF5400] text-[#171717]">
                <ArrowUpRight className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
              </span>
            </Link>

            <a
              href={`mailto:${STUDIO_EMAIL}`}
              className="inline-flex min-h-[54px] w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-[#171717]/[0.16] px-5 font-montreal text-[13px] font-medium text-[#171717] active:scale-[0.97] active:bg-[#F0E3DA] transition-all duration-150 ease-out"
            >
              <Mail className="h-4 w-4 text-[#C83E00]" aria-hidden="true" />
              <span>{STUDIO_EMAIL}</span>
            </a>
          </div>
        </div>
      </section>

      {/* ============ SLOW CAPABILITY TICKER ============ */}
      <div
        aria-hidden="true"
        className="w-full overflow-hidden border-y border-[#171717]/[0.10] bg-[#F0E3DA]/60 py-2.5"
      >
        <div
          className={`flex w-max items-center gap-7 px-4 ${prefersReduced ? '' : 'af-mobile-ticker'}`}
        >
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex shrink-0 items-center gap-2.5 font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-[#5C524B] whitespace-nowrap"
            >
              <span className="h-1 w-1 rounded-full bg-[#FF5400]" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* ============ STICKY FILTER PILLS ============ */}
      <div
        className="sticky z-30 border-b border-[#171717]/[0.10] bg-[#F8EEE8]/95 backdrop-blur-md"
        style={{ top: 'calc(3.5rem + env(safe-area-inset-top, 0px))' }}
      >
        <div
          role="tablist"
          aria-label="Filter services by discipline"
          className="flex items-center gap-2 overflow-x-auto px-4 sm:px-6 py-2.5 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {FILTER_TABS.map((tab) => {
            const active = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(tab.id)}
                className={`relative snap-start shrink-0 min-h-[44px] rounded-full px-5 font-mono text-[11px] font-medium uppercase tracking-[0.1em] whitespace-nowrap transition-colors duration-150 active:scale-[0.97] ${
                  active ? 'text-[#FFFFFF]' : 'text-[#171717]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="mobile-services-filter-indicator"
                    transition={
                      prefersReduced
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 420, damping: 32 }
                    }
                    className="absolute inset-0 rounded-full bg-[#171717] shadow-[0_6px_16px_-6px_rgba(23,23,23,0.45)]"
                  />
                )}
                {!active && (
                  <span className="absolute inset-0 rounded-full border border-[#171717]/[0.14] bg-[#FFFFFF]" />
                )}
                <span className="relative z-10 px-1">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ============ CAPABILITY INDEX — editorial table-of-contents rows ============ */}
      <section aria-label="All services" className="px-4 sm:px-6 pt-7 pb-2">
        <MobileSectionMark
          index="01"
          label="Capability Index"
          meta={`${String(filteredServices.length).padStart(2, '0')}/${String(servicesData.length).padStart(2, '0')}`}
        />

        <ol className="flex flex-col list-none m-0 p-0 border-t border-[#171717]/[0.10]">
          {filteredServices.map((service, idx) => (
            <li key={service.slug} className="border-b border-[#171717]/[0.10]">
              <MobileReveal delay={Math.min(idx * 0.04, 0.24)}>
                <Link
                  href={`/services/${service.slug}`}
                  className="group flex items-start gap-4 py-5 pl-1 pr-0 active:bg-[#F0E3DA]/50 rounded-lg transition-colors duration-150"
                >
                  {/* Row number — mono, orange */}
                  <span className="mt-1.5 w-8 shrink-0 font-mono text-[11px] font-medium tracking-[0.08em] text-[#C83E00] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>

                  <div className="min-w-0 flex-1">
                    <h2 className="font-nichrome text-[clamp(1.45rem,6vw,1.85rem)] font-bold uppercase leading-[1.0] tracking-[-0.015em] text-[#171717] m-0">
                      {service.title}
                    </h2>
                    <p className="mt-1.5 font-montreal text-[13px] leading-snug text-[#5C524B] line-clamp-2 m-0">
                      {service.tagline}
                    </p>
                    <span className="mt-2 inline-block font-mono text-[9.5px] font-medium uppercase tracking-[0.18em] text-[#5C524B]/80">
                      {CATEGORY_LABEL[service.category]}
                    </span>
                  </div>

                  {/* Arrow affordance */}
                  <span className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#171717]/[0.14] bg-[#FFFFFF] text-[#171717] transition-transform duration-150 group-active:translate-x-0.5 group-active:bg-[#171717] group-active:text-[#FFFFFF]">
                    <ArrowUpRight className="h-4 w-4 stroke-[2.2]" aria-hidden="true" />
                  </span>
                </Link>
              </MobileReveal>
            </li>
          ))}
        </ol>
      </section>

      {/* ============ CTA & FOOTER ============ */}
      <MobilePreFooterCta />
      <MobileFooter />

      <style>{`
        .af-mobile-ticker {
          animation: af-mobile-ticker-scroll 42s linear infinite;
        }
        @keyframes af-mobile-ticker-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
