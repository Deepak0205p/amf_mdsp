'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Code2, Sparkles, Palette } from 'lucide-react';
import { servicesData, type ServiceCategory } from '@/data/services';
import styles from '@/common/styles/home.module.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const categoryIcon: Record<ServiceCategory, React.ReactNode> = {
  BUILD: <Code2 className="h-5 w-5" aria-hidden="true" />,
  AI: <Sparkles className="h-5 w-5" aria-hidden="true" />,
  CREATE: <Palette className="h-5 w-5" aria-hidden="true" />,
};

export function ServicesPreview() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const cards = Array.from(root.querySelectorAll<HTMLElement>('[data-svc-card]'));
      gsap.set(cards, { opacity: 0, y: 22 });

      gsap.to(cards, {
        opacity: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: root,
          start: 'top 78%',
          once: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  const displayServices = servicesData.slice(0, 6);

  return (
    <section
      ref={rootRef}
      aria-label="Services preview"
      className="w-full select-none border-t border-[#171717]/[0.12] bg-[#F8EEE8] py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-[1600px] px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className={`${styles.eyebrow} mb-3 text-[#C83E00]`}>
              Featured Capabilities
            </p>
            <h2 className={`${styles.displaySection} text-[#333333]`}>
              What We Build
            </h2>
          </div>

          <Link
            href="/services"
            className="group inline-flex items-center gap-2 self-start rounded-full bg-[#171717] py-1.5 pl-5 pr-1.5 text-sm font-medium text-[#F0E3DA] transition-colors duration-200 hover:bg-[#C83E00] md:self-auto"
          >
            <span>View All Services</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FF5400] text-[#171717] transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {displayServices.map((service, idx) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              data-svc-card
              className="group flex flex-col justify-between rounded-2xl border border-[#171717]/[0.1] bg-white/80 p-7 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[#FF5400]/45 hover:bg-white hover:shadow-[0_18px_40px_-18px_rgba(200,62,0,0.2)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C83E00]"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F0E3DA] text-[#C83E00] transition-colors duration-300 group-hover:bg-[#FF5400] group-hover:text-white">
                      {categoryIcon[service.category]}
                    </span>
                    <span className="rounded-full bg-[#F8EEE8] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-[#5C524B]">
                      {service.category}
                    </span>
                  </div>

                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#171717]/12 text-[#333333] transition-all duration-300 group-hover:border-[#FF5400] group-hover:bg-[#FF5400] group-hover:text-white">
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </span>
                </div>

                <h3 className="mt-7 font-nichrome text-3xl uppercase leading-[0.98] tracking-normal text-[#171717] transition-colors duration-300 group-hover:text-[#C83E00]">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#4A433E]">
                  {service.summary}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#171717]/[0.08] pt-4">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#5C524B]">
                  0{idx + 1}
                </span>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#C83E00] opacity-80 transition-opacity duration-300 group-hover:opacity-100">
                  Explore scope →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
