'use client';

import React from 'react';
import { getTechMeta, type TechStackShowcaseProps } from '@/desktop/services/TechStackShowcase';

export const TechStackShowcase: React.FC<TechStackShowcaseProps> = ({ technologies }) => {
  return (
    <div className="pt-2 px-1">
      <div className="border-b border-[#171717]/[0.12] pb-4 mb-5">
        <span className="block font-montreal text-xs uppercase tracking-[0.16em] font-medium text-[#333333]/65 mb-2">
          Toolbox
        </span>
        <h2 className="font-nichrome uppercase text-[#333333] leading-[0.94] tracking-[-0.02em] text-[clamp(1.7rem,8vw,2.4rem)]">
          Technologies &amp; Infrastructure Stack
        </h2>
        <p className="mt-2 font-montreal text-xs text-[#333333]/70 leading-relaxed">
          Battle-tested engineering tooling, frameworks, and cloud infrastructure.
        </p>
      </div>

      <ul className="grid grid-cols-2 gap-2.5 list-none m-0 p-0">
        {technologies.map((tech) => {
          const meta = getTechMeta(tech);
          const Icon = meta.icon;

          return (
            <li
              key={tech}
              className="flex items-center gap-2.5 rounded-2xl border border-[#171717]/[0.12] bg-[#F0E3DA]/60 px-3 py-3 min-h-[48px]"
            >
              <span className="w-8 h-8 shrink-0 rounded-full bg-[#FFFFFF] border border-[#FF5400]/35 text-[#C83E00] flex items-center justify-center">
                <Icon className="w-3.5 h-3.5" />
              </span>
              <p className="font-montreal text-xs font-medium text-[#333333] leading-tight m-0">
                {tech}
              </p>
            </li>
          );
        })}
      </ul>
    </div>
  );
};
