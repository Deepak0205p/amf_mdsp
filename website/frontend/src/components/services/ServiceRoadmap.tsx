'use client';

import React, { useId, useMemo } from 'react';

interface ServiceRoadmapProps {
  slug: string;
}

const O = '#C84100';
const K = '#1D1C1A';
const B = '#E6D5CA';
const W = '#fff';

const FOUR: [number, number][] = [
  [173, 70],
  [634, 55],
  [634, 385],
  [173, 400],
];

const S: Record<string, string[]> = {
  'website-development': [
    'flow|Goals,Pages,Scope:Plan',
    'steps|Sketch,Layout,Style,Approve:Design',
    'window:Build',
    'search:Launch',
  ],
  'mobile-app-development': [
    'flow|Users,Features,Scope:Plan',
    'phone:Design',
    'window:Build',
    'media:Launch',
  ],
  'ai-agents': [
    'search:Discover',
    'window:Train',
    'steps|Ask,Answer,Handoff,Score:Test',
    'flow|Ask,Think,Act:Launch',
  ],
  'ai-automation': [
    'search:Audit',
    'steps|Trigger,Rules,Branch,Approve:Map',
    'flow|Trigger,Process,Done:Automate',
    'window:Run',
  ],
  'video-production': [
    'flow|Goal,Audience,Message:Brief',
    'window:Script',
    'media:Produce',
    'phone:Deliver',
  ],
  'content-creation': [
    'search:Research',
    'steps|Topics,Tone,Dates,Approve:Plan',
    'window:Create',
    'phone:Publish',
  ],
  'ui-ux-design': [
    'search:Research',
    'window:Wireframe',
    'steps|Grid,Type,Screens,Test:Design',
    'flow|Specs,Files,Ship:Handover',
  ],
  branding: [
    'search:Discover',
    'steps|Mood,Ideas,Logo,Pick:Explore',
    'media:Design',
    'window:Deliver',
  ],
  'digital-marketing': [
    'flow|Offer,Audience,Budget:Audit',
    'window:Setup',
    'phone:Launch',
    'search:Improve',
  ],
  seo: [
    'window:Audit',
    'flow|Crawl,Repair,Verify:Fix',
    'steps|Titles,Pages,Links,Content:Optimise',
    'search:Grow',
  ],
};

