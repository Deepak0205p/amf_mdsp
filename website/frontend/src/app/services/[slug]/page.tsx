import React from 'react';
import { notFound } from 'next/navigation';
import { servicesData, ServiceCategory } from '@/data/services';
import { ArrowUpRight, ArrowLeft, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { ServiceFAQ } from '@/components/services/ServiceFAQ';
import { SectionHeading } from '@/components/services/SectionHeading';
import { TechStackShowcase } from '@/components/services/TechStackShowcase';
import { FinalCTA } from '@/components/home/FinalCTA';
import { Footer } from '@/components/layout/Footer';

interface ServicePageProps {
  params: Promise<{
    slug: string;
  }>;
}

const CATEGORY_LABELS: Record<ServiceCategory, string> = {
  BUILD: 'Engineering & Apps',
  AI: 'AI & Autonomous Agents',
  CREATE: 'Design & Visual Systems',
};

export function generateStaticParams() {
  return servicesData.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);
  if (!service) return { title: 'Amber Flow' };

  return {
    title: `${service.title} — Amber Flow`,
    description: service.tagline,
  };
}

export default async function IndividualServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const currentIndex = servicesData.findIndex((s) => s.slug === service.slug);
  const prevService = servicesData[(currentIndex - 1 + servicesData.length) % servicesData.length];
  const nextService = servicesData[(currentIndex + 1) % servicesData.length];

  return (
    <div className="bg-studio-cream min-h-screen text-studio-charcoal">
      <div>
        {/* ============ HERO — eyebrow + huge display service name + intro ============ */}
        <section className="max-w-[1400px] mx-auto px-6 sm:px-10 pt-32 sm:pt-44 pb-14 sm:pb-20 border-b border-studio-charcoal/15">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <span className="two26-pill-tag">{CATEGORY_LABELS[service.category]} • Capability</span>
            <Link
              href="/services"
              className="group inline-flex items-center gap-2 font-montreal text-xs uppercase tracking-[0.2em] text-studio-charcoal/70 hover:text-studio-orange transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to All Services</span>
            </Link>
          </div>

          <h1 className="mb-8 select-none">
            <SectionHeading
              className="font-nichrome uppercase text-studio-charcoal leading-[0.88] tracking-[-0.03em] text-[clamp(2.4rem,7vw,6rem)]"
              lineClassName="text-studio-charcoal"
              ghost
              ghostClassName="text-studio-orange"
            >
              {service.title}
            </SectionHeading>
          </h1>

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10">
            <p className="max-w-2xl font-montreal text-lg sm:text-xl text-studio-charcoal/85 leading-relaxed">
              {service.tagline}
            </p>

            {/* Orange circular CTA — reference's circular arrow button */}
            <Link href="/start-project" className="group inline-flex items-center gap-4 shrink-0">
              <span className="w-14 h-14 rounded-full bg-studio-orange text-studio-cream flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                <ArrowUpRight className="w-6 h-6" />
              </span>
              <span className="font-montreal text-xs uppercase tracking-[0.16em] font-medium">
                Start a Project
              </span>
            </Link>
          </div>
        </section>

        {/* ============ STATEMENT BLOCK — big pull quote ============ */}
        <section className="max-w-[1400px] mx-auto px-6 sm:px-10 pt-16 sm:pt-24">
          <blockquote className="rounded-[2rem] sm:rounded-[3rem] bg-studio-pink px-8 sm:px-16 py-14 sm:py-20 m-0">
            <span
              className="block font-nichrome text-studio-orange text-5xl sm:text-6xl leading-none mb-4"
              aria-hidden="true"
            >
              “
            </span>
            <SectionHeading
              className="font-montreal font-medium text-studio-charcoal leading-[1.25] text-[clamp(1.5rem,3.4vw,2.75rem)] max-w-4xl"
              lineClassName="text-studio-charcoal"
            >
              {service.tagline}
            </SectionHeading>
          </blockquote>
        </section>

        {/* ============ OVERVIEW & DELIVERABLES ============ */}
        <section className="max-w-[1400px] mx-auto px-6 sm:px-10 py-20 sm:py-28 border-b border-studio-charcoal/15">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-5">
              <span className="block font-montreal text-xs sm:text-sm uppercase tracking-[0.18em] font-medium text-studio-charcoal/70 mb-5">
                Strategic Overview
              </span>
              <h2 className="font-nichrome uppercase text-studio-charcoal leading-[0.9] tracking-[-0.02em] text-[clamp(1.9rem,3.8vw,3.2rem)] mb-6">
                Why this matters for your growth
              </h2>
              <p className="font-montreal text-sm sm:text-base text-studio-charcoal/80 leading-relaxed">
                {service.overview}
              </p>
            </div>

            <div className="lg:col-span-7">
              <span className="block font-montreal text-xs sm:text-sm uppercase tracking-[0.18em] font-medium text-studio-charcoal/70 mb-5">
                Core Deliverables
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.whatWeOffer.map((offer, idx) => (
                  <div
                    key={offer.title}
                    className="rounded-2xl bg-studio-pill border border-studio-charcoal/12 p-6 sm:p-7 transition-colors duration-300 hover:border-studio-orange"
                  >
                    <span className="font-montreal text-[11px] tracking-[0.16em] text-studio-orange font-medium block mb-4">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <h3 className="font-montreal font-bold uppercase text-studio-charcoal text-sm tracking-wide mb-2 m-0">
                      {offer.title}
                    </h3>
                    <p className="font-montreal text-xs text-studio-charcoal/75 leading-relaxed m-0">
                      {offer.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ============ PROCESS ROADMAP — thin rules + big orange numerals ============ */}
        <section className="max-w-[1400px] mx-auto px-6 sm:px-10 py-20 sm:py-28 border-b border-studio-charcoal/15">
          <div className="mb-12 sm:mb-16">
            <span className="block font-montreal text-xs sm:text-sm uppercase tracking-[0.18em] font-medium text-studio-charcoal/70 mb-5">
              Step by Step
            </span>
            <h2 className="font-nichrome uppercase text-studio-charcoal leading-[0.9] tracking-[-0.02em] text-[clamp(2.2rem,4.8vw,4rem)]">
              Execution Roadmap
            </h2>
          </div>

          <ol className="list-none m-0 p-0 border-b border-studio-charcoal/15">
            {service.processSteps.map((step) => (
              <li
                key={step.step}
                className="border-t border-studio-charcoal/15 py-7 sm:py-9 grid grid-cols-1 sm:grid-cols-12 gap-x-8 gap-y-3 items-baseline"
              >
                <span className="font-nichrome text-studio-orange text-3xl sm:text-4xl sm:col-span-2 leading-none">
                  {step.step}
                </span>
                <h3 className="font-nichrome uppercase text-studio-charcoal text-xl sm:text-2xl tracking-[-0.01em] leading-tight sm:col-span-4 m-0">
                  {step.title}
                </h3>
                <p className="font-montreal text-sm text-studio-charcoal/75 leading-relaxed sm:col-span-6 m-0">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* ============ USE CASES & FEATURES — pill tags ============ */}
        <section className="max-w-[1400px] mx-auto px-6 sm:px-10 py-20 sm:py-28 border-b border-studio-charcoal/15">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20">
            <div>
              <span className="block font-montreal text-xs sm:text-sm uppercase tracking-[0.18em] font-medium text-studio-charcoal/70 mb-6">
                Built For
              </span>
              <ul className="flex flex-wrap gap-3 list-none m-0 p-0">
                {service.useCases.map((useCase) => (
                  <li
                    key={useCase}
                    className="px-5 py-2.5 rounded-full bg-studio-pill border border-studio-charcoal/20 font-montreal text-xs sm:text-sm text-studio-charcoal"
                  >
                    {useCase}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <span className="block font-montreal text-xs sm:text-sm uppercase tracking-[0.18em] font-medium text-studio-charcoal/70 mb-6">
                Standout Features
              </span>
              <ul className="flex flex-wrap gap-3 list-none m-0 p-0">
                {service.features.map((feature) => (
                  <li
                    key={feature}
                    className="px-5 py-2.5 rounded-full bg-black text-studio-pink font-montreal text-xs sm:text-sm shadow-[0_4px_12px_rgba(0,0,0,0.08)]"
                  >
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ============ TECH STACK ============ */}
        <section className="max-w-[1400px] mx-auto px-6 sm:px-10 py-20 sm:py-28 border-b border-studio-charcoal/15">
          <TechStackShowcase technologies={service.technologies} />
        </section>

        {/* ============ FAQ ============ */}
        <div className="border-b border-studio-charcoal/15">
          <ServiceFAQ
            faqs={service.faqs}
            eyebrow="Frequently Asked Questions"
            heading={`Questions About ${service.title}`}
          />
        </div>

        {/* ============ PREV / NEXT SERVICE NAVIGATION ============ */}
        <nav aria-label="Service navigation" className="max-w-[1400px] mx-auto px-6 sm:px-10 py-16 sm:py-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Link
              href={`/services/${prevService.slug}`}
              className="group rounded-3xl border border-studio-charcoal/12 bg-studio-pill p-7 sm:p-9 transition-colors duration-300 hover:border-studio-orange"
            >
              <span className="inline-flex items-center gap-2 font-montreal text-[11px] uppercase tracking-[0.18em] text-studio-charcoal/60 mb-5">
                <ArrowLeft className="w-3.5 h-3.5 text-studio-orange" />
                Previous
              </span>
              <p className="font-nichrome uppercase text-studio-charcoal leading-[0.92] tracking-[-0.01em] text-[clamp(1.5rem,3vw,2.4rem)] m-0">
                {prevService.title}
              </p>
            </Link>

            <Link
              href={`/services/${nextService.slug}`}
              className="group rounded-3xl border border-studio-charcoal/12 bg-studio-pill p-7 sm:p-9 sm:text-right transition-colors duration-300 hover:border-studio-orange"
            >
              <span className="inline-flex items-center gap-2 font-montreal text-[11px] uppercase tracking-[0.18em] text-studio-charcoal/60 mb-5 sm:flex sm:justify-end sm:w-full">
                <span>Next</span>
                <ArrowRight className="w-3.5 h-3.5 text-studio-orange" />
              </span>
              <p className="font-nichrome uppercase text-studio-charcoal leading-[0.92] tracking-[-0.01em] text-[clamp(1.5rem,3vw,2.4rem)] m-0">
                {nextService.title}
              </p>
            </Link>
          </div>
        </nav>

        <FinalCTA />
      </div>
      <Footer />
    </div>
  );
}
