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
import type { Milestone, Project } from '@amberflow/core/projects/types';
import { daysUntil, formatDate, formatMoney, timeAgo } from '@amberflow/core/projects/types';
import { downloadInvoiceStatement } from '@amberflow/core/projects/signedCopy';
import type { ProjectCardProps } from '@/desktop/dashboard/ProjectCard';
import { Pill, Panel, ProgressBar, SectionHeading, Tone } from '@/components/dashboard/ui';
import { cn } from '@/lib/utils';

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

export function MobileProjectCard({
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
    <Panel padded={false} className="overflow-hidden rounded-2xl">
      <div className="p-4">
        <div className="flex items-start justify-between gap-2.5">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5 mb-2">
              <Pill tone={STATUS_TONE[project.status]} pulse={project.status === 'in_progress' || project.status === 'kickoff'}>
                {project.status.replace('_', ' ')}
              </Pill>
              <Pill tone={HEALTH_TONE[project.health]}>
                {project.health.replace('_', ' ')}
              </Pill>
            </div>
            <h3 className="text-lg font-extrabold uppercase text-[#333333] tracking-tight leading-snug">
              {project.title}
            </h3>
            <p className="font-mono text-xs text-[#333333]/65 mt-1 truncate">
              {project.service} · {formatDate(project.startDate)}
            </p>
          </div>
          <div className="text-right shrink-0">
            <p className="text-2xl font-extrabold tabular-nums text-[#C83E00] leading-none">{project.progress}%</p>
            <p className="font-mono text-xs uppercase tracking-wider text-[#5C524B] mt-0.5">done</p>
          </div>
        </div>

        <div className="mt-3 flex items-center gap-2.5">
          <ProgressBar value={project.progress} tone={HEALTH_TONE[project.health]} className="flex-1" />
          <span className="font-mono text-xs uppercase tracking-wider text-[#333333]/65 whitespace-nowrap">
            {targetDays !== null
              ? targetDays >= 0
                ? `${targetDays}d left`
                : `${Math.abs(targetDays)}d late`
              : '—'}
          </span>
        </div>

        <div className="mt-3.5 grid grid-cols-2 gap-2">
          <MobileQuickStat
            icon={<ListChecks className="w-3 h-3" />}
            label="Milestones"
            value={`${completedMilestones}/${project.milestones.length}`}
          />
          <MobileQuickStat
            icon={<CalendarClock className="w-3 h-3" />}
            label="Next due"
            value={nextDueDays !== null && nextDueDays >= 0 ? `${nextDueDays}d` : nextMilestone ? 'Overdue' : '—'}
          />
          <MobileQuickStat
            icon={<CircleDollarSign className="w-3 h-3" />}
            label="Outstanding"
            value={outstanding > 0 ? formatMoney(outstanding, project.currency) : 'Settled'}
          />
          <MobileQuickStat
            icon={<FileSignature className="w-3 h-3" />}
            label="Contract"
            value={
              project.contracts.length === 0
                ? 'None'
                : pendingContract
                  ? 'Sign Due'
                  : project.contracts.some((c) => c.status === 'signed')
                    ? 'Signed ✓'
                    : 'Draft'
            }
            highlight={Boolean(pendingContract)}
          />
        </div>

        <div className="mt-3.5 grid grid-cols-1 gap-2">
          {pendingContract && (
            <button
              onClick={() => onSign(pendingContract)}
              className="two26-btn-orange w-full !py-2.5 text-xs flex items-center justify-center gap-2 cursor-pointer"
            >
              <FileSignature className="w-3.5 h-3.5" />
              <span>Sign Contract</span>
            </button>
          )}
          <div className="flex items-center gap-2">
            {project.stagingUrl && (
              <a
                href={project.stagingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2.5 px-3 rounded-full bg-[#F8EEE8] border border-[#171717]/[0.24] text-[#333333] font-mono text-xs uppercase tracking-wider flex items-center justify-center gap-1.5"
              >
                <PlayCircle className="w-3.5 h-3.5 shrink-0" />
                <span>Staging</span>
              </a>
            )}
            {project.repositoryUrl && (
              <a
                href={project.repositoryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2.5 px-3 rounded-full bg-[#F8EEE8] border border-[#171717]/[0.24] text-[#333333] font-mono text-xs uppercase tracking-wider flex items-center justify-center gap-1.5"
              >
                <GitBranch className="w-3.5 h-3.5 shrink-0" />
                <span>Repo</span>
              </a>
            )}
            <button
              onClick={onToggle}
              aria-expanded={expanded}
              className="flex-1 py-2.5 px-3 rounded-full bg-[#F0E3DA] border border-[#171717]/[0.12] text-[#333333] font-mono text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>{expanded ? 'Hide' : 'Details'}</span>
              <ChevronDown className={cn('w-3.5 h-3.5 transition-transform', expanded && 'rotate-180')} />
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="overflow-hidden"
          >
            <div className="border-t border-[#171717]/[0.12] bg-[#F8EEE8]/65 p-4 space-y-5">
              {project.description && (
                <p className="text-[12px] leading-relaxed text-[#333333]/80">{project.description}</p>
              )}

              <div>
                <SectionHeading
                  icon={<ListChecks className="w-4 h-4" />}
                  title="Milestones"
                  subtitle={`${completedMilestones} of ${project.milestones.length} complete`}
                />
                <ol className="mt-3 space-y-2">
                  {project.milestones.map((milestone) => {
                    const tone = MILESTONE_TONE[milestone.status];
                    return (
                      <li key={milestone.id} className="flex items-start gap-2.5 bg-[#FFFFFF] border border-[#171717]/[0.12] rounded-xl p-3">
                        <span
                          className={cn(
                            'mt-0.5 w-5 h-5 rounded-full border flex items-center justify-center shrink-0',
                            tone === 'emerald'
                              ? 'bg-[#E6F4EC] border-[#1A7F4B]/40 text-[#1A7F4B]'
                              : tone === 'blue'
                                ? 'bg-[#E7F1FB] border-[#1D63B8]/40 text-[#1D63B8]'
                                : tone === 'red'
                                  ? 'bg-[#FDECEB] border-[#C92A2A]/40 text-[#C92A2A]'
                                  : 'bg-[#F8EEE8] border-[#171717]/[0.24] text-[#5C524B]'
                          )}
                        >
                          {milestone.status === 'completed' ? (
                            <Check className="w-3 h-3" />
                          ) : (
                            <span className="w-1.5 h-1.5 rounded-full bg-current" />
                          )}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p
                            className={cn(
                              'text-[12px] font-semibold leading-snug',
                              milestone.status === 'completed' ? 'text-[#333333]/55 line-through' : 'text-[#333333]'
                            )}
                          >
                            {milestone.title}
                          </p>
                          <div className="flex flex-wrap items-center gap-2 mt-1">
                            <Pill tone={tone}>{milestone.status.replace('_', ' ')}</Pill>
                            {milestone.dueDate && (
                              <span className="font-mono text-xs uppercase tracking-wider text-[#5C524B]">
                                {formatDate(milestone.dueDate)}
                              </span>
                            )}
                          </div>
                          {isAdmin && (
                            <button
                              disabled={busy}
                              onClick={() => onMilestoneToggle(milestone)}
                              className="mt-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#C83E00] disabled:opacity-40 cursor-pointer"
                            >
                              {milestone.status === 'completed' ? 'Reopen' : 'Mark Complete'}
                            </button>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>

              <div>
                <SectionHeading
                  icon={<PackageCheck className="w-4 h-4" />}
                  title="Deliverables"
                  subtitle={`${project.deliverables.length} shared`}
                />
                <div className="mt-3 space-y-2">
                  {project.deliverables.length === 0 && (
                    <p className="text-xs text-[#5C524B] font-mono uppercase tracking-wider py-2">
                      No deliverables published yet.
                    </p>
                  )}
                  {project.deliverables.map((item) => (
                    <a
                      key={item.id}
                      href={item.url || '#'}
                      target={item.url ? '_blank' : undefined}
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-2 rounded-xl border border-[#171717]/[0.12] bg-[#FFFFFF] px-3 py-2.5"
                    >
                      <div className="min-w-0">
                        <p className="text-[12px] font-semibold text-[#333333] truncate">{item.title}</p>
                        <p className="font-mono text-xs uppercase tracking-wider text-[#5C524B] mt-0.5 truncate">
                          {item.type} · {item.meta || timeAgo(item.createdAt)}
                        </p>
                      </div>
                      <Pill
                        tone={item.status === 'shipped' ? 'emerald' : item.status === 'in_review' ? 'amber' : 'blue'}
                        className="shrink-0"
                      >
                        {item.status.replace('_', ' ')}
                      </Pill>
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
                <div className="mt-3 space-y-2">
                  {project.invoices.length === 0 && (
                    <p className="text-xs text-[#5C524B] font-mono uppercase tracking-wider py-2">
                      No invoices issued.
                    </p>
                  )}
                  {project.invoices.map((invoice) => (
                    <div
                      key={invoice.id}
                      className="rounded-xl border border-[#171717]/[0.12] bg-[#FFFFFF] p-3 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="font-mono text-xs font-bold text-[#333333]">{invoice.number}</p>
                        <p className="text-xs text-[#333333]/65 truncate">{invoice.label}</p>
                        <div className="mt-1 flex items-center gap-2 font-mono text-xs">
                          <span className="font-bold text-[#333333] tabular-nums">
                            {formatMoney(invoice.amount, invoice.currency)}
                          </span>
                          <span className="text-[#333333]/55">Due {formatDate(invoice.dueAt)}</span>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-1.5 shrink-0">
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
                        <button
                          onClick={() => downloadInvoiceStatement(project, invoice)}
                          title="Download Invoice"
                          className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-wider text-[#C83E00] cursor-pointer"
                        >
                          <Download className="w-3 h-3" /> PDF
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {project.team.length > 0 && (
                <div>
                  <SectionHeading icon={<Users className="w-4 h-4" />} title="Studio Team" />
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.team.map((member) => (
                      <div
                        key={member.id}
                        className="flex items-center gap-2 rounded-xl border border-[#171717]/[0.12] bg-[#FFFFFF] px-3 py-2"
                      >
                        <span className="w-7 h-7 rounded-lg bg-[#F0E3DA] border border-[#FF5400]/30 flex items-center justify-center text-xs font-bold text-[#C83E00]">
                          {member.name
                            .split(' ')
                            .map((n) => n[0])
                            .slice(0, 2)
                            .join('')}
                        </span>
                        <span className="leading-tight">
                          <span className="block text-xs font-semibold text-[#333333]">{member.name}</span>
                          <span className="block font-mono text-xs uppercase tracking-wider text-[#333333]/65">
                            {member.role}
                          </span>
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <SectionHeading icon={<LayoutDashboard className="w-4 h-4" />} title="Workspace Links" />
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.stagingUrl && (
                    <a
                      href={project.stagingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#171717]/[0.24] bg-[#FFFFFF] px-3 py-2 font-mono text-xs uppercase tracking-wider text-[#333333]"
                    >
                      Staging <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                  {project.repositoryUrl && (
                    <a
                      href={project.repositoryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#171717]/[0.24] bg-[#FFFFFF] px-3 py-2 font-mono text-xs uppercase tracking-wider text-[#333333]"
                    >
                      Repo <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                  <a
                    href="/contact"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#171717]/[0.24] bg-[#FFFFFF] px-3 py-2 font-mono text-xs uppercase tracking-wider text-[#333333]"
                  >
                    Message Lead <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Panel>
  );
}

function MobileQuickStat({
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
    <div className="rounded-xl border border-[#171717]/[0.12] bg-[#F8EEE8] px-3 py-2">
      <div className="flex items-center gap-1 text-[#333333]/65">
        {icon}
        <span className="font-mono text-[8px] uppercase tracking-[0.14em]">{label}</span>
      </div>
      <p className={cn('mt-0.5 text-[12px] font-bold tabular-nums truncate', highlight ? 'text-[#C83E00]' : 'text-[#333333]')}>
        {value}
      </p>
    </div>
  );
}
