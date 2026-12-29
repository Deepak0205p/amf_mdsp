'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { servicesData, ServiceCategory } from '@/data/services';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { ServiceFAQ } from '@/components/services/ServiceFAQ';
import { SectionHeading } from '@/components/services/SectionHeading';
import { FinalCTA } from '@/components/home/FinalCTA';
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

  /* Compact representative FAQ set (top 5), linking to full service FAQs */
  const faqItems = useMemo(
    () =>
      servicesData
        .filter((s) => s.faqs && s.faqs.length > 0)
        .slice(0, 5)
        .map((s) => ({
          question: s.faqs[0].question,
          answer: s.faqs[0].answer,
          href: `/services/${s.slug}`,
        })),
    [],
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

        {/* ============ FAQ — compact accordion without top divider ============ */}
        <div className="mt-10 sm:mt-14">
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

