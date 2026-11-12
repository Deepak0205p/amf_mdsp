# Design System — Warm Editorial Cream & Orange

## 1. Design Direction
- **Style:** Warm Editorial Precision (Swiss typographic structure + tactile warm paper surfaces + crisp architectural hairlines).
- **Mood:** Confident, human-crafted, high-contrast editorial warmth with zero dark-mode/cyberpunk clichés.
- **Design Principles:**
  - **Single Unified Identity:** Every page across the Public Showcase, Client Portal (`/dashboard`), Auth screens (`/login`, `/signup`, `/forgot-password`, `/portal/login`), Legal pages (`/privacy`, `/terms`), Admin Control Room (`/admin`), and Employee Workbench (`/work`) uses the Warm Editorial Cream & Orange palette.
  - **60-30-10 Color Discipline:** 60% Warm Cream canvas (`#F8EEE8`), 30% Warm Ivory & Blush structural surfaces (`#FDF8F5`, `#F9E2E1`) with Deep Charcoal type (`#333333`), 10% International Studio Orange (`#FF5400`) reserved for primary CTAs, active states, and focus rings.
  - **Zero-Pill Metadata & Single-Elevation Cards:** Static metadata uses clean inline text with `·` separators. Containers use 1px borders (`rgba(51, 51, 51, 0.14)`) without nested card-in-card shadows.

## 2. Brand
- **Brand Name:** AMBER FLOW (Amber Flow Studio)
- **Brand Voice:** Direct, engineering-led, transparent, and outcome-focused ("No Funny Business · Pure Craft").

## 3. Color Palette
- **Primary / Accent (`--accent`):** `#FF5400` (Studio Orange)
- **Secondary Accent Surface (`--pill-pink` / `studio-pink`):** `#F9E2E1` (Warm Editorial Blush)
- **Background (`--background` / `studio-cream`):** `#F8EEE8` (Warm Studio Cream)
- **Surface (`--pill-bg` / `studio-pill`):** `#FDF8F5` (Elevated Warm Ivory)
- **Text (`--foreground` / `studio-charcoal`):** `#333333` (Deep Studio Charcoal)
- **Muted Text:** `#6E655F` / `rgba(51, 51, 51, 0.68)`
- **Border:** `rgba(51, 51, 51, 0.15)` (`border-[#333333]/15`)
- **Success:** `#15803D` (Text/Icon) on `#DCFCE7` surface (`border-[#15803D]/25`)
- **Warning:** `#B45309` (Text/Icon) on `#FEF3C7` surface (`border-[#B45309]/25`)
- **Error / Danger:** `#B91C1C` (Text/Icon) on `#FEE2E2` surface (`border-[#B91C1C]/25`)

## 4. Typography (2+1 Font Rule)
- **Heading / Display Font:** `'Mdnichrometest'` (`/fonts/MDNichromeTest-Bold.woff`), uppercase, bold (`700`), tight tracking (`-0.02em`), line-height `0.88–0.92`.
- **Body & UI Font:** `'Neuemontreal'` (`/fonts/NeueMontreal-Regular.otf` `400`, `/fonts/NeueMontreal-Medium.otf` `500`), clean geometric sans for prose, navigation, and form controls.
- **Monospace / Tabular Font:** `'JetBrains Mono'` (`var(--font-mono)`), `font-variant-numeric: tabular-nums` mandatory for all financial amounts, invoice/proposal numbers, SLA timers, dates, and time logs.
- **Scale:**
  - **Hero Display (`.display-hero`):** `clamp(3.2rem, 9.2vw, 8.8rem)`, line-height `0.88`
  - **Workspace H1:** `clamp(1.75rem, 3.2vw, 2.75rem)`, line-height `0.95`
  - **Section H2:** `clamp(1.35rem, 2.4vw, 2rem)`, line-height `1.0`
  - **Card H3:** `1.125rem` (`18px`), weight `600`, line-height `1.25`
  - **Body:** `0.9375rem–1rem` (`15px–16px`), weight `400`, line-height `1.6`
  - **Small / Metadata:** `0.75rem` (`12px`), `font-mono`, uppercase tracking `0.14em`

