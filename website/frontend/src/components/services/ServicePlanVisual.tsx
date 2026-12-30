'use client';

import React from 'react';
import {
  MessageSquare,
  Search,
  Target,
  Compass,
  FileText,
  GitBranch,
  LayoutTemplate,
  Palette,
  SlidersHorizontal,
  Eye,
  FolderCog,
  Code2,
  Plug,
  Database,
  Zap,
  CheckCircle2,
  ShieldCheck,
  Rocket,
  KeyRound,
  TrendingUp,
  Smartphone,
  Bell,
  WifiOff,
  CreditCard,
  UploadCloud,
  Bot,
  Brain,
  BookOpen,
  Wrench,
  Users,
  Workflow,
  Mail,
  FileSpreadsheet,
  RefreshCw,
  Video,
  Clapperboard,
  Scissors,
  Sparkles,
  Volume2,
  PenTool,
  Type,
  Share2,
  BarChart3,
  Globe,
  Megaphone,
  MousePointerClick,
  LineChart,
  Award,
  type LucideIcon,
} from 'lucide-react';

export interface ProcessStepItem {
  step: string;
  title: string;
  description: string;
}

interface ServicePlanVisualProps {
  slug?: string;
  title?: string;
  steps?: ProcessStepItem[];
  indexLabel?: string;
}

export interface StepNode {
  label: string;
  Icon: LucideIcon;
}

export const DEFAULT_STEPS: StepNode[] = [
  { label: 'Brief', Icon: MessageSquare },
  { label: 'Audit', Icon: Search },
  { label: 'Goals', Icon: Target },
  { label: 'Research', Icon: Compass },
  { label: 'Scope', Icon: FileText },
  { label: 'Flow', Icon: GitBranch },
  { label: 'Wireframe', Icon: LayoutTemplate },
  { label: 'Design', Icon: Palette },
  { label: 'Tokens', Icon: SlidersHorizontal },
  { label: 'Review', Icon: Eye },
  { label: 'Setup', Icon: FolderCog },
  { label: 'Code', Icon: Code2 },
  { label: 'APIs', Icon: Plug },
  { label: 'Data', Icon: Database },
  { label: 'Speed', Icon: Zap },
  { label: 'Test', Icon: CheckCircle2 },
  { label: 'Security', Icon: ShieldCheck },
  { label: 'Deploy', Icon: Rocket },
  { label: 'Handover', Icon: KeyRound },
  { label: 'Grow', Icon: TrendingUp },
];

