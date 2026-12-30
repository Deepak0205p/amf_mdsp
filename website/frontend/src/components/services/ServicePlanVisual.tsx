'use client';

import React, { useEffect, useState } from 'react';
import { getServiceDiagram, type ServiceDiagramConfig } from '@/data/serviceDiagrams';

export interface ProcessStepItem {
  step: string;
  title: string;
  description: string;
}

interface ServicePlanVisualProps {
  slug?: string;
  title?: string;
  steps?: ProcessStepItem[];
  indexLabel?: string;
}

const STEP_DURATION_MS = 2500;

// Curved beige connector paths in viewBox 0 0 560 400 centered at (280, 200)
const CONNECTORS = [
  'M 244 176 Q 170 156 126 106', // 1: top-left
  'M 316 176 Q 390 156 434 106', // 2: top-right
  'M 316 224 Q 390 244 434 294', // 3: bottom-right
  'M 244 224 Q 170 244 126 294', // 4: bottom-left
];

const CARD_POSITIONS = [
  'md:top-[18px] md:left-0',      // 1: top-left
  'md:top-[18px] md:right-0',     // 2: top-right
  'md:bottom-[18px] md:right-0',  // 3: bottom-right
  'md:bottom-[18px] md:left-0',   // 4: bottom-left
];

function HubIcon({ icon }: { icon: ServiceDiagramConfig['hubIcon'] }) {
  switch (icon) {
    case 'globe':
      return (
        <svg viewBox="0 0 24 24" className="h-9 w-9" fill="none" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18" />
          <path d="M12 3a13 13 0 0 1 0 18a13 13 0 0 1 0-18" />
        </svg>
      );
    case 'smartphone':
      return (
        <svg viewBox="0 0 24 24" className="h-9 w-9" fill="none" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="7" y="3" width="10" height="18" rx="2" />
          <path d="M11 18h2" />
        </svg>
      );
    case 'sparkles':
      return (
        <svg viewBox="0 0 24 24" className="h-9 w-9" fill="none" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z" />
        </svg>
      );
    case 'workflow':
      return (
        <svg viewBox="0 0 24 24" className="h-9 w-9" fill="none" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="4" width="6" height="6" rx="1.5" />
          <rect x="15" y="14" width="6" height="6" rx="1.5" />
          <path d="M9 7h4v10h2" />
        </svg>
      );
    case 'video':
      return (
        <svg viewBox="0 0 24 24" className="h-9 w-9" fill="none" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="6" width="13" height="12" rx="2" />
          <path d="M16 10l5-3v10l-5-3" />
        </svg>
      );
    case 'file-text':
      return (
        <svg viewBox="0 0 24 24" className="h-9 w-9" fill="none" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6 3h9l4 4v14H6z" />
          <path d="M9 12h6M9 16h4" />
        </svg>
      );
    case 'layout':
      return (
        <svg viewBox="0 0 24 24" className="h-9 w-9" fill="none" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="M3 9h18M9 9v11" />
        </svg>
      );
    case 'award':
      return (
        <svg viewBox="0 0 24 24" className="h-9 w-9" fill="none" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="9" r="5" />
          <path d="M9 13.5L8 21l4-2l4 2l-1-7.5" />
        </svg>
      );
    case 'megaphone':
      return (
        <svg viewBox="0 0 24 24" className="h-9 w-9" fill="none" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 11v2a2 2 0 0 0 2 2h2l9 4V5l-9 4H6a2 2 0 0 0-2 2z" />
        </svg>
      );
    case 'search':
      return (
        <svg viewBox="0 0 24 24" className="h-9 w-9" fill="none" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="11" cy="11" r="6" />
          <path d="M20 20l-4.5-4.5" />
        </svg>
      );
  }
}

