'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { servicesData, ServiceCategory } from '@/data/services';
import { Check } from 'lucide-react';
import { MagneticCta } from '@/components/ui/MagneticCta';
import { SectionHeading } from '@/components/services/SectionHeading';
import { CapabilitiesGraphic, CapabilityCode } from '@/components/services/CapabilitiesGraphic';
import { CategoryAnimation } from '@/components/services/CategoryAnimations';
import { ServiceCardVisual } from '@/components/services/ServiceCardVisual';
import { Footer } from '@/components/layout/Footer';
import { useIsMobile } from '@/lib/useIsMobile';
import { ServicesPageMobile } from '@/mobile/services/ServicesPageMobile';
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
  const isMobile = useIsMobile();
  const [activeCategory, setActiveCategory] = useState<ServiceCategory | 'ALL'>('ALL');

  const filteredServices = useMemo(
    () =>
      activeCategory === 'ALL'
        ? servicesData
        : servicesData.filter((s) => s.category === activeCategory),
    [activeCategory],
  );

  if (isMobile) {
    return <ServicesPageMobile />;
  }

  return (
    <div className="bg-studio-cream min-h-screen text-studio-charcoal">
      <div className="services-content">
        {/* ============ HERO — clean editorial display headline + direct summary ============ */}
        <section className="max-w-[1400px] 2xl:max-w-[1560px] mx-auto px-6 sm:px-10 pt-24 sm:pt-28 pb-4 sm:pb-6 2xl:pt-32 2xl:pb-8">
          <div className="grid grid-cols-1 md:grid-cols-[54%_1fr] xl:grid-cols-[52%_1fr] items-center xl:items-start gap-8 md:gap-6 lg:gap-8 xl:gap-6 2xl:gap-12">
            <div className="min-w-0 xl:pt-8">
              <div className="max-w-5xl text-left space-y-5 xl:space-y-6">
                <h1 aria-label="Engineered for ambitious businesses" className="flex flex-col items-start">
                  <SectionHeading
                    className="block font-nichrome font-bold uppercase tracking-[-0.02em] leading-[1.0] text-[clamp(2.3rem,4.8vw,4.9rem)] xl:text-[clamp(2.7rem,3.9vw,4.3rem)] 2xl:text-[clamp(3.6rem,4vw,5.1rem)] xl:scale-y-[1.22] xl:origin-top-left xl:mb-2.5 select-none"
                    lineClassName="text-[#C83E00]"
                  >
                    Engineered For
                  </SectionHeading>
                  <SectionHeading
                    className="block font-nichrome font-bold uppercase tracking-[-0.02em] leading-[1.0] text-[clamp(2.1rem,4.5vw,4.8rem)] xl:text-[clamp(2.45rem,3.6vw,4rem)] 2xl:text-[clamp(3.3rem,3.7vw,4.7rem)] xl:scale-y-[1.22] xl:origin-top-left xl:mb-2 xl:whitespace-nowrap [text-wrap:balance] select-none"
                    lineClassName="text-[#171717]"
                    ghost
                    ghostClassName="text-[#C83E00]"
                  >
                    Ambitious Businesses
                  </SectionHeading>
                </h1>

                <p
                  className="relative z-10 block max-w-2xl font-montreal text-[15px] lg:text-[16px] xl:text-lg leading-relaxed pt-2"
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
                className="flex flex-wrap xl:flex-nowrap gap-2.5 mt-8 lg:mt-14 xl:mt-28"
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

            <div className="hidden md:block min-w-0 w-full">
              <div className="w-full max-w-[380px] lg:max-w-[460px] xl:max-w-[580px] 2xl:max-w-[660px] ml-auto">
                {activeCategory === 'ALL' ? (
                  <CapabilitiesGraphic category="x" />
                ) : (
                  <CategoryAnimation category={CAPABILITY_MAP[activeCategory] as 'e' | 'a' | 'd'} />
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ============ CAPABILITIES GRID — 2-col vertical cards on md tablet, wide split on lg, 2-col split on xl/2xl ============ */}
        <section className="max-w-[1400px] 2xl:max-w-[1560px] mx-auto px-6 sm:px-10 pt-4 sm:pt-6" aria-label="All services">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-6 2xl:gap-8 [perspective:1200px]">
            {filteredServices.map((service) => (
              <article
                key={service.slug}
                className="af-card-elevate grid grid-cols-1 lg:grid-cols-[34%_66%] xl:grid-cols-[38%_62%] rounded-2xl overflow-hidden border border-[#171717]/[0.12] bg-[#FFFFFF] transition-[transform,box-shadow] duration-200 ease-out xl:[transform:translateZ(12px)] xl:hover:[transform:translateY(-4px)_translateZ(22px)] shadow-[inset_0_2px_10px_rgba(23,23,23,0.06),inset_0_-1px_0_rgba(255,255,255,0.7),0_14px_30px_-10px_rgba(23,23,23,0.12),0_4px_10px_-2px_rgba(23,23,23,0.06)] hover:shadow-[inset_0_2px_12px_rgba(23,23,23,0.08),inset_0_-1px_0_rgba(255,255,255,0.8),0_22px_40px_-12px_rgba(23,23,23,0.16),0_6px_14px_-2px_rgba(23,23,23,0.08)]"
              >
                {/* Left dark panel: title + text-free contained animation + white CTA pill */}
                <div className="bg-[#171717] text-[#FFFFFF] p-6 sm:p-7 flex flex-col justify-between min-h-[260px] lg:min-h-[300px] xl:min-h-[340px] shadow-[inset_-10px_0_20px_-10px_rgba(0,0,0,0.45),inset_0_2px_10px_rgba(0,0,0,0.35)]">
                  <h2 className="font-nichrome font-bold uppercase text-2xl sm:text-[1.65rem] leading-[1.04] tracking-[-0.01em] text-[#FFFFFF] m-0">
                    {service.title}
                  </h2>

                  <ServiceCardVisual slug={service.slug} />

                  <div>
                    <MagneticCta
                      href={`/services/${service.slug}`}
                      label="Explore Capability"
                      className="!bg-[#FFFFFF] !text-[#171717] hover:!bg-[#C83E00] hover:!text-[#FFFFFF]"
                    />
                  </div>
                </div>

                {/* Right white panel: overview + 3 checkmark expertise items */}
                <div className="bg-[#FFFFFF] p-6 sm:p-7 flex flex-col justify-center shadow-[inset_6px_0_16px_-10px_rgba(23,23,23,0.08)]">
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