export const STEPS_BY_SLUG: Record<string, StepNode[]> = {
  'website-development': [
    { label: 'Brief', Icon: MessageSquare },
    { label: 'Sitemap', Icon: GitBranch },
    { label: 'Goals', Icon: Target },
    { label: 'Copy', Icon: Type },
    { label: 'Wireframe', Icon: LayoutTemplate },
    { label: 'UI Design', Icon: Palette },
    { label: 'Tokens', Icon: SlidersHorizontal },
    { label: 'Review', Icon: Eye },
    { label: 'Next.js', Icon: Code2 },
    { label: 'CMS', Icon: FolderCog },
    { label: 'Forms', Icon: Mail },
    { label: 'APIs', Icon: Plug },
    { label: 'SEO Meta', Icon: Globe },
    { label: 'Speed', Icon: Zap },
    { label: 'Mobile', Icon: Smartphone },
    { label: 'QA Test', Icon: CheckCircle2 },
    { label: 'SSL', Icon: ShieldCheck },
    { label: 'Domain', Icon: UploadCloud },
    { label: 'Handover', Icon: KeyRound },
    { label: 'Support', Icon: TrendingUp },
  ],
  'mobile-app-development': [
    { label: 'Brief', Icon: MessageSquare },
    { label: 'Journeys', Icon: Compass },
    { label: 'Scope', Icon: FileText },
    { label: 'Flows', Icon: GitBranch },
    { label: 'Screens', Icon: LayoutTemplate },
    { label: 'Prototype', Icon: Palette },
    { label: 'Review', Icon: Eye },
    { label: 'Expo', Icon: Smartphone },
    { label: 'Auth OTP', Icon: KeyRound },
    { label: 'Payments', Icon: CreditCard },
    { label: 'APIs', Icon: Plug },
    { label: 'Offline', Icon: WifiOff },
    { label: 'Push', Icon: Bell },
    { label: 'Sync', Icon: Database },
    { label: '60 FPS', Icon: Zap },
    { label: 'TestFlight', Icon: CheckCircle2 },
    { label: 'Security', Icon: ShieldCheck },
    { label: 'Play Store', Icon: UploadCloud },
    { label: 'App Store', Icon: Rocket },
    { label: 'Scale', Icon: TrendingUp },
  ],
  'ai-agents': [
    { label: 'Audit', Icon: Search },
    { label: 'Use Case', Icon: Target },
    { label: 'Docs', Icon: BookOpen },
    { label: 'Clean', Icon: SlidersHorizontal },
    { label: 'Chunk', Icon: FileText },
    { label: 'Vector DB', Icon: Database },
    { label: 'RAG', Icon: Brain },
    { label: 'Prompts', Icon: Type },
    { label: 'Guardrails', Icon: ShieldCheck },
    { label: 'Tools', Icon: Wrench },
    { label: 'CRM API', Icon: Plug },
    { label: 'WhatsApp', Icon: MessageSquare },
    { label: 'Web Bot', Icon: Bot },
    { label: 'Handoff', Icon: Users },
    { label: 'Simulate', Icon: Eye },
    { label: 'Accuracy', Icon: CheckCircle2 },
    { label: 'Latency', Icon: Zap },
    { label: 'Deploy', Icon: Rocket },
    { label: 'Monitor', Icon: BarChart3 },
    { label: 'Tune', Icon: Sparkles },
  ],
  'ai-automation': [
    { label: 'Audit', Icon: Search },
    { label: 'Bottleneck', Icon: Target },
    { label: 'Triggers', Icon: Zap },
    { label: 'Schema', Icon: FileText },
    { label: 'Blueprint', Icon: GitBranch },
    { label: 'n8n', Icon: Workflow },
    { label: 'Webhooks', Icon: Plug },
    { label: 'OCR PDF', Icon: FileSpreadsheet },
    { label: 'AI Parse', Icon: Brain },
    { label: 'CRM Sync', Icon: RefreshCw },
    { label: 'Sheets', Icon: Database },
    { label: 'Alerts', Icon: Bell },
    { label: 'Email', Icon: Mail },
    { label: 'WhatsApp', Icon: MessageSquare },
    { label: 'Retries', Icon: ShieldCheck },
    { label: 'Stress', Icon: CheckCircle2 },
    { label: 'Logs', Icon: Eye },
    { label: 'Deploy', Icon: Rocket },
    { label: 'Training', Icon: Users },
    { label: 'Scale', Icon: TrendingUp },
  ],
  'video-production': [
    { label: 'Brief', Icon: MessageSquare },
    { label: 'Hook', Icon: Target },
    { label: 'Script', Icon: Type },
    { label: 'Board', Icon: LayoutTemplate },
    { label: 'Style', Icon: Palette },
    { label: 'Assets', Icon: FolderCog },
    { label: '3D Rig', Icon: Clapperboard },
    { label: 'Lighting', Icon: Sparkles },
    { label: 'Camera', Icon: Video },
    { label: 'Motion', Icon: Zap },
    { label: 'Edit', Icon: Scissors },
    { label: 'Pacing', Icon: SlidersHorizontal },
    { label: 'VO/Audio', Icon: Volume2 },
    { label: 'Color', Icon: Eye },
    { label: 'Captions', Icon: FileText },
    { label: 'Review', Icon: CheckCircle2 },
    { label: 'Reels', Icon: Smartphone },
    { label: 'Export', Icon: UploadCloud },
    { label: 'Publish', Icon: Rocket },
    { label: 'Reach', Icon: TrendingUp },
  ],
  'content-creation': [
    { label: 'Brief', Icon: MessageSquare },
    { label: 'Audience', Icon: Users },
    { label: 'Research', Icon: Search },
    { label: 'Angles', Icon: Compass },
    { label: 'Outline', Icon: GitBranch },
    { label: 'Headlines', Icon: Type },
    { label: 'Web Copy', Icon: FileText },
    { label: 'Stories', Icon: BookOpen },
    { label: 'Carousels', Icon: LayoutTemplate },
    { label: 'Graphics', Icon: Palette },
    { label: 'Tone', Icon: SlidersHorizontal },
    { label: 'SEO Keys', Icon: Globe },
    { label: 'CTAs', Icon: MousePointerClick },
    { label: 'Edit', Icon: PenTool },
    { label: 'Review', Icon: Eye },
    { label: 'Polish', Icon: Sparkles },
    { label: 'Schedule', Icon: RefreshCw },
    { label: 'Share', Icon: Share2 },
    { label: 'Track', Icon: BarChart3 },
    { label: 'Convert', Icon: TrendingUp },
  ],
  'ui-ux-design': [
    { label: 'Brief', Icon: MessageSquare },
    { label: 'Research', Icon: Search },
    { label: 'Personas', Icon: Users },
    { label: 'Goals', Icon: Target },
    { label: 'IA Map', Icon: GitBranch },
    { label: 'Flows', Icon: Compass },
    { label: 'Sketch', Icon: PenTool },
    { label: 'Wireframe', Icon: LayoutTemplate },
    { label: 'Grid', Icon: SlidersHorizontal },
    { label: 'Type', Icon: Type },
    { label: 'Colors', Icon: Palette },
    { label: 'Tokens', Icon: FolderCog },
    { label: 'UI Kit', Icon: Sparkles },
    { label: 'Screens', Icon: Smartphone },
    { label: 'Prototype', Icon: Zap },
    { label: 'Contrast', Icon: ShieldCheck },
    { label: 'Test', Icon: CheckCircle2 },
    { label: 'Iterate', Icon: Eye },
    { label: 'Handover', Icon: KeyRound },
    { label: 'Ship', Icon: Rocket },
  ],
  branding: [
    { label: 'Brief', Icon: MessageSquare },
    { label: 'Discovery', Icon: Search },
    { label: 'Position', Icon: Target },
    { label: 'Audit', Icon: Compass },
    { label: 'Moodboard', Icon: Eye },
    { label: 'Concepts', Icon: Sparkles },
    { label: 'Sketch', Icon: PenTool },
    { label: 'Logo Mark', Icon: Award },
    { label: 'Wordmark', Icon: Type },
    { label: 'Grid', Icon: SlidersHorizontal },
    { label: 'Palette', Icon: Palette },
    { label: 'Typography', Icon: FileText },
    { label: 'Icons', Icon: LayoutTemplate },
    { label: 'Social Kit', Icon: Share2 },
    { label: 'Deck', Icon: FolderCog },
    { label: 'Review', Icon: CheckCircle2 },
    { label: 'Guidelines', Icon: BookOpen },
    { label: 'Assets', Icon: UploadCloud },
    { label: 'Launch', Icon: Rocket },
    { label: 'Trust', Icon: TrendingUp },
  ],
  'digital-marketing': [
    { label: 'Audit', Icon: Search },
    { label: 'Offer', Icon: Target },
    { label: 'Audience', Icon: Users },
    { label: 'Funnels', Icon: GitBranch },
    { label: 'Keywords', Icon: Globe },
    { label: 'Copy', Icon: Type },
    { label: 'Creatives', Icon: Palette },
    { label: 'Landing', Icon: LayoutTemplate },
    { label: 'Tracking', Icon: Code2 },
    { label: 'Pixels', Icon: Plug },
    { label: 'Google', Icon: Megaphone },
    { label: 'Meta Ads', Icon: Share2 },
    { label: 'A/B Test', Icon: SlidersHorizontal },
    { label: 'Clicks', Icon: MousePointerClick },
    { label: 'Retarget', Icon: RefreshCw },
    { label: 'Leads', Icon: Mail },
    { label: 'Optimize', Icon: Zap },
    { label: 'Report', Icon: BarChart3 },
    { label: 'ROAS', Icon: LineChart },
    { label: 'Scale', Icon: TrendingUp },
  ],
  seo: [
    { label: 'Audit', Icon: Search },
    { label: 'Crawl', Icon: Globe },
    { label: 'Errors', Icon: ShieldCheck },
    { label: 'Speed', Icon: Zap },
    { label: 'Sitemap', Icon: GitBranch },
    { label: 'Mobile', Icon: Smartphone },
    { label: 'Keywords', Icon: Target },
    { label: 'Intent', Icon: Compass },
    { label: 'Clusters', Icon: FolderCog },
    { label: 'Titles', Icon: Type },
    { label: 'Meta', Icon: FileText },
    { label: 'Schema', Icon: Code2 },
    { label: 'Links', Icon: Plug },
    { label: 'Content', Icon: BookOpen },
    { label: 'Index', Icon: Database },
    { label: 'Track', Icon: BarChart3 },
    { label: 'Refine', Icon: SlidersHorizontal },
    { label: 'Rank #1', Icon: Award },
    { label: 'Traffic', Icon: LineChart },
    { label: 'Leads', Icon: TrendingUp },
  ],
};

