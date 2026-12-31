import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { servicesData } from '@/data/services';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { SectionHeading } from '@/components/services/SectionHeading';
import { ExecutionRoadmap } from '@/components/services/ExecutionRoadmap';
import { PhaseRoadmap } from '@/components/services/PhaseRoadmap';
import { ServiceRoadmap } from '@/components/services/ServiceRoadmap';
import { getPhaseRoadmap } from '@/data/phaseRoadmaps';
import { TechStackShowcase } from '@/components/services/TechStackShowcase';
import { MagneticCta } from '@/components/ui/MagneticCta';
import { Footer } from '@/components/layout/Footer';
import { ServiceDetailView } from '@/components/services/ServiceDetailView';

interface ServicePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export function generateStaticParams() {
  return servicesData.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);
  if (!service) return { title: 'Amber Flow' };

  const canonical = `/services/${service.slug}`;
  return {
    title: `${service.title} — Amber Flow`,
    description: service.tagline,
    alternates: { canonical },
    openGraph: {
      title: `${service.title} — Amber Flow`,
      description: service.tagline,
      url: `https://amberflow.space${canonical}`,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${service.title} — Amber Flow`,
      description: service.tagline,
    },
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
  const phaseData = getPhaseRoadmap(service.slug);

  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.tagline,
    provider: {
      '@type': 'Organization',
      name: 'Amber Flow Studio',
      url: 'https://amberflow.space',
      email: 'hello@amberflow.space',
    },
    url: `https://amberflow.space/services/${service.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
    <ServiceDetailView
      service={service}
      prevService={{ slug: prevService.slug, title: prevService.title }}
      nextService={{ slug: nextService.slug, title: nextService.title }}
      phaseData={phaseData}
    >
    <div className="bg-studio-cream min-h-screen text-studio-charcoal">
      <div>
        {/* ============ HERO — matching /services two-column editorial layout ============ */}
        <section className="max-w-[1400px] 2xl:max-w-[1560px] mx-auto px-6 sm:px-10 pt-20 sm:pt-24 2xl:pt-28 pb-4 sm:pb-6 2xl:pb-8">
          <nav aria-label="Breadcrumb" className="mb-4 font-montreal text-xs font-medium text-[#5C524B]">
            <ol className="flex items-center gap-2 list-none m-0 p-0">
              <li>
                <Link href="/services" className="af-underline hover:text-[#C83E00] transition-colors">
                  Services
                </Link>
              </li>
              <li aria-hidden="true" className="text-[#8A827D]">/</li>
              <li aria-current="page" className="text-[#171717] font-semibold">
                {service.title}
              </li>
            </ol>
          </nav>
          <div className="grid grid-cols-1 md:grid-cols-[52%_1fr] items-center gap-6 md:gap-8 xl:gap-10 2xl:gap-14">
            <div className="min-w-0">
              <h1 aria-label={service.title} className="mb-5 select-none">
                <SectionHeading
                  className="font-nichrome font-bold uppercase text-[#171717] leading-[0.96] tracking-[-0.025em] text-[clamp(2.35rem,4.6vw,4.7rem)] 2xl:text-[clamp(4rem,4.5vw,5.4rem)] [text-wrap:balance]"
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

            {/* Right animated service diagram (md tablet side-by-side through 2xl) */}
            <div className="hidden md:block min-w-0">
              <div className="w-full max-w-[380px] lg:max-w-[460px] xl:max-w-none ml-auto">
                <ServiceRoadmap slug={service.slug} />
              </div>
            </div>
          </div>
        </section>

        {/* ============ EXECUTION ROADMAP ============ */}
        <section className="max-w-[1400px] 2xl:max-w-[1560px] mx-auto px-6 sm:px-10 pt-6 sm:pt-8 pb-10 sm:pb-14 2xl:py-16">
          <div className="mb-8">
            <h2 className="font-nichrome font-bold uppercase text-[#171717] leading-[0.95] tracking-[-0.02em] text-[clamp(2rem,4vw,3.4rem)] 2xl:text-[3.8rem] m-0">
              Execution Roadmap
            </h2>
          </div>

          {(() => {
            const phaseData = getPhaseRoadmap(service.slug);
            return phaseData ? (
              <PhaseRoadmap data={phaseData} />
            ) : (
              <ExecutionRoadmap slug={service.slug} steps={service.processSteps} />
            );
          })()}
        </section>

        {/* ============ TECH STACK ============ */}
        <section className="max-w-[1400px] 2xl:max-w-[1560px] mx-auto px-6 sm:px-10 py-10 sm:py-14 2xl:py-16">
          <TechStackShowcase technologies={service.technologies} />
        </section>

        {/* ============ PREV / NEXT SERVICE NAVIGATION ============ */}
        <nav
          aria-label="Service navigation"
          className="max-w-[1400px] 2xl:max-w-[1560px] mx-auto px-6 sm:px-10 pt-6 pb-12"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 2xl:gap-7 [perspective:1200px]">
            <Link
              href={`/services/${prevService.slug}`}
              className="af-card-elevate group rounded-2xl border border-[#171717]/[0.12] bg-[#FFFFFF] p-6 sm:p-8 transition-[transform,box-shadow] duration-200 ease-out [transform:translateZ(8px)] hover:[transform:translateY(-3px)_translateZ(18px)] shadow-[inset_0_2px_8px_rgba(23,23,23,0.05),0_12px_26px_-10px_rgba(23,23,23,0.1)]"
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
              className="af-card-elevate group rounded-2xl border border-[#171717]/[0.12] bg-[#171717] p-6 sm:p-8 sm:text-right transition-[transform,box-shadow] duration-200 ease-out [transform:translateZ(8px)] hover:[transform:translateY(-3px)_translateZ(18px)] shadow-[inset_0_2px_10px_rgba(0,0,0,0.45),0_12px_26px_-10px_rgba(23,23,23,0.16)]"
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
    </ServiceDetailView>
    </>
  );
}
