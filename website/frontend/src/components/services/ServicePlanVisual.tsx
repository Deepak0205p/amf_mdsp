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

interface StepNode {
  label: string;
  Icon: LucideIcon;
}

const DEFAULT_STEPS: StepNode[] = [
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

const STEPS_BY_SLUG: Record<string, StepNode[]> = {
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

  return (
    <div className="af-20-flow relative w-full max-w-[540px] mx-auto select-none">
      {/* Compact serpentine track */}
      <svg
        viewBox="0 0 540 352"
        className="w-full h-auto block overflow-visible"
        fill="none"
        aria-hidden="true"
      >
        {/* Base dotted track */}
        <path
          d={CURVE_PATH}
          stroke="rgba(23,23,23,0.16)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="4 7"
        />

        {/* Animated burnt-orange path drawing forward strictly start -> end */}
        <path
          d={CURVE_PATH}
          stroke="#FF5400"
          strokeWidth="3"
          strokeLinecap="round"
          pathLength="100"
          className="af-20-draw"
        />

        {/* Single traveling pulse packet moving strictly forward */}
        <path
          d={CURVE_PATH}
          stroke="#C83E00"
          strokeWidth="5"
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
        // 19 gaps spread evenly across the 8.5s forward draw window (of a 12s cycle)
        const delay = `${(idx * 0.44).toFixed(2)}s`;

        return (
          <div
            key={`${slug ?? 'default'}-${label}-${idx}`}
            className="absolute flex flex-col items-center af-20-step"
            style={{
              left: `${leftPct}%`,
              top: `${topPct}%`,
              transform: 'translate(-50%, -50%)',
              animationDelay: delay,
            }}
          >
            <div
              className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-[#FFFFFF] border border-[#171717]/[0.14] text-[#171717] af-20-node shadow-[0_3px_10px_rgba(23,23,23,0.07)]"
              style={{ animationDelay: delay }}
            >
              <Icon className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </div>
            <span className="mt-1 rounded bg-[#F8EEE8]/95 px-1 font-montreal text-[10px] font-semibold leading-none tracking-[0.02em] text-[#333333] whitespace-nowrap">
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
        .af-20-flow .af-20-node {
          animation: af-20-node 12s ease-in-out infinite;
        }
        .af-20-flow .af-20-step {
          animation: af-20-step 12s ease-in-out infinite;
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
        @keyframes af-20-node {
          0%, 100% {
            background-color: #FFFFFF;
            border-color: rgba(23,23,23,0.14);
            color: #171717;
            transform: scale(1);
          }
          5%, 18% {
            background-color: #FF5400;
            border-color: #FF5400;
            color: #171717;
            transform: scale(1.12);
            box-shadow: 0 8px 18px rgba(255,84,0,0.3);
          }
        }
        @keyframes af-20-step {
          0%, 100% { opacity: 0.78; }
          5%, 18% { opacity: 1; }
        }
        @media (prefers-reduced-motion: reduce) {
          .af-20-flow * { animation: none !important; }
        }
      `}</style>
    </div>
  );
}
