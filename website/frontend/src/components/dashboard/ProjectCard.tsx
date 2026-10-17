'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CalendarClock,
  Check,
  ChevronDown,
  CircleDollarSign,
  ExternalLink,
  FileSignature,
  GitBranch,
  LayoutDashboard,
  ListChecks,
  PackageCheck,
  PlayCircle,
  Users,
} from 'lucide-react';
import type { Contract, Milestone, Project } from '@amberflow/core/projects/types';
import { daysUntil, formatDate, formatMoney, timeAgo } from '@amberflow/core/projects/types';
import { Pill, Panel, ProgressBar, SectionHeading, Tone } from './ui';
import { cn } from '@/lib/utils';

interface ProjectCardProps {
  project: Project;
  expanded: boolean;
  isAdmin: boolean;
  busy: boolean;
  onToggle: () => void;
  onSign: (contract: Contract) => void;
  onMilestoneToggle: (milestone: Milestone) => void;
}

const STATUS_TONE: Record<Project['status'], Tone> = {
  discovery: 'blue',
  in_progress: 'violet',
  review: 'amber',
  launched: 'emerald',
  paused: 'zinc',
};

const HEALTH_TONE: Record<Project['health'], Tone> = {
  on_track: 'emerald',
  at_risk: 'amber',
  blocked: 'red',
};

const MILESTONE_TONE: Record<Milestone['status'], Tone> = {
  completed: 'emerald',
  in_progress: 'blue',
  pending: 'zinc',
  blocked: 'red',
};

function statusLabel(status: Project['status']): string {
  return status.replace('_', ' ');
}

