'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Code2, Sparkles, Palette } from 'lucide-react';
import { servicesData, type ServiceCategory } from '@/data/services';
import styles from '@/components/home/home.module.css';

const categoryIcon: Record<ServiceCategory, React.ReactNode> = {
  BUILD: <Code2 className="h-5 w-5" aria-hidden="true" />,
  AI: <Sparkles className="h-5 w-5" aria-hidden="true" />,
  CREATE: <Palette className="h-5 w-5" aria-hidden="true" />,
};

export function ServicesPreview() {
  const displayServices = servicesData.slice(0, 6);

  return (
    <section
      aria-label="Services preview"
      className="w-full bg-[#F8EEE8] px-4 py-10"
    >
      <div className="mx-auto w-full max-w-lg">
        <div className="text-center">
          <p className={`${styles.eyebrow} text-[#333333]/75`}>Featured Capabilities</p>
          <h2 className={`${styles.displaySection} mt-3 text-[#333333]`}>What We Build</h2>
        </div>

        <div className="mt-10 flex flex-col gap-3.5">
          {displayServices.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="flex min-h-[72px] items-start gap-4 rounded-2xl border border-[#171717]/[0.12] bg-[#FFFFFF] p-4 transition-colors active:border-[#FF5400]"
            >
              <span
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F0E3DA] text-[#C83E00]"
                aria-hidden="true"
              >
                {categoryIcon[service.category]}
              </span>

              <div className="min-w-0 flex-1">
                <p className={`${styles.eyebrow} !text-xs text-[#C83E00]`}>
                  {service.category}
                </p>
                <h3 className="mt-1 text-lg font-bold leading-tight text-[#333333]">
                  {service.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#333333]/75">
                  {service.summary}
                </p>
              </div>

              <ArrowUpRight
                className="mt-1 h-5 w-5 shrink-0 text-[#C83E00]"
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            href="/services"
            className="flex min-h-[48px] w-full max-w-xs items-center justify-between rounded-full bg-black py-1.5 pl-6 pr-1.5 text-sm font-medium text-[#F0E3DA] active:scale-[0.98]"
          >
            <span>View All Services</span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FF5400] text-[#FFFFFF]">
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
