import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { servicesData, ServiceCategory } from '@/data/services';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { SectionHeading } from '@/components/services/SectionHeading';
import { ServiceCardVisual } from '@/components/services/ServiceCardVisual';
import { TechStackShowcase } from '@/components/services/TechStackShowcase';
import { MagneticCta } from '@/components/ui/MagneticCta';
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
        {/* ============ HERO — matching /services two-column editorial layout ============ */}
        <section className="max-w-[1400px] mx-auto px-6 sm:px-10 pt-24 sm:pt-28 pb-10 sm:pb-14">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 font-montreal text-xs font-semibold uppercase tracking-[0.16em] text-[#5C524B] transition-colors duration-180 hover:text-[#C83E00]"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>All Services</span>
            </Link>
            <span className="inline-flex items-center rounded-full bg-[#F0E3DA] px-4 py-1.5 font-montreal text-xs font-semibold uppercase tracking-[0.14em] text-[#171717]">
              {CATEGORY_LABELS[service.category]}
            </span>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-[54%_1fr] items-center gap-8 xl:gap-10">
            <div className="min-w-0">
              <h1 aria-label={service.title} className="mb-5 select-none">
                <SectionHeading
                  className="font-nichrome font-bold uppercase text-[#171717] leading-[0.96] tracking-[-0.025em] text-[clamp(2.5rem,5.2vw,4.7rem)]"
                  lineClassName="text-[#171717]"
                  ghost
                  ghostClassName="text-[#C83E00]"
                >
                  {service.title}
                </SectionHeading>
              </h1>

              <p
                className="max-w-2xl font-montreal text-base sm:text-lg leading-relaxed mb-4"
                style={{ color: '#171717', opacity: 1 }}
              >
                {service.tagline}
              </p>

              <p
                className="max-w-2xl font-montreal text-sm sm:text-base leading-relaxed mb-8"
                style={{ color: '#5C524B', opacity: 1 }}
              >
                {service.overview}
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <MagneticCta href="/start-project" label="Start a Project" />
              </div>
            </div>

            {/* Right dark animated showcase card matching /services split cards */}
            <div className="hidden xl:block [perspective:1200px]">
              <div className="rounded-2xl bg-[#171717] p-8 flex flex-col justify-between min-h-[300px] border border-[#171717]/[0.12] [transform:translateZ(12px)] shadow-[inset_0_2px_12px_rgba(0,0,0,0.45),0_20px_42px_-12px_rgba(23,23,23,0.18),0_6px_14px_-2px_rgba(23,23,23,0.08)]">
                <div className="flex items-center justify-between">
                  <span className="font-montreal text-xs font-semibold uppercase tracking-[0.16em] text-white/60">
                    Capability {String(currentIndex + 1).padStart(2, '0')} / {String(servicesData.length).padStart(2, '0')}
                  </span>
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FF5400]" aria-hidden="true" />
                </div>
                <ServiceCardVisual slug={service.slug} />
              </div>
            </div>
          </div>
        </section>

        {/* ============ CORE DELIVERABLES — 3D elevated split cards ============ */}
        <section className="max-w-[1400px] mx-auto px-6 sm:px-10 py-10 sm:py-14">
          <div className="mb-8">
            <p className="font-montreal text-xs font-semibold uppercase tracking-[0.16em] text-[#C83E00] mb-2 m-0">
              What&rsquo;s Included
            </p>
            <h2 className="font-nichrome font-bold uppercase text-[#171717] leading-[0.95] tracking-[-0.02em] text-[clamp(2rem,4vw,3.4rem)] m-0">
              Core Deliverables
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 [perspective:1200px]">
            {service.whatWeOffer.map((offer, idx) => (
              <article
                key={offer.title}
                className="grid grid-cols-[72px_1fr] sm:grid-cols-[84px_1fr] rounded-2xl overflow-hidden border border-[#171717]/[0.12] bg-[#FFFFFF] transition-[transform,box-shadow] duration-200 ease-out [transform:translateZ(10px)] hover:[transform:translateY(-3px)_translateZ(20px)] shadow-[inset_0_2px_10px_rgba(23,23,23,0.06),inset_0_-1px_0_rgba(255,255,255,0.7),0_14px_30px_-10px_rgba(23,23,23,0.12),0_4px_10px_-2px_rgba(23,23,23,0.06)] hover:shadow-[inset_0_2px_12px_rgba(23,23,23,0.08),0_20px_38px_-12px_rgba(23,23,23,0.16)]"
              >
                <div className="bg-[#171717] flex items-center justify-center shadow-[inset_-8px_0_16px_-10px_rgba(0,0,0,0.45)]">
                  <span className="font-nichrome text-2xl sm:text-3xl text-[#FF5400] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
                <div className="p-6 sm:p-7 shadow-[inset_6px_0_16px_-10px_rgba(23,23,23,0.08)]">
                  <h3 className="font-nichrome font-bold uppercase text-xl sm:text-[1.35rem] tracking-[-0.01em] text-[#171717] mb-2 m-0">
                    {offer.title}
                  </h3>
                  <p className="font-montreal text-sm text-[#5C524B] leading-relaxed m-0">
                    {offer.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ============ EXECUTION ROADMAP — compact elevated steps ============ */}
        <section className="max-w-[1400px] mx-auto px-6 sm:px-10 py-10 sm:py-14">
          <div className="mb-8">
            <p className="font-montreal text-xs font-semibold uppercase tracking-[0.16em] text-[#C83E00] mb-2 m-0">
              How We Deliver
            </p>
            <h2 className="font-nichrome font-bold uppercase text-[#171717] leading-[0.95] tracking-[-0.02em] text-[clamp(2rem,4vw,3.4rem)] m-0">
              Execution Roadmap
            </h2>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 list-none m-0 p-0 [perspective:1200px]">
            {service.processSteps.map((step) => (
              <li
                key={step.step}
                className="rounded-2xl border border-[#171717]/[0.12] bg-[#FFFFFF] p-5 sm:p-6 flex flex-col justify-between transition-[transform,box-shadow] duration-200 ease-out [transform:translateZ(8px)] hover:[transform:translateY(-3px)_translateZ(16px)] shadow-[inset_0_2px_8px_rgba(23,23,23,0.05),0_10px_24px_-10px_rgba(23,23,23,0.1)]"
              >
                <div>
                  <span className="font-nichrome text-2xl sm:text-3xl text-[#C83E00] block mb-3 tabular-nums">
                    {step.step}
                  </span>
                  <h3 className="font-nichrome font-bold uppercase text-lg leading-tight text-[#171717] mb-2 m-0">
                    {step.title}
                  </h3>
                </div>
                <p className="font-montreal text-[13px] text-[#5C524B] leading-relaxed m-0">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* ============ BUILT FOR & STANDOUT FEATURES — dark/light card pair ============ */}
        <section className="max-w-[1400px] mx-auto px-6 sm:px-10 py-10 sm:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 [perspective:1200px]">
            {/* White elevated card: Built For */}
            <div className="rounded-2xl border border-[#171717]/[0.12] bg-[#FFFFFF] p-7 sm:p-8 [transform:translateZ(10px)] shadow-[inset_0_2px_10px_rgba(23,23,23,0.06),0_14px_30px_-10px_rgba(23,23,23,0.1)]">
              <p className="font-montreal text-xs font-semibold uppercase tracking-[0.16em] text-[#C83E00] mb-2 m-0">
                Ideal Use Cases
              </p>
              <h2 className="font-nichrome font-bold uppercase text-2xl sm:text-3xl text-[#171717] mb-5 m-0">
                Built For
              </h2>
              <ul className="flex flex-wrap gap-2.5 list-none m-0 p-0">
                {service.useCases.map((useCase) => (
                  <li
                    key={useCase}
                    className="px-4 py-2 rounded-full bg-[#F0E3DA] font-montreal text-xs sm:text-sm font-medium text-[#171717]"
                  >
                    {useCase}
                  </li>
                ))}
              </ul>
            </div>

            {/* Obsidian elevated card: Standout Features */}
            <div className="rounded-2xl bg-[#171717] text-[#FFFFFF] p-7 sm:p-8 [transform:translateZ(10px)] shadow-[inset_0_2px_12px_rgba(0,0,0,0.45),0_14px_30px_-10px_rgba(23,23,23,0.18)]">
              <p className="font-montreal text-xs font-semibold uppercase tracking-[0.16em] text-[#FF5400] mb-2 m-0">
                Key Highlights
              </p>
              <h2 className="font-nichrome font-bold uppercase text-2xl sm:text-3xl text-[#FFFFFF] mb-5 m-0">
                Standout Features
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 list-none m-0 p-0">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <Check
                      className="w-4 h-4 text-[#FF5400] shrink-0 mt-0.5 stroke-[2.5]"
                      aria-hidden="true"
                    />
                    <span className="font-montreal text-sm text-white/90 leading-snug">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ============ TECH STACK ============ */}
        <section className="max-w-[1400px] mx-auto px-6 sm:px-10 py-10 sm:py-14">
          <TechStackShowcase technologies={service.technologies} />
        </section>

        {/* ============ PREV / NEXT SERVICE NAVIGATION ============ */}
        <nav
          aria-label="Service navigation"
          className="max-w-[1400px] mx-auto px-6 sm:px-10 pt-6 pb-12"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 [perspective:1200px]">
            <Link
              href={`/services/${prevService.slug}`}
              className="group rounded-2xl border border-[#171717]/[0.12] bg-[#FFFFFF] p-6 sm:p-8 transition-[transform,box-shadow] duration-200 ease-out [transform:translateZ(8px)] hover:[transform:translateY(-3px)_translateZ(18px)] shadow-[inset_0_2px_8px_rgba(23,23,23,0.05),0_12px_26px_-10px_rgba(23,23,23,0.1)]"
            >
              <span className="inline-flex items-center gap-2 font-montreal text-xs font-semibold uppercase tracking-[0.16em] text-[#5C524B] mb-3 group-hover:text-[#C83E00] transition-colors">
                <ArrowLeft className="w-3.5 h-3.5 text-[#C83E00]" aria-hidden="true" />
                <span>Previous</span>
              </span>
              <p className="font-nichrome font-bold uppercase text-[#171717] leading-[0.96] tracking-[-0.01em] text-[clamp(1.4rem,2.6vw,2.1rem)] m-0">
                {prevService.title}
              </p>
            </Link>

            <Link
              href={`/services/${nextService.slug}`}
              className="group rounded-2xl border border-[#171717]/[0.12] bg-[#171717] p-6 sm:p-8 sm:text-right transition-[transform,box-shadow] duration-200 ease-out [transform:translateZ(8px)] hover:[transform:translateY(-3px)_translateZ(18px)] shadow-[inset_0_2px_10px_rgba(0,0,0,0.45),0_12px_26px_-10px_rgba(23,23,23,0.16)]"
            >
              <span className="inline-flex items-center gap-2 font-montreal text-xs font-semibold uppercase tracking-[0.16em] text-white/65 mb-3 sm:justify-end sm:w-full group-hover:text-[#FF5400] transition-colors">
                <span>Next</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#FF5400]" aria-hidden="true" />
              </span>
              <p className="font-nichrome font-bold uppercase text-[#FFFFFF] leading-[0.96] tracking-[-0.01em] text-[clamp(1.4rem,2.6vw,2.1rem)] m-0">
                {nextService.title}
              </p>
            </Link>
          </div>
        </nav>

        {/* ============ Closing CTA — matching /services ============ */}
        <section
          aria-labelledby="subservice-cta-heading"
          className="w-full min-h-[520px] px-6 py-20 bg-[#F7EEE8] text-[#333230] flex flex-col items-center justify-center text-center overflow-x-hidden"
        >
          <h2
            id="subservice-cta-heading"
            className="font-nichrome font-bold uppercase text-[#333230] text-[clamp(36px,6vw,76px)] leading-[1.02] tracking-[-0.03em] max-w-[1152px] mb-12 m-0"
            style={{ fontFamily: 'var(--font-nichrome), "Inter Tight", sans-serif' }}
          >
            Have a project in mind?
            <span className="block text-[#B83B00]">Let&rsquo;s talk.</span>
          </h2>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <MagneticCta
              href="/start-project"
              label="Start a project"
              className="text-[1.125rem] h-16 px-2 pl-7"
            />

            <a
              href="mailto:hello@amberflow.space"
              className="inline-flex h-16 items-center justify-center rounded-full border-2 border-[#8A827D] bg-transparent px-8 text-[18px] font-normal text-[#333230] transition-colors duration-180 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[#333230] focus-visible:outline-offset-4"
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
