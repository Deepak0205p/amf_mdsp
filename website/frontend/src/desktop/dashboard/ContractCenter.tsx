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
import { Panel, Pill, SectionHeading, Tone } from '@/components/dashboard/ui';
import { cn } from '@/lib/utils';

export interface ContractCenterProps {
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

export function DesktopContractCenter({ projects, onSign }: ContractCenterProps) {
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
        title="Contracts & E-Sign"
        subtitle={
          pending > 0
            ? `${pending} awaiting signature · ${signed} signed`
            : signed > 0
              ? `${signed} countersigned on file`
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
          <div className="rounded-2xl border border-dashed border-[#171717]/[0.24] bg-[#F8EEE8] p-5 text-center">
            <FileText className="w-5 h-5 mx-auto text-[#5C524B] mb-2" />
            <p className="text-[12px] text-[#333333]/75 leading-relaxed">
              Agreements generated for your projects will appear here for one-click electronic signing with SHA-256 verification.
            </p>
          </div>
        )}

        {rows.map(({ project, contract }) => {
          const signature = contract.signature;
          return (
            <div
              key={contract.id}
              className={cn(
                'rounded-2xl border bg-[#F8EEE8] p-4 transition-colors',
                contract.status === 'awaiting_signature'
                  ? 'border-[#C96A00]/45 hover:border-[#FF5400]'
                  : 'border-[#171717]/[0.12] hover:border-[#333333]/35'
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[13px] font-bold text-[#333333] leading-snug">{contract.title}</p>
                  <p className="font-mono text-xs uppercase tracking-wider text-[#333333]/65 mt-1">
                    {contract.reference} · {project.title}
                  </p>
                </div>
                <Pill tone={STATUS_TONE[contract.status]} pulse={contract.status === 'awaiting_signature'}>
                  {contract.status.replace('_', ' ')}
                </Pill>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs uppercase tracking-wider text-[#333333]/70">
                <span>Value: {formatMoney(contract.value, contract.currency)}</span>
                <span>Issued: {formatDate(contract.createdAt)}</span>
                {signature && <span>Signed: {timeAgo(signature.signedAt)}</span>}
              </div>

              {contract.status === 'awaiting_signature' ? (
                <button
                  onClick={() => onSign(project, contract)}
                  className="two26-btn-orange mt-3.5 w-full justify-center !py-2.5 text-xs flex items-center gap-2 cursor-pointer"
                >
                  <PenLine className="w-3.5 h-3.5" />
                  <span>Review &amp; E-Sign</span>
                </button>
              ) : signature ? (
                <div className="mt-3.5 rounded-2xl border border-[#171717]/[0.12] bg-[#FFFFFF] px-3.5 py-3">
                  <div className="flex items-center gap-2 mb-1.5">
                    <BadgeCheck className="w-4 h-4 text-[#1A7F4B]" />
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1A7F4B]">
                      Signed by {signature.signedBy} · Studio Countersigned
                    </span>
                  </div>
                  {signature.method === 'draw' ? (
                    <img src={signature.value} alt="Signature" className="h-8 object-contain object-left" />
                  ) : (
                    <p className="font-['Brush_Script_MT',_cursive] text-2xl text-[#333333] leading-none">
                      {signature.value}
                    </p>
                  )}
                  {signature.sha256 && (
                    <p className="mt-1.5 font-mono text-xs text-[#333333]/55 truncate" title={signature.sha256}>
                      SHA-256: {signature.sha256}
                    </p>
                  )}
                  <button
                    onClick={() => downloadSignedContract(project, contract)}
                    className="mt-2.5 inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#C83E00] hover:underline underline-offset-4 transition-colors cursor-pointer"
                  >
                    <Download className="w-3 h-3" />
                    Download Signed Certificate
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => onSign(project, contract)}
                  className="mt-3.5 w-full py-2.5 px-4 rounded-full bg-[#FFFFFF] border border-[#171717]/[0.24] text-[#333333] hover:border-[#FF5400] font-mono text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <FileSignature className="w-3.5 h-3.5" />
                  Open Contract
                </button>
              )}
            </div>
          );
        })}
      </div>
    </Panel>
  );
}
