'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Code2, Cpu, Palette } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { ServiceCategory } from '@/data/services';
import type { ServicesPathProps } from '@/desktop/services/ServicesPath';

const CATEGORY_LABELS: Record<ServiceCategory, string> = {
  BUILD: 'Engineering & Apps',
  AI: 'AI & Autonomous Agents',
  CREATE: 'Design & Visual Systems',
};

const CATEGORY_ICONS: Record<ServiceCategory, LucideIcon> = {
  BUILD: Code2,
  AI: Cpu,
  CREATE: Palette,
};

export const ServicesPath: React.FC<ServicesPathProps> = ({ services }) => {
  if (!services || services.length === 0) return null;

  return (
    <div className="px-5 py-6">
      <ol className="relative pl-7 space-y-4 before:content-[''] before:absolute before:left-[15px] before:top-3 before:bottom-3 before:w-[3px] before:rounded-full before:bg-[#FF5400]/25">
        {services.map((service, index) => {
          const Icon = CATEGORY_ICONS[service.category];
          return (
            <li key={service.slug} className="relative">
              <span
                className="absolute -left-7 top-4 w-8 h-8 rounded-full bg-[#FF5400] text-[#FFFFFF] flex items-center justify-center shadow-sm"
                aria-hidden="true"
              >
                <Icon className="w-4 h-4" strokeWidth={2.2} />
              </span>

              <Link
                href={`/services/${service.slug}`}
                aria-label={`${service.title} — view service details`}
                className="block rounded-2xl bg-[#FFFFFF] border border-[#171717]/[0.12] p-4 min-h-[44px] active:border-[#FF5400] transition-colors"
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <div className="flex items-center gap-2">
                    <span className="font-nichrome text-lg text-[#C83E00] leading-none">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#333333]/65">
                      {CATEGORY_LABELS[service.category]}
                    </span>
                  </div>
                  <span className="w-8 h-8 rounded-full bg-[#F0E3DA] text-[#C83E00] flex items-center justify-center shrink-0">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>

                <h3 className="font-nichrome uppercase text-2xl leading-[0.98] text-[#333333]">
                  {service.title}
                </h3>

                <p className="mt-2 rounded-xl bg-[#F0E3DA]/70 px-3 py-2 font-montreal text-xs leading-relaxed text-[#333333]/85">
                  {service.summary}
                </p>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
};

export default ServicesPath;
