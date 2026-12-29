'use client';

import React from 'react';

export function ServiceCardVisual({ slug }: { slug: string }) {
  return (
    <div
      className="af-card-anim relative w-full h-[140px] sm:h-[160px] flex items-center justify-center overflow-hidden my-4"
      aria-hidden="true"
    >
      {slug === 'website-development' && (
        <svg viewBox="0 0 220 130" className="w-full h-full max-w-[220px]" fill="none">
          {/* Minimal dark browser wireframe */}
          <rect x="18" y="14" width="184" height="102" rx="10" stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" />
          <line x1="18" y1="34" x2="202" y2="34" stroke="rgba(255,255,255,0.16)" strokeWidth="1.5" />
          <circle cx="32" cy="24" r="3" fill="#FF5400" />
          <circle cx="43" cy="24" r="3" fill="rgba(255,255,255,0.35)" />
          <circle cx="54" cy="24" r="3" fill="rgba(255,255,255,0.2)" />
          {/* Code / layout grid bars */}
          <rect x="34" y="48" width="68" height="8" rx="4" fill="#FF5400" className="af-ca-bar" />
          <rect x="34" y="64" width="92" height="5" rx="2.5" fill="rgba(255,255,255,0.35)" className="af-ca-bar af-ca-d1" />
          <rect x="34" y="76" width="76" height="5" rx="2.5" fill="rgba(255,255,255,0.22)" className="af-ca-bar af-ca-d2" />
          <rect x="34" y="92" width="44" height="12" rx="6" fill="rgba(255,84,0,0.85)" className="af-ca-pulse" />
          <rect x="142" y="48" width="44" height="54" rx="6" stroke="rgba(255,255,255,0.24)" strokeWidth="1.5" strokeDasharray="4 4" />
          {/* Sweeping scan line */}
          <line x1="20" y1="38" x2="200" y2="38" stroke="#FF5400" strokeWidth="1.5" opacity="0.65" className="af-ca-scan" />
        </svg>
      )}

      {slug === 'mobile-app-development' && (
        <svg viewBox="0 0 220 130" className="w-full h-full max-w-[220px]" fill="none">
          {/* Concentric tap ripples */}
          <circle cx="110" cy="65" r="24" stroke="rgba(255,84,0,0.45)" strokeWidth="1.5" className="af-ca-ripple" />
          <circle cx="110" cy="65" r="24" stroke="rgba(255,84,0,0.35)" strokeWidth="1.5" className="af-ca-ripple af-ca-d1" />
          {/* Sleek phone frame */}
          <rect x="80" y="10" width="60" height="110" rx="12" fill="#171717" stroke="rgba(255,255,255,0.32)" strokeWidth="1.8" />
          <rect x="100" y="17" width="20" height="3.5" rx="2" fill="rgba(255,255,255,0.3)" />
          {/* Sliding mini screens */}
          <rect x="89" y="29" width="42" height="24" rx="5" fill="#FF5400" className="af-ca-float" />
          <rect x="89" y="60" width="42" height="16" rx="4" fill="rgba(255,255,255,0.16)" className="af-ca-float af-ca-d1" />
          <rect x="89" y="82" width="30" height="5" rx="2.5" fill="rgba(255,255,255,0.35)" />
          <rect x="89" y="92" width="38" height="5" rx="2.5" fill="rgba(255,255,255,0.2)" />
          <circle cx="110" cy="109" r="3" fill="#FF5400" className="af-ca-pulse" />
        </svg>
      )}

      {slug === 'ai-agents' && (
        <svg viewBox="0 0 220 130" className="w-full h-full max-w-[220px]" fill="none">
          {/* Neural web connections */}
          <path d="M52 38L110 65L168 34M48 92L110 65L172 94M110 65L110 18M110 65L110 112" stroke="rgba(255,255,255,0.2)" strokeWidth="1.4" />
          <path d="M52 38L110 65L172 94" stroke="#FF5400" strokeWidth="2" pathLength="100" strokeDasharray="16 84" className="af-ca-flow" />
          <path d="M48 92L110 65L168 34" stroke="#FF5400" strokeWidth="2" pathLength="100" strokeDasharray="16 84" className="af-ca-flow af-ca-d1" />
          {/* Outer nodes */}
          <circle cx="52" cy="38" r="6" fill="#171717" stroke="rgba(255,255,255,0.65)" strokeWidth="1.5" />
          <circle cx="168" cy="34" r="6" fill="#171717" stroke="#FF5400" strokeWidth="1.5" />
          <circle cx="48" cy="92" r="6" fill="#171717" stroke="#FF5400" strokeWidth="1.5" />
          <circle cx="172" cy="94" r="6" fill="#171717" stroke="rgba(255,255,255,0.65)" strokeWidth="1.5" />
          <circle cx="110" cy="18" r="4.5" fill="rgba(255,255,255,0.6)" />
          <circle cx="110" cy="112" r="4.5" fill="rgba(255,255,255,0.6)" />
          {/* Pulsing AI core */}
          <circle cx="110" cy="65" r="22" stroke="rgba(255,84,0,0.45)" strokeWidth="1.5" className="af-ca-ripple" />
          <circle cx="110" cy="65" r="14" fill="#FF5400" className="af-ca-pulse" />
          <path d="M110 56l2.6 6.4L119 65l-6.4 2.6L110 74l-2.6-6.4L101 65l6.4-2.6z" fill="#171717" />
        </svg>
      )}

      {slug === 'ai-automation' && (
        <svg viewBox="0 0 220 130" className="w-full h-full max-w-[220px]" fill="none">
          {/* Infinity / closed circuit loop */}
          <path
            d="M44 65C44 40 76 40 110 65C144 90 176 90 176 65C176 40 144 40 110 65C76 90 44 90 44 65Z"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="2"
          />
          <path
            d="M44 65C44 40 76 40 110 65C144 90 176 90 176 65C176 40 144 40 110 65C76 90 44 90 44 65Z"
            stroke="#FF5400"
            strokeWidth="3"
            strokeLinecap="round"
            pathLength="100"
            strokeDasharray="18 82"
            className="af-ca-flow"
          />
          {/* Node checkpoints */}
          <circle cx="44" cy="65" r="8" fill="#171717" stroke="rgba(255,255,255,0.7)" strokeWidth="2" />
          <circle cx="110" cy="65" r="9" fill="#FF5400" className="af-ca-pulse" />
          <circle cx="176" cy="65" r="8" fill="#171717" stroke="rgba(255,255,255,0.7)" strokeWidth="2" />
        </svg>
      )}

      {slug === 'video-production' && (
        <svg viewBox="0 0 220 130" className="w-full h-full max-w-[220px]" fill="none">
          {/* Equalizer / motion waveform bars */}
          {[
            { x: 42, h: 36, d: '0s', c: 'rgba(255,255,255,0.35)' },
            { x: 58, h: 64, d: '-0.25s', c: '#FF5400' },
            { x: 74, h: 48, d: '-0.5s', c: 'rgba(255,255,255,0.6)' },
            { x: 90, h: 78, d: '-0.15s', c: '#FF5400' },
            { x: 106, h: 52, d: '-0.7s', c: 'rgba(255,255,255,0.8)' },
            { x: 122, h: 86, d: '-0.35s', c: '#FF5400' },
            { x: 138, h: 58, d: '-0.6s', c: 'rgba(255,255,255,0.55)' },
            { x: 154, h: 44, d: '-0.1s', c: '#FF5400' },
            { x: 170, h: 32, d: '-0.45s', c: 'rgba(255,255,255,0.35)' },
          ].map((b) => (
            <rect
              key={b.x}
              x={b.x}
              y={65 - b.h / 2}
              width="8"
              height={b.h}
              rx="4"
              fill={b.c}
              className="af-ca-wave"
              style={{ animationDelay: b.d }}
            />
          ))}
          <circle cx="110" cy="65" r="46" stroke="rgba(255,255,255,0.12)" strokeWidth="1.2" strokeDasharray="5 7" className="af-ca-spin" />
        </svg>
      )}

      {slug === 'content-creation' && (
        <svg viewBox="0 0 220 130" className="w-full h-full max-w-[220px]" fill="none">
          {/* Editorial page lines typing */}
          <rect x="38" y="22" width="144" height="86" rx="10" stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" />
          <rect x="54" y="39" width="76" height="8" rx="4" fill="#FF5400" className="af-ca-bar" />
          <rect x="54" y="57" width="112" height="5" rx="2.5" fill="rgba(255,255,255,0.55)" className="af-ca-bar af-ca-d1" />
          <rect x="54" y="70" width="96" height="5" rx="2.5" fill="rgba(255,255,255,0.35)" className="af-ca-bar af-ca-d2" />
          <rect x="54" y="83" width="66" height="5" rx="2.5" fill="rgba(255,255,255,0.25)" className="af-ca-bar af-ca-d3" />
          <rect x="126" y="80" width="2.5" height="12" rx="1" fill="#FF5400" className="af-ca-blink" />
        </svg>
      )}

      {slug === 'ui-ux-design' && (
        <svg viewBox="0 0 220 130" className="w-full h-full max-w-[220px]" fill="none">
          {/* Wireframe frame + Bézier anchor handles */}
          <rect x="64" y="28" width="92" height="74" rx="10" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" strokeDasharray="5 5" />
          <rect x="82" y="46" width="56" height="38" rx="19" stroke="#FF5400" strokeWidth="2.5" className="af-ca-pulse" />
          {/* Anchor handles */}
          <line x1="64" y1="28" x2="156" y2="28" stroke="rgba(255,84,0,0.45)" strokeWidth="1" />
          <rect x="59" y="23" width="10" height="10" rx="2" fill="#171717" stroke="#FF5400" strokeWidth="1.8" />
          <rect x="151" y="23" width="10" height="10" rx="2" fill="#171717" stroke="#FF5400" strokeWidth="1.8" />
          <rect x="59" y="97" width="10" height="10" rx="2" fill="#171717" stroke="rgba(255,255,255,0.65)" strokeWidth="1.8" />
          <rect x="151" y="97" width="10" height="10" rx="2" fill="#171717" stroke="rgba(255,255,255,0.65)" strokeWidth="1.8" />
          {/* Moving cursor */}
          <path d="M126 70l14 7-6 2.5-3 6.5z" fill="#FFFFFF" className="af-ca-float" />
        </svg>
      )}

      {slug === 'branding' && (
        <svg viewBox="0 0 220 130" className="w-full h-full max-w-[220px]" fill="none">
          {/* Concentric rotating brand geometry */}
          <circle cx="110" cy="65" r="44" stroke="rgba(255,255,255,0.18)" strokeWidth="1.5" strokeDasharray="6 8" className="af-ca-spin" />
          <circle cx="110" cy="65" r="32" stroke="#FF5400" strokeWidth="2" strokeDasharray="24 14" className="af-ca-spin-rev" />
          {/* Golden ratio / A emblem */}
          <path d="M94 84L110 42L126 84M99 71H121" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="110" cy="65" r="3" fill="#FF5400" className="af-ca-pulse" />
        </svg>
      )}

      {slug === 'digital-marketing' && (
        <svg viewBox="0 0 220 130" className="w-full h-full max-w-[220px]" fill="none">
          {/* Radar broadcast waves */}
          <circle cx="110" cy="65" r="18" stroke="rgba(255,84,0,0.65)" strokeWidth="1.6" className="af-ca-ripple" />
          <circle cx="110" cy="65" r="18" stroke="rgba(255,255,255,0.4)" strokeWidth="1.6" className="af-ca-ripple af-ca-d1" />
          <circle cx="110" cy="65" r="18" stroke="rgba(255,84,0,0.45)" strokeWidth="1.6" className="af-ca-ripple af-ca-d2" />
          {/* Crosshair target */}
          <circle cx="110" cy="65" r="28" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
          <line x1="72" y1="65" x2="148" y2="65" stroke="rgba(255,255,255,0.16)" strokeWidth="1.2" />
          <line x1="110" y1="27" x2="110" y2="103" stroke="rgba(255,255,255,0.16)" strokeWidth="1.2" />
          <circle cx="110" cy="65" r="8" fill="#FF5400" />
          <circle cx="110" cy="65" r="3" fill="#171717" />
        </svg>
      )}

      {slug === 'seo' && (
        <svg viewBox="0 0 220 130" className="w-full h-full max-w-[220px]" fill="none">
          {/* Rising organic search bars */}
          <rect x="44" y="80" width="22" height="30" rx="5" fill="rgba(255,255,255,0.18)" className="af-ca-rise" />
          <rect x="78" y="64" width="22" height="46" rx="5" fill="rgba(255,255,255,0.32)" className="af-ca-rise af-ca-d1" />
          <rect x="112" y="48" width="22" height="62" rx="5" fill="rgba(255,255,255,0.5)" className="af-ca-rise af-ca-d2" />
          <rect x="146" y="28" width="22" height="82" rx="5" fill="#FF5400" className="af-ca-rise af-ca-d3" />
          {/* Ascending trend arrow */}
          <path d="M40 72L86 52L122 40L168 18M154 18H168V32" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" pathLength="100" className="af-ca-draw" />
        </svg>
      )}

      <style>{`
        .af-card-anim .af-ca-spin{transform-box:fill-box;transform-origin:center;animation:af-ca-spin 18s linear infinite}
        .af-card-anim .af-ca-spin-rev{transform-box:fill-box;transform-origin:center;animation:af-ca-spin 12s linear infinite reverse}
        .af-card-anim .af-ca-pulse{transform-box:fill-box;transform-origin:center;animation:af-ca-pulse 2.4s ease-in-out infinite}
        .af-card-anim .af-ca-float{animation:af-ca-float 3.8s ease-in-out infinite}
        .af-card-anim .af-ca-scan{animation:af-ca-scan 3.2s ease-in-out infinite}
        .af-card-anim .af-ca-ripple{transform-box:fill-box;transform-origin:center;animation:af-ca-ripple 2.8s ease-out infinite}
        .af-card-anim .af-ca-flow{animation:af-ca-flow 2.8s linear infinite}
        .af-card-anim .af-ca-draw{stroke-dasharray:100;animation:af-ca-draw 3.8s ease-in-out infinite}
        .af-card-anim .af-ca-wave{transform-box:fill-box;transform-origin:center;animation:af-ca-wave 1.5s ease-in-out infinite}
        .af-card-anim .af-ca-bar{transform-box:fill-box;transform-origin:left;animation:af-ca-bar 3.6s ease-in-out infinite}
        .af-card-anim .af-ca-rise{transform-box:fill-box;transform-origin:bottom;animation:af-ca-rise 3s ease-in-out infinite}
        .af-card-anim .af-ca-blink{animation:af-ca-blink 1s step-end infinite}
        .af-card-anim .af-ca-d1{animation-delay:-0.5s}
        .af-card-anim .af-ca-d2{animation-delay:-1.0s}
        .af-card-anim .af-ca-d3{animation-delay:-1.5s}
        @keyframes af-ca-spin{to{transform:rotate(360deg)}}
        @keyframes af-ca-pulse{50%{transform:scale(1.12);opacity:.85}}
        @keyframes af-ca-float{50%{transform:translateY(-5px)}}
        @keyframes af-ca-scan{0%,100%{transform:translateY(0)}50%{transform:translateY(64px)}}
        @keyframes af-ca-ripple{0%{transform:scale(.85);opacity:.8}100%{transform:scale(2.1);opacity:0}}
        @keyframes af-ca-flow{from{stroke-dashoffset:100}to{stroke-dashoffset:0}}
        @keyframes af-ca-draw{0%{stroke-dashoffset:100}45%,85%{stroke-dashoffset:0}100%{stroke-dashoffset:-100}}
        @keyframes af-ca-wave{50%{transform:scaleY(.38)}}
        @keyframes af-ca-bar{0%{transform:scaleX(.2)}35%,85%{transform:scaleX(1)}100%{transform:scaleX(.2)}}
        @keyframes af-ca-rise{50%{transform:scaleY(.72)}}
        @keyframes af-ca-blink{50%{opacity:0}}
        @media (prefers-reduced-motion: reduce){.af-card-anim *{animation:none!important}}
      `}</style>
    </div>
  );
}
