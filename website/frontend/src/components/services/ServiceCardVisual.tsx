'use client';

import React from 'react';

export function ServiceCardVisual({ slug }: { slug: string }) {
  return (
    <div
      className="af-card-anim relative w-full flex-1 min-h-[152px] flex items-center justify-center overflow-hidden my-3"
      aria-hidden="true"
    >
      {/* Subtle warm ambient glow directly on the panel (no box/border) */}
      <div
        className="pointer-events-none absolute inset-0 af-ca-glow"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(255,84,0,0.16) 0%, rgba(200,62,0,0.04) 42%, transparent 68%)',
        }}
      />

      {slug === 'website-development' && (
        <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid meet" className="relative z-10 w-full h-full" fill="none">
          {/* Clean floating browser window with safe margins */}
          <g className="af-ca-float">
            <rect x="28" y="24" width="184" height="112" rx="12" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.22)" strokeWidth="1.4" />
            <line x1="28" y1="46" x2="212" y2="46" stroke="rgba(255,255,255,0.14)" strokeWidth="1.2" />
            <circle cx="44" cy="35" r="3" fill="#FF5400" />
            <circle cx="55" cy="35" r="3" fill="rgba(255,255,255,0.35)" />
            <circle cx="66" cy="35" r="3" fill="rgba(255,255,255,0.18)" />
            {/* Layout blocks */}
            <rect x="44" y="60" width="84" height="9" rx="4.5" fill="#FFFFFF" className="af-ca-type" />
            <rect x="44" y="77" width="96" height="5" rx="2.5" fill="rgba(255,255,255,0.3)" className="af-ca-type af-ca-d1" />
            <rect x="44" y="88" width="74" height="5" rx="2.5" fill="rgba(255,255,255,0.2)" className="af-ca-type af-ca-d2" />
            <rect x="44" y="104" width="52" height="16" rx="8" fill="#FF5400" className="af-ca-btn-press" />
            <circle cx="70" cy="112" r="9" stroke="#FFFFFF" strokeWidth="1.2" className="af-ca-click-ring" />
            {/* Right column wireframe */}
            <rect x="154" y="59" width="42" height="61" rx="7" fill="rgba(255,84,0,0.14)" stroke="#FF5400" strokeWidth="1.2" />
            <circle cx="175" cy="81" r="10" fill="#FF5400" className="af-ca-pulse" />
            <rect x="163" y="100" width="24" height="4.5" rx="2.25" fill="rgba(255,255,255,0.65)" />
            {/* Subtle scan line */}
            <line x1="32" y1="50" x2="208" y2="50" stroke="#FF5400" strokeWidth="1.5" opacity="0.6" className="af-ca-scan" />
            {/* Minimal cursor */}
            <g className="af-ca-cursor-click">
              <path d="M74 112l13 6.5-5.5 2-2 5.5z" fill="#FFFFFF" stroke="#171717" strokeWidth="1.2" strokeLinejoin="round" />
            </g>
          </g>
        </svg>
      )}

      {slug === 'mobile-app-development' && (
        <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid meet" className="relative z-10 w-full h-full" fill="none">
          {/* Subtle ripples contained safely inside viewBox */}
          <circle cx="120" cy="80" r="30" stroke="rgba(255,84,0,0.35)" strokeWidth="1.2" className="af-ca-ripple" />
          <circle cx="120" cy="80" r="30" stroke="rgba(255,255,255,0.18)" strokeWidth="1.1" className="af-ca-ripple af-ca-d2" />
          {/* Ghost side cards */}
          <rect x="46" y="46" width="44" height="68" rx="9" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.15)" strokeWidth="1.1" className="af-ca-tilt-l" />
          <rect x="150" y="46" width="44" height="68" rx="9" fill="rgba(255,84,0,0.08)" stroke="rgba(255,84,0,0.32)" strokeWidth="1.1" className="af-ca-tilt-r" />
          {/* Main phone */}
          <g className="af-ca-float">
            <clipPath id="af-mob-clean-clip">
              <rect x="92" y="24" width="56" height="112" rx="10" />
            </clipPath>
            <rect x="86" y="18" width="68" height="124" rx="16" fill="#171717" stroke="rgba(255,255,255,0.38)" strokeWidth="1.6" />
            <g clipPath="url(#af-mob-clean-clip)">
              <g className="af-ca-feed">
                <rect x="99" y="39" width="42" height="28" rx="6" fill="#FF5400" />
                <rect x="99" y="74" width="42" height="6" rx="3" fill="rgba(255,255,255,0.58)" />
                <rect x="99" y="85" width="28" height="5" rx="2.5" fill="rgba(255,255,255,0.25)" />
                <rect x="99" y="99" width="42" height="28" rx="6" fill="rgba(255,255,255,0.16)" />
                <rect x="99" y="134" width="42" height="6" rx="3" fill="rgba(255,255,255,0.5)" />
                <rect x="99" y="146" width="42" height="28" rx="6" fill="#FF5400" />
              </g>
            </g>
            <rect x="109" y="27" width="22" height="5" rx="2.5" fill="#0B0A09" />
            <circle cx="127" cy="29.5" r="1.4" fill="#FF5400" className="af-ca-blink" />
            <rect x="108" y="128" width="24" height="2.5" rx="1.25" fill="rgba(255,255,255,0.45)" />
          </g>
        </svg>
      )}

      {slug === 'ai-agents' && (
        <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid meet" className="relative z-10 w-full h-full" fill="none">
          <circle cx="120" cy="80" r="56" stroke="rgba(255,255,255,0.12)" strokeWidth="1.2" strokeDasharray="8 8" className="af-ca-spin" />
          <circle cx="120" cy="80" r="38" stroke="rgba(255,84,0,0.48)" strokeWidth="1.4" strokeDasharray="16 18" className="af-ca-spin-rev" />
          {/* Curved synapse links */}
          <path d="M46 42C76 42 92 64 120 80" stroke="rgba(255,255,255,0.18)" strokeWidth="1.4" />
          <path d="M46 42C76 42 92 64 120 80" stroke="#FF5400" strokeWidth="2.4" strokeLinecap="round" pathLength="100" strokeDasharray="15 85" className="af-ca-flow" />
          <path d="M194 42C164 42 148 64 120 80" stroke="rgba(255,255,255,0.18)" strokeWidth="1.4" />
          <path d="M194 42C164 42 148 64 120 80" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" pathLength="100" strokeDasharray="15 85" className="af-ca-flow af-ca-d1" />
          <path d="M46 118C76 118 92 96 120 80" stroke="rgba(255,255,255,0.18)" strokeWidth="1.4" />
          <path d="M46 118C76 118 92 96 120 80" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" pathLength="100" strokeDasharray="15 85" className="af-ca-flow af-ca-d2" />
          <path d="M194 118C164 118 148 96 120 80" stroke="rgba(255,255,255,0.18)" strokeWidth="1.4" />
          <path d="M194 118C164 118 148 96 120 80" stroke="#FF5400" strokeWidth="2.4" strokeLinecap="round" pathLength="100" strokeDasharray="15 85" className="af-ca-flow af-ca-d3" />
          {/* Clean outer nodes */}
          <circle cx="46" cy="42" r="8" fill="#171717" stroke="#FF5400" strokeWidth="1.6" />
          <circle cx="194" cy="42" r="8" fill="#171717" stroke="#FFFFFF" strokeWidth="1.6" />
          <circle cx="46" cy="118" r="8" fill="#171717" stroke="#FFFFFF" strokeWidth="1.6" />
          <circle cx="194" cy="118" r="8" fill="#171717" stroke="#FF5400" strokeWidth="1.6" />
          {/* Pulsing AI core */}
          <circle cx="120" cy="80" r="21" stroke="rgba(255,84,0,0.45)" strokeWidth="1.2" className="af-ca-ripple" />
          <circle cx="120" cy="80" r="18" fill="#FF5400" className="af-ca-pulse" />
          <path d="M120 69l3.2 7.8L131 80l-7.8 3.2L120 91l-3.2-7.8L109 80l7.8-3.2z" fill="#171717" className="af-ca-twinkle" />
        </svg>
      )}

      {slug === 'ai-automation' && (
        <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid meet" className="relative z-10 w-full h-full" fill="none">
          {/* Precision gears */}
          <circle cx="64" cy="80" r="32" stroke="rgba(255,255,255,0.12)" strokeWidth="6" strokeDasharray="7 7" className="af-ca-spin" />
          <circle cx="176" cy="80" r="32" stroke="rgba(255,84,0,0.2)" strokeWidth="6" strokeDasharray="7 7" className="af-ca-spin-rev" />
          {/* Infinity loop */}
          <path
            d="M38 80C38 42 80 42 120 80C160 118 202 118 202 80C202 42 160 42 120 80C80 118 38 118 38 80Z"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="2.2"
          />
          <path
            d="M38 80C38 42 80 42 120 80C160 118 202 118 202 80C202 42 160 42 120 80C80 118 38 118 38 80Z"
            stroke="#FF5400"
            strokeWidth="3.8"
            strokeLinecap="round"
            pathLength="100"
            strokeDasharray="13 37"
            className="af-ca-flow"
          />
          <path
            d="M38 80C38 42 80 42 120 80C160 118 202 118 202 80C202 42 160 42 120 80C80 118 38 118 38 80Z"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinecap="round"
            pathLength="100"
            strokeDasharray="6 44"
            className="af-ca-flow af-ca-d1"
          />
          <circle cx="38" cy="80" r="10" fill="#171717" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="120" cy="80" r="13" fill="#FF5400" className="af-ca-pulse" />
          <circle cx="120" cy="80" r="4.5" fill="#171717" />
          <circle cx="202" cy="80" r="10" fill="#171717" stroke="#FF5400" strokeWidth="2" />
          <path d="M197 80l3.5 3.5 6.5-7" stroke="#FF5400" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}

      {slug === 'video-production' && (
        <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid meet" className="relative z-10 w-full h-full" fill="none">
          {/* Minimal viewfinder corners */}
          <path d="M32 34V22H44M196 22H208V34M32 126V138H44M196 138H208V126" stroke="rgba(255,255,255,0.28)" strokeWidth="1.8" strokeLinecap="round" />
          {/* Live audio equalizer */}
          {[
            { x: 52, h: 32, d: '0s', c: 'rgba(255,255,255,0.32)' },
            { x: 68, h: 58, d: '-0.22s', c: '#FF5400' },
            { x: 84, h: 42, d: '-0.48s', c: 'rgba(255,255,255,0.62)' },
            { x: 100, h: 72, d: '-0.12s', c: '#FF5400' },
            { x: 116, h: 80, d: '-0.34s', c: '#FFFFFF' },
            { x: 132, h: 66, d: '-0.58s', c: '#FF5400' },
            { x: 148, h: 46, d: '-0.18s', c: 'rgba(255,255,255,0.6)' },
            { x: 164, h: 56, d: '-0.42s', c: '#FF5400' },
            { x: 180, h: 30, d: '-0.08s', c: 'rgba(255,255,255,0.32)' },
          ].map((b) => (
            <rect
              key={b.x}
              x={b.x}
              y={72 - b.h / 2}
              width="8"
              height={b.h}
              rx="4"
              fill={b.c}
              className="af-ca-wave"
              style={{ animationDelay: b.d }}
            />
          ))}
          {/* Center play emblem */}
          <circle cx="120" cy="72" r="20" fill="#171717" stroke="#FF5400" strokeWidth="1.8" className="af-ca-pulse" />
          <path d="M115 63l14 9-14 9z" fill="#FFFFFF" />
          {/* Timeline track + scrubber */}
          <rect x="44" y="122" width="44" height="8" rx="3" fill="#FF5400" opacity="0.9" />
          <rect x="92" y="122" width="54" height="8" rx="3" fill="rgba(255,255,255,0.22)" />
          <rect x="150" y="122" width="46" height="8" rx="3" fill="rgba(255,255,255,0.4)" />
          <g className="af-ca-playhead">
            <line x1="46" y1="115" x2="46" y2="135" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
            <circle cx="46" cy="115" r="3" fill="#FF5400" />
          </g>
        </svg>
      )}

      {slug === 'content-creation' && (
        <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid meet" className="relative z-10 w-full h-full" fill="none">
          {/* Stacked sheet silhouette */}
          <rect x="42" y="34" width="142" height="96" rx="11" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.14)" strokeWidth="1.2" className="af-ca-tilt-l" />
          {/* Front editorial sheet */}
          <g className="af-ca-float">
            <rect x="54" y="24" width="142" height="108" rx="12" fill="#171717" stroke="rgba(255,255,255,0.28)" strokeWidth="1.5" />
            <circle cx="74" cy="44" r="5" fill="#FF5400" />
            <rect x="86" y="40" width="44" height="8" rx="4" fill="rgba(255,255,255,0.22)" />
            <rect x="70" y="62" width="96" height="8" rx="4" fill="#FFFFFF" className="af-ca-type" />
            <rect x="70" y="80" width="110" height="5" rx="2.5" fill="rgba(255,255,255,0.48)" className="af-ca-type af-ca-d1" />
            <rect x="70" y="92" width="94" height="5" rx="2.5" fill="rgba(255,255,255,0.34)" className="af-ca-type af-ca-d2" />
            <rect x="70" y="104" width="64" height="5" rx="2.5" fill="rgba(255,255,255,0.24)" className="af-ca-type af-ca-d3" />
            <rect x="139" y="101" width="2.5" height="11" rx="1" fill="#FF5400" className="af-ca-blink" />
          </g>
          {/* Verification badge */}
          <g className="af-ca-badge-pop">
            <circle cx="192" cy="30" r="12" fill="#FF5400" />
            <path d="M187 30l3.5 3.5 6.5-7" stroke="#171717" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </svg>
      )}

      {slug === 'ui-ux-design' && (
        <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid meet" className="relative z-10 w-full h-full" fill="none">
          <line x1="28" y1="80" x2="212" y2="80" stroke="rgba(255,84,0,0.25)" strokeWidth="1" strokeDasharray="3 4" />
          <line x1="120" y1="18" x2="120" y2="142" stroke="rgba(255,84,0,0.25)" strokeWidth="1" strokeDasharray="3 4" />
          {/* Artboard frame */}
          <rect x="46" y="30" width="148" height="100" rx="10" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.28)" strokeWidth="1.4" strokeDasharray="5 5" />
          {/* Skeleton wireframe */}
          <rect x="62" y="48" width="54" height="62" rx="8" stroke="rgba(255,255,255,0.26)" strokeWidth="1.4" strokeDasharray="4 4" />
          <rect x="128" y="52" width="52" height="9" rx="4.5" fill="rgba(255,255,255,0.2)" />
          <rect x="128" y="68" width="40" height="6" rx="3" fill="rgba(255,255,255,0.12)" />
          <rect x="128" y="88" width="48" height="20" rx="10" stroke="rgba(255,255,255,0.28)" strokeWidth="1.4" />
          {/* Polished UI reveal */}
          <g className="af-ca-reveal">
            <rect x="62" y="48" width="54" height="62" rx="8" fill="#FF5400" />
            <circle cx="89" cy="79" r="14" fill="#171717" />
            <circle cx="89" cy="79" r="6" fill="#FFFFFF" />
            <rect x="128" y="52" width="52" height="9" rx="4.5" fill="#FFFFFF" />
            <rect x="128" y="68" width="40" height="6" rx="3" fill="rgba(255,255,255,0.55)" />
            <rect x="128" y="88" width="48" height="20" rx="10" fill="#FF5400" />
          </g>
          {/* Corner anchor handles */}
          <rect x="41" y="25" width="10" height="10" rx="2" fill="#171717" stroke="#FF5400" strokeWidth="1.6" />
          <rect x="189" y="25" width="10" height="10" rx="2" fill="#171717" stroke="#FF5400" strokeWidth="1.6" />
          <rect x="41" y="125" width="10" height="10" rx="2" fill="#171717" stroke="#FFFFFF" strokeWidth="1.5" />
          <rect x="189" y="125" width="10" height="10" rx="2" fill="#171717" stroke="#FFFFFF" strokeWidth="1.5" />
          <g className="af-ca-drag">
            <path d="M150 96l14 7-6 2.5-2.5 6z" fill="#FFFFFF" stroke="#171717" strokeWidth="1.4" strokeLinejoin="round" />
          </g>
        </svg>
      )}

      {slug === 'branding' && (
        <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid meet" className="relative z-10 w-full h-full" fill="none">
          <circle cx="120" cy="80" r="56" stroke="rgba(255,255,255,0.14)" strokeWidth="1.2" strokeDasharray="6 6" className="af-ca-spin" />
          <circle cx="120" cy="80" r="42" stroke="#FF5400" strokeWidth="2" strokeDasharray="28 18" className="af-ca-spin-rev" />
          <circle cx="120" cy="80" r="29" stroke="rgba(255,255,255,0.28)" strokeWidth="1.2" strokeDasharray="3 5" />
          <line x1="72" y1="32" x2="168" y2="128" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
          <line x1="168" y1="32" x2="72" y2="128" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
          {/* Monogram mark */}
          <circle cx="120" cy="80" r="23" fill="rgba(255,84,0,0.2)" className="af-ca-pulse" />
          <path d="M101 101L120 56L139 101M107.5 86H132.5" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" pathLength="100" className="af-ca-draw" />
          {/* Pure geometric color swatches */}
          <g className="af-ca-float-slow">
            <rect x="28" y="46" width="18" height="18" rx="5" fill="#FF5400" />
            <rect x="28" y="71" width="18" height="18" rx="5" fill="#F8EEE8" />
            <rect x="28" y="96" width="18" height="18" rx="5" fill="#2A2725" stroke="rgba(255,255,255,0.28)" />
          </g>
        </svg>
      )}

      {slug === 'digital-marketing' && (
        <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid meet" className="relative z-10 w-full h-full" fill="none">
          <circle cx="120" cy="80" r="20" stroke="#FF5400" strokeWidth="1.6" className="af-ca-ripple" />
          <circle cx="120" cy="80" r="20" stroke="rgba(255,255,255,0.4)" strokeWidth="1.3" className="af-ca-ripple af-ca-d1" />
          <circle cx="120" cy="80" r="20" stroke="#FF5400" strokeWidth="1.3" className="af-ca-ripple af-ca-d2" />
          <circle cx="120" cy="80" r="52" stroke="rgba(255,255,255,0.14)" strokeWidth="1.2" strokeDasharray="5 7" className="af-ca-spin" />
          <line x1="60" y1="80" x2="180" y2="80" stroke="rgba(255,255,255,0.14)" strokeWidth="1.1" />
          <line x1="120" y1="20" x2="120" y2="140" stroke="rgba(255,255,255,0.14)" strokeWidth="1.1" />
          {/* Incoming signal streams */}
          <path d="M34 36L120 80" stroke="#FF5400" strokeWidth="2.2" strokeLinecap="round" pathLength="100" strokeDasharray="16 84" className="af-ca-flow" />
          <path d="M206 36L120 80" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" pathLength="100" strokeDasharray="16 84" className="af-ca-flow af-ca-d1" />
          <path d="M34 124L120 80" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" pathLength="100" strokeDasharray="16 84" className="af-ca-flow af-ca-d2" />
          <path d="M206 124L120 80" stroke="#FF5400" strokeWidth="2.2" strokeLinecap="round" pathLength="100" strokeDasharray="16 84" className="af-ca-flow af-ca-d3" />
          {/* Bullseye center */}
          <circle cx="120" cy="80" r="16" fill="#FF5400" className="af-ca-pulse" />
          <circle cx="120" cy="80" r="8" fill="#171717" />
          <circle cx="120" cy="80" r="3.5" fill="#FFFFFF" />
        </svg>
      )}

      {slug === 'seo' && (
        <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid meet" className="relative z-10 w-full h-full" fill="none">
          {/* Minimal magnifying search bar */}
          <rect x="34" y="22" width="172" height="22" rx="11" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" />
          <circle cx="50" cy="33" r="4.5" stroke="#FF5400" strokeWidth="1.8" />
          <line x1="53.5" y1="36.5" x2="57" y2="40" stroke="#FF5400" strokeWidth="1.8" strokeLinecap="round" />
          <rect x="66" y="30" width="84" height="6" rx="3" fill="rgba(255,255,255,0.6)" className="af-ca-type" />
          {/* Climbing wave bars */}
          <rect x="38" y="106" width="24" height="32" rx="5" fill="rgba(255,255,255,0.18)" className="af-ca-rise" />
          <rect x="74" y="92" width="24" height="46" rx="5" fill="rgba(255,255,255,0.28)" className="af-ca-rise af-ca-d1" />
          <rect x="110" y="78" width="24" height="60" rx="5" fill="rgba(255,255,255,0.44)" className="af-ca-rise af-ca-d2" />
          <rect x="146" y="64" width="24" height="74" rx="5" fill="rgba(255,84,0,0.62)" className="af-ca-rise af-ca-d3" />
          <rect x="182" y="54" width="26" height="84" rx="6" fill="#FF5400" className="af-ca-rise af-ca-d4" />
          {/* Clean ascending arrow */}
          <path
            d="M36 96L86 78L128 66L168 50L198 40M184 38L198 40L194 54"
            stroke="#FFFFFF"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength="100"
            className="af-ca-draw"
          />
        </svg>
      )}

      <style>{`
        .af-card-anim .af-ca-glow{animation:af-ca-glow 4s ease-in-out infinite}
        .af-card-anim .af-ca-spin{transform-box:fill-box;transform-origin:center;animation:af-ca-spin 16s linear infinite}
        .af-card-anim .af-ca-spin-rev{transform-box:fill-box;transform-origin:center;animation:af-ca-spin 11s linear infinite reverse}
        .af-card-anim .af-ca-pulse{transform-box:fill-box;transform-origin:center;animation:af-ca-pulse 2.2s ease-in-out infinite}
        .af-card-anim .af-ca-float{animation:af-ca-float 3.8s ease-in-out infinite}
        .af-card-anim .af-ca-float-slow{animation:af-ca-float 5s ease-in-out infinite reverse}
        .af-card-anim .af-ca-scan{animation:af-ca-scan 3.2s ease-in-out infinite}
        .af-card-anim .af-ca-ripple{transform-box:fill-box;transform-origin:center;animation:af-ca-ripple 2.8s ease-out infinite}
        .af-card-anim .af-ca-flow{animation:af-ca-flow 2s linear infinite}
        .af-card-anim .af-ca-draw{stroke-dasharray:100;animation:af-ca-draw 3.8s ease-in-out infinite}
        .af-card-anim .af-ca-wave{transform-box:fill-box;transform-origin:center;animation:af-ca-wave 1.2s ease-in-out infinite}
        .af-card-anim .af-ca-type{transform-box:fill-box;transform-origin:left;animation:af-ca-type 3.8s ease-out infinite}
        .af-card-anim .af-ca-rise{transform-box:fill-box;transform-origin:bottom;animation:af-ca-rise 2.8s ease-in-out infinite}
        .af-card-anim .af-ca-blink{animation:af-ca-blink 1.1s step-end infinite}
        .af-card-anim .af-ca-twinkle{transform-box:fill-box;transform-origin:center;animation:af-ca-twinkle 2.8s ease-in-out infinite}
        .af-card-anim .af-ca-btn-press{transform-box:fill-box;transform-origin:center;animation:af-ca-btn-press 3.8s ease-in-out infinite}
        .af-card-anim .af-ca-click-ring{transform-box:fill-box;transform-origin:center;animation:af-ca-click-ring 3.8s ease-out infinite}
        .af-card-anim .af-ca-cursor-click{animation:af-ca-cursor-click 3.8s ease-in-out infinite}
        .af-card-anim .af-ca-badge-pop{transform-box:fill-box;transform-origin:center;animation:af-ca-badge-pop 4s ease-in-out infinite}
        .af-card-anim .af-ca-feed{animation:af-ca-feed 5.2s ease-in-out infinite}
        .af-card-anim .af-ca-tilt-l{transform-box:fill-box;transform-origin:center;animation:af-ca-tilt-l 4.5s ease-in-out infinite}
        .af-card-anim .af-ca-tilt-r{transform-box:fill-box;transform-origin:center;animation:af-ca-tilt-r 4.5s ease-in-out infinite}
        .af-card-anim .af-ca-playhead{animation:af-ca-playhead 4.2s linear infinite}
        .af-card-anim .af-ca-reveal{animation:af-ca-reveal 4.4s ease-in-out infinite}
        .af-card-anim .af-ca-drag{animation:af-ca-drag 4.4s ease-in-out infinite}
        .af-card-anim .af-ca-d1{animation-delay:-0.45s}
        .af-card-anim .af-ca-d2{animation-delay:-0.9s}
        .af-card-anim .af-ca-d3{animation-delay:-1.35s}
        .af-card-anim .af-ca-d4{animation-delay:-1.8s}
        @keyframes af-ca-glow{50%{opacity:.6;transform:scale(1.06)}}
        @keyframes af-ca-spin{to{transform:rotate(360deg)}}
        @keyframes af-ca-pulse{50%{transform:scale(1.12)}}
        @keyframes af-ca-float{50%{transform:translateY(-4px)}}
        @keyframes af-ca-scan{0%,100%{transform:translateY(0);opacity:0}15%,85%{opacity:.65}50%{transform:translateY(76px)}}
        @keyframes af-ca-ripple{0%{transform:scale(.75);opacity:.85}100%{transform:scale(2.1);opacity:0}}
        @keyframes af-ca-flow{from{stroke-dashoffset:100}to{stroke-dashoffset:0}}
        @keyframes af-ca-draw{0%{stroke-dashoffset:100}42%,86%{stroke-dashoffset:0}100%{stroke-dashoffset:-100}}
        @keyframes af-ca-wave{50%{transform:scaleY(.35)}}
        @keyframes af-ca-type{0%{transform:scaleX(.08)}32%,86%{transform:scaleX(1)}100%{transform:scaleX(.08)}}
        @keyframes af-ca-rise{50%{transform:scaleY(.6)}}
        @keyframes af-ca-blink{50%{opacity:0}}
        @keyframes af-ca-twinkle{50%{transform:rotate(90deg) scale(.62)}}
        @keyframes af-ca-btn-press{0%,42%,60%,100%{transform:scale(1)}48%,54%{transform:scale(.88)}}
        @keyframes af-ca-click-ring{0%,45%{transform:scale(.5);opacity:0}48%{opacity:.9}70%,100%{transform:scale(2.2);opacity:0}}
        @keyframes af-ca-cursor-click{0%,100%{transform:translate(24px,12px)}42%,62%{transform:translate(0,0)}}
        @keyframes af-ca-badge-pop{0%,18%,100%{transform:translateY(3px) scale(.88);opacity:.7}30%,78%{transform:translateY(0) scale(1);opacity:1}}
        @keyframes af-ca-feed{0%,15%{transform:translateY(0)}45%,70%{transform:translateY(-60px)}95%,100%{transform:translateY(0)}}
        @keyframes af-ca-tilt-l{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(-9deg) translateY(-3px)}}
        @keyframes af-ca-tilt-r{0%,100%{transform:rotate(6deg)}50%{transform:rotate(9deg) translateY(-3px)}}
        @keyframes af-ca-playhead{0%{transform:translateX(0)}100%{transform:translateX(148px)}}
        @keyframes af-ca-reveal{0%,18%{opacity:0}42%,86%{opacity:1}100%{opacity:0}}
        @keyframes af-ca-drag{0%,100%{transform:translate(-22px,-14px)}40%,72%{transform:translate(0,0)}}
        @media (prefers-reduced-motion: reduce){.af-card-anim *{animation:none!important}}
      `}</style>
    </div>
  );
}
