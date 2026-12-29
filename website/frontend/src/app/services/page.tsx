'use client';

import React, { useMemo } from 'react';
import Link from 'next/link';
import { servicesData } from '@/data/services';
import { ArrowUpRight, CheckCircle2, Layers, Shapes, ListChecks } from 'lucide-react';
import { ServiceFAQ } from '@/components/services/ServiceFAQ';
import { SectionHeading } from '@/components/services/SectionHeading';
import { FinalCTA } from '@/components/home/FinalCTA';
import { Footer } from '@/components/layout/Footer';

/* The five stages every capability in @/data/services.ts follows, in order. */
const roadmapStages: { num: string; label: string }[] = [
  { num: '01', label: 'Discover' },
  { num: '02', label: 'Blueprint' },
  { num: '03', label: 'Build' },
  { num: '04', label: 'Test & Refine' },
  { num: '05', label: 'Launch & Handover' },
];

export default function ServicesOverviewPage() {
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

  return (
    <div className="bg-studio-cream min-h-screen text-studio-charcoal">
      <div className="services-content">
        {/* ============ HERO — clean editorial display headline + direct summary ============ */}
        <section className="max-w-[1400px] mx-auto px-6 sm:px-10 pt-28 sm:pt-32 pb-10 sm:pb-12 border-b border-[#171717]/[0.12]">
          <div className="max-w-5xl text-left space-y-5">
            <h1 aria-label="Engineered for ambitious businesses" className="flex flex-col items-start">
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

            <p
              className="relative z-10 block max-w-2xl font-montreal text-base sm:text-lg leading-relaxed"
              style={{ color: '#333333', opacity: 1 }}
            >
              End-to-end digital capabilities across high-speed web engineering, cross-platform mobile
              apps, AI workflow automations, and modern design systems—delivering reliable tech
              infrastructure with world-class execution.
            </p>
          </div>
        </section>

        {/* ============ CAPABILITIES GRID — matching homepage editorial card system ============ */}
        <section className="max-w-[1400px] mx-auto px-6 sm:px-10 pt-10 sm:pt-12" aria-label="All services">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {servicesData.map((service, index) => (
              <article
                key={service.slug}
                className="flex flex-col justify-between rounded-2xl border border-[#171717]/[0.12] bg-[#FFFFFF] p-6 sm:p-7 transition-colors duration-200 hover:border-[#C83E00]/40"
              >
                <div>
                  {/* Top metadata row: index + discipline badge */}
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <span className="font-nichrome text-2xl leading-none text-[#C83E00] tabular-nums">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="inline-flex items-center rounded-full bg-[#F0E3DA] px-3 py-1 font-montreal text-xs font-semibold uppercase tracking-[0.14em] text-[#171717]">
                      {service.category}
                    </span>
                  </div>

                  <h2 className="font-nichrome font-bold uppercase text-2xl sm:text-[1.75rem] leading-[1.05] tracking-[-0.01em] text-[#171717] mb-2.5">
                    {service.title}
                  </h2>
                  <p
                    className="font-montreal text-sm leading-relaxed mb-5"
                    style={{ color: '#333333', opacity: 1 }}
                  >
                    {service.overview}
                  </p>

                  <h3 className="font-montreal text-xs font-semibold uppercase tracking-[0.16em] text-[#5C524B] mb-3">
                    Expertise
                  </h3>
                  <ul className="space-y-2.5 mb-6 list-none p-0 m-0">
                    {service.whatWeOffer.slice(0, 3).map((item) => (
                      <li key={item.title} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="w-4 h-4 text-[#C83E00] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span className="font-montreal text-sm leading-snug text-[#333333]">
                          <strong className="font-semibold text-[#171717]">{item.title}:</strong>{' '}
                          {item.description}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <Link
                    href={`/services/${service.slug}`}
                    className="group inline-flex items-center gap-3 rounded-full bg-[#171717] pl-5 pr-1.5 py-1.5 font-montreal text-xs font-semibold uppercase tracking-[0.12em] text-white transition-all duration-180 hover:bg-[#C83E00] active:scale-[0.98]"
                  >
                    <span>Explore Capability</span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FF5400] text-[#171717] transition-transform duration-180 group-hover:translate-x-0.5">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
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

