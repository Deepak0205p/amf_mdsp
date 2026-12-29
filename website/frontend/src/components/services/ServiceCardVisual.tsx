'use client';

import React from 'react';

export function ServiceCardVisual({ slug }: { slug: string }) {
  return (
    <div
      className="af-card-anim relative w-full h-[160px] sm:h-[178px] flex items-center justify-center overflow-hidden my-4 rounded-xl bg-[#11100F] border border-white/[0.06]"
      aria-hidden="true"
    >
      {/* Subtle architectural dot grid + ambient warm glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.16) 1px, transparent 1px)',
          backgroundSize: '14px 14px',
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 af-ca-glow"
        style={{
          background:
            'radial-gradient(circle at 50% 52%, rgba(255,84,0,0.22) 0%, rgba(200,62,0,0.06) 42%, transparent 72%)',
        }}
      />

      {slug === 'website-development' && (
        <svg viewBox="0 0 240 144" className="relative z-10 w-full h-full max-w-[240px]" fill="none">
          {/* Back code window */}
          <g className="af-ca-float-slow">
            <rect x="14" y="14" width="126" height="84" rx="8" fill="#1B1918" stroke="rgba(255,255,255,0.16)" strokeWidth="1.2" />
            <rect x="26" y="30" width="44" height="4" rx="2" fill="#FF5400" className="af-ca-type" />
            <rect x="26" y="42" width="76" height="4" rx="2" fill="rgba(255,255,255,0.38)" className="af-ca-type af-ca-d1" />
            <rect x="34" y="54" width="60" height="4" rx="2" fill="rgba(255,255,255,0.26)" className="af-ca-type af-ca-d2" />
            <rect x="34" y="66" width="84" height="4" rx="2" fill="rgba(255,84,0,0.75)" className="af-ca-type af-ca-d3" />
            <rect x="26" y="78" width="52" height="4" rx="2" fill="rgba(255,255,255,0.28)" className="af-ca-type af-ca-d4" />
          </g>
          {/* Front browser window */}
          <g className="af-ca-float">
            <rect x="66" y="28" width="158" height="98" rx="10" fill="#171615" stroke="rgba(255,255,255,0.28)" strokeWidth="1.4" />
            <line x1="66" y1="48" x2="224" y2="48" stroke="rgba(255,255,255,0.14)" strokeWidth="1.2" />
            <circle cx="80" cy="38" r="3" fill="#FF5400" />
            <circle cx="91" cy="38" r="3" fill="rgba(255,255,255,0.4)" />
            <circle cx="102" cy="38" r="3" fill="rgba(255,255,255,0.2)" />
            <rect x="116" y="34" width="72" height="8" rx="4" fill="rgba(255,255,255,0.1)" />
            {/* Live UI inside browser */}
            <rect x="80" y="60" width="74" height="9" rx="4.5" fill="#FFFFFF" className="af-ca-type" />
            <rect x="80" y="75" width="88" height="5" rx="2.5" fill="rgba(255,255,255,0.3)" className="af-ca-type af-ca-d1" />
            <rect x="80" y="85" width="62" height="5" rx="2.5" fill="rgba(255,255,255,0.2)" className="af-ca-type af-ca-d2" />
            {/* Pulsing CTA + click ripple */}
            <rect x="80" y="99" width="52" height="16" rx="8" fill="#FF5400" className="af-ca-btn-press" />
            <circle cx="106" cy="107" r="8" stroke="#FFFFFF" strokeWidth="1.4" className="af-ca-click-ring" />
            {/* Side visual card */}
            <rect x="176" y="59" width="36" height="54" rx="6" fill="rgba(255,84,0,0.16)" stroke="#FF5400" strokeWidth="1.2" />
            <circle cx="194" cy="79" r="9" fill="#FF5400" className="af-ca-pulse" />
            <rect x="184" y="95" width="20" height="4" rx="2" fill="rgba(255,255,255,0.65)" />
            {/* Cursor sweeping to click button */}
            <g className="af-ca-cursor-click">
              <path d="M108 106l15 7-6 2.5-2.5 6.5z" fill="#FFFFFF" stroke="#11100F" strokeWidth="1.4" strokeLinejoin="round" />
            </g>
          </g>
          {/* Floating speed badge */}
          <g className="af-ca-badge-pop">
            <rect x="176" y="10" width="48" height="22" rx="11" fill="#FF5400" />
            <text x="200" y="25" textAnchor="middle" fontSize="10" fontWeight="800" fill="#11100F">99 ms</text>
          </g>
          {/* Sweeping render beam */}
          <rect x="68" y="49" width="154" height="3" fill="#FF5400" opacity="0.55" className="af-ca-scan" />
        </svg>
      )}

      {slug === 'mobile-app-development' && (
        <svg viewBox="0 0 240 144" className="relative z-10 w-full h-full max-w-[240px]" fill="none">
          {/* Radar ripples behind phone */}
          <circle cx="120" cy="72" r="32" stroke="rgba(255,84,0,0.45)" strokeWidth="1.4" className="af-ca-ripple" />
          <circle cx="120" cy="72" r="32" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" className="af-ca-ripple af-ca-d2" />
          {/* Ghost tilted card behind phone */}
          <rect x="60" y="34" width="54" height="76" rx="10" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.16)" strokeWidth="1.2" className="af-ca-tilt-l" />
          <rect x="128" y="34" width="54" height="76" rx="10" fill="rgba(255,84,0,0.12)" stroke="rgba(255,84,0,0.35)" strokeWidth="1.2" className="af-ca-tilt-r" />
          {/* Main Phone */}
          <g className="af-ca-float">
            <clipPath id="af-mob-card-clip">
              <rect x="92" y="16" width="56" height="112" rx="10" />
            </clipPath>
            <rect x="86" y="10" width="68" height="124" rx="15" fill="#171615" stroke="rgba(255,255,255,0.42)" strokeWidth="1.8" />
            <rect x="92" y="16" width="56" height="112" rx="10" fill="#11100F" />
            <g clipPath="url(#af-mob-card-clip)">
              <g className="af-ca-feed">
                <rect x="98" y="32" width="44" height="30" rx="6" fill="#FF5400" />
                <rect x="98" y="68" width="44" height="6" rx="3" fill="rgba(255,255,255,0.6)" />
                <rect x="98" y="79" width="30" height="5" rx="2.5" fill="rgba(255,255,255,0.28)" />
                <rect x="98" y="92" width="44" height="30" rx="6" fill="rgba(255,255,255,0.16)" />
                <rect x="98" y="128" width="44" height="6" rx="3" fill="rgba(255,255,255,0.5)" />
                <rect x="98" y="140" width="44" height="30" rx="6" fill="#FF5400" />
              </g>
            </g>
            {/* Dynamic island */}
            <rect x="109" y="19" width="22" height="5" rx="2.5" fill="#000" />
            <circle cx="127" cy="21.5" r="1.5" fill="#FF5400" className="af-ca-blink" />
            {/* Slide-in push toast */}
            <g className="af-ca-toast">
              <rect x="74" y="28" width="92" height="22" rx="7" fill="#FFFFFF" />
              <circle cx="85" cy="39" r="5" fill="#FF5400" />
              <rect x="95" y="36" width="58" height="6" rx="3" fill="#171717" />
            </g>
            {/* Bottom home indicator */}
            <rect x="110" y="122" width="20" height="2.5" rx="1.25" fill="rgba(255,255,255,0.5)" />
          </g>
          {/* Floating badge */}
          <g className="af-ca-float-slow">
            <rect x="166" y="18" width="52" height="22" rx="11" fill="#1D1B19" stroke="#FF5400" strokeWidth="1.3" />
            <text x="192" y="33" textAnchor="middle" fontSize="10" fontWeight="700" fill="#FFFFFF">60 FPS</text>
          </g>
        </svg>
      )}

      {slug === 'ai-agents' && (
        <svg viewBox="0 0 240 144" className="relative z-10 w-full h-full max-w-[240px]" fill="none">
          {/* Rotating segmented rings */}
          <circle cx="120" cy="72" r="52" stroke="rgba(255,255,255,0.16)" strokeWidth="1.2" strokeDasharray="10 8 4 8" className="af-ca-spin" />
          <circle cx="120" cy="72" r="38" stroke="#FF5400" strokeWidth="1.4" strokeDasharray="18 22" opacity="0.7" className="af-ca-spin-rev" />
          {/* Curved synapse highways */}
          <path d="M40 36C74 36 88 58 120 72" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
          <path d="M40 36C74 36 88 58 120 72" stroke="#FF5400" strokeWidth="2.4" strokeLinecap="round" pathLength="100" strokeDasharray="14 86" className="af-ca-flow-fast" />
          <path d="M200 36C166 36 152 58 120 72" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
          <path d="M200 36C166 36 152 58 120 72" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" pathLength="100" strokeDasharray="14 86" className="af-ca-flow-fast af-ca-d1" />
          <path d="M40 108C74 108 88 86 120 72" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
          <path d="M40 108C74 108 88 86 120 72" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" pathLength="100" strokeDasharray="14 86" className="af-ca-flow-fast af-ca-d2" />
          <path d="M200 108C166 108 152 86 120 72" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
          <path d="M200 108C166 108 152 86 120 72" stroke="#FF5400" strokeWidth="2.4" strokeLinecap="round" pathLength="100" strokeDasharray="14 86" className="af-ca-flow-fast af-ca-d3" />
          {/* Tool nodes */}
          {[
            { x: 40, y: 36, label: 'RAG', c: '#FF5400', d: '0s' },
            { x: 200, y: 36, label: 'CRM', c: '#FFFFFF', d: '-0.6s' },
            { x: 40, y: 108, label: 'API', c: '#FFFFFF', d: '-1.2s' },
            { x: 200, y: 108, label: 'MSG', c: '#FF5400', d: '-1.8s' },
          ].map((n) => (
            <g key={n.label}>
              <rect x={n.x - 22} y={n.y - 13} width="44" height="26" rx="13" fill="#1D1B19" stroke={n.c} strokeWidth="1.4" />
              <text x={n.x} y={n.y + 3.5} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#FFFFFF">
                {n.label}
              </text>
              <circle cx={n.x} cy={n.y - 13} r="3" fill={n.c} className="af-ca-blink" style={{ animationDelay: n.d }} />
            </g>
          ))}
          {/* Center breathing AI core */}
          <circle cx="120" cy="72" r="24" stroke="rgba(255,84,0,0.55)" strokeWidth="1.5" className="af-ca-ripple" />
          <circle cx="120" cy="72" r="20" fill="#FF5400" className="af-ca-pulse" />
          <path
            d="M120 59l3.5 9.5L133 72l-9.5 3.5L120 85l-3.5-9.5L107 72l9.5-3.5z"
            fill="#11100F"
            className="af-ca-twinkle"
          />
        </svg>
      )}

      {slug === 'ai-automation' && (
        <svg viewBox="0 0 240 144" className="relative z-10 w-full h-full max-w-[240px]" fill="none">
          {/* Interlocking precision gear outlines */}
          <circle cx="62" cy="72" r="30" stroke="rgba(255,255,255,0.14)" strokeWidth="6" strokeDasharray="7 7" className="af-ca-spin" />
          <circle cx="178" cy="72" r="30" stroke="rgba(255,84,0,0.22)" strokeWidth="6" strokeDasharray="7 7" className="af-ca-spin-rev" />
          {/* Infinity circuit highway */}
          <path
            d="M36 72C36 38 78 38 120 72C162 106 204 106 204 72C204 38 162 38 120 72C78 106 36 106 36 72Z"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="2.5"
          />
          {/* Dual high-speed data packets */}
          <path
            d="M36 72C36 38 78 38 120 72C162 106 204 106 204 72C204 38 162 38 120 72C78 106 36 106 36 72Z"
            stroke="#FF5400"
            strokeWidth="4"
            strokeLinecap="round"
            pathLength="100"
            strokeDasharray="12 38"
            className="af-ca-flow-fast"
          />
          <path
            d="M36 72C36 38 78 38 120 72C162 106 204 106 204 72C204 38 162 38 120 72C78 106 36 106 36 72Z"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeLinecap="round"
            pathLength="100"
            strokeDasharray="6 44"
            className="af-ca-flow-fast af-ca-d1"
          />
          {/* 3 Stage Nodes */}
          <circle cx="36" cy="72" r="14" fill="#171615" stroke="#FFFFFF" strokeWidth="2" />
          <text x="36" y="75.5" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#FFFFFF">IN</text>
          <circle cx="120" cy="72" r="18" fill="#FF5400" className="af-ca-pulse" />
          <text x="120" y="75.5" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#11100F">AI</text>
          <circle cx="204" cy="72" r="14" fill="#171615" stroke="#FF5400" strokeWidth="2" />
          <path d="M198 72l4 4 8-8" stroke="#FF5400" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          {/* Top live badge */}
          <rect x="86" y="14" width="68" height="20" rx="10" fill="#1D1B19" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
          <circle cx="99" cy="24" r="3" fill="#FF5400" className="af-ca-blink" />
          <text x="125" y="27.5" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#FFFFFF">AUTO SYNC</text>
        </svg>
      )}

      {slug === 'video-production' && (
        <svg viewBox="0 0 240 144" className="relative z-10 w-full h-full max-w-[240px]" fill="none">
          {/* Camera viewfinder corners */}
          <path d="M22 30V18H34M206 18H218V30M22 114V126H34M206 126H218V114" stroke="rgba(255,255,255,0.35)" strokeWidth="2" strokeLinecap="round" />
          {/* Blinking REC badge */}
          <circle cx="42" cy="30" r="4" fill="#FF5400" className="af-ca-blink" />
          <text x="58" y="33.5" fontSize="9" fontWeight="700" fill="#FFFFFF" letterSpacing="1">REC</text>
          <text x="184" y="33.5" fontSize="8.5" fontWeight="600" fill="rgba(255,255,255,0.55)">4K 60</text>
          {/* Central dynamic waveform equalizer */}
          {[
            { x: 42, h: 24, d: '0s', c: 'rgba(255,255,255,0.32)' },
            { x: 58, h: 48, d: '-0.25s', c: '#FF5400' },
            { x: 74, h: 36, d: '-0.5s', c: 'rgba(255,255,255,0.65)' },
            { x: 90, h: 60, d: '-0.12s', c: '#FF5400' },
            { x: 106, h: 42, d: '-0.68s', c: '#FFFFFF' },
            { x: 122, h: 64, d: '-0.32s', c: '#FF5400' },
            { x: 138, h: 46, d: '-0.58s', c: 'rgba(255,255,255,0.75)' },
            { x: 154, h: 52, d: '-0.2s', c: '#FF5400' },
            { x: 170, h: 34, d: '-0.48s', c: 'rgba(255,255,255,0.55)' },
            { x: 186, h: 22, d: '-0.1s', c: 'rgba(255,255,255,0.3)' },
          ].map((b) => (
            <rect
              key={b.x}
              x={b.x}
              y={66 - b.h / 2}
              width="8"
              height={b.h}
              rx="4"
              fill={b.c}
              className="af-ca-wave"
              style={{ animationDelay: b.d }}
            />
          ))}
          {/* Center play button overlay */}
          <circle cx="120" cy="66" r="18" fill="rgba(17,16,15,0.82)" stroke="#FF5400" strokeWidth="1.6" className="af-ca-pulse" />
          <path d="M116 58l12 8-12 8z" fill="#FFFFFF" />
          {/* Timeline scrubber track + sweeping playhead */}
          <rect x="34" y="106" width="54" height="10" rx="3" fill="#FF5400" opacity="0.9" />
          <rect x="92" y="106" width="62" height="10" rx="3" fill="rgba(255,255,255,0.22)" />
          <rect x="158" y="106" width="48" height="10" rx="3" fill="rgba(255,255,255,0.4)" />
          <g className="af-ca-playhead">
            <line x1="36" y1="100" x2="36" y2="122" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="36" cy="100" r="3.5" fill="#FF5400" />
          </g>
        </svg>
      )}

      {slug === 'content-creation' && (
        <svg viewBox="0 0 240 144" className="relative z-10 w-full h-full max-w-[240px]" fill="none">
          {/* Back stacked draft card */}
          <rect x="30" y="28" width="144" height="90" rx="10" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.14)" strokeWidth="1.2" className="af-ca-tilt-l" />
          {/* Front editorial card */}
          <g className="af-ca-float">
            <rect x="44" y="18" width="152" height="104" rx="12" fill="#171615" stroke="rgba(255,255,255,0.28)" strokeWidth="1.4" />
            <rect x="60" y="34" width="48" height="14" rx="7" fill="rgba(255,84,0,0.22)" stroke="#FF5400" strokeWidth="1" />
            <text x="84" y="44" textAnchor="middle" fontSize="8" fontWeight="700" fill="#FF5400">COPY</text>
            {/* Kinetic typing lines */}
            <rect x="60" y="58" width="96" height="8" rx="4" fill="#FFFFFF" className="af-ca-type" />
            <rect x="60" y="74" width="120" height="5" rx="2.5" fill="rgba(255,255,255,0.48)" className="af-ca-type af-ca-d1" />
            <rect x="60" y="85" width="104" height="5" rx="2.5" fill="rgba(255,255,255,0.32)" className="af-ca-type af-ca-d2" />
            <rect x="60" y="96" width="70" height="5" rx="2.5" fill="rgba(255,255,255,0.24)" className="af-ca-type af-ca-d3" />
            <rect x="134" y="93" width="2.5" height="11" rx="1" fill="#FF5400" className="af-ca-blink" />
          </g>
          {/* Rising engagement spark */}
          <g className="af-ca-badge-pop">
            <circle cx="192" cy="30" r="14" fill="#FF5400" />
            <path d="M186 30l4 4 8-8" stroke="#11100F" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          {/* Floating quote pill */}
          <g className="af-ca-float-slow">
            <rect x="164" y="106" width="54" height="22" rx="11" fill="#FFFFFF" />
            <text x="191" y="120.5" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#171717">3.2× CTR</text>
          </g>
        </svg>
      )}

      {slug === 'ui-ux-design' && (
        <svg viewBox="0 0 240 144" className="relative z-10 w-full h-full max-w-[240px]" fill="none">
          {/* Dynamic crosshair guides */}
          <line x1="18" y1="72" x2="222" y2="72" stroke="rgba(255,84,0,0.28)" strokeWidth="1" strokeDasharray="3 4" />
          <line x1="120" y1="12" x2="120" y2="132" stroke="rgba(255,84,0,0.28)" strokeWidth="1" strokeDasharray="3 4" />
          {/* Artboard wireframe */}
          <rect x="46" y="24" width="148" height="96" rx="10" fill="#171615" stroke="rgba(255,255,255,0.28)" strokeWidth="1.4" strokeDasharray="5 5" />
          {/* Skeleton base */}
          <rect x="62" y="42" width="54" height="58" rx="8" stroke="rgba(255,255,255,0.28)" strokeWidth="1.4" strokeDasharray="4 4" />
          <rect x="128" y="44" width="52" height="9" rx="4.5" fill="rgba(255,255,255,0.2)" />
          <rect x="128" y="60" width="40" height="7" rx="3.5" fill="rgba(255,255,255,0.14)" />
          <rect x="128" y="78" width="48" height="20" rx="10" stroke="rgba(255,255,255,0.3)" strokeWidth="1.4" />
          {/* Smooth reveal to polished UI */}
          <g className="af-ca-reveal">
            <rect x="62" y="42" width="54" height="58" rx="8" fill="#FF5400" />
            <circle cx="89" cy="71" r="14" fill="#11100F" />
            <circle cx="89" cy="71" r="6" fill="#FFFFFF" />
            <rect x="128" y="44" width="52" height="9" rx="4.5" fill="#FFFFFF" />
            <rect x="128" y="60" width="40" height="7" rx="3.5" fill="rgba(255,255,255,0.55)" />
            <rect x="128" y="78" width="48" height="20" rx="10" fill="#FF5400" />
          </g>
          {/* Corner anchor handles */}
          <rect x="41" y="19" width="10" height="10" rx="2" fill="#11100F" stroke="#FF5400" strokeWidth="1.8" />
          <rect x="189" y="19" width="10" height="10" rx="2" fill="#11100F" stroke="#FF5400" strokeWidth="1.8" />
          <rect x="41" y="115" width="10" height="10" rx="2" fill="#11100F" stroke="#FFFFFF" strokeWidth="1.6" />
          <rect x="189" y="115" width="10" height="10" rx="2" fill="#11100F" stroke="#FFFFFF" strokeWidth="1.6" />
          {/* Cursor dragging */}
          <g className="af-ca-drag">
            <path d="M150 86l15 7-6 2.5-2.5 6.5z" fill="#FFFFFF" stroke="#11100F" strokeWidth="1.5" strokeLinejoin="round" />
          </g>
        </svg>
      )}

      {slug === 'branding' && (
        <svg viewBox="0 0 240 144" className="relative z-10 w-full h-full max-w-[240px]" fill="none">
          {/* Precision construction rings */}
          <circle cx="120" cy="70" r="54" stroke="rgba(255,255,255,0.14)" strokeWidth="1.2" strokeDasharray="6 6" className="af-ca-spin" />
          <circle cx="120" cy="70" r="42" stroke="#FF5400" strokeWidth="2" strokeDasharray="28 18" className="af-ca-spin-rev" />
          <circle cx="120" cy="70" r="30" stroke="rgba(255,255,255,0.28)" strokeWidth="1.2" strokeDasharray="3 5" />
          {/* Diagonal construction guides */}
          <line x1="60" y1="12" x2="180" y2="128" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
          <line x1="180" y1="12" x2="60" y2="128" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
          {/* Pulsing emblem glow */}
          <circle cx="120" cy="70" r="24" fill="rgba(255,84,0,0.22)" className="af-ca-pulse" />
          <path d="M100 92L120 44L140 92M107 76H133" stroke="#FFFFFF" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" pathLength="100" className="af-ca-draw" />
          {/* Floating brand color swatches */}
          <g className="af-ca-float-slow">
            <rect x="20" y="24" width="20" height="20" rx="6" fill="#FF5400" />
            <rect x="20" y="50" width="20" height="20" rx="6" fill="#F8EEE8" />
            <rect x="20" y="76" width="20" height="20" rx="6" fill="#2A2725" stroke="rgba(255,255,255,0.25)" />
          </g>
          {/* Type specimen badge */}
          <g className="af-ca-float">
            <rect x="178" y="96" width="44" height="32" rx="8" fill="#1D1B19" stroke="#FF5400" strokeWidth="1.3" />
            <text x="200" y="118" textAnchor="middle" fontSize="18" fontWeight="800" fill="#FFFFFF">Aa</text>
          </g>
        </svg>
      )}

      {slug === 'digital-marketing' && (
        <svg viewBox="0 0 240 144" className="relative z-10 w-full h-full max-w-[240px]" fill="none">
          {/* Expanding radar waves */}
          <circle cx="120" cy="72" r="20" stroke="#FF5400" strokeWidth="1.8" className="af-ca-ripple" />
          <circle cx="120" cy="72" r="20" stroke="rgba(255,255,255,0.45)" strokeWidth="1.4" className="af-ca-ripple af-ca-d1" />
          <circle cx="120" cy="72" r="20" stroke="#FF5400" strokeWidth="1.4" className="af-ca-ripple af-ca-d2" />
          {/* Precision reticle */}
          <circle cx="120" cy="72" r="46" stroke="rgba(255,255,255,0.16)" strokeWidth="1.2" strokeDasharray="4 6" className="af-ca-spin" />
          <line x1="62" y1="72" x2="178" y2="72" stroke="rgba(255,255,255,0.14)" strokeWidth="1.2" />
          <line x1="120" y1="16" x2="120" y2="128" stroke="rgba(255,255,255,0.14)" strokeWidth="1.2" />
          {/* Incoming lead streams */}
          <path d="M24 26L120 72" stroke="#FF5400" strokeWidth="2" strokeLinecap="round" pathLength="100" strokeDasharray="16 84" className="af-ca-flow-fast" />
          <path d="M216 32L120 72" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" pathLength="100" strokeDasharray="16 84" className="af-ca-flow-fast af-ca-d1" />
          <path d="M28 118L120 72" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" pathLength="100" strokeDasharray="16 84" className="af-ca-flow-fast af-ca-d2" />
          <path d="M212 114L120 72" stroke="#FF5400" strokeWidth="2" strokeLinecap="round" pathLength="100" strokeDasharray="16 84" className="af-ca-flow-fast af-ca-d3" />
          {/* Bullseye center */}
          <circle cx="120" cy="72" r="16" fill="#FF5400" className="af-ca-pulse" />
          <circle cx="120" cy="72" r="8" fill="#11100F" />
          <circle cx="120" cy="72" r="3.5" fill="#FFFFFF" />
          {/* ROAS badge */}
          <g className="af-ca-badge-pop">
            <rect x="166" y="14" width="58" height="22" rx="11" fill="#FFFFFF" />
            <text x="195" y="29" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#171717">4.8× ROI</text>
          </g>
        </svg>
      )}

      {slug === 'seo' && (
        <svg viewBox="0 0 240 144" className="relative z-10 w-full h-full max-w-[240px]" fill="none">
          {/* Search bar */}
          <rect x="26" y="14" width="188" height="24" rx="12" fill="#1D1B19" stroke="rgba(255,255,255,0.2)" strokeWidth="1.2" />
          <circle cx="42" cy="26" r="4.5" stroke="#FF5400" strokeWidth="1.8" />
          <line x1="45.5" y1="29.5" x2="49" y2="33" stroke="#FF5400" strokeWidth="1.8" strokeLinecap="round" />
          <rect x="58" y="23" width="96" height="6" rx="3" fill="rgba(255,255,255,0.7)" className="af-ca-type" />
          {/* Rising wave bar chart */}
          <rect x="34" y="96" width="22" height="32" rx="5" fill="rgba(255,255,255,0.18)" className="af-ca-rise" />
          <rect x="68" y="82" width="22" height="46" rx="5" fill="rgba(255,255,255,0.28)" className="af-ca-rise af-ca-d1" />
          <rect x="102" y="68" width="22" height="60" rx="5" fill="rgba(255,255,255,0.42)" className="af-ca-rise af-ca-d2" />
          <rect x="136" y="54" width="22" height="74" rx="5" fill="rgba(255,84,0,0.65)" className="af-ca-rise af-ca-d3" />
          <rect x="170" y="44" width="26" height="84" rx="6" fill="#FF5400" className="af-ca-rise af-ca-d4" />
          {/* Ascending growth curve */}
          <path
            d="M32 88L78 72L114 64L148 48L186 38"
            stroke="#FFFFFF"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength="100"
            className="af-ca-draw"
          />
          {/* Top #1 Rank Badge */}
          <g className="af-ca-badge-pop">
            <rect x="166" y="14" width="48" height="24" rx="12" fill="#FF5400" />
            <text x="190" y="30" textAnchor="middle" fontSize="11" fontWeight="800" fill="#11100F">#1 ★</text>
          </g>
        </svg>
      )}

      <style>{`
        .af-card-anim .af-ca-glow{animation:af-ca-glow 4s ease-in-out infinite}
        .af-card-anim .af-ca-spin{transform-box:fill-box;transform-origin:center;animation:af-ca-spin 16s linear infinite}
        .af-card-anim .af-ca-spin-rev{transform-box:fill-box;transform-origin:center;animation:af-ca-spin 10s linear infinite reverse}
        .af-card-anim .af-ca-pulse{transform-box:fill-box;transform-origin:center;animation:af-ca-pulse 2.2s ease-in-out infinite}
        .af-card-anim .af-ca-float{animation:af-ca-float 3.6s ease-in-out infinite}
        .af-card-anim .af-ca-float-slow{animation:af-ca-float 5.2s ease-in-out infinite reverse}
        .af-card-anim .af-ca-scan{animation:af-ca-scan 3.4s ease-in-out infinite}
        .af-card-anim .af-ca-ripple{transform-box:fill-box;transform-origin:center;animation:af-ca-ripple 2.8s ease-out infinite}
        .af-card-anim .af-ca-flow-fast{animation:af-ca-flow 1.9s linear infinite}
        .af-card-anim .af-ca-draw{stroke-dasharray:100;animation:af-ca-draw 3.8s ease-in-out infinite}
        .af-card-anim .af-ca-wave{transform-box:fill-box;transform-origin:center;animation:af-ca-wave 1.15s ease-in-out infinite}
        .af-card-anim .af-ca-type{transform-box:fill-box;transform-origin:left;animation:af-ca-type 3.8s ease-out infinite}
        .af-card-anim .af-ca-rise{transform-box:fill-box;transform-origin:bottom;animation:af-ca-rise 2.8s ease-in-out infinite}
        .af-card-anim .af-ca-blink{animation:af-ca-blink 1.1s step-end infinite}
        .af-card-anim .af-ca-twinkle{transform-box:fill-box;transform-origin:center;animation:af-ca-twinkle 2.8s ease-in-out infinite}
        .af-card-anim .af-ca-btn-press{transform-box:fill-box;transform-origin:center;animation:af-ca-btn-press 3.8s ease-in-out infinite}
        .af-card-anim .af-ca-click-ring{transform-box:fill-box;transform-origin:center;animation:af-ca-click-ring 3.8s ease-out infinite}
        .af-card-anim .af-ca-cursor-click{animation:af-ca-cursor-click 3.8s ease-in-out infinite}
        .af-card-anim .af-ca-badge-pop{transform-box:fill-box;transform-origin:center;animation:af-ca-badge-pop 4s ease-in-out infinite}
        .af-card-anim .af-ca-feed{animation:af-ca-feed 5.2s ease-in-out infinite}
        .af-card-anim .af-ca-toast{animation:af-ca-toast 4.8s ease-in-out infinite}
        .af-card-anim .af-ca-tilt-l{transform-box:fill-box;transform-origin:center;animation:af-ca-tilt-l 4.5s ease-in-out infinite}
        .af-card-anim .af-ca-tilt-r{transform-box:fill-box;transform-origin:center;animation:af-ca-tilt-r 4.5s ease-in-out infinite}
        .af-card-anim .af-ca-playhead{animation:af-ca-playhead 4.2s linear infinite}
        .af-card-anim .af-ca-reveal{animation:af-ca-reveal 4.4s ease-in-out infinite}
        .af-card-anim .af-ca-drag{animation:af-ca-drag 4.4s ease-in-out infinite}
        .af-card-anim .af-ca-d1{animation-delay:-0.45s}
        .af-card-anim .af-ca-d2{animation-delay:-0.9s}
        .af-card-anim .af-ca-d3{animation-delay:-1.35s}
        .af-card-anim .af-ca-d4{animation-delay:-1.8s}
        @keyframes af-ca-glow{50%{opacity:.65;transform:scale(1.08)}}
        @keyframes af-ca-spin{to{transform:rotate(360deg)}}
        @keyframes af-ca-pulse{50%{transform:scale(1.13)}}
        @keyframes af-ca-float{50%{transform:translateY(-6px)}}
        @keyframes af-ca-scan{0%,100%{transform:translateY(0);opacity:0}15%,85%{opacity:.65}50%{transform:translateY(72px)}}
        @keyframes af-ca-ripple{0%{transform:scale(.75);opacity:.85}100%{transform:scale(2.2);opacity:0}}
        @keyframes af-ca-flow{from{stroke-dashoffset:100}to{stroke-dashoffset:0}}
        @keyframes af-ca-draw{0%{stroke-dashoffset:100}42%,86%{stroke-dashoffset:0}100%{stroke-dashoffset:-100}}
        @keyframes af-ca-wave{50%{transform:scaleY(.32)}}
        @keyframes af-ca-type{0%{transform:scaleX(.08)}32%,86%{transform:scaleX(1)}100%{transform:scaleX(.08)}}
        @keyframes af-ca-rise{50%{transform:scaleY(.58)}}
        @keyframes af-ca-blink{50%{opacity:0}}
        @keyframes af-ca-twinkle{50%{transform:rotate(90deg) scale(.62)}}
        @keyframes af-ca-btn-press{0%,42%,60%,100%{transform:scale(1)}48%,54%{transform:scale(.88)}}
        @keyframes af-ca-click-ring{0%,45%{transform:scale(.5);opacity:0}48%{opacity:.95}70%,100%{transform:scale(2.6);opacity:0}}
        @keyframes af-ca-cursor-click{0%,100%{transform:translate(30px,14px)}42%,62%{transform:translate(0,0)}}
        @keyframes af-ca-badge-pop{0%,18%,100%{transform:translateY(4px) scale(.86);opacity:.65}30%,78%{transform:translateY(-2px) scale(1);opacity:1}}
        @keyframes af-ca-feed{0%,15%{transform:translateY(0)}45%,70%{transform:translateY(-56px)}95%,100%{transform:translateY(0)}}
        @keyframes af-ca-toast{0%,20%,84%,100%{opacity:0;transform:translateY(-16px)}32%,74%{opacity:1;transform:translateY(0)}}
        @keyframes af-ca-tilt-l{0%,100%{transform:rotate(-7deg) translateY(0)}50%{transform:rotate(-10deg) translateY(-4px)}}
        @keyframes af-ca-tilt-r{0%,100%{transform:rotate(7deg) translateY(0)}50%{transform:rotate(10deg) translateY(-4px)}}
        @keyframes af-ca-playhead{0%{transform:translateX(0)}100%{transform:translateX(168px)}}
        @keyframes af-ca-reveal{0%,18%{opacity:0}42%,86%{opacity:1}100%{opacity:0}}
        @keyframes af-ca-drag{0%,100%{transform:translate(-26px,-18px)}40%,72%{transform:translate(0,0)}}
        @media (prefers-reduced-motion: reduce){.af-card-anim *{animation:none!important}}
      `}</style>
    </div>
  );
}
