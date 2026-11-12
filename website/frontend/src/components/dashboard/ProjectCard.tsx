'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CalendarClock,
  Check,
  ChevronDown,
  CircleDollarSign,
  Download,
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
import { downloadInvoiceStatement } from '@amberflow/core/projects/signedCopy';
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
  kickoff: 'violet',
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
    .filter((i) => i.status !== 'paid' && i.status !== 'void')
    .reduce((sum, i) => sum + i.amount, 0);
  const targetDays = daysUntil(project.targetDate);

  return (
    <Panel padded={false} className="overflow-hidden">
      <div className="p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <Pill tone={STATUS_TONE[project.status]} pulse={project.status === 'in_progress' || project.status === 'kickoff'}>
                {statusLabel(project.status)}
              </Pill>
              <Pill tone={HEALTH_TONE[project.health]}>
                {project.health.replace('_', ' ')}
              </Pill>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#333333]/65">
                {project.service}
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold uppercase text-[#333333] tracking-tight leading-snug">
              {project.title}
            </h3>
            <p className="font-mono text-[11px] text-[#333333]/70 mt-1">
              Client: {project.clientName} · Started {formatDate(project.startDate)}
            </p>
          </div>

          <div className="text-right shrink-0">
            <p className="text-3xl font-extrabold tabular-nums text-[#FF5400] leading-none">{project.progress}%</p>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#333333]/65 mt-1">complete</p>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-3">
          <ProgressBar value={project.progress} tone={HEALTH_TONE[project.health]} className="flex-1" />
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#333333]/65 whitespace-nowrap">
            {targetDays !== null
              ? targetDays >= 0
                ? `${targetDays}d to target`
                : `${Math.abs(targetDays)}d overdue`
              : 'no target date'}
          </span>
        </div>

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
                  ? 'Signature Due'
                  : project.contracts.some((c) => c.status === 'signed')
                    ? 'Signed ✓'
                    : 'Draft'
            }
            highlight={Boolean(pendingContract)}
          />
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          {pendingContract && (
            <button
              onClick={() => onSign(pendingContract)}
              className="two26-btn-orange !py-2 !px-4 text-xs flex items-center gap-2 cursor-pointer"
            >
              <FileSignature className="w-3.5 h-3.5" />
              <span>Sign Contract</span>
            </button>
          )}
          {project.stagingUrl && (
            <a
              href={project.stagingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2 px-4 rounded-full bg-[#F8EEE8] border border-[#333333]/20 text-[#333333] hover:border-[#FF5400] hover:text-[#FF5400] font-mono text-[11px] uppercase tracking-wider transition-all flex items-center gap-2"
            >
              <PlayCircle className="w-3.5 h-3.5" />
              <span>Open Staging</span>
            </a>
          )}
          {project.repositoryUrl && (
            <a
              href={project.repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2 px-4 rounded-full bg-[#F8EEE8] border border-[#333333]/20 text-[#333333] hover:border-[#FF5400] hover:text-[#FF5400] font-mono text-[11px] uppercase tracking-wider transition-all flex items-center gap-2"
            >
              <GitBranch className="w-3.5 h-3.5" />
              <span>Repository</span>
            </a>
          )}
          <button
            onClick={onToggle}
            aria-expanded={expanded}
            className="ml-auto py-2 px-4 rounded-full bg-[#F9E2E1] border border-[#333333]/15 text-[#333333] hover:border-[#333333]/40 font-mono text-[11px] font-semibold uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer"
          >
            {expanded ? 'Hide Details' : 'View Details'}
            <ChevronDown className={cn('w-3.5 h-3.5 transition-transform', expanded && 'rotate-180')} />
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="overflow-hidden"
          >
            <div className="border-t border-[#333333]/12 bg-[#F8EEE8]/65 p-5 sm:p-6 space-y-6">
              {project.description && (
                <p className="text-[13px] leading-relaxed text-[#333333]/80 max-w-3xl">{project.description}</p>
              )}

              <div>
                <SectionHeading
                  icon={<ListChecks className="w-4 h-4" />}
                  title="Delivery Plan & Milestones"
                  subtitle={`${completedMilestones} of ${project.milestones.length} milestones complete`}
                />
                <ol className="mt-4 space-y-3">
                  {project.milestones.map((milestone) => {
                    const tone = MILESTONE_TONE[milestone.status];
                    const due = daysUntil(milestone.dueDate);
                    return (
                      <li key={milestone.id} className="flex items-start gap-3 bg-[#FDF8F5] border border-[#333333]/12 rounded-2xl p-3.5">
                        <span
                          className={cn(
                            'mt-0.5 w-6 h-6 rounded-full border flex items-center justify-center shrink-0',
                            tone === 'emerald'
                              ? 'bg-[#E6F4EC] border-[#1A7F4B]/40 text-[#1A7F4B]'
                              : tone === 'blue'
                                ? 'bg-[#E7F1FB] border-[#1D63B8]/40 text-[#1D63B8]'
                                : tone === 'red'
                                  ? 'bg-[#FDECEB] border-[#C92A2A]/40 text-[#C92A2A]'
                                  : 'bg-[#F8EEE8] border-[#333333]/25 text-[#333333]/60'
                          )}
                        >
                          {milestone.status === 'completed' ? (
                            <Check className="w-3.5 h-3.5" />
                          ) : (
                            <span className="w-1.5 h-1.5 rounded-full bg-current" />
                          )}
                        </span>

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <p
                              className={cn(
                                'text-[13px] font-semibold',
                                milestone.status === 'completed' ? 'text-[#333333]/55 line-through' : 'text-[#333333]'
                              )}
                            >
                              {milestone.title}
                            </p>
                            <div className="flex items-center gap-2">
                              <Pill tone={tone}>{milestone.status.replace('_', ' ')}</Pill>
                              {milestone.dueDate && (
                                <span className="font-mono text-[10px] uppercase tracking-wider text-[#333333]/60">
                                  {formatDate(milestone.dueDate)}
                                  {due !== null && due >= 0 && milestone.status !== 'completed'
                                    ? ` · ${due}d left`
                                    : ''}
                                </span>
                              )}
                            </div>
                          </div>
                          {milestone.note && (
                            <p className="text-[12px] text-[#333333]/75 mt-1">{milestone.note}</p>
                          )}
                          <div className="flex items-center gap-3 mt-1.5">
                            {milestone.owner && (
                              <span className="font-mono text-[10px] uppercase tracking-wider text-[#333333]/60">
                                Owner: {milestone.owner}
                              </span>
                            )}
                            {isAdmin && (
                              <button
                                disabled={busy}
                                onClick={() => onMilestoneToggle(milestone)}
                                className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#FF5400] hover:underline underline-offset-4 disabled:opacity-40 cursor-pointer"
                              >
                                {milestone.status === 'completed' ? 'Reopen Milestone' : 'Mark Complete'}
                              </button>
                            )}
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>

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
                          'flex items-center justify-between gap-3 rounded-2xl border border-[#333333]/15 bg-[#FDF8F5] px-4 py-3 transition-colors',
                          item.url ? 'hover:border-[#FF5400]' : 'cursor-default'
                        )}
                      >
                        <div className="min-w-0">
                          <p className="text-[13px] font-semibold text-[#333333] truncate">{item.title}</p>
                          <p className="font-mono text-[10px] uppercase tracking-wider text-[#333333]/60 mt-0.5">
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
                          {item.url && <ExternalLink className="w-3.5 h-3.5 text-[#333333]/60" />}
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
                  <div className="mt-4 overflow-x-auto bg-[#FDF8F5] border border-[#333333]/12 rounded-2xl p-3">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="font-mono text-[10px] uppercase tracking-wider text-[#333333]/60">
                          <th className="pb-2 font-normal">Invoice</th>
                          <th className="pb-2 font-normal">Due</th>
                          <th className="pb-2 font-normal text-right">Amount</th>
                          <th className="pb-2 font-normal text-right">Status</th>
                          <th className="pb-2 font-normal text-right">PDF</th>
                        </tr>
                      </thead>
                      <tbody className="font-mono text-[11px]">
                        {project.invoices.length === 0 && (
                          <tr>
                            <td colSpan={5}>
                              <EmptyRow text="No invoices issued." />
                            </td>
                          </tr>
                        )}
                        {project.invoices.map((invoice) => (
                          <tr key={invoice.id} className="border-t border-[#333333]/10">
                            <td className="py-2.5 pr-3 text-[#333333] font-semibold">
                              {invoice.number}
                              <span className="block text-[10px] text-[#333333]/65 font-normal normal-case tracking-normal">
                                {invoice.label}
                              </span>
                            </td>
                            <td className="py-2.5 pr-3 text-[#333333]/75">{formatDate(invoice.dueAt)}</td>
                            <td className="py-2.5 pr-3 text-[#333333] font-bold text-right tabular-nums">
                              {formatMoney(invoice.amount, invoice.currency)}
                            </td>
                            <td className="py-2.5 pr-2 text-right">
                              <Pill
                                tone={
                                  invoice.status === 'paid'
                                    ? 'emerald'
                                    : invoice.status === 'overdue'
                                      ? 'red'
                                      : invoice.status === 'void'
                                        ? 'zinc'
                                        : 'amber'
                                }
                              >
                                {invoice.status}
                              </Pill>
                            </td>
                            <td className="py-2.5 text-right">
                              <button
                                onClick={() => downloadInvoiceStatement(project, invoice)}
                                title="Download Invoice Statement"
                                className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-[#F8EEE8] border border-[#333333]/15 text-[#333333] hover:border-[#FF5400] hover:text-[#FF5400] transition-colors cursor-pointer"
                              >
                                <Download className="w-3.5 h-3.5" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              <div className={project.team.length > 0 ? 'grid sm:grid-cols-2 gap-6' : 'grid gap-6'}>
                {project.team.length > 0 && (
                  <div>
                    <SectionHeading icon={<Users className="w-4 h-4" />} title="Your Studio Team" subtitle="Assigned by Amber Flow" />
                    <div className="mt-4 flex flex-wrap gap-3">
                      {project.team.map((member) => (
                        <div
                          key={member.id}
                          className="flex items-center gap-2.5 rounded-2xl border border-[#333333]/15 bg-[#FDF8F5] px-3.5 py-2.5"
                        >
                          <span className="w-8 h-8 rounded-xl bg-[#F9E2E1] border border-[#FF5400]/30 flex items-center justify-center text-[11px] font-bold text-[#FF5400]">
                            {member.name
                              .split(' ')
                              .map((n) => n[0])
                              .slice(0, 2)
                              .join('')}
                          </span>
                          <span className="leading-tight">
                            <span className="block text-[12px] font-semibold text-[#333333]">{member.name}</span>
                            <span className="block font-mono text-[10px] uppercase tracking-wider text-[#333333]/65">
                              {member.role}
                            </span>
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <SectionHeading icon={<LayoutDashboard className="w-4 h-4" />} title="Workspace Links" subtitle="Direct access" />
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    <WorkspaceLink href={project.stagingUrl} label="Staging Preview" />
                    <WorkspaceLink href={project.repositoryUrl} label="Source Repository" />
                    <WorkspaceLink href="/contact" label="Message Delivery Lead" />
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
    <div className="rounded-2xl border border-[#333333]/12 bg-[#F8EEE8] px-3.5 py-2.5">
      <div className="flex items-center gap-1.5 text-[#333333]/65">
        {icon}
        <span className="font-mono text-[9px] uppercase tracking-[0.16em]">{label}</span>
      </div>
      <p className={cn('mt-1 text-[13px] font-bold tabular-nums', highlight ? 'text-[#FF5400]' : 'text-[#333333]')}>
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
      className="inline-flex items-center gap-1.5 rounded-full border border-[#333333]/20 bg-[#FDF8F5] px-3.5 py-2 font-mono text-[10px] uppercase tracking-wider text-[#333333] hover:border-[#FF5400] hover:text-[#FF5400] transition-colors"
    >
      {label}
      <ExternalLink className="w-3 h-3" />
    </a>
  );
}

function EmptyRow({ text }: { text: string }) {
  return <p className="text-[12px] text-[#333333]/60 font-mono uppercase tracking-wider py-2">{text}</p>;
}
