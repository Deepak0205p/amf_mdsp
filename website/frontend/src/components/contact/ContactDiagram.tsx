'use client';

import React, { useId, useMemo } from 'react';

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

const CONTACT_ITEMS = [
  'mail:Email us',
  'steps|Goals,Scope,Budget,Send:Project brief',
  'flow|Write,Reply,Talk:Send a message',
  'window:Client portal',
];

const CONTACT_LINKS = [
  'mailto:hello@amberflow.space',
  '/start-project/',
  '#contact-form',
  '/login/',
];

function buildContactSvgMarkup(shId: string, phId: string): string {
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
    mail: () => [
      200,
      137,
      card(200, 137) +
        `<g class="pp">` +
        R(52, 42, 96, 62, 8, O) +
        P('M56 48L100 78L144 48', W, 4) +
        '</g>' +
        C(166, 26, 13, K) +
        T(166, 31, '<tspan fill="#fff">1</tspan>', 13),
    ],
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
  CONTACT_ITEMS.forEach((s, n) => {
    const [head, label] = s.split(':');
    const [type, a] = head.split('|');
    const [w, h, art] = M[type](a ? a.split(',') : undefined);
    const [x, y] = FOUR[n];
    const cy = y + h / 2;
    const d = `M413 350Q${(413 + x) / 2 + (cy < 350 ? 36 : -36)} ${(350 + cy) / 2} ${x} ${cy}`;
    links +=
      P(d, B, 2.5) +
      P(d, O, 5, `pathLength="100" class="run" style="animation-delay:-${n * 0.7}s"`);
    cards += `<a href="${CONTACT_LINKS[n]}" aria-label="${label}"><g transform="translate(${x - w / 2} ${y})"><g class="fl" style="animation-delay:-${n * 1.1}s">${art}${T(w / 2, h + 28, label, 17)}</g></g></a>`;
  });

  const ariaLabel = CONTACT_ITEMS.map((s) => s.split(':')[1]).join(', ');
  return (
    `<svg class="afd" viewBox="0 0 827 600" role="group" aria-label="${ariaLabel}">` +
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

export function ContactDiagram() {
  const uid = useId().replace(/:/g, '');
  const shId = `af-csh-${uid}`;
  const phId = `af-cph-${uid}`;

  const svgMarkup = useMemo(() => buildContactSvgMarkup(shId, phId), [shId, phId]);

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const anchor = (e.target as HTMLElement | null)?.closest('a');
    if (anchor?.getAttribute('href') === '#contact-form') {
      const el = document.getElementById('contact-form');
      if (el) {
        e.preventDefault();
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
        const nameInput = el.querySelector<HTMLInputElement>('input');
        if (nameInput) {
          window.setTimeout(() => nameInput.focus({ preventScroll: true }), prefersReduced ? 0 : 450);
        }
      }
    }
  };

  return (
    <div className="afcd-root w-full" onClick={handleClick}>
      <div dangerouslySetInnerHTML={{ __html: svgMarkup }} />
      <style>{`
        .afcd-root .afd{display:block;width:100%;max-width:807px;margin:auto;font-family:'Inter Tight',Arial,sans-serif;fill:#1D1C1A}
        .afcd-root .afd text{text-anchor:middle;font-weight:600;letter-spacing:-.4px}
        .afcd-root .fl{animation:afcd-fl 6s ease-in-out infinite alternate}
        .afcd-root .spin{transform-origin:413px 350px;animation:afcd-sp 24s linear infinite}
        .afcd-root .beat{transform-origin:413px 350px;animation:afcd-bt 3s ease-in-out infinite}
        .afcd-root .run{stroke-dasharray:6 94;animation:afcd-rn 3s linear infinite}
        .afcd-root .tap{animation:afcd-tap 3s ease-in-out infinite}
        .afcd-root .gr{transform-box:fill-box;transform-origin:left;animation:afcd-gr 3s ease-in-out infinite}
        .afcd-root .dr{stroke-dasharray:100;animation:afcd-dr 4s ease-in-out infinite}
        .afcd-root .pp{transform-box:fill-box;transform-origin:center;animation:afcd-pp 3s ease-in-out infinite}
        .afcd-root .sc{animation:afcd-sc 5s ease-in-out infinite alternate}
        @keyframes afcd-fl{to{transform:translateY(-6px)}}
        @keyframes afcd-sp{to{transform:rotate(360deg)}}
        @keyframes afcd-bt{50%{transform:scale(1.07)}}
        @keyframes afcd-rn{from{stroke-dashoffset:100}to{stroke-dashoffset:0}}
        @keyframes afcd-tap{0%,100%{transform:translate(9px,8px)}45%,70%{transform:translate(0,0)}}
        @keyframes afcd-gr{0%{transform:scaleX(.15)}60%,100%{transform:scaleX(1)}}
        @keyframes afcd-dr{0%{stroke-dashoffset:100}55%,100%{stroke-dashoffset:0}}
        @keyframes afcd-pp{50%{transform:scale(1.12)}}
        @keyframes afcd-sc{to{transform:translateY(-22px)}}
        @media(prefers-reduced-motion:reduce){.afcd-root .afd *{animation:none!important}}
        .afcd-root .afd a{cursor:pointer;-webkit-tap-highlight-color:transparent}
        .afcd-root .afd a:focus:not(:focus-visible){outline:none}
      `}</style>
    </div>
  );
}
