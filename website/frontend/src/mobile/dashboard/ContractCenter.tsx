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
import type { Contract } from '@amberflow/core/projects/types';
import { formatDate, formatMoney, timeAgo } from '@amberflow/core/projects/types';
import { downloadSignedContract } from '@amberflow/core/projects/signedCopy';
import type { ContractCenterProps } from '@/desktop/dashboard/ContractCenter';
import { Panel, Pill, SectionHeading, Tone } from '@/components/dashboard/ui';
import { cn } from '@/lib/utils';

const STATUS_TONE: Record<Contract['status'], Tone> = {
  awaiting_signature: 'amber',
  signed: 'emerald',
  draft: 'zinc',
  declined: 'red',
};

export function MobileContractCenter({ projects, onSign }: ContractCenterProps) {
  const rows = projects
    .flatMap((project) => project.contracts.map((contract) => ({ project, contract })))
    .sort((a, b) => {
      const rank = (status: Contract['status']) => (status === 'awaiting_signature' ? 0 : status === 'signed' ? 1 : 2);
      return rank(a.contract.status) - rank(b.contract.status);
    });

  const pending = rows.filter((row) => row.contract.status === 'awaiting_signature').length;
  const signed = rows.filter((row) => row.contract.status === 'signed').length;

  return (
    <Panel className="p-4 rounded-2xl">
      <SectionHeading
        icon={<ShieldCheck className="w-4 h-4" />}
        title="Contracts & E-Sign"
        subtitle={
          pending > 0
            ? `${pending} pending · ${signed} signed`
            : signed > 0
              ? `${signed} countersigned`
              : 'No contracts yet'
        }
        action={
          pending > 0 ? (
            <Pill tone="amber" pulse>
              action
            </Pill>
          ) : (
            <Pill tone="emerald">current</Pill>
          )
        }
      />

      <div className="mt-3.5 space-y-2.5">
        {rows.length === 0 && (
          <div className="rounded-xl border border-dashed border-[#171717]/[0.24] bg-[#F8EEE8] p-4 text-center">
            <FileText className="w-4 h-4 mx-auto text-[#5C524B] mb-1.5" />
            <p className="text-xs text-[#333333]/75 leading-relaxed">
              Project agreements will appear here for one-tap e-signing with SHA-256 verification.
            </p>
          </div>
        )}

        {rows.map(({ project, contract }) => {
          const signature = contract.signature;
          return (
            <div
              key={contract.id}
              className={cn(
                'rounded-xl border bg-[#F8EEE8] p-3.5',
                contract.status === 'awaiting_signature'
                  ? 'border-[#C96A00]/45'
                  : 'border-[#171717]/[0.12]'
              )}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-[12px] font-bold text-[#333333] leading-snug">{contract.title}</p>
                  <p className="font-mono text-xs uppercase tracking-wider text-[#333333]/65 mt-0.5 truncate">
                    {contract.reference} · {project.title}
                  </p>
                </div>
                <Pill tone={STATUS_TONE[contract.status]} pulse={contract.status === 'awaiting_signature'} className="shrink-0">
                  {contract.status === 'awaiting_signature' ? 'sign' : contract.status}
                </Pill>
              </div>

              <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-wider text-[#333333]/70">
                <span className="font-semibold text-[#333333]">{formatMoney(contract.value, contract.currency)}</span>
                <span>{formatDate(contract.createdAt)}</span>
                {signature && <span>Signed {timeAgo(signature.signedAt)}</span>}
              </div>

              {contract.status === 'awaiting_signature' ? (
                <button
                  onClick={() => onSign(project, contract)}
                  className="two26-btn-orange mt-3 w-full justify-center !py-2.5 text-xs flex items-center gap-2 cursor-pointer"
                >
                  <PenLine className="w-3.5 h-3.5" />
                  <span>Review &amp; E-Sign</span>
                </button>
              ) : signature ? (
                <div className="mt-3 rounded-xl border border-[#171717]/[0.12] bg-[#FFFFFF] px-3 py-2.5">
                  <div className="flex items-center gap-1.5 mb-1">
                    <BadgeCheck className="w-3.5 h-3.5 text-[#1A7F4B] shrink-0" />
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1A7F4B] truncate">
                      {signature.signedBy} · Countersigned
                    </span>
                  </div>
                  {signature.method === 'draw' ? (
                    <img src={signature.value} alt="Signature" className="h-7 object-contain object-left" />
                  ) : (
                    <p className="font-['Brush_Script_MT',_cursive] text-xl text-[#333333] leading-none">
                      {signature.value}
                    </p>
                  )}
                  <button
                    onClick={() => downloadSignedContract(project, contract)}
                    className="mt-2 inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#C83E00] cursor-pointer"
                  >
                    <Download className="w-3 h-3" />
                    Download Certificate
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => onSign(project, contract)}
                  className="mt-3 w-full py-2.5 px-3 rounded-full bg-[#FFFFFF] border border-[#171717]/[0.24] text-[#333333] font-mono text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 cursor-pointer"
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
