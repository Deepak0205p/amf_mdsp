'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { servicesData, ServiceCategory } from '@/data/services';
import { ArrowUpRight, Check } from 'lucide-react';
import { MagneticCta } from '@/components/ui/MagneticCta';
import { SectionHeading } from '@/components/services/SectionHeading';
import { CapabilitiesGraphic, CapabilityCode } from '@/components/services/CapabilitiesGraphic';
import { CategoryAnimation } from '@/components/services/CategoryAnimations';
import { ServiceCardVisual } from '@/components/services/ServiceCardVisual';
import { Footer } from '@/components/layout/Footer';
import strokeStyles from '@/common/styles/strokeNavLink.module.css';

const CAPABILITY_MAP: Record<ServiceCategory | 'ALL', CapabilityCode> = {
  ALL: 'x',
  BUILD: 'e',
  AI: 'a',
  CREATE: 'd',
};

const SQUIGGLE_PATH =
  'M0 21.5571C0 21.5571 6.56744 2.8501 15.4762 4.44988C25.7691 6.2982 5.66141 21.3471 12.5002 29.1915C22.9246 41.1486 29.3907 -7.93025 42.4603 1.12139C53.3211 8.6432 27.1823 26.7575 37.6982 34.7461C50.754 44.6641 58.0718 -7.92618 67.2619 5.59531C72.4564 13.2381 57.9637 30.3713 67.2619 30.3713C70.8333 30.3713 75 19.753 75 19.753';

const STROKE_WIDTH = 36;

function CategoryStrokeButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  const rootRef = useRef<HTMLButtonElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    const path = pathRef.current;
    if (!root || !path) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let length = 0;
    try {
      length = path.getTotalLength();
    } catch {
      length = 0;
    }
    if (!length) return;

    gsap.set(path, {
      strokeDasharray: length,
      strokeDashoffset: length,
      strokeWidth: 0,
    });

    const tl = gsap.timeline({
      paused: true,
      defaults: { ease: 'power1.inOut' },
    });

    tl.to(path, {
      strokeDashoffset: 0,
      strokeWidth: STROKE_WIDTH,
      duration: 0.5,
    });

    const handleEnter = () => {
      if (prefersReducedMotion) {
        tl.progress(1);
        return;
      }
      tl.timeScale(1).play();
    };

    const handleLeave = () => {
      if (prefersReducedMotion) {
        tl.progress(0);
        return;
      }
      tl.timeScale(1.4).reverse();
    };

    root.addEventListener('mouseenter', handleEnter);
    root.addEventListener('mouseleave', handleLeave);

    return () => {
      root.removeEventListener('mouseenter', handleEnter);
      root.removeEventListener('mouseleave', handleLeave);
      tl.kill();
    };
  }, []);

  return (
    <button
      ref={rootRef}
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`${strokeStyles.link} ${active ? strokeStyles.linkActive : ''}`}
    >
      <span className={strokeStyles.stroke} aria-hidden="true">
        <svg width="100%" height="100%" viewBox="0 0 75 36" preserveAspectRatio="none" fill="none">
          <path
            ref={pathRef}
            d={SQUIGGLE_PATH}
            stroke="currentColor"
            strokeWidth={STROKE_WIDTH}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      </span>
      <span className={strokeStyles.label}>{children}</span>
    </button>
  );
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
        <section className="max-w-[1400px] mx-auto px-6 sm:px-10 pt-24 sm:pt-28 pb-4 sm:pb-6">
          <div className="grid grid-cols-1 xl:grid-cols-[52%_1fr] items-start gap-8 xl:gap-6">
            <div className="min-w-0 xl:pt-8">
              <div className="max-w-5xl text-left space-y-6">
                <h1 aria-label="Engineered for ambitious businesses" className="flex flex-col items-start">
                  <SectionHeading
                    className="block font-nichrome font-bold uppercase tracking-[-0.02em] leading-[1.0] text-[clamp(2.5rem,5.4vw,4.9rem)] xl:text-[clamp(2.7rem,3.9vw,4.3rem)] xl:scale-y-[1.22] xl:origin-top-left xl:mb-2.5 select-none"
                    lineClassName="text-[#C83E00]"
                  >
                    Engineered For
                  </SectionHeading>
                  <SectionHeading
                    className="block font-nichrome font-bold uppercase tracking-[-0.02em] leading-[1.0] text-[clamp(2.3rem,5.2vw,4.8rem)] xl:text-[clamp(2.45rem,3.6vw,4rem)] xl:scale-y-[1.22] xl:origin-top-left xl:mb-2 whitespace-nowrap select-none"
                    lineClassName="text-[#171717]"
                    ghost
                    ghostClassName="text-[#C83E00]"
                  >
                    Ambitious Businesses
                  </SectionHeading>
                </h1>

                <p
                  className="relative z-10 block max-w-2xl font-montreal text-base sm:text-lg leading-relaxed pt-2"
                  style={{ color: '#333333', opacity: 1 }}
                >
                  From high-speed custom websites and cross-platform mobile apps to practical AI agents,
                  workflow automations, branding, and growth systems—we scope every engagement clearly,
                  build from scratch with clean architecture, and ship reliable digital infrastructure you
                  fully own.
                </p>
              </div>

              {/* Category filter pills matching navbar StrokeNavLink style */}
              <div
                className="flex flex-wrap xl:flex-nowrap gap-2.5 mt-16 xl:mt-28"
                role="group"
                aria-label="Filter services by discipline"
              >
                {categories.map((cat) => (
                  <CategoryStrokeButton
                    key={cat.id}
                    active={activeCategory === cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                  >
                    {cat.label}
                  </CategoryStrokeButton>
                ))}
              </div>
            </div>

            <div className="hidden xl:block min-w-0 w-full">
              <div className="w-full max-w-[580px] ml-auto">
                {activeCategory === 'ALL' ? (
                  <CapabilitiesGraphic category="x" />
                ) : (
                  <CategoryAnimation category={CAPABILITY_MAP[activeCategory] as 'e' | 'a' | 'd'} />
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ============ CAPABILITIES GRID — split dark/light editorial cards ============ */}
        <section className="max-w-[1400px] mx-auto px-6 sm:px-10 pt-4 sm:pt-6" aria-label="All services">
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            {filteredServices.map((service) => (
              <article
                key={service.slug}
                className="grid grid-cols-1 sm:grid-cols-[38%_62%] rounded-2xl overflow-hidden border border-[#171717]/[0.12] bg-[#FFFFFF]"
              >
                {/* Left dark panel: full-bleed animation covering entire black area */}
                <div className="relative overflow-hidden bg-[#171717] text-[#FFFFFF] p-6 sm:p-7 flex flex-col justify-between min-h-[340px]">
                  <ServiceCardVisual slug={service.slug} />

                  <h2 className="relative z-10 font-nichrome font-bold uppercase text-2xl sm:text-[1.65rem] leading-[1.04] tracking-[-0.01em] text-[#FFFFFF] m-0">
                    {service.title}
                  </h2>

                  <div className="relative z-10 pt-4">
                    <Link
                      href={`/services/${service.slug}`}
                      className="group inline-flex items-center gap-2 rounded-full bg-[#FFFFFF] px-5 py-2.5 font-montreal text-xs font-semibold text-[#171717] transition-all duration-180 hover:bg-[#FF5400] active:scale-[0.98] whitespace-nowrap"
                    >
                      <span>Explore Capability</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-180 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>
                </div>

                {/* Right white panel: overview + 3 checkmark expertise items */}
                <div className="bg-[#FFFFFF] p-6 sm:p-7 flex flex-col justify-center">
                  <p
                    className="font-montreal text-sm leading-relaxed mb-6"
                    style={{ color: '#333333', opacity: 1 }}
                  >
                    {service.overview}
                  </p>

                  <ul className="space-y-4 list-none p-0 m-0">
                    {service.whatWeOffer.slice(0, 3).map((item) => (
                      <li key={item.title} className="flex items-start gap-2.5">
                        <Check
                          className="w-4 h-4 text-[#C83E00] shrink-0 mt-0.5 stroke-[2.5]"
                          aria-hidden="true"
                        />
                        <div className="font-montreal text-sm leading-snug">
                          <p className="font-semibold text-[#171717] m-0 mb-0.5">{item.title}</p>
                          <p className="text-[#5C524B] text-[13px] leading-relaxed m-0">
                            {item.description}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ============ Closing CTA ============ */}
        <section
          aria-labelledby="services-next-step-heading"
          className="w-full min-h-[560px] px-6 py-24 bg-[#F7EEE8] text-[#333230] flex flex-col items-center justify-center text-center overflow-x-hidden"
        >
          <h2
            id="services-next-step-heading"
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

