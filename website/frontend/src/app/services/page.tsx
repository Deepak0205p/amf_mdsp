'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { servicesData, ServiceCategory } from '@/data/services';
import { ArrowUpRight, Layers, Shapes, ListChecks } from 'lucide-react';
import { ServicesPath } from '@/components/services/ServicesPath';
import { ServiceFAQ } from '@/components/services/ServiceFAQ';
import { SectionHeading } from '@/components/services/SectionHeading';
import { FinalCTA } from '@/components/home/FinalCTA';
import { Footer } from '@/components/layout/Footer';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const categories: {
  id: ServiceCategory | 'ALL';
  label: string;
}[] = [
  { id: 'ALL', label: 'All Capabilities' },
  { id: 'BUILD', label: 'Engineering & Apps' },
  { id: 'AI', label: 'AI & Autonomous Agents' },
  { id: 'CREATE', label: 'Design & Visual Systems' },
];

/* The five stages every capability in @/data/services.ts follows, in order. */
const roadmapStages: { num: string; label: string }[] = [
  { num: '01', label: 'Discover' },
  { num: '02', label: 'Blueprint' },
  { num: '03', label: 'Build' },
  { num: '04', label: 'Test & Refine' },
  { num: '05', label: 'Launch & Handover' },
];

export default function ServicesOverviewPage() {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory | 'ALL'>('ALL');
  const filterRef = useRef<HTMLDivElement>(null);

  const filteredServices = useMemo(
    () =>
      activeCategory === 'ALL'
        ? servicesData
        : servicesData.filter((s) => s.category === activeCategory),
    [activeCategory],
  );

  /* Unique technologies across every service — used for the full-bleed marquee */
  const techMarquee = useMemo(
    () => Array.from(new Set(servicesData.flatMap((s) => s.technologies))).slice(0, 22),
    [],
  );

  /* One representative question per capability, linking to the full service FAQ */
  const faqItems = useMemo(
    () =>
      servicesData
        .filter((s) => s.faqs && s.faqs.length > 0)
        .map((s) => ({
          question: s.faqs[0].question,
          answer: s.faqs[0].answer,
          href: `/services/${s.slug}`,
        })),
    [],
  );

  const disciplineCount = useMemo(() => new Set(servicesData.map((s) => s.category)).size, []);
  const stepsPerService = servicesData[0]?.processSteps.length ?? 5;

  const stats = [
    { icon: Layers, value: String(servicesData.length).padStart(2, '0'), label: 'Capabilities' },
    { icon: Shapes, value: String(disciplineCount).padStart(2, '0'), label: 'Disciplines' },
    { icon: ListChecks, value: String(stepsPerService).padStart(2, '0'), label: 'Steps Per Project' },
  ];

  /* Filter pills pop in like the reference's black hero tags
     (opacity 0 → 1, scale 0.4 → 1, y 20 → 0, 0.55s, stagger 0.1,
     back.out(2.5)). */
  useEffect(() => {
    const filter = filterRef.current;
    if (!filter) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const pills = Array.from(filter.querySelectorAll<HTMLElement>('[data-filter-pill]'));
      if (!pills.length) return;

      gsap.set(pills, {
        opacity: 0,
        scale: 0.4,
        y: 20,
        transformOrigin: 'center center',
      });

      gsap.to(pills, {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 0.55,
        stagger: 0.1,
        ease: 'back.out(2.5)',
        scrollTrigger: {
          trigger: filter,
          start: 'top 92%',
          toggleActions: 'play none none none',
          invalidateOnRefresh: true,
        },
      });
    }, filter);

    return () => ctx.revert();
  }, []);

  return (
    <div className="bg-studio-cream min-h-screen text-studio-charcoal">
      <div className="services-content">
        {/* ============ HERO — clean editorial display headline + direct summary ============ */}
        <section className="max-w-[1400px] mx-auto px-6 sm:px-10 pt-28 sm:pt-32 pb-10 sm:pb-12 border-b border-[#171717]/[0.12]">
          <div className="mx-auto max-w-5xl text-center space-y-5">
            <h1 aria-label="Engineered for ambitious businesses" className="flex flex-col items-center">
              <SectionHeading
                className="block font-nichrome font-bold uppercase tracking-[-0.02em] leading-[0.94] text-[clamp(2.2rem,4.8vw,4.2rem)] select-none"
                lineClassName="text-[#C83E00]"
              >
                Engineered For
              </SectionHeading>
              <SectionHeading
                className="block font-nichrome font-bold uppercase tracking-[-0.02em] leading-[0.94] text-[clamp(2rem,4.6vw,4.2rem)] whitespace-nowrap select-none"
                lineClassName="text-[#171717]"
                ghost
                ghostClassName="text-[#C83E00]"
              >
                Ambitious Businesses
              </SectionHeading>
            </h1>

            <p className="mx-auto max-w-2xl font-montreal text-base sm:text-lg text-[#333333] leading-relaxed">
              End-to-end digital capabilities across high-speed web engineering, cross-platform
              mobile apps, AI workflow automations, and modern design systems—built with clean
              architecture and 100% code ownership.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <Link
                href="/start-project"
                className="group inline-flex items-center gap-2 rounded-full bg-[#171717] px-6 py-3 text-sm font-medium text-white transition-all duration-180 hover:bg-[#C83E00] hover:scale-[1.04] active:scale-[0.97]"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-180 group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/process"
                className="inline-flex items-center rounded-full border border-[#171717]/[0.24] bg-[#F0E3DA] px-6 py-3 text-sm font-medium text-[#171717] transition-colors duration-180 hover:border-[#C83E00] hover:bg-[#FFFFFF]"
              >
                View Process
              </Link>
            </div>
          </div>

          {/* Category filter pills */}
          <div
            ref={filterRef}
            className="flex flex-wrap gap-2.5 mt-10 pt-6 border-t border-[#171717]/[0.12]"
            role="group"
            aria-label="Filter services by discipline"
          >
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  data-filter-pill
                  onClick={() => setActiveCategory(cat.id)}
                  aria-pressed={isActive}
                  className={`px-5 py-2.5 rounded-full font-montreal text-xs uppercase tracking-[0.14em] font-medium transition-all duration-180 active:scale-[0.97] ${
                    isActive
                      ? 'bg-[#171717] text-white border border-[#171717]'
                      : 'bg-[#FFFFFF] text-[#171717] border border-[#171717]/[0.24] hover:border-[#C83E00]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </section>

        {/* ============ SERVICES — winding orange path with display entries ============ */}
        <section className="max-w-[1400px] mx-auto px-6 sm:px-10 pt-20 sm:pt-28" aria-label="All services">
          <div className="text-center mb-14 sm:mb-20">
            <span className="block font-montreal text-xs sm:text-sm uppercase tracking-[0.18em] font-medium text-studio-charcoal/70 mb-5">
              Our Services
            </span>
            <h2>
              <SectionHeading
                className="font-nichrome uppercase text-studio-charcoal leading-[0.9] tracking-[-0.02em] text-[clamp(2.6rem,6vw,5rem)]"
                lineClassName="text-studio-charcoal"
              >
                The Full Lineup
              </SectionHeading>
            </h2>
          </div>

          {/* key remounts the path when filters change so the scroll animation re-measures */}
          <ServicesPath key={activeCategory} services={filteredServices} />
        </section>

        {/* ============ FULL-BLEED TECH MARQUEE ============ */}
        <section className="mt-24 sm:mt-32 border-y border-studio-charcoal/15 bg-studio-pink/40 py-5 overflow-hidden" aria-label="Technologies we work with">
          <div className="flex whitespace-nowrap animate-marquee motion-reduce:animate-none">
            {[0, 1].map((half) => (
              <div key={half} className="flex shrink-0 items-center" aria-hidden={half === 1}>
                {techMarquee.map((tech) => (
                  <span
                    key={`${half}-${tech}`}
                    className="font-nichrome uppercase text-xl sm:text-2xl text-studio-charcoal px-6 flex items-center gap-6"
                  >
                    <span>{tech}</span>
                    <span className="text-[#C83E00]" aria-hidden="true">
                      •
                    </span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </section>

        {/* ============ PROCESS TEASER + STATS ============ */}
        <section className="max-w-[1400px] mx-auto px-6 sm:px-10 py-20 sm:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-5">
              <span className="block font-montreal text-xs sm:text-sm uppercase tracking-[0.18em] font-medium text-studio-charcoal/70 mb-5">
                How We Work
              </span>
              <h2 className="font-nichrome uppercase text-studio-charcoal leading-[0.9] tracking-[-0.02em] text-[clamp(2.2rem,4.6vw,3.8rem)] mb-6">
                From Brief<br />To Launch
              </h2>
              <p className="font-montreal text-sm sm:text-base text-studio-charcoal/80 leading-relaxed max-w-md mb-8">
                Every capability follows the same clear roadmap, so you always know what is happening next — and what
                comes after it.
              </p>
              <Link href="/process" className="group inline-flex items-center gap-4">
                <span className="w-12 h-12 rounded-full bg-studio-orange text-studio-cream flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                  <ArrowUpRight className="w-5 h-5" />
                </span>
                <span className="font-montreal text-xs uppercase tracking-[0.16em] font-medium">
                  Explore Our Process
                </span>
              </Link>
            </div>

            <div className="lg:col-span-7">
              {/* Roadmap stages — thin rules + orange numerals */}
              <ol className="list-none m-0 p-0 border-b border-studio-charcoal/15">
                {roadmapStages.map((stage) => (
                  <li
                    key={stage.num}
                    className="border-t border-studio-charcoal/15 py-5 flex items-baseline gap-6 sm:gap-10"
                  >
                    <span className="font-nichrome text-[#C83E00] text-2xl sm:text-3xl w-14 shrink-0">
                      {stage.num}
                    </span>
                    <span className="font-nichrome uppercase text-studio-charcoal text-xl sm:text-2xl tracking-[-0.01em]">
                      {stage.label}
                    </span>
                  </li>
                ))}
              </ol>

              {/* Stats strip — derived from the services data */}
              <div className="grid grid-cols-3 gap-4 mt-10">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-studio-charcoal/12 bg-studio-pill p-5 sm:p-6"
                  >
                    <stat.icon className="w-4 h-4 text-[#C83E00] mb-4" aria-hidden="true" />
                    <p className="font-nichrome text-studio-charcoal text-3xl sm:text-4xl leading-none mb-2 m-0">
                      {stat.value}
                    </p>
                    <p className="font-montreal text-xs uppercase tracking-[0.14em] text-studio-charcoal/60 m-0">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ============ FAQ — reference thin-rule accordion ============ */}
        <div className="border-t border-studio-charcoal/15">
          <ServiceFAQ
            faqs={faqItems}
            eyebrow="Frequently Asked Questions"
            heading="Your Questions, Our Answers"
          />
        </div>

        <FinalCTA />
      </div>
      <Footer />
    </div>
  );
}

