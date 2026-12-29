'use client';

import React from 'react';

export function ServiceCardVisual({ slug }: { slug: string }) {
  return (
    <div
      className="af-card-anim pointer-events-none absolute inset-0 w-full h-full overflow-hidden"
      aria-hidden="true"
    >
      {/* Subtle architectural dot grid spanning the entire black panel */}
      <div
        className="absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.22) 1px, transparent 1px)',
          backgroundSize: '18px 18px',
        }}
      />
      {/* Warm ambient glow */}
      <div
        className="absolute inset-0 af-ca-glow"
        style={{
          background:
            'radial-gradient(circle at 55% 50%, rgba(255,84,0,0.24) 0%, rgba(200,62,0,0.08) 42%, transparent 74%)',
        }}
      />

      {slug === 'website-development' && (
        <svg viewBox="0 0 280 380" preserveAspectRatio="xMidYMid slice" className="w-full h-full" fill="none">
          {/* Giant subtle background code glyph */}
          <text x="14" y="160" fontSize="64" fontWeight="800" fill="rgba(255,255,255,0.045)" fontFamily="monospace">
            {'</>'}
          </text>
          {/* Floating code lines behind */}
          <g className="af-ca-float-slow" opacity="0.85">
            <rect x="18" y="96" width="84" height="5" rx="2.5" fill="#FF5400" className="af-ca-type" />
            <rect x="18" y="109" width="132" height="4" rx="2" fill="rgba(255,255,255,0.28)" className="af-ca-type af-ca-d1" />
            <rect x="30" y="121" width="104" height="4" rx="2" fill="rgba(255,255,255,0.2)" className="af-ca-type af-ca-d2" />
            <rect x="30" y="133" width="142" height="4" rx="2" fill="rgba(255,84,0,0.65)" className="af-ca-type af-ca-d3" />
          </g>
          {/* Full-width floating browser wireframe */}
          <g className="af-ca-float">
            <rect x="18" y="158" width="244" height="122" rx="12" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.22)" strokeWidth="1.4" />
            <line x1="18" y1="182" x2="262" y2="182" stroke="rgba(255,255,255,0.14)" strokeWidth="1.2" />
            <circle cx="34" cy="170" r="3.5" fill="#FF5400" />
            <circle cx="47" cy="170" r="3.5" fill="rgba(255,255,255,0.35)" />
            <circle cx="60" cy="170" r="3.5" fill="rgba(255,255,255,0.18)" />
            <text x="150" y="173.5" textAnchor="middle" fontSize="9" fontWeight="600" fill="rgba(255,255,255,0.5)" fontFamily="monospace">
              amberflow.space
            </text>
            {/* Inner UI blocks */}
            <rect x="34" y="198" width="110" height="11" rx="5.5" fill="#FFFFFF" className="af-ca-type" />
            <rect x="34" y="217" width="128" height="6" rx="3" fill="rgba(255,255,255,0.3)" className="af-ca-type af-ca-d1" />
            <rect x="34" y="229" width="94" height="6" rx="3" fill="rgba(255,255,255,0.2)" className="af-ca-type af-ca-d2" />
            <rect x="34" y="246" width="66" height="20" rx="10" fill="#FF5400" className="af-ca-btn-press" />
            <text x="67" y="259" textAnchor="middle" fontSize="8" fontWeight="800" fill="#171717">LAUNCH</text>
            <circle cx="67" cy="256" r="10" stroke="#FFFFFF" strokeWidth="1.4" className="af-ca-click-ring" />
            <rect x="184" y="196" width="62" height="70" rx="8" fill="rgba(255,84,0,0.14)" stroke="#FF5400" strokeWidth="1.2" />
            <circle cx="215" cy="222" r="12" fill="#FF5400" className="af-ca-pulse" />
            <text x="215" y="251" textAnchor="middle" fontSize="11" fontWeight="800" fill="#FFFFFF">99</text>
            {/* Sweeping scan line */}
            <rect x="20" y="184" width="240" height="3" fill="#FF5400" opacity="0.6" className="af-ca-scan" />
            <g className="af-ca-cursor-click">
              <path d="M74 256l16 8-6.5 2.5-2.5 6.5z" fill="#FFFFFF" stroke="#171717" strokeWidth="1.5" strokeLinejoin="round" />
            </g>
          </g>
          {/* Floating metrics text */}
          <g className="af-ca-badge-pop">
            <text x="252" y="128" textAnchor="end" fontSize="10" fontWeight="700" fill="#FF5400" fontFamily="monospace">
              NEXT.JS · 0.4s LCP
            </text>
          </g>
          <text x="256" y="346" textAnchor="end" fontSize="9.5" fontWeight="700" fill="rgba(255,255,255,0.28)" fontFamily="monospace" letterSpacing="1.4">
            HTML · TS · EDGE
          </text>
        </svg>
      )}

      {slug === 'mobile-app-development' && (
        <svg viewBox="0 0 280 380" preserveAspectRatio="xMidYMid slice" className="w-full h-full" fill="none">
          {/* Concentric ripples */}
          <circle cx="148" cy="202" r="46" stroke="rgba(255,84,0,0.45)" strokeWidth="1.4" className="af-ca-ripple" />
          <circle cx="148" cy="202" r="46" stroke="rgba(255,255,255,0.2)" strokeWidth="1.2" className="af-ca-ripple af-ca-d2" />
          {/* Ambient drifting app cards */}
          <rect x="22" y="152" width="72" height="104" rx="12" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.16)" strokeWidth="1.2" className="af-ca-tilt-l" />
          <rect x="190" y="146" width="72" height="104" rx="12" fill="rgba(255,84,0,0.1)" stroke="rgba(255,84,0,0.35)" strokeWidth="1.2" className="af-ca-tilt-r" />
          {/* Main phone */}
          <g className="af-ca-float">
            <clipPath id="af-mob-full-clip">
              <rect x="104" y="116" width="88" height="172" rx="14" />
            </clipPath>
            <rect x="96" y="108" width="104" height="188" rx="20" fill="rgba(23,23,23,0.92)" stroke="rgba(255,255,255,0.38)" strokeWidth="1.8" />
            <g clipPath="url(#af-mob-full-clip)">
              <g className="af-ca-feed">
                <rect x="114" y="138" width="68" height="44" rx="8" fill="#FF5400" />
                <text x="148" y="164" textAnchor="middle" fontSize="11" fontWeight="800" fill="#171717">60 FPS</text>
                <rect x="114" y="192" width="68" height="8" rx="4" fill="rgba(255,255,255,0.6)" />
                <rect x="114" y="206" width="46" height="6" rx="3" fill="rgba(255,255,255,0.28)" />
                <rect x="114" y="222" width="68" height="44" rx="8" fill="rgba(255,255,255,0.14)" />
                <text x="148" y="248" textAnchor="middle" fontSize="10" fontWeight="700" fill="#FFFFFF">OFFLINE</text>
                <rect x="114" y="276" width="68" height="44" rx="8" fill="#FF5400" />
              </g>
            </g>
            <rect x="132" y="118" width="32" height="6" rx="3" fill="#000" />
            <circle cx="159" cy="121" r="1.8" fill="#FF5400" className="af-ca-blink" />
            <g className="af-ca-toast">
              <rect x="78" y="132" width="140" height="28" rx="9" fill="#FFFFFF" />
              <circle cx="94" cy="146" r="6" fill="#FF5400" />
              <text x="108" y="150" fontSize="9.5" fontWeight="700" fill="#171717">Order Delivered ✓</text>
            </g>
          </g>
          <text x="20" y="128" fontSize="9.5" fontWeight="700" fill="rgba(255,255,255,0.45)" fontFamily="monospace">iOS · ANDROID</text>
          <text x="260" y="346" textAnchor="end" fontSize="9.5" fontWeight="700" fill="#FF5400" fontFamily="monospace" letterSpacing="1.2">
            REACT NATIVE
          </text>
        </svg>
      )}

      {slug === 'ai-agents' && (
        <svg viewBox="0 0 280 380" preserveAspectRatio="xMidYMid slice" className="w-full h-full" fill="none">
          {/* Full-bleed orbital rings */}
          <circle cx="140" cy="200" r="108" stroke="rgba(255,255,255,0.1)" strokeWidth="1.2" strokeDasharray="8 10" className="af-ca-spin" />
          <circle cx="140" cy="200" r="76" stroke="rgba(255,84,0,0.45)" strokeWidth="1.4" strokeDasharray="16 20" className="af-ca-spin-rev" />
          {/* Curved synapse highways */}
          <path d="M24 128C76 128 96 172 140 200" stroke="rgba(255,255,255,0.18)" strokeWidth="1.5" />
          <path d="M24 128C76 128 96 172 140 200" stroke="#FF5400" strokeWidth="2.6" strokeLinecap="round" pathLength="100" strokeDasharray="14 86" className="af-ca-flow-fast" />
          <path d="M256 122C204 122 184 172 140 200" stroke="rgba(255,255,255,0.18)" strokeWidth="1.5" />
          <path d="M256 122C204 122 184 172 140 200" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" pathLength="100" strokeDasharray="14 86" className="af-ca-flow-fast af-ca-d1" />
          <path d="M28 272C76 272 98 228 140 200" stroke="rgba(255,255,255,0.18)" strokeWidth="1.5" />
          <path d="M28 272C76 272 98 228 140 200" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" pathLength="100" strokeDasharray="14 86" className="af-ca-flow-fast af-ca-d2" />
          <path d="M252 276C202 276 182 228 140 200" stroke="rgba(255,255,255,0.18)" strokeWidth="1.5" />
          <path d="M252 276C202 276 182 228 140 200" stroke="#FF5400" strokeWidth="2.6" strokeLinecap="round" pathLength="100" strokeDasharray="14 86" className="af-ca-flow-fast af-ca-d3" />
          {/* Tool chips */}
          {[
            { x: 48, y: 128, label: 'RAG', c: '#FF5400', d: '0s' },
            { x: 232, y: 122, label: 'CRM', c: '#FFFFFF', d: '-0.5s' },
            { x: 50, y: 272, label: 'API', c: '#FFFFFF', d: '-1.0s' },
            { x: 230, y: 276, label: '24/7', c: '#FF5400', d: '-1.5s' },
          ].map((n) => (
            <g key={n.label}>
              <rect x={n.x - 28} y={n.y - 15} width="56" height="30" rx="15" fill="rgba(23,23,23,0.9)" stroke={n.c} strokeWidth="1.4" />
              <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="10" fontWeight="800" fill="#FFFFFF" fontFamily="monospace">
                {n.label}
              </text>
              <circle cx={n.x} cy={n.y - 15} r="3.2" fill={n.c} className="af-ca-blink" style={{ animationDelay: n.d }} />
            </g>
          ))}
          {/* Center AI core */}
          <circle cx="140" cy="200" r="34" stroke="rgba(255,84,0,0.55)" strokeWidth="1.5" className="af-ca-ripple" />
          <circle cx="140" cy="200" r="28" fill="#FF5400" className="af-ca-pulse" />
          <path d="M140 182l5 13 13 5-13 5-5 13-5-13-13-5 13-5z" fill="#171717" className="af-ca-twinkle" />
          <text x="256" y="346" textAnchor="end" fontSize="9.5" fontWeight="700" fill="rgba(255,255,255,0.34)" fontFamily="monospace" letterSpacing="1.2">
            LLM · TOOL CALL
          </text>
        </svg>
      )}

      {slug === 'ai-automation' && (
        <svg viewBox="0 0 280 380" preserveAspectRatio="xMidYMid slice" className="w-full h-full" fill="none">
          {/* Background gears */}
          <circle cx="72" cy="198" r="56" stroke="rgba(255,255,255,0.1)" strokeWidth="8" strokeDasharray="10 10" className="af-ca-spin" />
          <circle cx="208" cy="198" r="56" stroke="rgba(255,84,0,0.18)" strokeWidth="8" strokeDasharray="10 10" className="af-ca-spin-rev" />
          {/* Giant infinity workflow track */}
          <path
            d="M36 198C36 142 94 142 140 198C186 254 244 254 244 198C244 142 186 142 140 198C94 254 36 254 36 198Z"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="2.5"
          />
          <path
            d="M36 198C36 142 94 142 140 198C186 254 244 254 244 198C244 142 186 142 140 198C94 254 36 254 36 198Z"
            stroke="#FF5400"
            strokeWidth="4.5"
            strokeLinecap="round"
            pathLength="100"
            strokeDasharray="14 36"
            className="af-ca-flow-fast"
          />
          <path
            d="M36 198C36 142 94 142 140 198C186 254 244 254 244 198C244 142 186 142 140 198C94 254 36 254 36 198Z"
            stroke="#FFFFFF"
            strokeWidth="2.6"
            strokeLinecap="round"
            pathLength="100"
            strokeDasharray="6 44"
            className="af-ca-flow-fast af-ca-d1"
          />
          {/* Nodes */}
          <circle cx="36" cy="198" r="20" fill="#171717" stroke="#FFFFFF" strokeWidth="2" />
          <text x="36" y="202" textAnchor="middle" fontSize="10" fontWeight="800" fill="#FFFFFF">IN</text>
          <circle cx="140" cy="198" r="24" fill="#FF5400" className="af-ca-pulse" />
          <text x="140" y="202.5" textAnchor="middle" fontSize="11" fontWeight="800" fill="#171717">AI</text>
          <circle cx="244" cy="198" r="20" fill="#171717" stroke="#FF5400" strokeWidth="2" />
          <path d="M236 198l5 5 11-11" stroke="#FF5400" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <text x="20" y="128" fontSize="10" fontWeight="700" fill="#FF5400" fontFamily="monospace">● AUTO SYNC</text>
          <text x="258" y="346" textAnchor="end" fontSize="9.5" fontWeight="700" fill="rgba(255,255,255,0.3)" fontFamily="monospace" letterSpacing="1.2">
            N8N · MAKE · API
          </text>
        </svg>
      )}

      {slug === 'video-production' && (
        <svg viewBox="0 0 280 380" preserveAspectRatio="xMidYMid slice" className="w-full h-full" fill="none">
          {/* Viewfinder corners */}
          <path d="M20 112V94H38M242 94H260V112M20 278V296H38M242 296H260V278" stroke="rgba(255,255,255,0.28)" strokeWidth="2" strokeLinecap="round" />
          <circle cx="40" cy="116" r="4.5" fill="#FF5400" className="af-ca-blink" />
          <text x="54" y="120" fontSize="10" fontWeight="800" fill="#FFFFFF" fontFamily="monospace">REC</text>
          <text x="242" y="120" textAnchor="end" fontSize="10" fontWeight="700" fill="rgba(255,255,255,0.45)" fontFamily="monospace">4K 60FPS</text>
          {/* Full-width equalizer bars */}
          {[
            { x: 26, h: 42, d: '0s', c: 'rgba(255,255,255,0.28)' },
            { x: 48, h: 78, d: '-0.2s', c: '#FF5400' },
            { x: 70, h: 58, d: '-0.5s', c: 'rgba(255,255,255,0.6)' },
            { x: 92, h: 98, d: '-0.1s', c: '#FF5400' },
            { x: 114, h: 66, d: '-0.7s', c: '#FFFFFF' },
            { x: 136, h: 112, d: '-0.3s', c: '#FF5400' },
            { x: 158, h: 72, d: '-0.6s', c: 'rgba(255,255,255,0.72)' },
            { x: 180, h: 86, d: '-0.18s', c: '#FF5400' },
            { x: 202, h: 54, d: '-0.48s', c: 'rgba(255,255,255,0.5)' },
            { x: 224, h: 68, d: '-0.28s', c: '#FF5400' },
            { x: 246, h: 38, d: '-0.05s', c: 'rgba(255,255,255,0.28)' },
          ].map((b) => (
            <rect
              key={b.x}
              x={b.x}
              y={192 - b.h / 2}
              width="10"
              height={b.h}
              rx="5"
              fill={b.c}
              className="af-ca-wave"
              style={{ animationDelay: b.d }}
            />
          ))}
          <circle cx="140" cy="192" r="26" fill="rgba(23,23,23,0.85)" stroke="#FF5400" strokeWidth="1.8" className="af-ca-pulse" />
          <path d="M134 180l18 12-18 12z" fill="#FFFFFF" />
          {/* Timeline track */}
          <rect x="24" y="264" width="66" height="14" rx="4" fill="#FF5400" opacity="0.9" />
          <rect x="96" y="264" width="84" height="14" rx="4" fill="rgba(255,255,255,0.22)" />
          <rect x="186" y="264" width="70" height="14" rx="4" fill="rgba(255,255,255,0.38)" />
          <g className="af-ca-playhead-wide">
            <line x1="28" y1="254" x2="28" y2="288" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="28" cy="254" r="4" fill="#FF5400" />
          </g>
          <text x="258" y="346" textAnchor="end" fontSize="9.5" fontWeight="700" fill="rgba(255,255,255,0.3)" fontFamily="monospace" letterSpacing="1.2">
            MOTION · 3D · REELS
          </text>
        </svg>
      )}

      {slug === 'content-creation' && (
        <svg viewBox="0 0 280 380" preserveAspectRatio="xMidYMid slice" className="w-full h-full" fill="none">
          {/* Background editorial typography */}
          <text x="12" y="138" fontSize="56" fontWeight="900" fill="rgba(255,255,255,0.045)">
            STORY
          </text>
          <text x="268" y="290" textAnchor="end" fontSize="52" fontWeight="900" fill="rgba(255,84,0,0.06)">
            COPY
          </text>
          {/* Floating tilted card behind */}
          <rect x="20" y="136" width="196" height="130" rx="14" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.14)" strokeWidth="1.2" className="af-ca-tilt-l" />
          {/* Main editorial draft */}
          <g className="af-ca-float">
            <rect x="34" y="122" width="214" height="148" rx="14" fill="rgba(23,23,23,0.9)" stroke="rgba(255,255,255,0.26)" strokeWidth="1.4" />
            <rect x="54" y="142" width="66" height="20" rx="10" fill="rgba(255,84,0,0.2)" stroke="#FF5400" strokeWidth="1" />
            <text x="87" y="155" textAnchor="middle" fontSize="9" fontWeight="800" fill="#FF5400" fontFamily="monospace">DRAFT 01</text>
            <rect x="54" y="176" width="136" height="10" rx="5" fill="#FFFFFF" className="af-ca-type" />
            <rect x="54" y="198" width="172" height="6" rx="3" fill="rgba(255,255,255,0.48)" className="af-ca-type af-ca-d1" />
            <rect x="54" y="213" width="150" height="6" rx="3" fill="rgba(255,255,255,0.34)" className="af-ca-type af-ca-d2" />
            <rect x="54" y="228" width="112" height="6" rx="3" fill="rgba(255,255,255,0.24)" className="af-ca-type af-ca-d3" />
            <rect x="172" y="224" width="3" height="14" rx="1.5" fill="#FF5400" className="af-ca-blink" />
          </g>
          {/* Floating badge */}
          <g className="af-ca-badge-pop">
            <rect x="178" y="256" width="76" height="28" rx="14" fill="#FF5400" />
            <text x="216" y="274" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#171717">3.2× CTR</text>
          </g>
          <text x="258" y="346" textAnchor="end" fontSize="9.5" fontWeight="700" fill="rgba(255,255,255,0.3)" fontFamily="monospace" letterSpacing="1.2">
            WEB · CASE STUDY
          </text>
        </svg>
      )}

      {slug === 'ui-ux-design' && (
        <svg viewBox="0 0 280 380" preserveAspectRatio="xMidYMid slice" className="w-full h-full" fill="none">
          {/* Full-bleed crosshairs */}
          <line x1="0" y1="196" x2="280" y2="196" stroke="rgba(255,84,0,0.24)" strokeWidth="1" strokeDasharray="4 5" />
          <line x1="140" y1="0" x2="140" y2="380" stroke="rgba(255,84,0,0.24)" strokeWidth="1" strokeDasharray="4 5" />
          {/* Wireframe artboard */}
          <rect x="28" y="116" width="224" height="160" rx="14" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.28)" strokeWidth="1.5" strokeDasharray="6 6" />
          <text x="36" y="108" fontSize="9" fontWeight="700" fill="rgba(255,255,255,0.45)" fontFamily="monospace">Frame / Hero-v2</text>
          {/* Base wireframe */}
          <rect x="48" y="138" width="84" height="96" rx="10" stroke="rgba(255,255,255,0.26)" strokeWidth="1.5" strokeDasharray="4 4" />
          <rect x="148" y="142" width="84" height="12" rx="6" fill="rgba(255,255,255,0.18)" />
          <rect x="148" y="164" width="66" height="8" rx="4" fill="rgba(255,255,255,0.12)" />
          <rect x="148" y="196" width="76" height="28" rx="14" stroke="rgba(255,255,255,0.26)" strokeWidth="1.5" />
          {/* Polished UI reveal */}
          <g className="af-ca-reveal">
            <rect x="48" y="138" width="84" height="96" rx="10" fill="#FF5400" />
            <circle cx="90" cy="186" r="22" fill="#171717" />
            <circle cx="90" cy="186" r="9" fill="#FFFFFF" />
            <rect x="148" y="142" width="84" height="12" rx="6" fill="#FFFFFF" />
            <rect x="148" y="164" width="66" height="8" rx="4" fill="rgba(255,255,255,0.55)" />
            <rect x="148" y="196" width="76" height="28" rx="14" fill="#FF5400" />
            <text x="186" y="213.5" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#171717">CTA</text>
          </g>
          {/* Anchor handles */}
          <rect x="22" y="110" width="12" height="12" rx="2.5" fill="#171717" stroke="#FF5400" strokeWidth="1.8" />
          <rect x="246" y="110" width="12" height="12" rx="2.5" fill="#171717" stroke="#FF5400" strokeWidth="1.8" />
          <rect x="22" y="270" width="12" height="12" rx="2.5" fill="#171717" stroke="#FFFFFF" strokeWidth="1.6" />
          <rect x="246" y="270" width="12" height="12" rx="2.5" fill="#171717" stroke="#FFFFFF" strokeWidth="1.6" />
          <g className="af-ca-drag">
            <path d="M188 214l16 8-6.5 2.5-2.5 6.5z" fill="#FFFFFF" stroke="#171717" strokeWidth="1.5" strokeLinejoin="round" />
          </g>
          <text x="258" y="346" textAnchor="end" fontSize="9.5" fontWeight="700" fill="rgba(255,255,255,0.3)" fontFamily="monospace" letterSpacing="1.2">
            FIGMA · SYSTEMS
          </text>
        </svg>
      )}

      {slug === 'branding' && (
        <svg viewBox="0 0 280 380" preserveAspectRatio="xMidYMid slice" className="w-full h-full" fill="none">
          {/* Full-panel geometric construction grid */}
          <line x1="0" y1="60" x2="280" y2="340" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
          <line x1="280" y1="60" x2="0" y2="340" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
          <circle cx="140" cy="196" r="102" stroke="rgba(255,255,255,0.12)" strokeWidth="1.2" strokeDasharray="8 8" className="af-ca-spin" />
          <circle cx="140" cy="196" r="76" stroke="#FF5400" strokeWidth="2" strokeDasharray="34 22" className="af-ca-spin-rev" />
          <circle cx="140" cy="196" r="52" stroke="rgba(255,255,255,0.25)" strokeWidth="1.2" strokeDasharray="4 6" />
          {/* Emblem glow + draw */}
          <circle cx="140" cy="196" r="38" fill="rgba(255,84,0,0.2)" className="af-ca-pulse" />
          <path d="M108 230L140 156L172 230M119 205H161" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" pathLength="100" className="af-ca-draw" />
          {/* Swatch pills */}
          <g className="af-ca-float-slow">
            <rect x="20" y="132" width="24" height="24" rx="7" fill="#FF5400" />
            <rect x="20" y="164" width="24" height="24" rx="7" fill="#F8EEE8" />
            <rect x="20" y="196" width="24" height="24" rx="7" fill="#2A2725" stroke="rgba(255,255,255,0.3)" />
          </g>
          <g className="af-ca-float">
            <rect x="202" y="242" width="56" height="40" rx="10" fill="rgba(255,255,255,0.06)" stroke="#FF5400" strokeWidth="1.3" />
            <text x="230" y="269" textAnchor="middle" fontSize="22" fontWeight="800" fill="#FFFFFF">Aa</text>
          </g>
          <text x="258" y="346" textAnchor="end" fontSize="9.5" fontWeight="700" fill="rgba(255,255,255,0.3)" fontFamily="monospace" letterSpacing="1.2">
            IDENTITY · GUIDE
          </text>
        </svg>
      )}

      {slug === 'digital-marketing' && (
        <svg viewBox="0 0 280 380" preserveAspectRatio="xMidYMid slice" className="w-full h-full" fill="none">
          {/* Expanding radar waves */}
          <circle cx="140" cy="196" r="32" stroke="#FF5400" strokeWidth="1.8" className="af-ca-ripple" />
          <circle cx="140" cy="196" r="32" stroke="rgba(255,255,255,0.38)" strokeWidth="1.4" className="af-ca-ripple af-ca-d1" />
          <circle cx="140" cy="196" r="32" stroke="#FF5400" strokeWidth="1.4" className="af-ca-ripple af-ca-d2" />
          <circle cx="140" cy="196" r="96" stroke="rgba(255,255,255,0.12)" strokeWidth="1.2" strokeDasharray="6 8" className="af-ca-spin" />
          <line x1="0" y1="196" x2="280" y2="196" stroke="rgba(255,255,255,0.1)" strokeWidth="1.2" />
          <line x1="140" y1="80" x2="140" y2="312" stroke="rgba(255,255,255,0.1)" strokeWidth="1.2" />
          {/* Incoming lead streams */}
          <path d="M16 108L140 196" stroke="#FF5400" strokeWidth="2.4" strokeLinecap="round" pathLength="100" strokeDasharray="16 84" className="af-ca-flow-fast" />
          <path d="M264 114L140 196" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" pathLength="100" strokeDasharray="16 84" className="af-ca-flow-fast af-ca-d1" />
          <path d="M22 284L140 196" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" pathLength="100" strokeDasharray="16 84" className="af-ca-flow-fast af-ca-d2" />
          <path d="M258 278L140 196" stroke="#FF5400" strokeWidth="2.4" strokeLinecap="round" pathLength="100" strokeDasharray="16 84" className="af-ca-flow-fast af-ca-d3" />
          {/* Bullseye */}
          <circle cx="140" cy="196" r="22" fill="#FF5400" className="af-ca-pulse" />
          <circle cx="140" cy="196" r="11" fill="#171717" />
          <circle cx="140" cy="196" r="4.5" fill="#FFFFFF" />
          <g className="af-ca-badge-pop">
            <rect x="184" y="106" width="76" height="28" rx="14" fill="#FFFFFF" />
            <text x="222" y="124" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#171717">4.8× ROI</text>
          </g>
          <text x="258" y="346" textAnchor="end" fontSize="9.5" fontWeight="700" fill="rgba(255,255,255,0.3)" fontFamily="monospace" letterSpacing="1.2">
            GOOGLE · META ADS
          </text>
        </svg>
      )}

      {slug === 'seo' && (
        <svg viewBox="0 0 280 380" preserveAspectRatio="xMidYMid slice" className="w-full h-full" fill="none">
          {/* Search bar */}
          <rect x="20" y="108" width="240" height="32" rx="16" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" />
          <circle cx="40" cy="124" r="5.5" stroke="#FF5400" strokeWidth="2" />
          <line x1="44" y1="128" x2="49" y2="133" stroke="#FF5400" strokeWidth="2" strokeLinecap="round" />
          <rect x="58" y="120" width="112" height="8" rx="4" fill="rgba(255,255,255,0.68)" className="af-ca-type" />
          {/* Full-width climbing bars */}
          <rect x="24" y="232" width="32" height="58" rx="7" fill="rgba(255,255,255,0.16)" className="af-ca-rise" />
          <rect x="70" y="210" width="32" height="80" rx="7" fill="rgba(255,255,255,0.26)" className="af-ca-rise af-ca-d1" />
          <rect x="116" y="188" width="32" height="102" rx="7" fill="rgba(255,255,255,0.4)" className="af-ca-rise af-ca-d2" />
          <rect x="162" y="166" width="32" height="124" rx="7" fill="rgba(255,84,0,0.62)" className="af-ca-rise af-ca-d3" />
          <rect x="208" y="148" width="38" height="142" rx="8" fill="#FF5400" className="af-ca-rise af-ca-d4" />
          {/* Trend curve */}
          <path
            d="M22 218L84 194L132 178L178 156L230 138"
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength="100"
            className="af-ca-draw"
          />
          <g className="af-ca-badge-pop">
            <rect x="196" y="110" width="62" height="28" rx="14" fill="#FF5400" />
            <text x="227" y="128" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#171717">#1 ★</text>
          </g>
          <text x="258" y="346" textAnchor="end" fontSize="9.5" fontWeight="700" fill="rgba(255,255,255,0.3)" fontFamily="monospace" letterSpacing="1.2">
            ORGANIC · RANK
          </text>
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
        .af-card-anim .af-ca-playhead-wide{animation:af-ca-playhead-wide 4.2s linear infinite}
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
        @keyframes af-ca-scan{0%,100%{transform:translateY(0);opacity:0}15%,85%{opacity:.65}50%{transform:translateY(88px)}}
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
        @keyframes af-ca-feed{0%,15%{transform:translateY(0)}45%,70%{transform:translateY(-64px)}95%,100%{transform:translateY(0)}}
        @keyframes af-ca-toast{0%,20%,84%,100%{opacity:0;transform:translateY(-16px)}32%,74%{opacity:1;transform:translateY(0)}}
        @keyframes af-ca-tilt-l{0%,100%{transform:rotate(-7deg) translateY(0)}50%{transform:rotate(-10deg) translateY(-4px)}}
        @keyframes af-ca-tilt-r{0%,100%{transform:rotate(7deg) translateY(0)}50%{transform:rotate(10deg) translateY(-4px)}}
        @keyframes af-ca-playhead-wide{0%{transform:translateX(0)}100%{transform:translateX(224px)}}
        @keyframes af-ca-reveal{0%,18%{opacity:0}42%,86%{opacity:1}100%{opacity:0}}
        @keyframes af-ca-drag{0%,100%{transform:translate(-28px,-18px)}40%,72%{transform:translate(0,0)}}
        @media (prefers-reduced-motion: reduce){.af-card-anim *{animation:none!important}}
      `}</style>
    </div>
  );
}
