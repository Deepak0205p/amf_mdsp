'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Inbox,
  Mail,
} from 'lucide-react';
import { servicesData } from '@/data/services';
import type { ServiceDetail } from '@/data/services';
import type { RoadmapPhase } from '@/data/phaseRoadmaps';
import { STUDIO_EMAIL } from '@/data/agency';
import { getTechMeta } from '@/desktop/services/TechStackShowcase';
import { MobileFooter } from '@/mobile/layout/Footer';
import {
  MOBILE_SPRING_EASE,
  MobilePreFooterCta,
  MobileSectionMark,
} from './MobileMotion';

interface ServiceDetailPageMobileProps {
  service: ServiceDetail;
  prevService: Pick<ServiceDetail, 'slug' | 'title'>;
  nextService: Pick<ServiceDetail, 'slug' | 'title'>;
  phaseData: RoadmapPhase[] | null;
}

const DEFAULT_MILESTONES: Record<string, string[]> = {
  'website-development': ['Goals', 'Pages', 'Scope', 'Plan', 'Sketch', 'Layout', 'Style', 'Approve', 'Build', 'Launch'],
  'mobile-app-development': ['Users', 'Features', 'Scope', 'Plan', 'Design', 'Prototype', 'Build', 'Test', 'Launch'],
  'ai-agents': ['Discover', 'Knowledge', 'Train', 'Ask', 'Answer', 'Handoff', 'Score', 'Test', 'Launch'],
  'ai-automation': ['Audit', 'Trigger', 'Rules', 'Branch', 'Approve', 'Map', 'Automate', 'Run'],
  'video-production': ['Goal', 'Audience', 'Message', 'Brief', 'Script', 'Produce', 'Edit', 'Deliver'],
  'content-creation': ['Research', 'Topics', 'Tone', 'Dates', 'Approve', 'Plan', 'Create', 'Publish'],
  'ui-ux-design': ['Research', 'Wireframe', 'Grid', 'Type', 'Screens', 'Test', 'Specs', 'Handover'],
  branding: ['Discover', 'Mood', 'Ideas', 'Logo', 'Pick', 'Explore', 'Design', 'Deliver'],
  'digital-marketing': ['Offer', 'Audience', 'Budget', 'Audit', 'Setup', 'Launch', 'Track', 'Improve'],
  seo: ['Audit', 'Crawl', 'Repair', 'Verify', 'Titles', 'Pages', 'Links', 'Content', 'Grow'],
};