function buildSvgMarkup(slug: string, shId: string, phId: string): string {
  const list = S[slug];
  if (!list) return '';

  const R = (x: number, y: number, w: number, h: number, r = 6, f = B, e = '') =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${e}/>`;
  const C = (x: number, y: number, r: number, f = O, e = '') =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
  const P = (d: string, s = O, w = 3, e = '', f = 'none') =>
    `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${e}/>`;
  const T = (x: number, y: number, t: string, s = 10) =>
    `<text x="${x}" y="${y}" font-size="${s}">${t}</text>`;
  const card = (w: number, h: number) => R(0, 0, w, h, 14, W, `filter="url(#${shId})"`);
  const cur = (x: number, y: number) =>
    `<g transform="translate(${x} ${y})">${P('M0 0L17 8L9 10L6 18Z', W, 2, 'class="tap"', K)}</g>`;

  const M: Record<string, (a?: string[]) => [number, number, string]> = {
    window: () => [
      207,
      137,
      card(207, 137) +
        P('M0 28V14Q0 0 14 0H193Q207 0 207 14V28Z', K, 0, '', K) +
        C(17, 14, 4.5) +
        C(31, 14, 4.5, B) +
        C(45, 14, 4.5, W) +
        R(17, 43, 94, 12, 6, K, 'class="gr"') +
        R(17, 64, 118, 7, 3) +
        R(17, 76, 94, 7, 3) +
        R(20, 99, 60, 20, 10, O) +
        R(143, 42, 49, 79, 6) +
        C(167, 68, 14, O, 'class="pp"') +
        P('M150 111l11-14 8 9 7-8 10 12', W, 3) +
        cur(63, 108),
    ],
    media: () => [
      196,
      128,
      card(196, 128) +
        R(11, 11, 66, 66, 11, K) +
        P('M30 55L44 24L58 55M36 45h16', W, 6) +
        R(87, 11, 98, 66, 11, O) +
        P('M126 33v22l19-11Z', W, 3, 'class="pp"') +
        C(23, 94, 9) +
        C(45, 94, 9, K) +
        C(68, 94, 9, B) +
        R(87, 88, 98, 12, 6) +
        R(87, 88, 44, 12, 6, O, 'class="gr"') +
        P('M129 85v38', O, 2) +
        C(129, 85, 4) +
        (
          [
            [87, 22, K],
            [112, 22, B],
            [138, 22, K],
            [163, 22, B],
          ] as [number, number, string][]
        )
          .map((a) => R(a[0], 110, a[1], 9, 3, a[2]))
          .join(''),
    ],
    phone: () => [
      103,
      184,
      R(0, 0, 103, 184, 17, K, `filter="url(#${shId})"`) +
        R(6, 6, 91, 172, 12, W) +
        `<clipPath id="${phId}"><rect x="6" y="6" width="91" height="172" rx="12"/></clipPath><g clip-path="url(#${phId})"><g class="sc">` +
        R(17, 23, 69, 31, 5, '#f3e8e1') +
        C(24, 39, 7) +
        R(36, 36, 46, 7, 3, K) +
        R(17, 66, 69, 49, 6, K) +
        R(17, 123, 69, 8, 4) +
        R(17, 138, 47, 8, 4) +
        R(17, 167, 69, 30, 6, O) +
        '</g></g>' +
        R(36, 10, 31, 9, 4, K),
    ],
    search: () => [
      200,
      185,
      card(200, 185) +
        R(13, 13, 173, 26, 13) +
        C(29, 26, 6, 'none', `stroke="${K}" stroke-width="2.5"`) +
        P('M33 31l5 5', K, 2.5) +
        R(44, 22, 94, 8, 4, K, 'class="gr"') +
        R(13, 54, 109, 22, 4, O) +
        R(22, 62, 75, 6, 3, W) +
        T(110, 70, '<tspan fill="#fff">★</tspan>', 14) +
        [82, 112]
          .map((y) => R(13, y, 109, 21, 4) + R(22, y + 8, 66, 6, 3, W))
          .join('') +
        R(136, 51, 50, 50, 8, K) +
        P('M146 64h30M146 76h30M146 88h18', W, 3) +
        P('M16 171l30-11 26 4 32-17 28 3 52-40', O, 3, 'pathLength="100" class="dr"') +
        P('M171 110h13v15', O, 3),
    ],
    flow: (a = []) => [
      226,
      105,
      card(226, 105) +
        P('M36 42H190', B, 3) +
        P('M36 42H190', O, 3, 'pathLength="100" class="dr"') +
        C(36, 42, 21, B) +
        P('M27 34h18v13H35l-5 5v-5h-3Z', K, 2) +
        C(113, 42, 28, K) +
        P('M113 29l4 9 10 4-10 4-4 9-4-9-10-4 10-4Z', W, 2, 'class="pp"') +
        C(190, 42, 21) +
        P('M181 42l6 6 11-12', W, 4) +
        [36, 113, 190].map((x, k) => T(x, 91, a[k] ?? '', 11)).join(''),
    ],
    steps: (a = []) => [
      188,
      150,
      card(188, 150) +
        R(13, 14, 162, 16, 4) +
        R(13, 39, 72, 58, 6, O, `stroke="${K}" stroke-width="1.5" stroke-dasharray="4 3"`) +
        C(49, 68, 13, W, 'class="pp"') +
        R(94, 41, 81, 8, 3, K) +
        R(94, 56, 66, 9, 3) +
        R(94, 78, 59, 20, 10, O, `stroke="${K}"`) +
        P('M20 120H168', O, 2, 'pathLength="100" class="dr"') +
        [20, 69, 118, 168]
          .map((x, k) => C(x, 120, 7.5, k < 3 ? K : O) + T(x, 142, a[k] ?? '', 9))
          .join('') +
        cur(159, 110),
    ],
  };

  let links = '';
  let cards = '';
  list.forEach((s, n) => {
    const [head, label] = s.split(':');
    const [type, a] = head.split('|');
    const [w, h, art] = M[type](a ? a.split(',') : undefined);
    const [x, y] = FOUR[n];
    const cy = y + h / 2;
    const d = `M413 350Q${(413 + x) / 2 + (cy < 350 ? 36 : -36)} ${(350 + cy) / 2} ${x} ${cy}`;
    links += P(d, B, 2.5) + P(d, O, 5, `pathLength="100" class="run" style="animation-delay:-${n * 0.7}s"`);
    cards += `<g transform="translate(${x - w / 2} ${y})"><g class="fl" style="animation-delay:-${n * 1.1}s">${art}${T(w / 2, h + 28, label, 17)}</g></g>`;
  });

  const ariaLabel = list.map((s) => s.split(':')[1]).join(', ');
  return (
    `<svg class="afd" viewBox="0 40 827 595" role="img" aria-label="${ariaLabel}">` +
    `<defs><filter id="${shId}" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="10" stdDeviation="12" flood-color="#6b2f10" flood-opacity=".1"/></filter></defs>` +
    C(413, 350, 217, 'none', `stroke="${B}" stroke-width="2"`) +
    links +
    C(413, 350, 108, O, 'opacity=".05"') +
    C(413, 350, 82, O, 'opacity=".2" class="beat"') +
    `<g class="spin">${C(413, 350, 132, 'none', `stroke="${O}" stroke-width="2" stroke-dasharray="3 9"`)}${C(545, 350, 7.5)}</g>` +
    C(413, 350, 62) +
    P('M389 375L413 327L437 375M399 359h28', W, 9) +
    cards +
    `</svg>`
  );
}

export function ServiceRoadmap({ slug }: ServiceRoadmapProps) {
  const uid = useId().replace(/:/g, '');
  const shId = `af-sh-${uid}`;
  const phId = `af-ph-${uid}`;

  const svgMarkup = useMemo(() => buildSvgMarkup(slug, shId, phId), [slug, shId, phId]);

  if (!svgMarkup) return null;

  return (
    <div className="afd-root w-full">
      <div dangerouslySetInnerHTML={{ __html: svgMarkup }} />
      <style>{`
        .afd-root .afd{display:block;width:100%;max-width:807px;margin:auto;font-family:'Inter Tight',Arial,sans-serif;fill:#1D1C1A}
        .afd-root .afd text{text-anchor:middle;font-weight:600;letter-spacing:-.4px}
        .afd-root .fl{animation:afd-fl 6s ease-in-out infinite alternate}
        .afd-root .spin{transform-origin:413px 350px;animation:afd-sp 24s linear infinite}
        .afd-root .beat{transform-origin:413px 350px;animation:afd-bt 3s ease-in-out infinite}
        .afd-root .run{stroke-dasharray:6 94;animation:afd-rn 3s linear infinite}
        .afd-root .tap{animation:afd-tap 3s ease-in-out infinite}
        .afd-root .gr{transform-box:fill-box;transform-origin:left;animation:afd-gr 3s ease-in-out infinite}
        .afd-root .dr{stroke-dasharray:100;animation:afd-dr 4s ease-in-out infinite}
        .afd-root .pp{transform-box:fill-box;transform-origin:center;animation:afd-pp 3s ease-in-out infinite}
        .afd-root .sc{animation:afd-sc 5s ease-in-out infinite alternate}
        @keyframes afd-fl{to{transform:translateY(-6px)}}
        @keyframes afd-sp{to{transform:rotate(360deg)}}
        @keyframes afd-bt{50%{transform:scale(1.07)}}
        @keyframes afd-rn{from{stroke-dashoffset:100}to{stroke-dashoffset:0}}
        @keyframes afd-tap{0%,100%{transform:translate(9px,8px)}45%,70%{transform:translate(0,0)}}
        @keyframes afd-gr{0%{transform:scaleX(.15)}60%,100%{transform:scaleX(1)}}
        @keyframes afd-dr{0%{stroke-dashoffset:100}55%,100%{stroke-dashoffset:0}}
        @keyframes afd-pp{50%{transform:scale(1.12)}}
        @keyframes afd-sc{to{transform:translateY(-22px)}}
        @media(prefers-reduced-motion:reduce){.afd-root .afd *{animation:none!important}}
      `}</style>
    </div>
  );
}
