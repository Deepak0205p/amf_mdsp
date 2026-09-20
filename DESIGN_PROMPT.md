
# DESIGN PROMPT — AMBER FLOW (Creative Technology Studio Website)

Build a dark, monochrome, award-caliber studio portfolio site (Next.js App Router, Tailwind CSS v4,
Framer Motion, React Three Fiber, lucide-react). The aesthetic is Swiss/brutalist precision on a
near-black canvas — no decorative color, typography and motion carry the entire identity.

## Color System (flat zinc monochrome — no gradients as branding)
- background:        #09090b (zinc-950)
- foreground:        #fafafa (zinc-50) — also used as the "accent"; the brand color IS white
- surface:           #18181b (chips, cards)
- surface-elevated:  #27272a
- border:            #27272a / border-subtle: #1e1e22 (1px hairlines everywhere)
- muted text:        #a1a1aa
- semantic only:     success #22c55e, warning #eab308, danger #ef4444
- Selection: rgba(250,250,250,0.15). Sharp corners throughout (rounded only for cursor dots).

## Typography — Geist Sans (weight 500, tight tracking) + Geist Mono
- display-xl: clamp(3rem, 8vw, 7rem), lh 0.95, ls -0.04em  — hero headlines
- display-lg: clamp(2.5rem, 6vw, 5rem); heading-1…3 stepping down to clamp(1.25rem…)
- body-lg/md/sm: 1.125/1/0.875rem, lh 1.7/1.6/1.5, color muted
- metadata/label: 0.75rem / 0.6875rem, UPPERCASE, ls 0.05–0.08em, muted — used as section eyebrows
- metric-value: clamp(2rem, 4vw, 3.5rem), tabular-nums, ls -0.03em
- Headline voice: confident ALL-CAPS statements — "WE ENGINEER WHAT'S NEXT.",
  "ENGINEERING WITHOUT COMPROMISE.", "INTELLIGENCE, OPERATIONALIZED.", "DESIGN THAT MOVES BUSINESS."

## Layout
- Container: max-width 1400px, px 2rem (1.25rem mobile). 12-column grid (gap 1.5rem, collapses at 1024px).
- Section rhythm: py-24 mobile / py-32 desktop; hairline `border-t border-border` between sections.
- Numbered sections ("01", "02", "03"), asymmetric 7/5 column splits, generous whitespace.

## Signature Texture & Chrome
- Fixed full-screen film-grain overlay: SVG feTurbulence fractal noise, opacity 0.025, z-index 9999.
- Custom cursor: 2-layer — 8px white dot (spring stiffness 500) + 32px 1px-border ring
  (stiffness 250) trailing behind, both mix-blend-difference; ring scales 2× and dot hides on hover.
- Loading screen: black overlay, "AMBER FLOW" in 0.3em-tracked caps over a 192px hairline track with a
  white progress bar sweep, fades out after ~1.8s.
- Scrollbar: 5px, transparent track, elevated-surface thumb.
- Nav: fixed h-16, transparent → on scroll bg-background/80 + backdrop-blur-md + bottom hairline.
  Links: 11px, uppercase, 0.15em tracking; active = foreground, idle = muted. Full-screen mobile menu
  with large 3xl links, bottom-border rows, staggered entry. CTA: "START A PROJECT →".

## Motion (Framer Motion everywhere; ease [0.25, 0.46, 0.45, 0.94])
- Hero: WebGL particle field behind content — 800 white points (size 0.02, opacity 0.4) drifting
  slowly in a bounded cube, camera z=8 fov=60, transparent canvas, dpr [1,1.5], dynamic ssr:false.
- Headline reveal: words masked in overflow-hidden spans, y 110% → 0, 0.6s, 80ms stagger.
- Scroll reveals: fade + 8–20px rise on enter; metric sections stagger 100ms per item.
- Tabs: animated layoutId 1px underline sliding between items; content remounts with fadeIn.
- Count-up animated numbers for stats (+340% CONVERSION LIFT, 99.8 PERFORMANCE SCORE, etc.).
- Buttons: primary = white bg / black text with a sliding white overlay wipe (translate-x-full → 0),
  hover scale 1.02, active 0.97; secondary = surface + hairline border, border brightens on hover;
  tertiary = underlined text link; ghost = text-only, surface on hover.
- Idle "SCROLL" indicator: metadata label over an 8px vertical line pulsing on a 2s loop.
- Infinite logo marquee for client trust bar.

## Accessibility & Polish
- Respect prefers-reduced-motion (all animation → 0.01ms). focus-visible: 2px accent outline,
  offset 2px. Smooth scroll. Body copy always muted, never pure white.