## 5. Spacing
- **Base Unit:** `4px`
- **Spacing Scale:** `4px` / `8px` / `12px` / `16px` / `24px` / `32px` / `48px` / `64px` / `96px`
- **Container Max Width:** `1400px` (`max-w-[1400px] mx-auto px-6 sm:px-10`)

## 6. Border Radius
- **Small (Inputs / Compact Controls):** `12px` (`rounded-xl`)
- **Medium (Workspace Panels / Cards):** `20px–24px` (`rounded-2xl` / `rounded-3xl`)
- **Pill (Primary Action Buttons / Filter Tabs):** `9999px` (`rounded-full`)

## 7. Shadows
- **Default Panel:** Flat with `1px solid rgba(51, 51, 51, 0.15)` border (`shadow-none` or subtle `0 2px 10px rgba(51, 51, 51, 0.04)`).
- **Modal / Drawer Overlay:** `0 24px 60px rgba(51, 51, 51, 0.16)` with `bg-[#333333]/40 backdrop-blur-sm` backdrop.

## 8. Components
- **Buttons:**
  - *Primary Action:* `bg-[#FF5400] text-white hover:bg-[#e04800]` or `bg-[#333333] text-[#F8EEE8] hover:bg-[#FF5400] hover:text-white`, `rounded-full px-5 py-2.5 text-xs font-medium uppercase tracking-wider transition-colors whitespace-nowrap shrink-0`.
  - *Secondary Action:* `bg-[#FDF8F5] text-[#333333] border border-[#333333]/20 hover:border-[#333333] rounded-full px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0`.
  - *Danger Action:* `bg-[#FEE2E2] text-[#B91C1C] border border-[#B91C1C]/30 hover:bg-[#B91C1C] hover:text-white rounded-full px-4 py-2 text-xs font-medium`.
  - *Disabled / Loading:* `opacity-50 pointer-events-none`.
- **Inputs:**
  - `bg-[#F8EEE8] border border-[#333333]/20 rounded-xl px-4 py-2.5 text-sm text-[#333333] placeholder:text-[#333333]/45 focus:outline-none focus:border-[#FF5400] focus:ring-2 focus:ring-[#FF5400]/20`.
- **Cards / Panels:**
  - `bg-[#FDF8F5] border border-[#333333]/15 rounded-2xl p-6`.
- **Navigation:**
  - *Public Header:* 3-zone top bar (Brand wordmark left, single-line links center, primary CTA right).
  - *Portal Header & Module Bar:* Studio brand + active role workspace indicator left, interactive module tab bar center, notification trigger + user profile + sign-out right.

## 9. States
- **Loading:** Warm ivory skeleton blocks (`bg-[#333333]/8 animate-pulse rounded-xl`) matching target layout geometry.
- **Empty:** Clean bordered `#FDF8F5` panel stating what data belongs here and a single primary action button.
- **Error:** Warm crimson banner (`bg-[#FEE2E2] border border-[#B91C1C]/30 text-[#B91C1C]`) with explicit message and Retry button.
- **Success:** Forest green confirmation (`bg-[#DCFCE7] border border-[#15803D]/30 text-[#15803D]`).

## 10. Icons
- **Library:** `lucide-react`
- **Default Size:** `16px` (`w-4 h-4`) for controls, `18px–20px` for section headers.
- **Style:** Clean `1.75px–2px` stroke outline; used strictly for functional affordances.

## 11. Responsive Design
- **Mobile (`< 640px`):** Single-column stack, horizontal scrollable module tabs (`overflow-x-auto`), touch targets `>= 44px`, sticky bars `< 15%` viewport height.
- **Tablet (`640px – 1023px`):** 2-column grids, collapsible detail drawers.
- **Desktop (`>= 1024px`):** `1400px` max container, 12-column grids, side-by-side master-detail drawers.

## 12. Accessibility
- Semantic HTML landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<dialog>`).
- WCAG AA contrast ratios (`#333333` on `#F8EEE8` = `10.8:1`).
- Visible `:focus-visible` outline (`2px solid #FF5400`, offset `2px`).
- Full keyboard navigation and `prefers-reduced-motion: reduce` support.
