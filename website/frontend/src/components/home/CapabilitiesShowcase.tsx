'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Code2, Smartphone, Sparkles } from 'lucide-react';
import styles from '@/common/styles/home.module.css';

const CAPABILITIES = [
  {
    id: 'web',
    num: '01',
    label: 'Websites & Web Apps',
    slug: '/services/website-development',
    headline: 'Sub-second sites & full-stack web apps built from scratch.',
    metricValue: '99+',
    metricLabel: 'Lighthouse Performance',
    deliverables: ['Next.js & React App Router', 'Custom GSAP & 3D Motion', 'Edge-Cached Global Delivery'],
    icon: Code2,
  },
  {
    id: 'mobile',
    num: '02',
    label: 'Mobile Applications',
    slug: '/services/mobile-app-development',
    headline: 'Fluid cross-platform iOS & Android apps users love to open.',
    metricValue: '60fps',
    metricLabel: 'Native-Grade Smoothness',
    deliverables: ['React Native & Flutter', 'Offline-First Sync & Auth', 'App Store & Play Store Launch'],
    icon: Smartphone,
  },
  {
    id: 'ai',
    num: '03',
    label: 'AI Agents & Automation',
    slug: '/services/ai-agents',
    headline: 'Practical AI workflows that eliminate repetitive manual work.',
    metricValue: '24/7',
    metricLabel: 'Autonomous Execution',
    deliverables: ['Custom LLM & RAG Pipelines', 'CRM, Slack & API Integrations', 'Human-in-the-Loop Guardrails'],
    icon: Sparkles,
  },
] as const;

export function CapabilitiesShowcase() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = CAPABILITIES[activeIdx];
  const Icon = current.icon;

  return (
    <section
      aria-label="Core capabilities"
      className="w-full select-none border-t border-[#171717]/[0.1] bg-[#F8EEE8] px-6 py-16 lg:px-8 lg:py-20"
    >
      <div className="mx-auto w-full max-w-[1600px]">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className={`${styles.displaySection} text-[#171717]`}>
            What We Engineer
          </h2>
          <Link
            href="/services"
            className="group inline-flex items-center gap-2 self-start font-mono text-xs font-semibold uppercase tracking-wider text-[#C83E00] transition-colors hover:text-[#171717] md:self-auto"
          >
            <span>Explore All Services</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Interactive selector tabs */}
          <div className="flex flex-col gap-3 lg:col-span-5">
            {CAPABILITIES.map((cap, idx) => {
              const isActive = idx === activeIdx;
              const TabIcon = cap.icon;
              return (
                <button
                  key={cap.id}
                  type="button"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                  className={`group flex items-center justify-between gap-4 rounded-2xl border p-5 text-left transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive
                      ? 'border-[#FF5400]/50 bg-white shadow-[0_16px_36px_-18px_rgba(200,62,0,0.22)]'
                      : 'border-[#171717]/[0.1] bg-white/55 hover:bg-white/85'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={`font-mono text-xs font-bold tabular-nums transition-colors ${
                        isActive ? 'text-[#C83E00]' : 'text-[#5C524B]/70'
                      }`}
                    >
                      {cap.num}
                    </span>
                    <span className="font-nichrome text-2xl uppercase leading-none text-[#171717] sm:text-3xl">
                      {cap.label}
                    </span>
                  </div>
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 ${
                      isActive
                        ? 'bg-[#FF5400] text-white'
                        : 'bg-[#F0E3DA] text-[#C83E00]'
                    }`}
                  >
                    <TabIcon className="h-4 w-4" aria-hidden="true" />
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right: Live interactive detail stage */}
          <div className="lg:col-span-7">
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-[#171717]/[0.1] bg-white p-8 shadow-[0_20px_50px_-24px_rgba(23,23,23,0.1)] lg:p-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#FAE3E2]/80 blur-2xl"
              />

              <div className="relative z-10 flex flex-wrap items-start justify-between gap-6">
                <div className="max-w-lg">
                  <div className="inline-flex items-center gap-2 rounded-full bg-[#FAE3E2] px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#C83E00]">
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{current.label}</span>
                  </div>
                  <h3 className="mt-5 font-nichrome text-3xl uppercase leading-[0.98] text-[#171717] sm:text-4xl">
                    {current.headline}
                  </h3>
                </div>

                <div className="rounded-2xl border border-[#171717]/[0.08] bg-[#F8EEE8] px-5 py-4 text-right">
                  <span className="block font-nichrome text-4xl leading-none text-[#FF5400]">
                    {current.metricValue}
                  </span>
                  <span className="mt-1 block font-mono text-[10px] uppercase tracking-wider text-[#5C524B]">
                    {current.metricLabel}
                  </span>
                </div>
              </div>

              <div className="relative z-10 mt-8 flex flex-col justify-between gap-6 border-t border-[#171717]/[0.08] pt-6 sm:flex-row sm:items-center">
                <div className="flex flex-wrap gap-2">
                  {current.deliverables.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[#171717]/12 bg-[#F8EEE8]/75 px-3.5 py-1.5 text-xs font-medium text-[#333333]"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <Link
                  href={current.slug}
                  className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-[#171717] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors duration-200 hover:bg-[#FF5400] hover:text-[#171717]"
                >
                  <span>View Scope</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