export function ProjectCard({
  project,
  expanded,
  isAdmin,
  busy,
  onToggle,
  onSign,
  onMilestoneToggle,
}: ProjectCardProps) {
  const pendingContract = project.contracts.find((c) => c.status === 'awaiting_signature');
  const completedMilestones = project.milestones.filter((m) => m.status === 'completed').length;
  const nextMilestone =
    project.milestones.find((m) => m.status === 'in_progress') ||
    project.milestones.find((m) => m.status === 'pending');
  const nextDueDays = daysUntil(nextMilestone?.dueDate);
  const outstanding = project.invoices
    .filter((i) => i.status !== 'paid')
    .reduce((sum, i) => sum + i.amount, 0);
  const targetDays = daysUntil(project.targetDate);

  return (
    <Panel padded={false} className="overflow-hidden">
      {/* ---------- Header ---------- */}
      <div className="p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <Pill tone={STATUS_TONE[project.status]} pulse={project.status === 'in_progress'}>
                {statusLabel(project.status)}
              </Pill>
              <Pill tone={HEALTH_TONE[project.health]}>
                {project.health.replace('_', ' ')}
              </Pill>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#52525b]">
                {project.service}
              </span>
            </div>
            <h3 className="text-lg sm:text-xl font-semibold text-white tracking-tight leading-snug">{project.title}</h3>
            <p className="font-mono text-[11px] text-[#71717a] mt-1">
              Client: {project.clientName} · Started {formatDate(project.startDate)}
            </p>
          </div>

          <div className="text-right shrink-0">
            <p className="text-3xl font-semibold tabular-nums text-white leading-none">{project.progress}%</p>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#71717a] mt-1">complete</p>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-3">
          <ProgressBar value={project.progress} tone={HEALTH_TONE[project.health]} className="flex-1" />
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#52525b] whitespace-nowrap">
            {targetDays !== null
              ? targetDays >= 0
                ? `${targetDays}d to target`
                : `${Math.abs(targetDays)}d overdue`
              : 'no target date'}
          </span>
        </div>

        {/* Quick metrics */}
        <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3">
          <QuickStat
            icon={<ListChecks className="w-3.5 h-3.5" />}
            label="Milestones"
            value={`${completedMilestones}/${project.milestones.length}`}
          />
          <QuickStat
            icon={<CalendarClock className="w-3.5 h-3.5" />}
            label="Next due"
            value={
              nextDueDays !== null && nextDueDays >= 0 ? `${nextDueDays} days` : nextMilestone ? 'overdue' : '—'
            }
          />
          <QuickStat
            icon={<CircleDollarSign className="w-3.5 h-3.5" />}
            label="Outstanding"
            value={outstanding > 0 ? formatMoney(outstanding, project.currency) : 'Settled'}
          />
          <QuickStat
            icon={<FileSignature className="w-3.5 h-3.5" />}
            label="Contract"
            value={
              project.contracts.length === 0
                ? 'None'
                : pendingContract
                  ? 'Signature due'
                  : project.contracts.some((c) => c.status === 'signed')
                    ? 'Signed'
                    : 'Draft'
            }
            highlight={Boolean(pendingContract)}
          />
        </div>

        {/* Actions */}
        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          {pendingContract && (
            <button
              onClick={() => onSign(pendingContract)}
              className="py-2.5 px-4 rounded-lg bg-white text-black font-semibold text-[11px] uppercase tracking-[0.14em] hover:bg-neutral-200 transition-all flex items-center gap-2"
            >
              <FileSignature className="w-3.5 h-3.5" />
              Sign contract
            </button>
          )}
          {project.stagingUrl && (
            <a
              href={project.stagingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 px-4 rounded-lg bg-[#08090b] border border-[#24262d] text-[#a1a1aa] hover:text-white hover:border-white/30 font-mono text-[11px] uppercase tracking-wider transition-all flex items-center gap-2"
            >
              <PlayCircle className="w-3.5 h-3.5" />
              Open staging
            </a>
          )}
          {project.repositoryUrl && (
            <a
              href={project.repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 px-4 rounded-lg bg-[#08090b] border border-[#24262d] text-[#a1a1aa] hover:text-white hover:border-white/30 font-mono text-[11px] uppercase tracking-wider transition-all flex items-center gap-2"
            >
              <GitBranch className="w-3.5 h-3.5" />
              Repository
            </a>
          )}
          <button
            onClick={onToggle}
            aria-expanded={expanded}
            className="ml-auto py-2.5 px-4 rounded-lg bg-white/5 border border-white/10 text-white hover:bg-white/10 font-mono text-[11px] uppercase tracking-wider transition-all flex items-center gap-2"
          >
            {expanded ? 'Hide details' : 'View details'}
            <ChevronDown className={cn('w-3.5 h-3.5 transition-transform', expanded && 'rotate-180')} />
          </button>
        </div>
      </div>

      {/* ---------- Expanded detail ---------- */}
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="overflow-hidden"
          >
            <div className="border-t border-[#24262d] bg-[#0f1014] p-5 sm:p-6 space-y-6">
              {project.description && (
                <p className="text-[13px] leading-relaxed text-[#a1a1aa] max-w-3xl">{project.description}</p>
              )}

              {/* Milestones */}
              <div>
                <SectionHeading
                  icon={<ListChecks className="w-4 h-4" />}
                  title="Delivery plan"
                  subtitle={`${completedMilestones} of ${project.milestones.length} milestones complete`}
                />
                <ol className="mt-4 space-y-3">
                  {project.milestones.map((milestone) => {
                    const tone = MILESTONE_TONE[milestone.status];
                    const due = daysUntil(milestone.dueDate);
                    return (
                      <li key={milestone.id} className="flex items-start gap-3">
                        <span
                          className={cn(
                            'mt-1 w-5 h-5 rounded-full border flex items-center justify-center shrink-0',
                            tone === 'emerald'
                              ? 'bg-emerald-950/70 border-emerald-700/70 text-emerald-300'
                              : tone === 'blue'
                                ? 'bg-blue-950/70 border-blue-700/70 text-blue-300'
                                : tone === 'red'
                                  ? 'bg-red-950/70 border-red-700/70 text-red-300'
                                  : 'bg-[#141519] border-[#3f3f46] text-[#52525b]'
                          )}
                        >
                          {milestone.status === 'completed' ? (
                            <Check className="w-3 h-3" />
                          ) : (
                            <span className="w-1.5 h-1.5 rounded-full bg-current" />
                          )}
                        </span>

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <p
                              className={cn(
                                'text-[13px] font-medium',
                                milestone.status === 'completed' ? 'text-[#a1a1aa] line-through' : 'text-white'
                              )}
                            >
                              {milestone.title}
                            </p>
                            <div className="flex items-center gap-2">
                              <Pill tone={tone}>{milestone.status.replace('_', ' ')}</Pill>
                              {milestone.dueDate && (
                                <span className="font-mono text-[10px] uppercase tracking-wider text-[#52525b]">
                                  {formatDate(milestone.dueDate)}
                                  {due !== null && due >= 0 && milestone.status !== 'completed'
                                    ? ` · ${due}d left`
                                    : ''}
                                </span>
                              )}
                            </div>
                          </div>
                          {milestone.note && (
                            <p className="text-[12px] text-[#71717a] mt-1">{milestone.note}</p>
                          )}
                          <div className="flex items-center gap-3 mt-1.5">
                            {milestone.owner && (
                              <span className="font-mono text-[10px] uppercase tracking-wider text-[#52525b]">
                                Owner: {milestone.owner}
                              </span>
                            )}
                            {isAdmin && (
                              <button
                                disabled={busy}
                                onClick={() => onMilestoneToggle(milestone)}
                                className="font-mono text-[10px] uppercase tracking-wider text-emerald-300 hover:text-emerald-200 underline underline-offset-4 disabled:opacity-40"
                              >
                                {milestone.status === 'completed' ? 'Reopen' : 'Mark complete'}
                              </button>
                            )}
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>

              {/* Deliverables + invoices */}
              <div className="grid lg:grid-cols-2 gap-6">
                <div>
                  <SectionHeading
                    icon={<PackageCheck className="w-4 h-4" />}
                    title="Deliverables"
                    subtitle={`${project.deliverables.length} shared with you`}
                  />
                  <div className="mt-4 space-y-2.5">
                    {project.deliverables.length === 0 && (
                      <EmptyRow text="No deliverables published yet." />
                    )}
                    {project.deliverables.map((item) => (
                      <a
                        key={item.id}
                        href={item.url || '#'}
                        target={item.url ? '_blank' : undefined}
                        rel="noopener noreferrer"
                        className={cn(
                          'flex items-center justify-between gap-3 rounded-lg border border-[#24262d] bg-[#141519] px-3.5 py-3 transition-colors',
                          item.url ? 'hover:border-white/25' : 'cursor-default'
                        )}
                      >
                        <div className="min-w-0">
                          <p className="text-[13px] text-white truncate">{item.title}</p>
                          <p className="font-mono text-[10px] uppercase tracking-wider text-[#52525b] mt-0.5">
                            {item.type} · {item.meta || timeAgo(item.createdAt)}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <Pill
                            tone={
                              item.status === 'shipped'
                                ? 'emerald'
                                : item.status === 'in_review'
                                  ? 'amber'
                                  : 'blue'
                            }
                          >
                            {item.status.replace('_', ' ')}
                          </Pill>
                          {item.url && <ExternalLink className="w-3.5 h-3.5 text-[#71717a]" />}
                        </div>
                      </a>
                    ))}
                  </div>
                </div>

                <div>
                  <SectionHeading
                    icon={<CircleDollarSign className="w-4 h-4" />}
                    title="Invoices"
                    subtitle={`${formatMoney(outstanding, project.currency)} outstanding`}
                  />
                  <div className="mt-4 overflow-x-auto">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="font-mono text-[10px] uppercase tracking-wider text-[#52525b]">
                          <th className="pb-2 font-normal">Invoice</th>
                          <th className="pb-2 font-normal">Due</th>
                          <th className="pb-2 font-normal text-right">Amount</th>
                          <th className="pb-2 font-normal text-right">Status</th>
                        </tr>
                      </thead>
                      <tbody className="font-mono text-[11px]">
                        {project.invoices.length === 0 && (
                          <tr>
                            <td colSpan={4}>
                              <EmptyRow text="No invoices issued." />
                            </td>
                          </tr>
                        )}
                        {project.invoices.map((invoice) => (
                          <tr key={invoice.id} className="border-t border-[#1e1e22]">
                            <td className="py-2.5 pr-3 text-white">
                              {invoice.number}
                              <span className="block text-[10px] text-[#71717a] normal-case tracking-normal">
                                {invoice.label}
                              </span>
                            </td>
                            <td className="py-2.5 pr-3 text-[#a1a1aa]">{formatDate(invoice.dueAt)}</td>
                            <td className="py-2.5 pr-3 text-white text-right tabular-nums">
                              {formatMoney(invoice.amount, invoice.currency)}
                            </td>
                            <td className="py-2.5 text-right">
                              <Pill
                                tone={
                                  invoice.status === 'paid'
                                    ? 'emerald'
                                    : invoice.status === 'overdue'
                                      ? 'red'
                                      : 'amber'
                                }
                              >
                                {invoice.status}
                              </Pill>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* Team + workspace links */}
              <div className={project.team.length > 0 ? 'grid sm:grid-cols-2 gap-6' : 'grid gap-6'}>
                {project.team.length > 0 && (
                <div>
                  <SectionHeading icon={<Users className="w-4 h-4" />} title="Your team" subtitle="Assigned by Amber Flow" />
                  <div className="mt-4 flex flex-wrap gap-3">
                    {project.team.map((member) => (
                      <div
                        key={member.id}
                        className="flex items-center gap-2.5 rounded-lg border border-[#24262d] bg-[#141519] px-3 py-2"
                      >
                        <span className="w-7 h-7 rounded-md bg-[#08090b] border border-[#24262d] flex items-center justify-center text-[11px] font-semibold text-white">
                          {member.name
                            .split(' ')
                            .map((n) => n[0])
                            .slice(0, 2)
                            .join('')}
                        </span>
                        <span className="leading-tight">
                          <span className="block text-[12px] text-white">{member.name}</span>
                          <span className="block font-mono text-[10px] uppercase tracking-wider text-[#71717a]">
                            {member.role}
                          </span>
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                )}

                <div>
                  <SectionHeading icon={<LayoutDashboard className="w-4 h-4" />} title="Workspace links" subtitle="Direct access" />
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    <WorkspaceLink href={project.stagingUrl} label="Staging preview" />
                    <WorkspaceLink href={project.repositoryUrl} label="Source repository" />
                    <WorkspaceLink href="/contact" label="Message delivery lead" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Panel>
  );
}

function QuickStat({
  icon,
  label,
  value,
  highlight,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div className="rounded-lg border border-[#24262d] bg-[#0f1014] px-3 py-2.5">
      <div className="flex items-center gap-1.5 text-[#52525b]">
        {icon}
        <span className="font-mono text-[9px] uppercase tracking-[0.16em]">{label}</span>
      </div>
      <p className={cn('mt-1 text-[13px] font-medium tabular-nums', highlight ? 'text-amber-300' : 'text-white')}>
        {value}
      </p>
    </div>
  );
}

function WorkspaceLink({ href, label }: { href?: string; label: string }) {
  if (!href) return null;
  const external = href.startsWith('http');
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 rounded-lg border border-[#24262d] bg-[#08090b] px-3 py-2 font-mono text-[10px] uppercase tracking-wider text-[#a1a1aa] hover:text-white hover:border-white/30 transition-colors"
    >
      {label}
      <ExternalLink className="w-3 h-3" />
    </a>
  );
}

function EmptyRow({ text }: { text: string }) {
  return <p className="text-[12px] text-[#52525b] font-mono uppercase tracking-wider py-2">{text}</p>;
}
