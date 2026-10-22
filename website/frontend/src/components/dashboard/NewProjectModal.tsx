'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, FolderPlus, Loader2, X } from 'lucide-react';
import { SERVICE_OPTIONS, type Project } from '@amberflow/core/projects/types';

interface NewProjectModalProps {
  onClose: () => void;
  onCreated: (project: Project) => void;
}

const inputCls =
  'mt-1.5 w-full bg-[#08090b] border border-[#24262d] rounded-lg px-3 py-2.5 text-sm text-white placeholder:text-[#52525b] focus:border-white/40 focus:outline-none';
const labelCls = 'block font-mono text-[10px] uppercase tracking-[0.16em] text-[#71717a]';

function today(offsetDays = 0): string {
  return new Date(Date.now() + offsetDays * 86400000).toISOString().slice(0, 10);
}

export function NewProjectModal({ onClose, onCreated }: NewProjectModalProps) {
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
        className="fixed inset-0 z-[90] flex items-start sm:items-center justify-center overflow-y-auto bg-black/75 backdrop-blur-sm px-4 py-8"
        onMouseDown={(e: React.MouseEvent<HTMLDivElement>) => {
          if (e.target === e.currentTarget && !submitting) onClose();
        }}
        role="dialog"
        aria-modal="true"
        aria-label="Create project"
      >
        <motion.div
          initial={{ opacity: 0, y: 22, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.985 }}
          transition={{ duration: 0.26, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="w-full max-w-2xl bg-[#141519] border border-[#24262d] rounded-xl overflow-hidden shadow-2xl"
        >
          <div className="flex items-start justify-between gap-4 px-5 sm:px-7 py-5 border-b border-[#24262d] bg-[#0e0f13]">
            <div className="flex items-start gap-3">
              <span className="w-10 h-10 rounded-lg bg-[#08090b] border border-[#24262d] flex items-center justify-center text-white shrink-0">
                <FolderPlus className="w-5 h-5" />
              </span>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#71717a]">Admin workspace</p>
                <h2 className="text-base sm:text-lg font-semibold text-white">Create client project</h2>
                <p className="text-[12px] text-[#71717a] mt-0.5">
                  The client sees progress, deliverables and an e-signable contract instantly.
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              disabled={submitting}
              aria-label="Close"
              className="w-8 h-8 rounded-lg border border-[#24262d] text-[#a1a1aa] hover:text-white hover:border-white/30 flex items-center justify-center transition-colors shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <form onSubmit={submit} className="px-5 sm:px-7 py-5 space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <label className={labelCls}>
                Client name
                <input
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="Client full name"
                  className={inputCls}
                />
              </label>
              <label className={labelCls}>
                Client email *
                <input
                  type="email"
                  required
                  value={clientEmail}
                  onChange={(e) => setClientEmail(e.target.value)}
                  placeholder="client@company.com"
                  className={inputCls}
                />
              </label>
            </div>

            <label className={labelCls}>
              Project title *
              <input
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Marketing website rebuild"
                className={inputCls}
              />
            </label>

            <div className="grid sm:grid-cols-2 gap-4">
              <label className={labelCls}>
                Service
                <select value={service} onChange={(e) => setService(e.target.value)} className={inputCls}>
                  {SERVICE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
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
                  <select value={currency} onChange={(e) => setCurrency(e.target.value)} className={inputCls}>
                    {['INR', 'USD', 'EUR', 'GBP', 'AED'].map((code) => (
                      <option key={code} value={code}>
                        {code}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-4">
              <label className={labelCls}>
                Start date
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className={inputCls}
                />
              </label>
              <label className={labelCls}>
                Target date
                <input
                  type="date"
                  value={targetDate}
                  onChange={(e) => setTargetDate(e.target.value)}
                  className={inputCls}
                />
              </label>
              <label className={labelCls}>
                Staging URL
                <input
                  value={stagingUrl}
                  onChange={(e) => setStagingUrl(e.target.value)}
                  placeholder="https://staging…"
                  className={inputCls}
                />
              </label>
            </div>

            <label className={labelCls}>
              Description
              <textarea
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="What are we building, and for whom?"
                className={inputCls + ' resize-none'}
              />
            </label>

            <label className={labelCls}>
              Milestones (one per line — first becomes active)
              <textarea
                rows={4}
                value={milestones}
                onChange={(e) => setMilestones(e.target.value)}
                className={inputCls + ' resize-none font-mono text-[12px]'}
              />
            </label>

            <label className="flex items-start gap-3 rounded-lg border border-[#24262d] bg-[#08090b] p-3.5 cursor-pointer">
              <input
                type="checkbox"
                checked={withContract}
                onChange={(e) => setWithContract(e.target.checked)}
                className="mt-0.5 w-4 h-4 accent-emerald-500 shrink-0"
              />
              <span className="text-[13px] leading-relaxed text-[#a1a1aa]">
                Generate a Master Service Agreement for e-signature (value = budget, payable on the milestone schedule).
              </span>
            </label>

            {error && (
              <div className="flex items-start gap-2 rounded-lg border border-red-800/60 bg-red-950/50 px-3.5 py-2.5 text-red-300 text-[13px]">
                <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div className="flex items-center justify-end gap-3 pt-1">
              <button
                type="button"
                onClick={onClose}
                disabled={submitting}
                className="py-2.5 px-5 rounded-lg bg-[#08090b] border border-[#24262d] text-[#a1a1aa] hover:text-white hover:border-white/30 font-mono text-xs uppercase tracking-wider transition-all disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="py-2.5 px-6 rounded-lg bg-white text-black font-semibold text-xs uppercase tracking-[0.15em] hover:bg-neutral-200 transition-all flex items-center gap-2 disabled:opacity-40"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" /> Creating…
                  </>
                ) : (
                  'Create project'
                )}
              </button>
            </div>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
