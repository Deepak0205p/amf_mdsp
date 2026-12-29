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
          {/* Ghost context card behind */}
          <rect x="20" y="34" width="60" height="86" rx="10" fill="rgba(255,255,255,0.025)" stroke="rgba(255,255,255,0.12)" strokeWidth="1.1" className="af-ca-tilt-l" />
          {/* Main floating chat/agent window */}
          <g className="af-ca-float">
            <rect x="28" y="22" width="184" height="116" rx="12" fill="#171717" stroke="rgba(255,255,255,0.28)" strokeWidth="1.5" />
            <line x1="28" y1="44" x2="212" y2="44" stroke="rgba(255,255,255,0.14)" strokeWidth="1.2" />
            <circle cx="44" cy="33" r="4.5" fill="#FF5400" className="af-ca-pulse" />
            <rect x="55" y="30" width="52" height="6" rx="3" fill="rgba(255,255,255,0.5)" />
            <rect x="176" y="29" width="24" height="8" rx="4" fill="rgba(255,84,0,0.25)" />
            <circle cx="188" cy="33" r="2.2" fill="#FF5400" className="af-ca-blink" />
            {/* User prompt bubble (right) */}
            <rect x="108" y="54" width="88" height="22" rx="9" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
            <rect x="120" y="62.5" width="58" height="5" rx="2.5" fill="rgba(255,255,255,0.65)" className="af-ca-type" />
            {/* AI thinking dots */}
            <circle cx="52" cy="88" r="3" fill="rgba(255,255,255,0.5)" className="af-ca-dot" />
            <circle cx="62" cy="88" r="3" fill="rgba(255,255,255,0.5)" className="af-ca-dot af-ca-d1" />
            <circle cx="72" cy="88" r="3" fill="rgba(255,255,255,0.5)" className="af-ca-dot af-ca-d2" />
            {/* AI reply bubble sliding in (left) */}
            <g className="af-ca-reply">
              <rect x="42" y="84" width="124" height="34" rx="10" fill="#FF5400" />
              <rect x="54" y="94" width="76" height="5.5" rx="2.75" fill="#FFFFFF" />
              <rect x="54" y="104" width="56" height="5" rx="2.5" fill="rgba(255,255,255,0.75)" />
              <circle cx="151" cy="101" r="7" fill="#171717" />
              <path d="M147.8 101l2.2 2.2 4.4-4.4" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </g>
            {/* Bottom input bar */}
            <rect x="42" y="124" width="156" height="7" rx="3.5" fill="rgba(255,255,255,0.1)" />
          </g>
        </svg>
      )}

      {slug === 'ai-automation' && (
        <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid meet" className="relative z-10 w-full h-full" fill="none">
          {/* Ghost card behind */}
          <rect x="160" y="34" width="58" height="86" rx="10" fill="rgba(255,84,0,0.06)" stroke="rgba(255,84,0,0.22)" strokeWidth="1.1" className="af-ca-tilt-r" />
          {/* Main workflow canvas window */}
          <g className="af-ca-float">
            <rect x="28" y="24" width="184" height="112" rx="12" fill="#171717" stroke="rgba(255,255,255,0.28)" strokeWidth="1.5" />
            <line x1="28" y1="46" x2="212" y2="46" stroke="rgba(255,255,255,0.14)" strokeWidth="1.2" />
            <circle cx="44" cy="35" r="3" fill="#FF5400" />
            <circle cx="55" cy="35" r="3" fill="rgba(255,255,255,0.35)" />
            <circle cx="66" cy="35" r="3" fill="rgba(255,255,255,0.18)" />
            <rect x="158" y="31" width="38" height="8" rx="4" fill="rgba(255,84,0,0.28)" />
            {/* Curved connecting pipes */}
            <path d="M74 86H100M140 86H166" stroke="rgba(255,255,255,0.22)" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M74 86H166" stroke="#FF5400" strokeWidth="3" strokeLinecap="round" pathLength="100" strokeDasharray="18 82" className="af-ca-flow" />
            {/* Branch track underneath */}
            <path d="M120 104V118H166" stroke="rgba(255,255,255,0.16)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M120 104V118H166" stroke="#FF5400" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" pathLength="100" strokeDasharray="24 76" className="af-ca-flow af-ca-d1" />
            {/* Node 1: Trigger */}
            <rect x="40" y="68" width="34" height="36" rx="8" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.3)" strokeWidth="1.4" />
            <rect x="49" y="80" width="16" height="4" rx="2" fill="rgba(255,255,255,0.65)" />
            <rect x="49" y="88" width="11" height="4" rx="2" fill="rgba(255,255,255,0.3)" />
            {/* Node 2: AI Core */}
            <rect x="100" y="64" width="40" height="42" rx="10" fill="#FF5400" className="af-ca-pulse" />
            <path d="M120 75l2.8 7.2L130 85l-7.2 2.8L120 95l-2.8-7.2L110 85l7.2-2.8z" fill="#171717" className="af-ca-twinkle" />
            {/* Node 3: Done */}
            <rect x="166" y="68" width="34" height="36" rx="8" fill="rgba(255,255,255,0.06)" stroke="#FF5400" strokeWidth="1.4" />
            <circle cx="183" cy="86" r="8" fill="#FFFFFF" />
            <path d="M179.5 86l2.5 2.5 4.8-5" stroke="#171717" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            {/* Small secondary status pill */}
            <rect x="166" y="112" width="34" height="12" rx="6" fill="rgba(255,84,0,0.22)" />
            <circle cx="174" cy="118" r="2.2" fill="#FF5400" className="af-ca-blink" />
            <rect x="180" y="116" width="14" height="4" rx="2" fill="rgba(255,255,255,0.6)" />
          </g>
        </svg>
      )}

      {slug === 'video-production' && (
        <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid meet" className="relative z-10 w-full h-full" fill="none">
          {/* Ghost frame behind */}
          <rect x="20" y="34" width="60" height="86" rx="10" fill="rgba(255,255,255,0.025)" stroke="rgba(255,255,255,0.12)" strokeWidth="1.1" className="af-ca-tilt-l" />
          {/* Main Video Editor Studio Window */}
          <g className="af-ca-float">
            <rect x="28" y="22" width="184" height="116" rx="12" fill="#171717" stroke="rgba(255,255,255,0.28)" strokeWidth="1.5" />
            <line x1="28" y1="42" x2="212" y2="42" stroke="rgba(255,255,255,0.14)" strokeWidth="1.2" />
            <circle cx="44" cy="32" r="3" fill="#FF5400" className="af-ca-blink" />
            <circle cx="55" cy="32" r="3" fill="rgba(255,255,255,0.35)" />
            <circle cx="66" cy="32" r="3" fill="rgba(255,255,255,0.18)" />
            <rect x="166" y="28" width="32" height="8" rx="4" fill="rgba(255,255,255,0.12)" />
            {/* Preview monitor */}
            <rect x="42" y="50" width="156" height="46" rx="8" fill="#0F0E0D" stroke="rgba(255,255,255,0.14)" strokeWidth="1.1" />
            {/* Subtle equalizer bars inside monitor */}
            {[
              { x: 58, h: 14, d: '0s', c: 'rgba(255,255,255,0.28)' },
              { x: 70, h: 24, d: '-0.25s', c: '#FF5400' },
              { x: 82, h: 18, d: '-0.5s', c: 'rgba(255,255,255,0.45)' },
              { x: 150, h: 22, d: '-0.18s', c: 'rgba(255,255,255,0.45)' },
              { x: 162, h: 28, d: '-0.4s', c: '#FF5400' },
              { x: 174, h: 14, d: '-0.1s', c: 'rgba(255,255,255,0.28)' },
            ].map((b) => (
              <rect
                key={b.x}
                x={b.x}
                y={73 - b.h / 2}
                width="5.5"
                height={b.h}
                rx="2.75"
                fill={b.c}
                className="af-ca-wave"
                style={{ animationDelay: b.d }}
              />
            ))}
            {/* Play button */}
            <circle cx="120" cy="73" r="13" fill="#FF5400" className="af-ca-pulse" />
            <path d="M116.5 67.5l9 5.5-9 5.5z" fill="#171717" />
            {/* Timeline clip tracks */}
            <rect x="42" y="106" width="44" height="9" rx="3" fill="#FF5400" />
            <rect x="90" y="106" width="60" height="9" rx="3" fill="rgba(255,255,255,0.24)" />
            <rect x="154" y="106" width="44" height="9" rx="3" fill="rgba(255,255,255,0.42)" />
            <rect x="42" y="119" width="70" height="7" rx="3" fill="rgba(255,255,255,0.16)" />
            <rect x="116" y="119" width="82" height="7" rx="3" fill="rgba(255,84,0,0.4)" />
            {/* Sweeping playhead */}
            <g className="af-ca-playhead">
              <line x1="44" y1="102" x2="44" y2="130" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
              <circle cx="44" cy="102" r="2.8" fill="#FF5400" />
            </g>
          </g>
        </svg>
      )}

      {slug === 'content-creation' && (
        <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid meet" className="relative z-10 w-full h-full" fill="none">
          {/* Ghost draft window behind */}
          <rect x="156" y="34" width="62" height="86" rx="10" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.12)" strokeWidth="1.1" className="af-ca-tilt-r" />
          {/* Main Document / CMS Editor Window */}
          <g className="af-ca-float">
            <rect x="28" y="22" width="184" height="116" rx="12" fill="#171717" stroke="rgba(255,255,255,0.28)" strokeWidth="1.5" />
            <line x1="28" y1="44" x2="212" y2="44" stroke="rgba(255,255,255,0.14)" strokeWidth="1.2" />
            <circle cx="44" cy="33" r="3" fill="#FF5400" />
            <circle cx="55" cy="33" r="3" fill="rgba(255,255,255,0.35)" />
            <circle cx="66" cy="33" r="3" fill="rgba(255,255,255,0.18)" />
            {/* Formatting toolbar pills */}
            <rect x="128" y="29" width="18" height="8" rx="4" fill="rgba(255,255,255,0.18)" />
            <rect x="150" y="29" width="18" height="8" rx="4" fill="rgba(255,255,255,0.18)" />
            <rect x="172" y="29" width="26" height="8" rx="4" fill="#FF5400" />
            {/* Image thumbnail block */}
            <rect x="44" y="56" width="46" height="36" rx="7" fill="rgba(255,84,0,0.18)" stroke="#FF5400" strokeWidth="1.2" />
            <circle cx="67" cy="70" r="7" fill="#FF5400" className="af-ca-pulse" />
            <path d="M51 85l9-7 7 5 9-7 7 9" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.7" />
            {/* Headline & copy typing next to image */}
            <rect x="102" y="58" width="90" height="9" rx="4.5" fill="#FFFFFF" className="af-ca-type" />
            <rect x="102" y="74" width="76" height="5" rx="2.5" fill="rgba(255,255,255,0.38)" className="af-ca-type af-ca-d1" />
            <rect x="102" y="84" width="58" height="5" rx="2.5" fill="rgba(255,255,255,0.24)" className="af-ca-type af-ca-d2" />
            {/* Full-width paragraph lines */}
            <rect x="44" y="102" width="144" height="5" rx="2.5" fill="rgba(255,255,255,0.34)" className="af-ca-type af-ca-d1" />
            <rect x="44" y="113" width="118" height="5" rx="2.5" fill="rgba(255,255,255,0.22)" className="af-ca-type af-ca-d2" />
            <rect x="166" y="110" width="2.2" height="11" rx="1" fill="#FF5400" className="af-ca-blink" />
            {/* Publish check badge */}
            <g className="af-ca-badge-pop">
              <circle cx="192" cy="122" r="10" fill="#FF5400" />
              <path d="M188 122l2.8 2.8 5.2-5.4" stroke="#171717" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          </g>
        </svg>
      )}

      {slug === 'ui-ux-design' && (
        <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid meet" className="relative z-10 w-full h-full" fill="none">
          {/* Ghost window behind */}
          <rect x="18" y="34" width="56" height="86" rx="10" fill="rgba(255,255,255,0.025)" stroke="rgba(255,255,255,0.12)" strokeWidth="1.1" className="af-ca-tilt-l" />
          {/* Main Design Canvas Window */}
          <g className="af-ca-float">
            <rect x="28" y="22" width="184" height="116" rx="12" fill="#171717" stroke="rgba(255,255,255,0.28)" strokeWidth="1.5" />
            <line x1="28" y1="42" x2="212" y2="42" stroke="rgba(255,255,255,0.14)" strokeWidth="1.2" />
            <circle cx="44" cy="32" r="3" fill="#FF5400" />
            <circle cx="55" cy="32" r="3" fill="rgba(255,255,255,0.35)" />
            <circle cx="66" cy="32" r="3" fill="rgba(255,255,255,0.18)" />
            {/* Left layers sidebar */}
            <line x1="68" y1="42" x2="68" y2="138" stroke="rgba(255,255,255,0.12)" strokeWidth="1.1" />
            <rect x="38" y="54" width="20" height="5" rx="2.5" fill="#FF5400" />
            <rect x="38" y="66" width="16" height="5" rx="2.5" fill="rgba(255,255,255,0.3)" />
            <rect x="38" y="78" width="22" height="5" rx="2.5" fill="rgba(255,255,255,0.2)" />
            <rect x="38" y="90" width="14" height="5" rx="2.5" fill="rgba(255,255,255,0.2)" />
            {/* Artboard wireframe */}
            <rect x="82" y="54" width="116" height="70" rx="8" stroke="rgba(255,255,255,0.25)" strokeWidth="1.2" strokeDasharray="4 4" />
            <rect x="94" y="66" width="40" height="44" rx="6" stroke="rgba(255,255,255,0.25)" strokeWidth="1.2" strokeDasharray="3 3" />
            <rect x="144" y="68" width="42" height="8" rx="4" fill="rgba(255,255,255,0.16)" />
            <rect x="144" y="82" width="32" height="5" rx="2.5" fill="rgba(255,255,255,0.1)" />
            <rect x="144" y="94" width="38" height="14" rx="7" stroke="rgba(255,255,255,0.25)" strokeWidth="1.2" />
            {/* Revealed polished UI */}
            <g className="af-ca-reveal">
              <rect x="94" y="66" width="40" height="44" rx="6" fill="#FF5400" />
              <circle cx="114" cy="88" r="10" fill="#171717" />
              <circle cx="114" cy="88" r="4" fill="#FFFFFF" />
              <rect x="144" y="68" width="42" height="8" rx="4" fill="#FFFFFF" />
              <rect x="144" y="82" width="32" height="5" rx="2.5" fill="rgba(255,255,255,0.52)" />
              <rect x="144" y="94" width="38" height="14" rx="7" fill="#FF5400" />
            </g>
            {/* Anchor dots */}
            <rect x="78" y="50" width="7" height="7" rx="1.5" fill="#171717" stroke="#FF5400" strokeWidth="1.4" />
            <rect x="195" y="50" width="7" height="7" rx="1.5" fill="#171717" stroke="#FF5400" strokeWidth="1.4" />
            <rect x="78" y="121" width="7" height="7" rx="1.5" fill="#171717" stroke="#FFFFFF" strokeWidth="1.2" />
            <rect x="195" y="121" width="7" height="7" rx="1.5" fill="#171717" stroke="#FFFFFF" strokeWidth="1.2" />
            <g className="af-ca-drag">
              <path d="M162 102l13 6.5-5.5 2-2 5.5z" fill="#FFFFFF" stroke="#171717" strokeWidth="1.2" strokeLinejoin="round" />
            </g>
          </g>
        </svg>
      )}

      {slug === 'branding' && (
        <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid meet" className="relative z-10 w-full h-full" fill="none">
          {/* Ghost board behind */}
          <rect x="158" y="34" width="58" height="86" rx="10" fill="rgba(255,84,0,0.06)" stroke="rgba(255,84,0,0.22)" strokeWidth="1.1" className="af-ca-tilt-r" />
          {/* Main Brand Kit Window */}
          <g className="af-ca-float">
            <rect x="28" y="22" width="184" height="116" rx="12" fill="#171717" stroke="rgba(255,255,255,0.28)" strokeWidth="1.5" />
            <line x1="28" y1="42" x2="212" y2="42" stroke="rgba(255,255,255,0.14)" strokeWidth="1.2" />
            <circle cx="44" cy="32" r="3" fill="#FF5400" />
            <circle cx="55" cy="32" r="3" fill="rgba(255,255,255,0.35)" />
            <circle cx="66" cy="32" r="3" fill="rgba(255,255,255,0.18)" />
            {/* Logo mark square */}
            <rect x="42" y="54" width="66" height="52" rx="10" fill="rgba(255,84,0,0.16)" stroke="#FF5400" strokeWidth="1.3" />
            <circle cx="75" cy="80" r="19" stroke="rgba(255,255,255,0.2)" strokeWidth="1.1" strokeDasharray="4 4" className="af-ca-spin" />
            <path d="M64 91L75 66L86 91M67.5 83H82.5" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" pathLength="100" className="af-ca-draw" />
            {/* Color swatch bars */}
            <rect x="120" y="54" width="76" height="14" rx="5" fill="#FF5400" className="af-ca-type" />
            <rect x="120" y="73" width="64" height="14" rx="5" fill="#F8EEE8" className="af-ca-type af-ca-d1" />
            <rect x="120" y="92" width="52" height="14" rx="5" fill="#2A2725" stroke="rgba(255,255,255,0.26)" className="af-ca-type af-ca-d2" />
            {/* Bottom type scale bars */}
            <rect x="42" y="116" width="90" height="7" rx="3.5" fill="#FFFFFF" className="af-ca-type" />
            <rect x="138" y="117.5" width="58" height="4" rx="2" fill="rgba(255,255,255,0.34)" className="af-ca-type af-ca-d1" />
            <rect x="42" y="127" width="120" height="4" rx="2" fill="rgba(255,255,255,0.2)" className="af-ca-type af-ca-d2" />
          </g>
        </svg>
      )}

      {slug === 'digital-marketing' && (
        <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid meet" className="relative z-10 w-full h-full" fill="none">
          {/* Ghost card behind */}
          <rect x="20" y="34" width="58" height="86" rx="10" fill="rgba(255,255,255,0.025)" stroke="rgba(255,255,255,0.12)" strokeWidth="1.1" className="af-ca-tilt-l" />
          {/* Main Campaign Dashboard Window */}
          <g className="af-ca-float">
            <rect x="28" y="22" width="184" height="116" rx="12" fill="#171717" stroke="rgba(255,255,255,0.28)" strokeWidth="1.5" />
            <line x1="28" y1="42" x2="212" y2="42" stroke="rgba(255,255,255,0.14)" strokeWidth="1.2" />
            <circle cx="44" cy="32" r="3" fill="#FF5400" />
            <circle cx="55" cy="32" r="3" fill="rgba(255,255,255,0.35)" />
            <circle cx="66" cy="32" r="3" fill="rgba(255,255,255,0.18)" />
            {/* 2 KPI tiles */}
            <rect x="42" y="52" width="72" height="28" rx="7" fill="rgba(255,84,0,0.16)" stroke="#FF5400" strokeWidth="1.2" />
            <circle cx="54" cy="66" r="4" fill="#FF5400" className="af-ca-pulse" />
            <rect x="64" y="61" width="38" height="5" rx="2.5" fill="#FFFFFF" />
            <rect x="64" y="70" width="24" height="4" rx="2" fill="rgba(255,255,255,0.5)" />

            <rect x="122" y="52" width="76" height="28" rx="7" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.16)" strokeWidth="1.2" />
            <circle cx="134" cy="66" r="4" fill="#FFFFFF" opacity="0.7" />
            <rect x="144" y="61" width="40" height="5" rx="2.5" fill="rgba(255,255,255,0.75)" />
            <rect x="144" y="70" width="28" height="4" rx="2" fill="rgba(255,255,255,0.35)" />
            {/* Funnel / campaign progress bars */}
            <rect x="42" y="92" width="156" height="8" rx="4" fill="rgba(255,255,255,0.12)" />
            <rect x="42" y="92" width="132" height="8" rx="4" fill="#FF5400" className="af-ca-type" />
            <rect x="42" y="106" width="156" height="8" rx="4" fill="rgba(255,255,255,0.12)" />
            <rect x="42" y="106" width="102" height="8" rx="4" fill="#FFFFFF" opacity="0.82" className="af-ca-type af-ca-d1" />
            <rect x="42" y="120" width="156" height="8" rx="4" fill="rgba(255,255,255,0.12)" />
            <rect x="42" y="120" width="74" height="8" rx="4" fill="rgba(255,84,0,0.68)" className="af-ca-type af-ca-d2" />
            {/* Click ring + cursor */}
            <circle cx="170" cy="96" r="7" stroke="#FFFFFF" strokeWidth="1.2" className="af-ca-click-ring" />
            <g className="af-ca-cursor-click">
              <path d="M172 98l12 6-5 2-2 5z" fill="#FFFFFF" stroke="#171717" strokeWidth="1.2" strokeLinejoin="round" />
            </g>
          </g>
        </svg>
      )}

      {slug === 'seo' && (
        <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid meet" className="relative z-10 w-full h-full" fill="none">
          {/* Ghost window behind */}
          <rect x="158" y="34" width="58" height="86" rx="10" fill="rgba(255,84,0,0.06)" stroke="rgba(255,84,0,0.22)" strokeWidth="1.1" className="af-ca-tilt-r" />
          {/* Main Search / SERP Window */}
          <g className="af-ca-float">
            <rect x="28" y="22" width="184" height="116" rx="12" fill="#171717" stroke="rgba(255,255,255,0.28)" strokeWidth="1.5" />
            <line x1="28" y1="42" x2="212" y2="42" stroke="rgba(255,255,255,0.14)" strokeWidth="1.2" />
            <circle cx="44" cy="32" r="3" fill="#FF5400" />
            <circle cx="55" cy="32" r="3" fill="rgba(255,255,255,0.35)" />
            <circle cx="66" cy="32" r="3" fill="rgba(255,255,255,0.18)" />
            {/* Search bar */}
            <rect x="42" y="50" width="156" height="18" rx="9" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.18)" strokeWidth="1.1" />
            <circle cx="54" cy="59" r="3.6" stroke="#FF5400" strokeWidth="1.6" />
            <line x1="56.8" y1="61.8" x2="59.5" y2="64.5" stroke="#FF5400" strokeWidth="1.6" strokeLinecap="round" />
            <rect x="66" y="56.5" width="76" height="5" rx="2.5" fill="rgba(255,255,255,0.65)" className="af-ca-type" />
            {/* Result rows (orange climbs to top!) */}
            <g className="af-ca-serp-down">
              <rect x="42" y="76" width="104" height="16" rx="5" fill="rgba(255,255,255,0.09)" />
              <rect x="50" y="82" width="60" height="4" rx="2" fill="rgba(255,255,255,0.42)" />
            </g>
            <g className="af-ca-serp-down2">
              <rect x="42" y="96" width="104" height="16" rx="5" fill="rgba(255,255,255,0.07)" />
              <rect x="50" y="102" width="48" height="4" rx="2" fill="rgba(255,255,255,0.3)" />
            </g>
            <g className="af-ca-serp-up">
              <rect x="42" y="116" width="104" height="16" rx="5" fill="#FF5400" />
              <rect x="50" y="122" width="64" height="4.5" rx="2.25" fill="#FFFFFF" />
              <circle cx="136" cy="124" r="3.2" fill="#171717" />
            </g>
            {/* Right mini rising bar chart */}
            <rect x="156" y="76" width="42" height="56" rx="7" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
            <rect x="163" y="112" width="6" height="14" rx="2" fill="rgba(255,255,255,0.28)" className="af-ca-rise" />
            <rect x="173" y="102" width="6" height="24" rx="2" fill="rgba(255,255,255,0.5)" className="af-ca-rise af-ca-d1" />
            <rect x="183" y="88" width="7" height="38" rx="2.5" fill="#FF5400" className="af-ca-rise af-ca-d2" />
            <path d="M161 106L176 96L190 83" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" pathLength="100" className="af-ca-draw" />
          </g>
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
        .af-card-anim .af-ca-dot{animation:af-ca-dot 1.2s ease-in-out infinite}
        .af-card-anim .af-ca-reply{transform-box:fill-box;transform-origin:left center;animation:af-ca-reply 4.6s ease-in-out infinite}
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
        .af-card-anim .af-ca-serp-up{animation:af-ca-serp-up 4.8s ease-in-out infinite}
        .af-card-anim .af-ca-serp-down{animation:af-ca-serp-down 4.8s ease-in-out infinite}
        .af-card-anim .af-ca-serp-down2{animation:af-ca-serp-down 4.8s ease-in-out infinite}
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
        @keyframes af-ca-dot{0%,100%{opacity:.25;transform:translateY(0)}50%{opacity:1;transform:translateY(-2.5px)}}
        @keyframes af-ca-reply{0%,22%{opacity:0;transform:scale(.85) translateY(4px)}34%,88%{opacity:1;transform:scale(1) translateY(0)}100%{opacity:0}}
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
        @keyframes af-ca-serp-up{0%,20%{transform:translateY(0)}45%,86%{transform:translateY(-40px)}100%{transform:translateY(0)}}
        @keyframes af-ca-serp-down{0%,20%{transform:translateY(0)}45%,86%{transform:translateY(20px)}100%{transform:translateY(0)}}
        @media (prefers-reduced-motion: reduce){.af-card-anim *{animation:none!important}}
      `}</style>
    </div>
  );
}