export function ServiceDetailPageMobile({
  service,
  prevService,
  nextService,
  phaseData,
}: ServiceDetailPageMobileProps) {
  const [currentIdx, setCurrentIdx] = useState(0); // scroll-synced phase
  const [openIdx, setOpenIdx] = useState<number | null>(0); // accordion state
  const [showStickyCta, setShowStickyCta] = useState(false);
  const heroRef = useRef<HTMLElement | null>(null);
  const phaseRefs = useRef<(HTMLLIElement | null)[]>([]);
  const prefersReduced = useReducedMotion();

  const serviceNumber = useMemo(() => {
    const idx = servicesData.findIndex((s) => s.slug === service.slug);
    return idx >= 0 ? idx + 1 : 1;
  }, [service.slug]);

  // Normalize phases from phaseData or fallback to processSteps
  const phases = useMemo(() => {
    if (phaseData && phaseData.length > 0) return phaseData;
    return service.processSteps.map((step, idx) => ({
      badge: `Phase ${idx + 1}`,
      number: step.step || String(idx + 1).padStart(2, '0'),
      title: step.title,
      summary: step.description,
      processes: [
        {
          title: step.title,
          description: step.description,
          points: [],
          icon: 'compass' as const,
        },
      ],
      youGet: 'Reviewed & approved milestone deliverable',
      weNeed: 'Timely feedback and required access',
    }));
  }, [phaseData, service.processSteps]);

  const milestones = useMemo(
    () => DEFAULT_MILESTONES[service.slug] ?? phases.map((p) => p.title),
    [service.slug, phases],
  );

  // Sticky bottom CTA appears once hero scrolls out
  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => setShowStickyCta(!entry.isIntersecting),
      { threshold: 0.05 },
    );
    observer.observe(heroEl);
    return () => observer.disconnect();
  }, []);

  // REAL scroll-sync: current phase follows the card under the reading line
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const idx = Number((entry.target as HTMLElement).dataset.phaseIdx);
          if (!Number.isNaN(idx)) setCurrentIdx(idx);
        });
      },
      { rootMargin: '-28% 0px -62% 0px', threshold: 0 },
    );
    phaseRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, [phases.length]);

  const progressPct = ((currentIdx + 1) / Math.max(phases.length, 1)) * 100;

  return (
    <div
      className="min-h-screen bg-[#F8EEE8] text-[#171717] overflow-x-clip"
      style={{ paddingBottom: 'calc(env(safe-area-inset-bottom, 0px) + 5rem)' }}
    >
      {/* ============ HERO — editorial cover with service index number ============ */}
      <section
        ref={heroRef}
        className="relative px-4 sm:px-6 pb-8"
        style={{ paddingTop: 'calc(env(safe-area-inset-top, 0px) + 4.75rem)' }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[-30%] top-4 h-56 w-56 rounded-full opacity-30 blur-3xl"
          style={{
            background: 'radial-gradient(circle, rgba(255,84,0,0.24) 0%, transparent 70%)',
          }}
        />

        <div className="relative z-10">
          <div className="flex items-center justify-between gap-3">
            <Link
              href="/services"
              className="inline-flex min-h-[48px] items-center gap-2 -ml-1 pr-3 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#5C524B] active:text-[#C83E00]"
            >
              <ArrowLeft className="h-4 w-4 text-[#C83E00]" aria-hidden="true" />
              <span>Index</span>
            </Link>
            <span className="font-mono text-[10px] font-medium tracking-[0.16em] text-[#C83E00] tabular-nums">
              SERVICE {String(serviceNumber).padStart(2, '0')} / {String(servicesData.length).padStart(2, '0')}
            </span>
          </div>
          <div className="mb-5 h-px w-full bg-[#171717]/[0.14]" aria-hidden="true" />

          <h1 className="font-nichrome text-[clamp(2.6rem,12vw,4.1rem)] font-bold uppercase leading-[0.92] tracking-[-0.03em] text-[#171717] m-0 [text-wrap:balance]">
            {service.title}
          </h1>

          <p className="mt-3.5 font-montreal text-[16px] sm:text-[17px] font-medium leading-snug text-[#C83E00] max-w-[36ch] m-0">
            {service.tagline}
          </p>

          <p className="mt-3 font-montreal text-[14px] sm:text-[15px] leading-relaxed text-[#5C524B] max-w-[42ch] m-0">
            {service.overview}
          </p>

          <div className="mt-6">
            <Link
              href="/start-project"
              className="af-shine inline-flex min-h-[54px] w-full sm:w-auto sm:min-w-[230px] items-center justify-between gap-4 rounded-full bg-[#171717] pl-6 pr-2 font-montreal text-[15px] font-semibold text-[#FFFFFF] shadow-[0_10px_24px_-10px_rgba(23,23,23,0.4)] active:scale-[0.97] active:brightness-95 transition-all duration-150 ease-out"
            >
              <span>Start a Project</span>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FF5400] text-[#171717]">
                <ArrowUpRight className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* ============ STICKY ROADMAP HEADER — scroll-synced, real progress ============ */}
      <div
        className="sticky z-30 border-y border-[#171717]/[0.10] bg-[#F8EEE8]/95 backdrop-blur-md px-4 py-2.5"
        style={{ top: 'calc(3.5rem + env(safe-area-inset-top, 0px))' }}
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="font-mono text-[10px] font-medium tracking-[0.14em] text-[#C83E00] tabular-nums shrink-0">
              {String(currentIdx + 1).padStart(2, '0')} / {String(phases.length).padStart(2, '0')}
            </span>
            <span className="font-nichrome text-sm font-bold uppercase tracking-[0.02em] text-[#171717] truncate">
              {phases[currentIdx]?.title ?? ''}
            </span>
          </div>
          <span className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[#5C524B] shrink-0">
            Roadmap
          </span>
        </div>

        <div
          aria-hidden="true"
          className="mt-2 h-[3px] w-full overflow-hidden rounded-full bg-[#171717]/[0.10]"
        >
          <motion.div
            className="h-full rounded-full bg-[#FF5400]"
            animate={{ width: `${progressPct}%` }}
            transition={{ duration: prefersReduced ? 0 : 0.4, ease: MOBILE_SPRING_EASE }}
          />
        </div>
      </div>

      {/* ============ MILESTONE STRIP ============ */}
      <section aria-label="Project milestones" className="pt-4 pb-1">
        <div className="flex items-center gap-2 overflow-x-auto px-4 pb-2 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {milestones.map((label, idx) => (
            <span
              key={`${label}-${idx}`}
              className="snap-start inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-full border border-[#171717]/[0.12] bg-[#FFFFFF] px-3.5 font-mono text-[10.5px] font-medium tracking-[0.04em] text-[#171717] whitespace-nowrap"
            >
              <span className="font-mono text-[9.5px] font-medium text-[#C83E00] tabular-nums">
                {String(idx + 1).padStart(2, '0')}
              </span>
              {label}
            </span>
          ))}
        </div>
      </section>

      {/* ============ EXECUTION ROADMAP — vertical timeline, scroll-synced nodes ============ */}
      <section aria-labelledby="mobile-roadmap-heading" className="px-4 pt-5 pb-6">
        <MobileSectionMark index="02" label="Execution Roadmap" />

        <div className="relative">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[19px] top-6 bottom-6 w-[2px] bg-[#171717]/[0.14]"
          />

          <ol className="flex flex-col gap-3.5 list-none m-0 p-0">
            {phases.map((phase, idx) => {
              const isOpen = openIdx === idx;
              const isCurrent = currentIdx === idx;
              const isPast = idx < currentIdx;
              const panelId = `m-phase-panel-${idx}`;
              const btnId = `m-phase-btn-${idx}`;

              return (
                <li
                  key={phase.badge}
                  data-phase-idx={idx}
                  ref={(el) => {
                    phaseRefs.current[idx] = el;
                  }}
                  className="relative flex items-start gap-3"
                >
                  {/* Numbered timeline node */}
                  <span
                    aria-hidden="true"
                    className={`relative z-10 mt-2.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 font-mono text-[11px] font-medium tabular-nums transition-colors duration-200 ${
                      isOpen
                        ? 'border-[#C83E00] bg-[#171717] text-[#FFFFFF]'
                        : isCurrent
                          ? 'border-[#C83E00] bg-[#F8EEE8] text-[#C83E00]'
                          : isPast
                            ? 'border-[#C83E00] bg-[#C83E00] text-[#FFFFFF]'
                            : 'border-[#171717]/20 bg-[#F8EEE8] text-[#5C524B]'
                    }`}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>

                  {/* Accordion card */}
                  <div
                    className={`min-w-0 flex-1 rounded-2xl border transition-colors duration-200 overflow-hidden ${
                      isOpen
                        ? 'border-[#C83E00]/60 bg-[#FFFFFF] shadow-[0_12px_26px_-14px_rgba(200,62,0,0.22)]'
                        : isCurrent
                          ? 'border-[#C83E00]/35 bg-[#FFFFFF]'
                          : 'border-[#171717]/[0.12] bg-[#FFFFFF]'
                    }`}
                  >
                    <button
                      id={btnId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIdx(isOpen ? null : idx)}
                      className="flex min-h-[64px] w-full items-center justify-between gap-2.5 px-4 py-3.5 text-left active:scale-[0.99] transition-transform duration-150 ease-out"
                    >
                      <div className="min-w-0 flex-1">
                        <h3 className="font-nichrome text-[1.2rem] font-bold uppercase leading-tight text-[#171717] m-0">
                          {phase.title}
                        </h3>
                        <p className="mt-0.5 font-montreal text-[13px] leading-snug text-[#5C524B] m-0">
                          {phase.summary}
                        </p>
                      </div>
                      <ChevronDown
                        aria-hidden="true"
                        className={`h-5 w-5 shrink-0 text-[#C83E00] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={btnId}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: prefersReduced ? 0.12 : 0.28,
                            ease: MOBILE_SPRING_EASE,
                          }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-[#171717]/[0.08] px-4 pb-4 pt-3.5 flex flex-col gap-3">
                            {phase.processes.map((proc, pIdx) => (
                              <div
                                key={proc.title}
                                className="rounded-xl bg-[#F8EEE8]/85 border border-[#171717]/[0.08] p-3.5"
                              >
                                <div className="flex items-baseline gap-2">
                                  <span className="font-mono text-[10px] font-medium text-[#C83E00] tabular-nums">
                                    {idx + 1}.{pIdx + 1}
                                  </span>
                                  <h4 className="font-nichrome text-[15px] font-bold uppercase text-[#171717] m-0">
                                    {proc.title}
                                  </h4>
                                </div>
                                <p className="mt-1 font-montreal text-[13px] leading-relaxed text-[#333333] m-0">
                                  {proc.description}
                                </p>
                                {proc.points.length > 0 && (
                                  <ul className="mt-2.5 flex flex-wrap gap-1.5 list-none m-0 p-0">
                                    {proc.points.map((pt) => (
                                      <li
                                        key={pt}
                                        className="inline-flex items-center gap-1.5 rounded-full border border-[#171717]/[0.12] bg-[#FFFFFF] px-2.5 py-1 font-montreal text-[11px] font-medium text-[#171717]"
                                      >
                                        <span className="h-1.5 w-1.5 rounded-full bg-[#C83E00]" aria-hidden="true" />
                                        {pt}
                                      </li>
                                    ))}
                                  </ul>
                                )}
                              </div>
                            ))}

                            <div className="rounded-xl border border-[#C83E00]/30 bg-[#FFFFFF] p-3.5">
                              <div className="flex items-center gap-1.5 mb-1">
                                <CheckCircle2 className="h-4 w-4 text-[#C83E00] shrink-0" aria-hidden="true" />
                                <span className="font-mono text-[9.5px] font-medium uppercase tracking-[0.18em] text-[#C83E00]">
                                  Deliverable — you get
                                </span>
                              </div>
                              <p className="font-montreal text-[13px] font-medium text-[#171717] leading-snug m-0">
                                {phase.youGet}
                              </p>
                            </div>

                            <div className="rounded-xl bg-[#171717] p-3.5 text-[#FFFFFF]">
                              <div className="flex items-center gap-1.5 mb-1">
                                <Inbox className="h-4 w-4 text-[#FF5400] shrink-0" aria-hidden="true" />
                                <span className="font-mono text-[9.5px] font-medium uppercase tracking-[0.18em] text-[#FF5400]">
                                  Client input — we need
                                </span>
                              </div>
                              <p className="font-montreal text-[13px] text-white/90 leading-snug m-0">
                                {phase.weNeed}
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* ============ TOOLBOX ============ */}
      <section aria-labelledby="mobile-toolbox-heading" className="px-4 sm:px-6 py-6">
        <MobileSectionMark index="03" label="Toolbox" meta={`${service.technologies.length} tech`} />

        <h2 id="mobile-toolbox-heading" className="sr-only">
          Technologies &amp; Stack
        </h2>

        <ul className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3 list-none m-0 p-0">
          {service.technologies.map((tech, idx) => {
            const meta = getTechMeta(tech);
            const Icon = meta.icon;
            return (
              <motion.li
                key={tech}
                initial={{ opacity: 0, y: prefersReduced ? 0 : 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  delay: prefersReduced ? 0 : Math.min(idx * 0.05, 0.3),
                  duration: prefersReduced ? 0.15 : 0.32,
                  ease: MOBILE_SPRING_EASE,
                }}
                className="flex min-h-[56px] items-center gap-2.5 rounded-2xl border border-[#171717]/[0.10] bg-[#FFFFFF] px-3 py-2.5 shadow-[0_4px_14px_-10px_rgba(23,23,23,0.16)]"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F0E3DA] text-[#C83E00]">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="font-montreal text-[12.5px] font-medium leading-snug text-[#171717] min-w-0">
                  {tech}
                </span>
              </motion.li>
            );
          })}
        </ul>
      </section>

      {/* ============ PREV / NEXT ============ */}
      <nav aria-label="Related services" className="px-4 sm:px-6 pt-3 pb-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Link
          href={`/services/${prevService.slug}`}
          className="flex flex-col justify-between rounded-2xl border border-[#171717]/[0.12] bg-[#FFFFFF] p-5 min-h-[108px] active:scale-[0.97] active:brightness-95 transition-all duration-150 ease-out"
        >
          <span className="font-mono text-[9.5px] font-medium uppercase tracking-[0.18em] text-[#5C524B]">
            ← Previous
          </span>
          <div className="mt-3 flex items-center justify-between gap-3">
            <span className="font-nichrome text-[1.35rem] font-bold uppercase leading-[1.0] text-[#171717]">
              {prevService.title}
            </span>
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F0E3DA] text-[#C83E00]">
              <ArrowLeft className="h-5 w-5 stroke-[2.2]" aria-hidden="true" />
            </span>
          </div>
        </Link>

        <Link
          href={`/services/${nextService.slug}`}
          className="flex flex-col justify-between rounded-2xl bg-[#171717] p-5 min-h-[108px] text-[#FFFFFF] active:scale-[0.97] active:brightness-95 transition-all duration-150 ease-out"
        >
          <span className="font-mono text-[9.5px] font-medium uppercase tracking-[0.18em] text-white/60">
            Next →
          </span>
          <div className="mt-3 flex items-center justify-between gap-3">
            <span className="font-nichrome text-[1.35rem] font-bold uppercase leading-[1.0] text-[#FFFFFF]">
              {nextService.title}
            </span>
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FF5400] text-[#171717]">
              <ArrowRight className="h-5 w-5 stroke-[2.2]" aria-hidden="true" />
            </span>
          </div>
        </Link>
      </nav>

      {/* ============ CTA & FOOTER ============ */}
      <MobilePreFooterCta />
      <MobileFooter />

      {/* ============ STICKY BOTTOM CTA BAR ============ */}
      <AnimatePresence>
        {showStickyCta && (
          <motion.div
            initial={{ y: prefersReduced ? 0 : 84, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: prefersReduced ? 0 : 84, opacity: 0 }}
            transition={{ duration: prefersReduced ? 0.14 : 0.28, ease: MOBILE_SPRING_EASE }}
            className="fixed left-0 right-0 bottom-0 z-40 border-t border-[#171717]/[0.12] bg-[#F8EEE8]/95 backdrop-blur-md px-4 pt-2.5 shadow-[0_-8px_24px_-12px_rgba(23,23,23,0.18)]"
            style={{
              paddingBottom: 'calc(env(safe-area-inset-bottom, 0px) + 0.625rem)',
            }}
          >
            <div className="flex items-center gap-2.5">
              <Link
                href="/start-project"
                className="inline-flex min-h-[48px] flex-1 items-center justify-between rounded-full bg-[#171717] pl-5 pr-1.5 font-montreal text-[15px] font-semibold text-[#FFFFFF] active:scale-[0.97] active:brightness-95 transition-all duration-150 ease-out"
              >
                <span>Start a Project</span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FF5400] text-[#171717]">
                  <ArrowUpRight className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
                </span>
              </Link>

              <a
                href={`mailto:${STUDIO_EMAIL}`}
                aria-label={`Email ${STUDIO_EMAIL}`}
                className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#171717]/20 bg-[#FFFFFF] text-[#171717] active:scale-[0.97] active:brightness-95 transition-all duration-150 ease-out"
              >
                <Mail className="h-5 w-5 text-[#C83E00]" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
