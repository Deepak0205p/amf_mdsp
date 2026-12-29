'use client';

import React, { useEffect, useState } from 'react';
import { DEFAULT_STEPS, STEPS_BY_SLUG } from './ServicePlanVisual';

export interface ExecutionStep {
  step: string;
  title: string;
  description: string;
}

interface ExecutionRoadmapProps {
  slug: string;
  steps?: ExecutionStep[];
}

const STEP_DESCRIPTIONS: Record<string, string> = {
  Brief: 'Align on goals, scope, and timeline.',
  Audit: 'Review current state, gaps, and quick wins.',
  Goals: 'Define measurable KPIs and success targets.',
  Research: 'Study market, competitors, and user behavior.',
  Scope: 'Lock deliverables, milestones, and priorities.',
  Flow: 'Map user paths and key interactions.',
  Flows: 'Map user paths and key interactions.',
  Wireframe: 'Sketch clean page layouts and hierarchy.',
  Design: 'Craft high-contrast editorial visual UI.',
  'UI Design': 'Craft high-contrast editorial visual UI.',
  Tokens: 'Set reusable color, type, and spacing tokens.',
  Review: 'Walk through drafts and refine details.',
  Setup: 'Configure repo, tooling, and environments.',
  Code: 'Build clean, typed, maintainable components.',
  APIs: 'Connect third-party services and backends.',
  Data: 'Structure schemas, storage, and state.',
  Speed: 'Optimize bundle size and Core Web Vitals.',
  Test: 'Verify flows across devices and edge cases.',
  Security: 'Harden auth, rules, and data handling.',
  Deploy: 'Ship live with zero-downtime rollout.',
  Handover: 'Deliver docs, access, and team walkthrough.',
  Grow: 'Track results and iterate for growth.',
  Sitemap: 'Organize pages for clarity and crawlability.',
  Copy: 'Write sharp, conversion-focused messaging.',
  'Next.js': 'Engineer fast, SEO-ready React pages.',
  CMS: 'Wire easy content editing for your team.',
  Forms: 'Add validated lead capture and alerts.',
  'SEO Meta': 'Configure titles, meta tags, and OG cards.',
  Mobile: 'Fine-tune responsive touch ergonomics.',
  'QA Test': 'Run cross-browser and functional checks.',
  SSL: 'Enforce HTTPS and security headers.',
  Domain: 'Connect custom domain and DNS records.',
  Support: 'Monitor uptime and ship ongoing updates.',
  Journeys: 'Chart end-to-end mobile user journeys.',
  Screens: 'Design native-feel iOS and Android screens.',
  Prototype: 'Link screens for interactive testing.',
  Expo: 'Build cross-platform app with Expo stack.',
  'Auth OTP': 'Add secure login and OTP verification.',
  Payments: 'Integrate checkout and subscription billing.',
  Offline: 'Cache key data for unreliable networks.',
  Push: 'Enable targeted push notification flows.',
  Sync: 'Keep local and cloud state synced live.',
  '60 FPS': 'Smooth gestures and native animations.',
  TestFlight: 'Distribute beta builds for real testing.',
  'Play Store': 'Prepare listing and publish to Android.',
  'App Store': 'Pass review and launch on iOS.',
  Scale: 'Expand capacity and features as you grow.',
  'Use Case': 'Pinpoint high-ROI automation targets.',
  Docs: 'Gather SOPs, FAQs, and knowledge sources.',
  Clean: 'Deduplicate and format raw data inputs.',
  Chunk: 'Split content for accurate AI retrieval.',
  'Vector DB': 'Index embeddings for fast semantic search.',
  RAG: 'Ground AI replies in your verified data.',
  Prompts: 'Tune system prompts and response tone.',
  Guardrails: 'Add safety checks and fallback rules.',
  Tools: 'Give agents safe API and action tools.',
  'CRM API': 'Sync leads and updates into your CRM.',
  WhatsApp: 'Connect automated WhatsApp messaging.',
  'Web Bot': 'Embed responsive chat widget on site.',
  Handoff: 'Escalate complex chats to your team.',
  Simulate: 'Stress-test with real conversation scenarios.',
  Accuracy: 'Score outputs and trim hallucinations.',
  Latency: 'Cut response time for instant replies.',
  Monitor: 'Track logs, usage, and success rates.',
  Tune: 'Continuously improve prompts and flows.',
  Bottleneck: 'Locate slow manual steps to eliminate.',
  Triggers: 'Define events that start each workflow.',
  Schema: 'Standardize payloads across systems.',
  Blueprint: 'Diagram automated logic and branches.',
  n8n: 'Orchestrate reliable multi-step workflows.',
  Webhooks: 'Hook real-time events across platforms.',
  'OCR PDF': 'Extract structured fields from documents.',
  'AI Parse': 'Classify and summarize unstructured text.',
  'CRM Sync': 'Keep contacts and deals updated live.',
  Sheets: 'Log structured records automatically.',
  Alerts: 'Send instant Slack or SMS notifications.',
  Email: 'Trigger smart transactional follow-ups.',
  Retries: 'Handle failures gracefully with backoff.',
  Stress: 'Load-test automations at peak volume.',
  Logs: 'Add full audit trails for every run.',
  Training: 'Onboard your team to run and monitor.',
  Hook: 'Open with a scroll-stopping visual hook.',
  Script: 'Write tight pacing and narrative beats.',
  Board: 'Storyboard key shots and transitions.',
  Style: 'Lock visual mood, framing, and look.',
  Assets: 'Prepare graphics, footage, and brand files.',
  '3D Rig': 'Set up 3D scenes and camera rigs.',
  Lighting: 'Sculpt crisp contrast and atmosphere.',
  Camera: 'Choreograph dynamic lens movement.',
  Motion: 'Animate kinetic type and transitions.',
  Edit: 'Cut tightly for rhythm and retention.',
  Pacing: 'Balance energy and breathing room.',
  'VO/Audio': 'Mix voiceover, SFX, and music cleanly.',
  Color: 'Grade frames for rich cohesive tone.',
  Captions: 'Add readable animated subtitles.',
  Reels: 'Format vertical cuts for social feeds.',
  Export: 'Render crisp masters for every channel.',
  Publish: 'Schedule and ship live across platforms.',
  Reach: 'Track views, watch time, and shares.',
  Audience: 'Profile readers, pain points, and intent.',
  Angles: 'Pick standout topics that earn attention.',
  Outline: 'Structure hooks, proof points, and flow.',
  Headlines: 'Craft clear, click-worthy titles.',
  'Web Copy': 'Write sharp landing and product pages.',
  Stories: 'Turn wins into engaging brand narratives.',
  Carousels: 'Design swipeable educational posts.',
  Graphics: 'Pair copy with crisp on-brand visuals.',
  Tone: 'Keep brand voice consistent everywhere.',
  'SEO Keys': 'Weave high-intent search phrases naturally.',
  CTAs: 'Add clear next-step action prompts.',
  Polish: 'Final proofread and visual alignment.',
  Schedule: 'Queue posts on an optimal cadence.',
  Share: 'Distribute across core social channels.',
  Track: 'Measure engagement and click-throughs.',
  Convert: 'Turn readers into qualified leads.',
  Personas: 'Model key user types and needs.',
  'IA Map': 'Structure navigation and content hierarchy.',
  Sketch: 'Explore rapid layout concepts first.',
  Grid: 'Build balanced responsive layout grids.',
  Type: 'Pair expressive and readable typography.',
  Colors: 'Define accessible palette and contrast.',
  'UI Kit': 'Assemble reusable component library.',
  Contrast: 'Verify WCAG readability everywhere.',
  Iterate: 'Refine designs from real user feedback.',
  Ship: 'Deliver dev-ready specs and assets.',
  Discovery: 'Uncover brand story and differentiators.',
  Position: 'Carve a clear niche in your market.',
  Moodboard: 'Collect visual direction and references.',
  Concepts: 'Present distinct creative directions.',
  'Logo Mark': 'Craft a memorable scalable brand mark.',
  Wordmark: 'Customize balanced typographic lockup.',
  Palette: 'Build a cohesive signature color system.',
  Typography: 'Select display and body font pairings.',
  Icons: 'Unify icon weight and visual style.',
  'Social Kit': 'Supply templates for profile and posts.',
  Deck: 'Design a polished pitch presentation.',
  Guidelines: 'Document usage rules for consistency.',
  Launch: 'Roll out the new identity publicly.',
  Trust: 'Build lasting recognition and authority.',
  Offer: 'Sharpen your core value proposition.',
  Funnels: 'Map acquisition to conversion stages.',
  Keywords: 'Target high-intent search queries.',
  Creatives: 'Produce thumb-stopping ad visuals.',
  Landing: 'Build focused pages built to convert.',
  Tracking: 'Wire GA4 and conversion events.',
  Pixels: 'Install clean ad attribution tags.',
  Google: 'Launch search and intent campaigns.',
  'Meta Ads': 'Run targeted social ad sets.',
  'A/B Test': 'Compare hooks, offers, and layouts.',
  Clicks: 'Drive qualified traffic to landing pages.',
  Retarget: 'Re-engage warm visitors automatically.',
  Leads: 'Capture and qualify inbound inquiries.',
  Optimize: 'Shift budget to top performers.',
  Report: 'Share clear weekly KPI summaries.',
  ROAS: 'Maximize return on every ad dollar.',
  Crawl: 'Inspect site indexing and crawl health.',
  Errors: 'Fix 404s, redirects, and broken tags.',
  Intent: 'Match pages to real searcher goals.',
  Clusters: 'Group topics to build site authority.',
  Titles: 'Write compelling SERP title tags.',
  Meta: 'Optimize snippets for higher CTR.',
  Links: 'Build strong internal and backlink flow.',
  Content: 'Publish helpful rank-ready articles.',
  Index: 'Verify clean submission to Google.',
  Refine: 'Update pages from ranking signals.',
  'Rank #1': 'Climb top positions for target terms.',
  Traffic: 'Grow compounding organic visitors.',
};