// Compact 4-row horizontal serpentine path (L->R, R->L, L->R, R->L)
// Start (66, 44) -> Right arc -> Row 2 (474 -> 66) -> Left arc -> Row 3 (66 -> 474) -> Right arc -> End (66, 296)
const CURVE_PATH =
  'M 66 44 H 474 A 42 42 0 0 1 474 128 H 66 A 42 42 0 0 0 66 212 H 474 A 42 42 0 0 1 474 296 H 66';

const X_COLS = [66, 168, 270, 372, 474];
const ROW_YS = [44, 128, 212, 296];

const NODE_POSITIONS = [
  ...X_COLS.map((x) => ({ x, y: ROW_YS[0] })),
  ...[...X_COLS].reverse().map((x) => ({ x, y: ROW_YS[1] })),
  ...X_COLS.map((x) => ({ x, y: ROW_YS[2] })),
  ...[...X_COLS].reverse().map((x) => ({ x, y: ROW_YS[3] })),
];

export function ServicePlanVisual({ slug }: ServicePlanVisualProps) {
  const stepNodes = (slug && STEPS_BY_SLUG[slug]) || DEFAULT_STEPS;
  const [activeIdx, setActiveIdx] = React.useState(-1);

  React.useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setActiveIdx(stepNodes.length - 1);
      return;
    }

    const CYCLE_MS = 12000;
    const DRAW_MS = CYCLE_MS * 0.72; // 8640ms forward draw window
    const HOLD_END_MS = CYCLE_MS * 0.92; // 11040ms hold lit
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const elapsed = (now - start) % CYCLE_MS;
      if (elapsed <= DRAW_MS) {
        const progress = elapsed / DRAW_MS;
        setActiveIdx(Math.min(stepNodes.length - 1, Math.floor(progress * stepNodes.length)));
      } else if (elapsed <= HOLD_END_MS) {
        setActiveIdx(stepNodes.length - 1);
      } else {
        setActiveIdx(-1);
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [stepNodes.length]);

  return (
    <div className="af-20-flow relative w-full max-w-[640px] mx-auto select-none">
      {/* Compact serpentine track */}
      <svg
        viewBox="0 0 540 352"
        className="w-full h-auto block overflow-visible"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <mask id="af-20-progress-mask">
            <path
              d={CURVE_PATH}
              stroke="#ffffff"
              strokeWidth="8"
              strokeLinecap="round"
              pathLength="100"
              className="af-20-draw"
            />
          </mask>
        </defs>

        {/* Base light-grey dashed track */}
        <path
          d={CURVE_PATH}
          stroke="rgba(27,26,25,0.16)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="4 7"
        />

        {/* Animated dark-grey dashed progress line revealed strictly start -> end */}
        <path
          d={CURVE_PATH}
          stroke="#3b3835"
          strokeWidth="2.75"
          strokeLinecap="round"
          strokeDasharray="4 7"
          mask="url(#af-20-progress-mask)"
        />

        {/* Single traveling pulse packet moving strictly forward */}
        <path
          d={CURVE_PATH}
          stroke="#1b1a19"
          strokeWidth="4.5"
          strokeLinecap="round"
          pathLength="100"
          strokeDasharray="4 96"
          className="af-20-pulse"
        />
      </svg>

      {/* 20 compact icon + single-word milestone nodes */}
      {stepNodes.map(({ label, Icon }, idx) => {
        const pos = NODE_POSITIONS[idx];
        const leftPct = (pos.x / 540) * 100;
        const topPct = (pos.y / 352) * 100;
        const isReached = idx <= activeIdx;
        const isCurrent = idx === activeIdx;

        return (
          <div
            key={`${slug ?? 'default'}-${label}-${idx}`}
            className="absolute flex flex-col items-center transition-opacity duration-300"
            style={{
              left: `${leftPct}%`,
              top: `${topPct}%`,
              transform: 'translate(-50%, -50%)',
              opacity: isReached ? 1 : 0.78,
            }}
          >
            <div
              className={`flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-xl border transition-all duration-300 ease-out ${
                isCurrent
                  ? 'bg-[#c84000] border-[#c84000] text-[#ffffff] scale-110 ring-4 ring-[#c84000]/20 shadow-[0_10px_22px_-4px_rgba(200,64,0,0.42)]'
                  : isReached
                  ? idx % 3 === 0
                    ? 'bg-[#c84000] border-[#c84000] text-[#ffffff] scale-100 shadow-[0_4px_12px_-2px_rgba(200,64,0,0.28)]'
                    : idx % 3 === 1
                    ? 'bg-[#1b1a19] border-[#1b1a19] text-[#ffffff] scale-100 shadow-[0_4px_12px_-2px_rgba(60,30,10,0.2)]'
                    : 'bg-[#e6d5c8] border-[#1b1a19]/10 text-[#1b1a19] scale-100 shadow-[0_4px_10px_-2px_rgba(60,30,10,0.14)]'
                  : 'bg-[#ffffff] border-[#1b1a19]/[0.12] text-[#1b1a19] scale-100 shadow-[0_2px_8px_rgba(60,30,10,0.08)]'
              }`}
            >
              <Icon className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
            </div>
            <span
              className={`mt-1.5 rounded bg-[#f7eee8]/95 px-1.5 py-0.5 font-montreal text-[11px] font-semibold leading-none tracking-[0.02em] whitespace-nowrap transition-colors duration-300 ${
                isCurrent
                  ? 'text-[#1b1a19]'
                  : isReached
                  ? 'text-[#3b3835]'
                  : 'text-[#5c524b]'
              }`}
            >
              {label}
            </span>
          </div>
        );
      })}

      <style>{`
        .af-20-flow .af-20-draw {
          stroke-dasharray: 100 100;
          stroke-dashoffset: 100;
          animation: af-20-draw 12s linear infinite;
        }
        .af-20-flow .af-20-pulse {
          stroke-dashoffset: 100;
          animation: af-20-pulse 12s linear infinite;
        }
        /* Draws cleanly forward from 01 -> 20 (0% to 72%), holds lit (72% to 92%), then fades out to restart */
        @keyframes af-20-draw {
          0% { stroke-dashoffset: 100; opacity: 0.9; }
          72% { stroke-dashoffset: 0; opacity: 1; }
          92% { stroke-dashoffset: 0; opacity: 1; }
          100% { stroke-dashoffset: 0; opacity: 0; }
        }
        /* Traveling pulse moves strictly forward from 01 -> 20 */
        @keyframes af-20-pulse {
          0% { stroke-dashoffset: 100; opacity: 0; }
          4% { opacity: 1; }
          72% { stroke-dashoffset: 0; opacity: 1; }
          76%, 100% { stroke-dashoffset: 0; opacity: 0; }
        }
        @media (prefers-reduced-motion: reduce) {
          .af-20-flow * { animation: none !important; }
        }
      `}</style>
    </div>
  );
}