function CardMockup({
  mockup,
  isActive,
  reducedMotion,
}: {
  mockup: string;
  isActive: boolean;
  reducedMotion: boolean;
}) {
  const animate = isActive && !reducedMotion;

  if (mockup === 'web-sitemap') {
    return (
      <svg viewBox="0 0 160 88" className="w-full h-auto block" fill="none" aria-hidden="true">
        <rect x="0" y="0" width="160" height="88" rx="8" fill="#F7EEE7" />
        {/* Connector lines */}
        <path d="M80 28 V42 M32 42 H128 M32 42 V54 M80 42 V54 M128 42 V54" stroke="#1D1C1A" strokeOpacity="0.25" strokeWidth="2" strokeLinecap="round" />
        {/* Root node */}
        <rect x="58" y="12" width="44" height="16" rx="4" fill="#1D1C1A" />
        <rect x="66" y="18" width="28" height="4" rx="2" fill="#FFFFFF" fillOpacity="0.85" />
        {/* Child nodes */}
        <rect
          x="14"
          y="54"
          width="36"
          height="20"
          rx="4"
          fill={isActive ? '#C84100' : '#E6D5CA'}
          className={animate ? 'af-node-pulse-1' : ''}
        />
        <rect
          x="62"
          y="54"
          width="36"
          height="20"
          rx="4"
          fill={isActive ? '#C84100' : '#E6D5CA'}
          fillOpacity={isActive ? '0.7' : '1'}
          className={animate ? 'af-node-pulse-2' : ''}
        />
        <rect
          x="110"
          y="54"
          width="36"
          height="20"
          rx="4"
          fill="#E6D5CA"
          className={animate ? 'af-node-pulse-3' : ''}
        />
        <rect x="22" y="62" width="20" height="4" rx="2" fill="#FFFFFF" fillOpacity={isActive ? '0.95' : '0.8'} />
        <rect x="70" y="62" width="20" height="4" rx="2" fill="#FFFFFF" fillOpacity={isActive ? '0.95' : '0.8'} />
        <rect x="118" y="62" width="20" height="4" rx="2" fill="#1D1C1A" fillOpacity="0.25" />
      </svg>
    );
  }

  if (mockup === 'web-wireframe') {
    return (
      <svg viewBox="0 0 160 88" className="w-full h-auto block" fill="none" aria-hidden="true">
        <rect x="0" y="0" width="160" height="88" rx="8" fill="#F7EEE7" />
        {/* Page frame */}
        <rect x="12" y="10" width="136" height="68" rx="6" fill="#FFFFFF" stroke="#E6D5CA" strokeWidth="1.5" />
        {/* Header bar */}
        <rect
          x="12"
          y="10"
          width="136"
          height="14"
          rx="6"
          fill="#1D1C1A"
        />
        <circle cx="22" cy="17" r="2.2" fill="#C84100" />
        <circle cx="30" cy="17" r="2.2" fill="#E6D5CA" />
        <circle cx="38" cy="17" r="2.2" fill="#E6D5CA" />
        {/* Left text blocks */}
        <rect x="22" y="34" width="54" height="6" rx="3" fill={isActive ? '#1D1C1A' : '#D9CFC8'} className="transition-colors duration-500" />
        <rect x="22" y="44" width="66" height="4" rx="2" fill={isActive ? '#E6D5CA' : '#E6DFDA'} className="transition-colors duration-500" />
        {/* CTA button turning orange */}
        <rect
          x="22"
          y="56"
          width="38"
          height="12"
          rx="6"
          fill={isActive ? '#C84100' : '#D9CFC8'}
          className={animate ? 'af-color-fill' : 'transition-colors duration-500'}
        />
        {/* Right hero image box turning coloured */}
        <rect
          x="98"
          y="32"
          width="40"
          height="36"
          rx="5"
          fill={isActive ? '#E6D5CA' : '#ECE7E3'}
          className="transition-colors duration-500"
        />
        <circle
          cx="118"
          cy="47"
          r="8"
          fill={isActive ? '#C84100' : '#CFC5BE'}
          className={animate ? 'af-color-fill' : 'transition-colors duration-500'}
        />
        <path d="M104 64 L114 55 L122 61 L128 57 L134 64" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (mockup === 'web-code') {
    return (
      <svg viewBox="0 0 160 88" className="w-full h-auto block" fill="none" aria-hidden="true">
        <rect x="0" y="0" width="160" height="88" rx="8" fill="#1D1C1A" />
        {/* Browser dots */}
        <circle cx="16" cy="14" r="2.5" fill="#C84100" />
        <circle cx="25" cy="14" r="2.5" fill="#E6D5CA" fillOpacity="0.6" />
        <circle cx="34" cy="14" r="2.5" fill="#E6D5CA" fillOpacity="0.35" />
        <rect x="46" y="11" width="98" height="6" rx="3" fill="#FFFFFF" fillOpacity="0.12" />
        {/* Code lines */}
        <rect x="16" y="30" width="28" height="5" rx="2.5" fill="#C84100" className={animate ? 'af-code-line-1' : ''} />
        <rect x="48" y="30" width="54" height="5" rx="2.5" fill="#E6D5CA" fillOpacity="0.8" className={animate ? 'af-code-line-1' : ''} />

        <rect x="26" y="42" width="42" height="5" rx="2.5" fill="#FFFFFF" fillOpacity="0.8" className={animate ? 'af-code-line-2' : ''} />
        <rect x="72" y="42" width="32" height="5" rx="2.5" fill="#C84100" className={animate ? 'af-code-line-2' : ''} />

        <rect x="26" y="54" width="66" height="5" rx="2.5" fill="#E6D5CA" fillOpacity="0.55" className={animate ? 'af-code-line-3' : ''} />
        <rect x="96" y="54" width="24" height="5" rx="2.5" fill="#FFFFFF" fillOpacity="0.45" className={animate ? 'af-code-line-3' : ''} />

        <rect x="16" y="66" width="44" height="5" rx="2.5" fill="#C84100" className={animate ? 'af-code-line-4' : ''} />
      </svg>
    );
  }

  if (mockup === 'web-launch') {
    return (
      <svg viewBox="0 0 160 88" className="w-full h-auto block" fill="none" aria-hidden="true">
        <rect x="0" y="0" width="160" height="88" rx="8" fill="#F7EEE7" />
        {/* Live site card */}
        <rect x="12" y="10" width="136" height="68" rx="6" fill="#FFFFFF" stroke="#E6D5CA" strokeWidth="1.5" />
        {/* Address bar */}
        <rect x="20" y="18" width="90" height="8" rx="4" fill="#F7EEE7" />
        <circle cx="26" cy="22" r="2" fill="#1F8A4C" />
        {/* Body preview */}
        <rect x="20" y="36" width="62" height="7" rx="3.5" fill="#1D1C1A" />
        <rect x="20" y="48" width="48" height="5" rx="2.5" fill="#E6D5CA" />
        <rect x="20" y="58" width="34" height="10" rx="5" fill="#C84100" />
        {/* Green tick badge */}
        <g className={animate ? 'af-tick-pop' : ''}>
          <circle cx="116" cy="50" r="16" fill="#1F8A4C" />
          <path
            d="M108.5 50.5 L113.5 55.5 L123.5 45"
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </svg>
    );
  }

  // Minimal flat placeholder for the remaining 9 services pending Websites approval
  return (
    <svg viewBox="0 0 160 88" className="w-full h-auto block" fill="none" aria-hidden="true">
      <rect x="0" y="0" width="160" height="88" rx="8" fill="#F7EEE7" />
      <rect x="18" y="18" width="76" height="8" rx="4" fill="#1D1C1A" fillOpacity={isActive ? '0.9' : '0.25'} />
      <rect x="18" y="34" width="124" height="6" rx="3" fill="#E6D5CA" />
      <rect x="18" y="46" width="96" height="6" rx="3" fill="#E6D5CA" />
      <rect x="18" y="60" width="44" height="10" rx="5" fill={isActive ? '#C84100' : '#D9CFC8'} />
    </svg>
  );
}

export function ServicePlanVisual({ slug }: ServicePlanVisualProps) {
  const config = getServiceDiagram(slug ?? 'website-development');
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (reducedMotion || isPaused) return;
    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % config.cards.length);
    }, STEP_DURATION_MS);
    return () => window.clearInterval(id);
  }, [reducedMotion, isPaused, config.cards.length]);

  const activePath = CONNECTORS[activeIdx] ?? CONNECTORS[0];

  return (
    <div
      role="img"
      aria-label={config.alt}
      className="af-diagram relative w-full max-w-[560px] mx-auto select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsPaused(false);
        }
      }}
    >
      {/* Desktop: radial hub with 4 curved connectors */}
      <div className="hidden md:block relative h-[400px] w-full">
        <svg
          viewBox="0 0 560 400"
          className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          fill="none"
          aria-hidden="true"
        >
          {/* Dotted orange orbit */}
          <circle
            cx="280"
            cy="200"
            r="74"
            stroke="#C84100"
            strokeOpacity="0.45"
            strokeWidth="1.5"
            strokeDasharray="3 7"
          />

          {/* Thin curved beige connectors */}
          {CONNECTORS.map((d, idx) => (
            <path
              key={idx}
              d={d}
              stroke="#E6D5CA"
              strokeWidth="2"
              strokeLinecap="round"
            />
          ))}

          {/* Active connector highlighted */}
          <path
            d={activePath}
            stroke="#C84100"
            strokeOpacity="0.55"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Small orange pulse travelling along the active connector */}
          {!reducedMotion && (
            <circle r="4.5" fill="#C84100">
              <animateMotion
                key={`${slug}-${activeIdx}`}
                dur="1.4s"
                repeatCount="1"
                fill="freeze"
                path={activePath}
              />
            </circle>
          )}
        </svg>

        {/* Center hub circle with pale halo */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
          <span className="h-28 w-28 rounded-full bg-[#C84100]/12 absolute" />
          <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-[#C84100]">
            <HubIcon icon={config.hubIcon} />
          </span>
        </div>

        {/* 4 cards around the hub, clockwise from top-left */}
        <ol className="relative z-10 h-full w-full list-none m-0 p-0">
          {config.cards.map((card, idx) => {
            const isActive = idx === activeIdx;
            return (
              <li
                key={card.id}
                className={`absolute w-[184px] m-0 p-0 ${CARD_POSITIONS[idx]}`}
              >
                <button
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-current={isActive ? 'step' : undefined}
                  className={`flex w-full flex-col rounded-2xl bg-[#FFFFFF] p-2.5 text-left border transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C84100] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F7EEE7] ${
                    isActive
                      ? 'border-[#C84100]/50 shadow-[0_14px_28px_-12px_rgba(29,28,26,0.2)]'
                      : 'border-[#E6D5CA] shadow-[0_8px_20px_-14px_rgba(29,28,26,0.14)] hover:border-[#C84100]/30'
                  }`}
                >
                  <CardMockup mockup={card.mockup} isActive={isActive} reducedMotion={reducedMotion} />
                  <div className="mt-2.5 flex items-center gap-2 px-1 pb-0.5">
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-nichrome text-[11px] font-bold tabular-nums transition-colors duration-300 ${
                        isActive ? 'bg-[#C84100] text-[#FFFFFF]' : 'bg-[#F7EEE7] text-[#1D1C1A]'
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <span className="font-nichrome text-sm font-bold text-[#1D1C1A] tracking-[0.02em]">
                      {card.label}
                    </span>
                  </div>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Mobile: hub on top, cards stacked in a vertical timeline */}
      <div className="md:hidden flex flex-col items-center">
        <div className="relative mb-6 flex items-center justify-center">
          <span className="h-24 w-24 rounded-full bg-[#C84100]/12 absolute" />
          <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-[#C84100]">
            <HubIcon icon={config.hubIcon} />
          </span>
        </div>

        <ol className="relative w-full space-y-4 list-none m-0 p-0 pl-8 border-l-2 border-[#E6D5CA]">
          {config.cards.map((card, idx) => {
            const isActive = idx === activeIdx;
            return (
              <li key={`${card.id}-m`} className="relative m-0 p-0">
                <span
                  aria-hidden="true"
                  className={`absolute -left-[41px] top-6 flex h-6 w-6 items-center justify-center rounded-full font-nichrome text-xs font-bold tabular-nums transition-colors duration-300 ${
                    isActive
                      ? 'bg-[#C84100] text-[#FFFFFF]'
                      : 'bg-[#FFFFFF] border-2 border-[#E6D5CA] text-[#1D1C1A]'
                  }`}
                >
                  {idx + 1}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-current={isActive ? 'step' : undefined}
                  className={`flex w-full flex-col rounded-2xl bg-[#FFFFFF] p-3 text-left border transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C84100] ${
                    isActive
                      ? 'border-[#C84100]/50 shadow-[0_12px_24px_-12px_rgba(29,28,26,0.18)]'
                      : 'border-[#E6D5CA] shadow-[0_6px_16px_-12px_rgba(29,28,26,0.12)]'
                  }`}
                >
                  <CardMockup mockup={card.mockup} isActive={isActive} reducedMotion={reducedMotion} />
                  <span className="mt-2.5 block px-1 font-nichrome text-base font-bold text-[#1D1C1A]">
                    {card.label}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      <style>{`
        .af-diagram .af-node-pulse-1 { animation: af-node-fade 1.8s ease-in-out infinite; }
        .af-diagram .af-node-pulse-2 { animation: af-node-fade 1.8s ease-in-out 0.25s infinite; }
        .af-diagram .af-node-pulse-3 { animation: af-node-fade 1.8s ease-in-out 0.5s infinite; }
        .af-diagram .af-color-fill { animation: af-fill-pop 0.6s ease-out both; }
        .af-diagram .af-code-line-1 { animation: af-type 1.6s ease-out both; transform-origin: left center; }
        .af-diagram .af-code-line-2 { animation: af-type 1.6s ease-out 0.15s both; transform-origin: left center; }
        .af-diagram .af-code-line-3 { animation: af-type 1.6s ease-out 0.3s both; transform-origin: left center; }
        .af-diagram .af-code-line-4 { animation: af-type 1.6s ease-out 0.45s both; transform-origin: left center; }
        .af-diagram .af-tick-pop { animation: af-tick 0.55s cubic-bezier(0.22, 1, 0.36, 1) both; transform-origin: 116px 50px; }

        @keyframes af-node-fade {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.55; }
        }
        @keyframes af-fill-pop {
          0% { opacity: 0.35; }
          100% { opacity: 1; }
        }
        @keyframes af-type {
          0% { opacity: 0; transform: scaleX(0); }
          40%, 100% { opacity: 1; transform: scaleX(1); }
        }
        @keyframes af-tick {
          0% { opacity: 0; transform: scale(0.6); }
          100% { opacity: 1; transform: scale(1); }
        }

        @media (prefers-reduced-motion: reduce) {
          .af-diagram * { animation: none !important; transition: none !important; }
        }
      `}</style>
    </div>
  );
}
