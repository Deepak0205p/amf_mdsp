'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, FolderPlus, Loader2, X } from 'lucide-react';
import { SERVICE_OPTIONS } from '@amberflow/core/projects/types';
import { CustomSelect } from '@/components/ui/CustomSelect';
import type { NewProjectModalProps } from '@/desktop/dashboard/NewProjectModal';

const inputCls =
  'mt-1 w-full bg-[#F8EEE8] border border-[#171717]/[0.24] rounded-xl px-3 py-2.5 text-sm text-[#333333] placeholder:text-[#5C524B] focus:border-[#FF5400] focus:outline-none';
const labelCls = 'block font-mono text-xs uppercase tracking-[0.14em] text-[#333333]/75';

function today(offsetDays = 0): string {
  return new Date(Date.now() + offsetDays * 86400000).toISOString().slice(0, 10);
}

export function MobileNewProjectModal({ onClose, onCreated }: NewProjectModalProps) {
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [title, setTitle] = useState('');
  const [service, setService] = useState<string>(SERVICE_OPTIONS[0]);
  const [description, setDescription] = useState('');
  const [budget, setBudget] = useState('');
  const [currency, setCurrency] = useState('INR');
  const [startDate, setStartDate] = useState(today());
  const [targetDate, setTargetDate] = useState(today(45));
  const [stagingUrl, setStagingUrl] = useState('');
  const [milestones, setMilestones] = useState('Discovery & kickoff\nDesign & approval\nBuild & integration\nQA & launch');
  const [withContract, setWithContract] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !submitting) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, submitting]);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);

    if (!title.trim() || !clientEmail.trim()) {
      setError('Project title and client email are required.');
      return;
    }

    setSubmitting(true);
    try {
      const parsedMilestones = milestones
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean)
        .map((line) => ({ title: line }));

      const res = await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          clientEmail: clientEmail.trim(),
          clientName: clientName.trim() || undefined,
          title: title.trim(),
          service,
          description: description.trim() || undefined,
          budget: Number(budget) || 0,
          currency,
          startDate,
          targetDate,
          stagingUrl: stagingUrl.trim() || undefined,
          milestones: parsedMilestones,
          createContract: withContract,
          contractValue: Number(budget) || 0,
          contractTitle: withContract ? `Master Service Agreement — ${title.trim()}` : undefined,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to create project.');

      onCreated(data.project);
    } catch (err: any) {
      setError(err?.message || 'Failed to create project.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[90] flex items-end justify-center bg-[#333333]/60 backdrop-blur-sm"
        onMouseDown={(e: React.MouseEvent<HTMLDivElement>) => {
          if (e.target === e.currentTarget && !submitting) onClose();
        }}
        role="dialog"
        aria-modal="true"
        aria-label="Create project"
      >
        <motion.div
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ duration: 0.28, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="w-full max-h-[92vh] flex flex-col bg-[#FFFFFF] border-t border-[#171717]/[0.24] rounded-t-3xl overflow-hidden shadow-2xl text-[#333333]"
        >
          <div className="pt-2.5 pb-1 flex justify-center bg-[#F8EEE8]">
            <div className="w-10 h-1 rounded-full bg-[#333333]/20" />
          </div>

          <div className="flex items-start justify-between gap-3 px-4 py-3.5 border-b border-[#171717]/[0.12] bg-[#F8EEE8]">
            <div className="flex items-start gap-2.5 min-w-0">
              <span className="w-9 h-9 rounded-xl bg-[#F0E3DA] border border-[#FF5400]/30 flex items-center justify-center text-[#C83E00] shrink-0">
                <FolderPlus className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#333333]/65">Studio Workspace</p>
                <h2 className="text-base font-extrabold uppercase text-[#333333] leading-tight">New Client Project</h2>
              </div>
            </div>
            <button
              onClick={onClose}
              disabled={submitting}
              aria-label="Close"
              className="w-8 h-8 rounded-full border border-[#171717]/[0.24] text-[#333333] flex items-center justify-center shrink-0 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <form onSubmit={submit} className="flex-1 overflow-y-auto px-4 py-4 space-y-3.5">
            <label className={labelCls}>
              Client Name
              <input
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="Client full name"
                className={inputCls}
              />
            </label>
            <label className={labelCls}>
              Client Email *
              <input
                type="email"
                required
                value={clientEmail}
                onChange={(e) => setClientEmail(e.target.value)}
                placeholder="client@company.com"
                className={inputCls}
              />
            </label>
            <label className={labelCls}>
              Project Title *
              <input
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Marketing website rebuild"
                className={inputCls}
              />
            </label>
            <label className={labelCls}>
              Service
              <CustomSelect
                value={service}
                onChange={(val) => setService(val)}
                options={SERVICE_OPTIONS.map((opt) => ({ value: opt, label: opt }))}
                className="mt-1"
              />
            </label>
            <div className="grid grid-cols-3 gap-2">
              <label className={labelCls + ' col-span-2'}>
                Budget
                <input
                  type="number"
                  min={0}
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  placeholder="185000"
                  className={inputCls}
                />
              </label>
              <label className={labelCls}>
                Cur.
                <CustomSelect
                  value={currency}
                  onChange={(val) => setCurrency(val)}
                  options={['INR', 'USD', 'EUR', 'GBP', 'AED'].map((c) => ({ value: c, label: c }))}
                  className="mt-1"
                />
              </label>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <label className={labelCls}>
                Start Date
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className={inputCls}
                />
              </label>
              <label className={labelCls}>
                Target Date
                <input
                  type="date"
                  value={targetDate}
                  onChange={(e) => setTargetDate(e.target.value)}
                  className={inputCls}
                />
              </label>
            </div>

            <label className={labelCls}>
              Staging URL
              <input
                value={stagingUrl}
                onChange={(e) => setStagingUrl(e.target.value)}
                placeholder="https://staging…"
                className={inputCls}
              />
            </label>

            <label className={labelCls}>
              Description
              <textarea
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="What are we building?"
                className={inputCls + ' resize-none'}
              />
            </label>

            <label className={labelCls}>
              Milestones (one per line)
              <textarea
                rows={3}
                value={milestones}
                onChange={(e) => setMilestones(e.target.value)}
                className={inputCls + ' resize-none font-mono text-xs'}
              />
            </label>

            <label className="flex items-start gap-2.5 rounded-xl border border-[#171717]/[0.12] bg-[#F8EEE8] p-3 cursor-pointer">
              <input
                type="checkbox"
                checked={withContract}
                onChange={(e) => setWithContract(e.target.checked)}
                className="mt-0.5 w-4 h-4 accent-[#FF5400] shrink-0"
              />
              <span className="text-[12px] leading-relaxed text-[#333333]/85">
                Generate a Master Service Agreement for e-signature.
              </span>
            </label>

            {error && (
              <div className="flex items-start gap-2 rounded-xl border border-[#C92A2A]/30 bg-[#FDECEB] px-3 py-2 text-[#C92A2A] text-[12px]">
                <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div className="grid grid-cols-2 gap-2.5 pt-2 pb-2">
              <button
                type="button"
                onClick={onClose}
                disabled={submitting}
                className="py-3 px-4 rounded-full bg-[#F8EEE8] border border-[#171717]/[0.24] text-[#333333] font-mono text-xs uppercase tracking-wider disabled:opacity-50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="two26-btn-orange !py-3 !px-4 text-xs flex items-center justify-center gap-2 disabled:opacity-40 cursor-pointer"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" /> Creating…
                  </>
                ) : (
                  'Create'
                )}
              </button>
            </div>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
