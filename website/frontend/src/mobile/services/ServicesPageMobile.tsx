'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Bot,
  ChevronRight,
  Film,
  Globe,
  Layers,
  Megaphone,
  Palette,
  PenLine,
  Search,
  Smartphone,
  Workflow,
  Mail,
} from 'lucide-react';
import { servicesData, ServiceCategory } from '@/data/services';
import { STUDIO_EMAIL } from '@/data/agency';
import { MobileFooter } from '@/mobile/layout/Footer';
import { MobilePreFooterCta, MobileReveal } from './MobileMotion';

const FILTER_TABS: { id: ServiceCategory | 'ALL'; label: string }[] = [
  { id: 'ALL', label: 'All Capabilities' },
  { id: 'BUILD', label: 'Engineering & Apps' },
  { id: 'AI', label: 'AI & Agents' },
  { id: 'CREATE', label: 'Design & Visuals' },
];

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

function getServiceIcon(slug: string) {
  switch (slug) {
    case 'website-development':
      return Globe;
    case 'mobile-app-development':
      return Smartphone;
    case 'ai-agents':
      return Bot;
    case 'ai-automation':
      return Workflow;
    case 'video-production':
      return Film;
    case 'content-creation':
      return PenLine;
    case 'ui-ux-design':
      return Layers;
    case 'branding':
      return Palette;
    case 'digital-marketing':
      return Megaphone;
    case 'seo':
      return Search;
    default:
      return Globe;
  }
}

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
      {/* ============ HERO: clean vertical mobile stack with lightweight static glow ============ */}
      <section
        className="relative px-4 sm:px-6 pb-6 sm:pb-8"
        style={{ paddingTop: 'calc(env(safe-area-inset-top, 0px) + 5rem)' }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[-20%] top-10 h-64 w-64 rounded-full opacity-45 blur-3xl"
          style={{
            background: 'radial-gradient(circle, rgba(255,84,0,0.28) 0%, transparent 70%)',
          }}
        />

        <div className="relative z-10">
          <span className="inline-flex items-center gap-2 font-nichrome text-xs font-bold uppercase tracking-[0.16em] text-[#C83E00] mb-3">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF5400]" aria-hidden="true" />
            10 Core Capabilities
          </span>

          <h1 className="font-nichrome text-[clamp(2.35rem,10.5vw,3.5rem)] font-bold uppercase leading-[0.95] tracking-[-0.025em] text-[#171717] m-0 [text-wrap:balance]">
            <span className="text-[#C83E00]">Engineered</span> for ambitious businesses
          </h1>

          <p className="mt-3.5 font-montreal text-[15px] sm:text-[16px] leading-relaxed text-[#333333] max-w-xl m-0">
            Custom websites, mobile apps, practical AI agents, and brand systems — clearly scoped, cleanly built, and 100% owned by you.
          </p>

          <div className="mt-6 flex flex-col sm:flex-row gap-2.5 sm:gap-3">
            <Link
              href="/start-project"
              className="af-shine inline-flex min-h-[54px] w-full sm:w-auto sm:min-w-[210px] items-center justify-between gap-4 rounded-full bg-[#171717] pl-6 pr-2 font-montreal text-[15px] font-semibold text-[#FFFFFF] shadow-[0_10px_24px_-10px_rgba(23,23,23,0.4)] active:scale-[0.97] active:brightness-95 transition-all duration-150 ease-out"
            >
              <span>Start a Project</span>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FF5400] text-[#171717]">
                <ArrowUpRight className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
              </span>
            </Link>

            <a
              href={`mailto:${STUDIO_EMAIL}`}
              className="inline-flex min-h-[48px] sm:min-h-[54px] w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-[#171717]/20 bg-[#FFFFFF]/80 px-5 font-montreal text-sm font-medium text-[#171717] active:scale-[0.97] active:brightness-95 transition-all duration-150 ease-out"
            >
              <Mail className="h-4 w-4 text-[#C83E00]" aria-hidden="true" />
              <span>{STUDIO_EMAIL}</span>
            </a>
          </div>
        </div>
      </section>

      {/* ============ SINGLE-LINE SLOW CAPABILITY TICKER ============ */}
      <div
        aria-hidden="true"
        className="w-full overflow-hidden border-y border-[#171717]/[0.10] bg-[#F0E3DA]/70 py-2.5"
      >
        <div
          className={`flex w-max items-center gap-6 px-4 ${
            prefersReduced ? '' : 'af-mobile-ticker'
          }`}
        >
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex shrink-0 items-center gap-2 font-nichrome text-xs font-bold uppercase tracking-[0.14em] text-[#5C524B] whitespace-nowrap"
            >
              <span className="h-1 w-1 rounded-full bg-[#FF5400]" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* ============ STICKY HORIZONTAL SNAP-SCROLLING FILTER PILLS ============ */}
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
                className={`relative snap-start shrink-0 min-h-[44px] rounded-full px-4 font-montreal text-[13px] font-semibold whitespace-nowrap transition-colors duration-150 active:scale-[0.97] ${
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
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ============ 10 TAPPABLE SERVICE CARDS ============ */}
      <section aria-label="All services" className="px-4 sm:px-6 pt-5 sm:pt-6 pb-4">
        <div className="mb-3 flex items-center justify-between">
          <span className="font-montreal text-xs font-semibold uppercase tracking-[0.12em] text-[#5C524B]">
            Showing {filteredServices.length} {filteredServices.length === 1 ? 'service' : 'services'}
          </span>
        </div>

        <div className="flex flex-col sm:grid sm:grid-cols-2 gap-3 sm:gap-3.5">
          {filteredServices.map((service, idx) => {
            const Icon = getServiceIcon(service.slug);
            return (
              <MobileReveal key={service.slug} delay={Math.min(idx * 0.05, 0.25)}>
                <Link
                  href={`/services/${service.slug}`}
                  className="af-card-elevate group flex min-h-[96px] sm:h-full w-full items-center gap-3.5 rounded-2xl border border-[#171717]/[0.10] bg-[#FFFFFF] p-4 shadow-[0_8px_20px_-14px_rgba(23,23,23,0.18)] active:scale-[0.97] active:brightness-95 transition-all duration-150 ease-out"
                >
                  {/* Icon badge */}
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#171717] text-[#FF5400]">
                    <Icon className="h-5 w-5 stroke-[2]" aria-hidden="true" />
                  </span>

                  {/* Title + one-line pitch */}
                  <div className="min-w-0 flex-1">
                    <span className="block font-nichrome text-[11px] font-bold uppercase tracking-[0.14em] text-[#C83E00] mb-0.5">
                      {service.category}
                    </span>
                    <h2 className="font-nichrome text-[1.25rem] font-bold uppercase leading-[1.06] tracking-[-0.01em] text-[#171717] m-0">
                      {service.title}
                    </h2>
                    <p className="mt-1 font-montreal text-[13px] leading-snug text-[#5C524B] line-clamp-2 m-0">
                      {service.tagline}
                    </p>
                  </div>

                  {/* Chevron affordance */}
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F0E3DA] text-[#171717] transition-transform duration-150 group-active:translate-x-0.5">
                    <ChevronRight className="h-5 w-5 stroke-[2.2]" aria-hidden="true" />
                  </span>
                </Link>
              </MobileReveal>
            );
          })}
        </div>
      </section>

      {/* ============ MID-PAGE / PRE-FOOTER CTA CARD ============ */}
      <MobilePreFooterCta />

      {/* ============ COLLAPSIBLE MOBILE FOOTER ============ */}
      <MobileFooter />

      <style>{`
        .af-mobile-ticker {
          animation: af-mobile-ticker-scroll 34s linear infinite;
        }
        .af-mobile-ticker:active {
          animation-play-state: paused;
        }
        @keyframes af-mobile-ticker-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @media (prefers-reduced-motion: reduce) {
          .af-mobile-ticker {
            animation: none !important;
          }
        }
      `}</style>
    </div>
  );
}