const COLS = 5;
const ROWS = 4;
const TOTAL = COLS * ROWS;

const CYCLE_MS = 14000;
const DRAW_END = 0.76;
const HOLD_END = 0.94;

// Coordinates in viewBox 0 0 1000 620
const COL_X = [100, 300, 500, 700, 900];
const ROW_Y = [78, 232, 386, 540];

// Continuous serpentine S-curve path connecting all 20 nodes strictly in order 01 -> 20
const SERPENTINE_PATH = [
  `M ${COL_X[0]} ${ROW_Y[0]}`,
  `L ${COL_X[4]} ${ROW_Y[0]}`,
  `C 985 ${ROW_Y[0]}, 985 ${ROW_Y[1]}, ${COL_X[4]} ${ROW_Y[1]}`,
  `L ${COL_X[0]} ${ROW_Y[1]}`,
  `C 15 ${ROW_Y[1]}, 15 ${ROW_Y[2]}, ${COL_X[0]} ${ROW_Y[2]}`,
  `L ${COL_X[4]} ${ROW_Y[2]}`,
  `C 985 ${ROW_Y[2]}, 985 ${ROW_Y[3]}, ${COL_X[4]} ${ROW_Y[3]}`,
  `L ${COL_X[0]} ${ROW_Y[3]}`,
].join(' ');

