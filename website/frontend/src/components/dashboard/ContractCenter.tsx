'use client';

import React from 'react';
import {
  BadgeCheck,
  Download,
  FileSignature,
  FileText,
  PenLine,
  ShieldCheck,
} from 'lucide-react';
import type { Contract, Project } from '@amberflow/core/projects/types';
import { formatDate, formatMoney, timeAgo } from '@amberflow/core/projects/types';
import { downloadSignedContract } from '@amberflow/core/projects/signedCopy';
import { Panel, Pill, SectionHeading, Tone } from './ui';
import { cn } from '@/lib/utils';

interface ContractCenterProps {
  projects: Project[];
  onSign: (project: Project, contract: Contract) => void;
}

interface Row {
  project: Project;
  contract: Contract;
}

const STATUS_TONE: Record<Contract['status'], Tone> = {
  awaiting_signature: 'amber',
  signed: 'emerald',
  draft: 'zinc',
  declined: 'red',
};

export function ContractCenter({ projects, onSign }: ContractCenterProps) {
  const rows: Row[] = projects
    .flatMap((project) => project.contracts.map((contract) => ({ project, contract })))
    .sort((a, b) => {
      const rank = (status: Contract['status']) => (status === 'awaiting_signature' ? 0 : status === 'signed' ? 1 : 2);
      return rank(a.contract.status) - rank(b.contract.status);
    });

  const pending = rows.filter((row) => row.contract.status === 'awaiting_signature').length;
  const signed = rows.filter((row) => row.contract.status === 'signed').length;

  return (
    <Panel>
      <SectionHeading
        icon={<ShieldCheck className="w-4 h-4" />}
        title="Contracts & e-Sign"
        subtitle={
          pending > 0
            ? `${pending} to sign · ${signed} signed`
            : signed > 0
              ? `${signed} signed on file`
              : 'No contracts yet'
        }
        action={
          pending > 0 ? (
            <Pill tone="amber" pulse>
              action needed
            </Pill>
          ) : (
            <Pill tone="emerald">up to date</Pill>
          )
        }
      />

      <div className="mt-4 space-y-3">
        {rows.length === 0 && (
          <div className="rounded-lg border border-dashed border-[#24262d] bg-[#08090b] p-5 text-center">
            <FileText className="w-5 h-5 mx-auto text-[#3f3f46] mb-2" />
            <p className="text-[12px] text-[#71717a] leading-relaxed">
              Agreements generated for your projects will appear here for one-click electronic signing.
            </p>
          </div>
        )}

        {rows.map(({ project, contract }) => {
          const signature = contract.signature;
          return (
            <div
              key={contract.id}
              className={cn(
                'rounded-lg border bg-[#0f1014] p-4 transition-colors',
                contract.status === 'awaiting_signature'
                  ? 'border-amber-800/50 hover:border-amber-700/70'
                  : 'border-[#24262d] hover:border-white/20'
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[13px] font-medium text-white leading-snug">{contract.title}</p>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#52525b] mt-1">
                    {contract.reference} · {project.title}
                  </p>
                </div>
                <Pill tone={STATUS_TONE[contract.status]} pulse={contract.status === 'awaiting_signature'}>
                  {contract.status.replace('_', ' ')}
                </Pill>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[10px] uppercase tracking-wider text-[#71717a]">
                <span>Value: {formatMoney(contract.value, contract.currency)}</span>
                <span>Issued: {formatDate(contract.createdAt)}</span>
                {signature && <span>Signed: {timeAgo(signature.signedAt)}</span>}
              </div>

              {contract.status === 'awaiting_signature' ? (
                <button
                  onClick={() => onSign(project, contract)}
                  className="mt-3.5 w-full py-2.5 px-4 rounded-lg bg-white text-black font-semibold text-[11px] uppercase tracking-[0.14em] hover:bg-neutral-200 transition-all flex items-center justify-center gap-2"
                >
                  <PenLine className="w-3.5 h-3.5" />
                  Review &amp; sign
                </button>
              ) : signature ? (
                <div className="mt-3.5 rounded-md border border-[#24262d] bg-[#08090b] px-3 py-2.5">
                  <div className="flex items-center gap-2 mb-1.5">
                    <BadgeCheck className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-300">
                      Signed by {signature.signedBy}
                    </span>
                  </div>
                  {signature.method === 'draw' ? (
                    <img src={signature.value} alt="Signature" className="h-8 object-contain object-left" />
                  ) : (
                    <p className="font-['Brush_Script_MT',_cursive] text-2xl text-white leading-none">
                      {signature.value}
                    </p>
                  )}
                  <button
                    onClick={() => downloadSignedContract(project, contract)}
                    className="mt-2.5 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[#a1a1aa] hover:text-white underline underline-offset-4 transition-colors"
                  >
                    <Download className="w-3 h-3" />
                    Download signed copy
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => onSign(project, contract)}
                  className="mt-3.5 w-full py-2.5 px-4 rounded-lg bg-[#08090b] border border-[#24262d] text-[#a1a1aa] hover:text-white hover:border-white/30 font-mono text-[11px] uppercase tracking-wider transition-all flex items-center justify-center gap-2"
                >
                  <FileSignature className="w-3.5 h-3.5" />
                  Open contract
                </button>
              )}
            </div>
          );
        })}
      </div>
    </Panel>
  );
}
