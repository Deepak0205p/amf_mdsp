'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { servicesData, ServiceCategory } from '@/data/services';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { SectionHeading } from '@/components/services/SectionHeading';
import { Footer } from '@/components/layout/Footer';

const categories: {
  id: ServiceCategory | 'ALL';
  label: string;
}[] = [
  { id: 'ALL', label: 'All Capabilities' },
  { id: 'BUILD', label: 'Engineering & Apps' },
  { id: 'AI', label: 'AI & Autonomous Agents' },
  { id: 'CREATE', label: 'Design & Visual Systems' },
];

export default function ServicesOverviewPage() {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory | 'ALL'>('ALL');

  const filteredServices = useMemo(
    () =>
      activeCategory === 'ALL'
        ? servicesData
        : servicesData.filter((s) => s.category === activeCategory),
    [activeCategory],
  );

  return (
    <div className="bg-studio-cream min-h-screen text-studio-charcoal">
      <div className="services-content">
        {/* ============ HERO — clean editorial display headline + direct summary ============ */}
        <section className="max-w-[1400px] mx-auto px-6 sm:px-10 pt-28 sm:pt-32 pb-6 sm:pb-8">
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

          {/* Category filter pills (no hover border) */}
          <div
            className="flex flex-wrap gap-2.5 mt-8"
            role="group"
            aria-label="Filter services by discipline"
          >
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  aria-pressed={isActive}
                  className={`px-5 py-2.5 rounded-full font-montreal text-xs uppercase tracking-[0.14em] font-medium transition-colors duration-180 active:scale-[0.97] ${
                    isActive
                      ? 'bg-[#171717] text-white border border-[#171717]'
                      : 'bg-[#FFFFFF] text-[#171717] border border-[#171717]/[0.24]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </section>

        {/* ============ CAPABILITIES GRID ============ */}
        <section className="max-w-[1400px] mx-auto px-6 sm:px-10 pt-10 sm:pt-12" aria-label="All services">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {filteredServices.map((service) => (
              <article
                key={service.slug}
                className="flex flex-col justify-between rounded-2xl border border-[#171717]/[0.12] bg-[#FFFFFF] p-6 sm:p-7"
              >
                <div>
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

        {/* ============ NEXT STEP — Closing CTA ============ */}
        <section
          aria-labelledby="services-next-step-heading"
          className="w-full min-h-[720px] px-6 py-[112px] bg-[#F7EEE8] text-[#333230] flex flex-col items-center justify-center text-center overflow-x-hidden"
        >
          <p className="font-montreal text-[16px] font-bold uppercase tracking-[0.08em] text-[#333230] mb-6 m-0">
            NEXT STEP
          </p>

          <h2
            id="services-next-step-heading"
            className="font-nichrome font-bold uppercase text-[#333230] text-[clamp(44px,8vw,104px)] leading-[1.02] tracking-[-0.03em] max-w-[1152px] mb-14 m-0"
            style={{ fontFamily: 'var(--font-nichrome), "Inter Tight", sans-serif' }}
          >
            Have a project in mind?
            <span className="block text-[#B83B00]">Let&rsquo;s talk.</span>
          </h2>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="mailto:hello@amberflow.space?subject=New%20project"
              className="inline-flex h-16 items-center justify-center gap-2 rounded-full border-2 border-[#B83B00] bg-[#B83B00] px-9 text-[20px] font-bold text-white transition-colors duration-180 hover:border-[#333230] hover:bg-[#333230] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[#333230] focus-visible:outline-offset-4"
            >
              <span>Start a project</span>
              <ArrowUpRight className="w-5 h-5 shrink-0" aria-hidden="true" />
            </a>

            <a
              href="mailto:hello@amberflow.space"
              className="inline-flex h-16 items-center justify-center rounded-full border-2 border-[#8A827D] bg-transparent px-8 text-[18px] font-normal text-[#333230] transition-colors duration-180 hover:border-[#333230] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[#333230] focus-visible:outline-offset-4"
            >
              hello@amberflow.space
            </a>
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
}