export function ExecutionRoadmap({ slug }: ExecutionRoadmapProps) {
  const nodes = (STEPS_BY_SLUG[slug] ?? DEFAULT_STEPS).slice(0, TOTAL);
  const [activeCount, setActiveCount] = useState(0);
  const [progress, setProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      setReducedMotion(true);
      setActiveCount(nodes.length);
      setProgress(1);
      return;
    }

    let raf = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const t = ((now - start) % CYCLE_MS) / CYCLE_MS;
      if (t <= DRAW_END) {
        const p = t / DRAW_END;
        setProgress(p);
        setActiveCount(Math.min(nodes.length, Math.floor(p * nodes.length) + 1));
      } else if (t <= HOLD_END) {
        setProgress(1);
        setActiveCount(nodes.length);
      } else {
        setProgress(0);
        setActiveCount(0);
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [nodes.length]);

  const dashOffset = reducedMotion ? 0 : 100 - progress * 100;
  const activeNode = activeCount > 0 ? nodes[activeCount - 1] : nodes[0];
  const activeDesc =
    STEP_DESCRIPTIONS[activeNode?.label ?? ''] ??
    'Execute this step cleanly as part of your delivery plan.';

  // Arrange into 4 serpentine rows for desktop rendering
  const rows = Array.from({ length: ROWS }, (_, r) => {
    const slice = nodes.slice(r * COLS, (r + 1) * COLS).map((node, i) => ({
      ...node,
      idx: r * COLS + i,
      desc:
        STEP_DESCRIPTIONS[node.label] ??
        'Execute this step cleanly in sequence.',
    }));
    return r % 2 === 1 ? slice.reverse() : slice;
  });

  return (
    <div className="w-full">
      {/* Live active step bar with description */}
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-2xl border border-[#171717]/10 bg-[#FFFFFF] px-5 py-4 shadow-[0_6px_20px_-10px_rgba(23,23,23,0.08)]">
        <div className="flex items-start sm:items-center gap-3 min-w-0">
          <span className="mt-1.5 sm:mt-0 inline-block h-2.5 w-2.5 shrink-0 rounded-full bg-[#FF5400]" />
          <div className="min-w-0">
            <div className="flex items-center gap-2.5">
              <span className="font-nichrome text-xs uppercase tracking-[0.14em] text-[#C83E00] tabular-nums">
                {String(activeCount || 1).padStart(2, '0')} / {nodes.length}
              </span>
              <span className="font-nichrome text-sm font-bold uppercase tracking-[0.06em] text-[#171717]">
                {activeNode?.label}
              </span>
            </div>
            <p className="font-montreal text-sm text-[#5C524B] mt-0.5 m-0">
              {activeDesc}
            </p>
          </div>
        </div>
        <div className="h-1.5 w-full sm:w-40 shrink-0 overflow-hidden rounded-full bg-[#171717]/10">
          <div
            className="h-full rounded-full bg-[#FF5400]"
            style={{ width: `${Math.round(progress * 100)}%` }}
          />
        </div>
      </div>

      {/* ============ DESKTOP / TABLET 20-STEP SERPENTINE S-CURVE ============ */}
      <div className="hidden md:block relative w-full h-[620px]">
        {/* Continuous SVG S-curve background */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1000 620"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          fill="none"
        >
          <path
            d={SERPENTINE_PATH}
            stroke="#171717"
            strokeOpacity="0.13"
            strokeWidth="2.5"
            strokeDasharray="6 8"
            strokeLinecap="round"
          />
          <path
            d={SERPENTINE_PATH}
            pathLength={100}
            stroke="#FF5400"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeDasharray="100"
            strokeDashoffset={dashOffset}
          />
        </svg>

        {/* 4 rows of 5 nodes centered precisely on the SVG path */}
        <div className="relative z-10 flex h-full flex-col justify-between">
          {rows.map((rowItems, rowIdx) => (
            <ol
              key={rowIdx}
              className="grid grid-cols-5 items-center h-[155px] list-none m-0 p-0"
            >
              {rowItems.map((item) => {
                const Icon = item.Icon;
                const isActive = item.idx < activeCount;
                const isCurrent =
                  item.idx === activeCount - 1 && progress < 1 && !reducedMotion;

                return (
                  <li
                    key={`${slug}-${item.idx}`}
                    className="flex flex-col items-center justify-center text-center px-2"
                  >
                    <div
                      className={`relative flex h-13 w-13 lg:h-14 lg:w-14 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                        isActive
                          ? 'border-[#FF5400] bg-[#FFFFFF] text-[#C83E00] shadow-[0_10px_28px_-6px_rgba(255,84,0,0.38)]'
                          : 'border-[#171717]/15 bg-[#F8EEE8] text-[#5C524B]'
                      } ${isCurrent ? 'scale-110 ring-4 ring-[#FF5400]/20' : 'scale-100'}`}
                    >
                      <Icon className="h-5 w-5" strokeWidth={2} />
                      <span
                        className={`absolute -top-2 -right-2 flex h-5 min-w-[20px] items-center justify-center rounded-full px-1 font-nichrome text-[10px] font-bold tabular-nums transition-colors duration-300 ${
                          isActive
                            ? 'bg-[#171717] text-[#F8EEE8]'
                            : 'bg-[#E6D9D0] text-[#5C524B]'
                        }`}
                      >
                        {String(item.idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <span
                      className={`mt-2 font-nichrome text-xs lg:text-[13px] font-bold uppercase tracking-[0.06em] transition-colors duration-300 ${
                        isActive ? 'text-[#171717]' : 'text-[#5C524B]'
                      }`}
                    >
                      {item.label}
                    </span>
                    <span className="mt-0.5 font-montreal text-[11px] leading-snug text-[#5C524B] max-w-[170px] line-clamp-2">
                      {item.desc}
                    </span>
                  </li>
                );
              })}
            </ol>
          ))}
        </div>
      </div>

      {/* ============ MOBILE 2-COLUMN COMPACT FALLBACK ============ */}
      <ol className="md:hidden grid grid-cols-1 sm:grid-cols-2 gap-3 list-none m-0 p-0">
        {nodes.map((item, idx) => {
          const Icon = item.Icon;
          const isActive = idx < activeCount;
          const desc =
            STEP_DESCRIPTIONS[item.label] ??
            'Execute this step cleanly in sequence.';
          return (
            <li
              key={`${slug}-m-${idx}`}
              className={`flex items-start gap-3 rounded-xl border px-3.5 py-3 transition-colors duration-300 ${
                isActive
                  ? 'border-[#FF5400]/50 bg-[#FFFFFF]'
                  : 'border-[#171717]/10 bg-[#F8EEE8]'
              }`}
            >
              <span
                className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                  isActive
                    ? 'bg-[#FF5400]/12 text-[#C83E00]'
                    : 'bg-[#171717]/[0.06] text-[#5C524B]'
                }`}
              >
                <Icon className="h-4 w-4" strokeWidth={2} />
              </span>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="font-nichrome text-[10px] text-[#C83E00] tabular-nums leading-none">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="font-nichrome text-xs font-bold uppercase text-[#171717]">
                    {item.label}
                  </span>
                </div>
                <p className="font-montreal text-[12px] leading-snug text-[#5C524B] mt-0.5 m-0">
                  {desc}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
