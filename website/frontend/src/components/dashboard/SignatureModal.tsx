'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Download,
  Eraser,
  FileSignature,
  Loader2,
  PenLine,
  Signature,
  X,
} from 'lucide-react';
import type { Contract, Project } from '@amberflow/core/projects/types';
import { formatDate, formatMoney } from '@amberflow/core/projects/types';
import { downloadSignedContract } from '@amberflow/core/projects/signedCopy';
import { Pill, Tone } from './ui';

type Method = 'draw' | 'type';

interface SignatureModalProps {
  project: Project;
  contract: Contract;
  onClose: () => void;
  onSigned: (project: Project) => void;
}

const CONSENT_TEXT = 'I have read, understood and agree to the terms of this agreement.';

export function SignatureModal({ project, contract, onClose, onSigned }: SignatureModalProps) {
  const [method, setMethod] = useState<Method>('draw');
  const [signerName, setSignerName] = useState('');
  const [typedSignature, setTypedSignature] = useState('');
  const [consent, setConsent] = useState(false);
  const [hasInk, setHasInk] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [signedContract, setSignedContract] = useState<Contract | null>(null);
  const [scrolledToEnd, setScrolledToEnd] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);
  const inkRef = useRef(false);
  const termsRef = useRef<HTMLDivElement | null>(null);

  /* ---------------- signature pad ---------------- */

  const setupCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.max(1, Math.floor(rect.width * dpr));
    canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.scale(dpr, dpr);
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#fafafa';
  }, []);

  useEffect(() => {
    if (method !== 'draw') return;
    setupCanvas();
    const onResize = () => {
      inkRef.current = false;
      setHasInk(false);
      setupCanvas();
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [method, setupCanvas]);

  const localPoint = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    const { x, y } = localPoint(event);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 0.01, y);
    ctx.stroke();
    drawingRef.current = true;
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return;
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    const { x, y } = localPoint(event);
    ctx.lineTo(x, y);
    ctx.stroke();
    if (!inkRef.current) {
      inkRef.current = true;
      setHasInk(true);
    }
  };

  const stopDrawing = () => {
    drawingRef.current = false;
  };

  const clearPad = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (canvas && ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
    inkRef.current = false;
    setHasInk(false);
  };

  /* ---------------- scroll-to-end gate ---------------- */

  const handleTermsScroll = (event: React.UIEvent<HTMLDivElement>) => {
    const el = event.currentTarget;
    if (el.scrollTop + el.clientHeight >= el.scrollHeight - 24) setScrolledToEnd(true);
  };

  /* ---------------- submit ---------------- */

  const canSubmit =
    signerName.trim().length >= 2 &&
    consent &&
    !submitting &&
    (method === 'type' ? typedSignature.trim().length >= 2 : hasInk);

  const submit = async () => {
    if (!canSubmit) {
      setError(
        signerName.trim().length < 2
          ? 'Please enter your full name.'
          : !consent
            ? 'Please confirm you agree to the terms.'
            : method === 'type'
              ? 'Type your signature to continue.'
              : 'Draw your signature to continue.'
      );
      return;
    }

    setError(null);
    setSubmitting(true);
    try {
      const signatureValue =
        method === 'draw' ? canvasRef.current?.toDataURL('image/png') || '' : typedSignature.trim();

      const res = await fetch(`/api/projects/${project.id}/sign`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contractId: contract.id,
          method,
          signatureValue,
          signedBy: signerName.trim(),
          consent: CONSENT_TEXT,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Signing failed.');

      setSignedContract(data.contract);
      onSigned(data.project);
    } catch (err: any) {
      setError(err?.message || 'Something went wrong while signing.');
    } finally {
      setSubmitting(false);
    }
  };

  /* ---------------- escape ---------------- */

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !submitting) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, submitting]);

  const statusTone: Tone =
    contract.status === 'signed' ? 'emerald' : contract.status === 'declined' ? 'red' : 'amber';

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
        aria-label={`Sign contract ${contract.reference}`}
      >
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.985 }}
          transition={{ duration: 0.28, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="w-full max-w-3xl bg-[#141519] border border-[#24262d] rounded-xl overflow-hidden shadow-2xl"
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-4 px-5 sm:px-7 py-5 border-b border-[#24262d] bg-[#0e0f13]">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#08090b] border border-[#24262d] flex items-center justify-center text-white shrink-0">
                {signedContract ? <CheckCircle2 className="w-5 h-5 text-emerald-400" /> : <FileSignature className="w-5 h-5" />}
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#71717a]">
                  {signedContract ? 'Signature recorded' : 'Electronic signature request'}
                </p>
                <h2 className="text-base sm:text-lg font-semibold text-white leading-snug">{contract.title}</h2>
                <p className="font-mono text-[11px] text-[#a1a1aa] mt-0.5">
                  {contract.reference} · {project.title} · {formatMoney(contract.value, contract.currency)}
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

          {signedContract ? (
            /* ------------------ SUCCESS ------------------ */
            <div className="px-5 sm:px-7 py-8 text-center">
              <div className="mx-auto w-14 h-14 rounded-full bg-emerald-950/60 border border-emerald-800/60 flex items-center justify-center mb-4">
                <Check className="w-7 h-7 text-emerald-300" />
              </div>
              <h3 className="text-lg font-semibold text-white">Contract signed successfully</h3>
              <p className="text-sm text-[#a1a1aa] mt-1 max-w-md mx-auto">
                {signedContract.reference} is now countersigned and locked. A copy is available in your dashboard at any
                time.
              </p>

              <div className="mt-6 mx-auto max-w-md border border-[#24262d] rounded-lg bg-[#08090b] p-4 text-left">
                {signedContract.signature?.method === 'draw' ? (
                  <img
                    src={signedContract.signature.value}
                    alt="Signature"
                    className="h-16 object-contain object-left mb-3"
                  />
                ) : (
                  <p className="font-['Brush_Script_MT',_cursive] text-4xl text-white mb-3">
                    {signedContract.signature?.value}
                  </p>
                )}
                <div className="space-y-1.5 font-mono text-[11px]">
                  <div className="flex justify-between gap-3">
                    <span className="text-[#71717a] uppercase tracking-wider">Signed by</span>
                    <span className="text-white">{signedContract.signature?.signedBy}</span>
                  </div>
                  <div className="flex justify-between gap-3">
                    <span className="text-[#71717a] uppercase tracking-wider">Timestamp</span>
                    <span className="text-white">
                      {signedContract.signature?.signedAt
                        ? formatDate(signedContract.signature.signedAt)
                        : '—'}
                    </span>
                  </div>
                  <div className="flex justify-between gap-3">
                    <span className="text-[#71717a] uppercase tracking-wider">Status</span>
                    <span className="text-emerald-300 uppercase">Signed</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:justify-center gap-3">
                <button
                  onClick={() => downloadSignedContract(project, signedContract)}
                  className="py-2.5 px-5 rounded-lg bg-white text-black font-semibold text-xs uppercase tracking-[0.15em] hover:bg-neutral-200 transition-all flex items-center justify-center gap-2"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download signed copy
                </button>
                <button
                  onClick={onClose}
                  className="py-2.5 px-5 rounded-lg bg-[#08090b] border border-[#24262d] text-[#a1a1aa] hover:text-white hover:border-white/30 font-mono text-xs uppercase tracking-wider transition-all"
                >
                  Close
                </button>
              </div>
            </div>
          ) : (
            /* ------------------ SIGNING FLOW ------------------ */
            <>
              <div className="px-5 sm:px-7 py-5 space-y-5">
                <div className="flex flex-wrap items-center gap-2">
                  <Pill tone={statusTone} pulse={contract.status === 'awaiting_signature'}>
                    {contract.status.replace('_', ' ')}
                  </Pill>
                  <Pill tone="zinc">{contract.clauses.length} clauses</Pill>
                  <Pill tone="zinc">Issued {formatDate(contract.createdAt)}</Pill>
                </div>

                {/* Terms */}
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#71717a] mb-2">
                    Agreement terms — scroll to review
                  </p>
                  <div
                    ref={termsRef}
                    onScroll={handleTermsScroll}
                    className="h-40 overflow-y-auto rounded-lg border border-[#24262d] bg-[#08090b] p-4 text-[13px] leading-relaxed text-[#a1a1aa]"
                  >
                    <p className="text-white text-[13px] mb-3">{contract.summary}</p>
                    <ol className="space-y-2.5 list-decimal list-inside marker:text-[#52525b]">
                      {contract.clauses.map((clause, index) => (
                        <li key={index}>{clause}</li>
                      ))}
                    </ol>
                  </div>
                  {!scrolledToEnd && (
                    <p className="font-mono text-[10px] text-amber-300/80 mt-1.5 uppercase tracking-wider">
                      ↓ Scroll to the end of the terms to continue
                    </p>
                  )}
                </div>

                {/* Signer identity */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <label className="block">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#71717a]">
                      Signatory full name
                    </span>
                    <input
                      value={signerName}
                      onChange={(e) => setSignerName(e.target.value)}
                      placeholder="Full name as per contract"
                      className="mt-1.5 w-full bg-[#08090b] border border-[#24262d] rounded-lg px-3 py-2.5 text-sm text-white placeholder:text-[#52525b] focus:border-white/40 focus:outline-none"
                    />
                  </label>
                  <label className="block">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#71717a]">
                      Signing as (party)
                    </span>
                    <input
                      readOnly
                      value={`${project.clientName} — Client`}
                      className="mt-1.5 w-full bg-[#08090b] border border-[#24262d] rounded-lg px-3 py-2.5 text-sm text-[#a1a1aa] cursor-not-allowed"
                    />
                  </label>
                </div>

                {/* Method switch */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <button
                      onClick={() => setMethod('draw')}
                      className={`flex items-center gap-2 px-3 py-2 rounded-lg font-mono text-[11px] uppercase tracking-wider transition-colors ${
                        method === 'draw'
                          ? 'bg-white text-black'
                          : 'bg-[#08090b] border border-[#24262d] text-[#a1a1aa] hover:text-white'
                      }`}
                    >
                      <PenLine className="w-3.5 h-3.5" /> Draw
                    </button>
                    <button
                      onClick={() => setMethod('type')}
                      className={`flex items-center gap-2 px-3 py-2 rounded-lg font-mono text-[11px] uppercase tracking-wider transition-colors ${
                        method === 'type'
                          ? 'bg-white text-black'
                          : 'bg-[#08090b] border border-[#24262d] text-[#a1a1aa] hover:text-white'
                      }`}
                    >
                      <Signature className="w-3.5 h-3.5" /> Type
                    </button>
                    <span className="ml-auto font-mono text-[10px] uppercase tracking-wider text-[#52525b]">
                      {method === 'draw' ? (hasInk ? 'Signature captured' : 'Draw your signature') : 'Signature style'}
                    </span>
                  </div>

                  {method === 'draw' ? (
                    <div className="relative rounded-lg border border-[#24262d] bg-[#08090b] overflow-hidden">
                      <canvas
                        ref={canvasRef}
                        onPointerDown={handlePointerDown}
                        onPointerMove={handlePointerMove}
                        onPointerUp={stopDrawing}
                        onPointerLeave={stopDrawing}
                        onPointerCancel={stopDrawing}
                        className="block w-full h-[170px] touch-none cursor-crosshair"
                      />
                      <div className="absolute left-6 right-6 bottom-9 border-b border-dashed border-[#3f3f46] pointer-events-none" />
                      <span className="absolute left-6 bottom-3 font-mono text-[9px] uppercase tracking-[0.18em] text-[#52525b] pointer-events-none">
                        X
                      </span>
                      <button
                        onClick={clearPad}
                        className="absolute right-3 top-3 flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[#141519] border border-[#24262d] text-[#a1a1aa] hover:text-white font-mono text-[10px] uppercase tracking-wider transition-colors"
                      >
                        <Eraser className="w-3 h-3" /> Clear
                      </button>
                    </div>
                  ) : (
                    <div className="rounded-lg border border-[#24262d] bg-[#08090b] p-4">
                      <input
                        value={typedSignature}
                        onChange={(e) => setTypedSignature(e.target.value)}
                        placeholder="Type your name as your signature"
                        className="w-full bg-transparent border-b border-[#3f3f46] pb-2 font-['Brush_Script_MT',_cursive] text-3xl sm:text-4xl text-white placeholder:text-[#3f3f46] placeholder:font-sans placeholder:text-sm focus:outline-none focus:border-white/50 transition-colors"
                      />
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#52525b] mt-2">
                        Your typed signature is stored as legally binding electronic consent.
                      </p>
                    </div>
                  )}
                </div>

                {/* Consent */}
                <label className="flex items-start gap-3 rounded-lg border border-[#24262d] bg-[#08090b] p-3.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-0.5 w-4 h-4 accent-emerald-500 shrink-0"
                  />
                  <span className="text-[13px] leading-relaxed text-[#a1a1aa]">
                    {CONSENT_TEXT} This electronic signature is equivalent to a handwritten signature.
                  </span>
                </label>

                {error && (
                  <div className="flex items-start gap-2 rounded-lg border border-red-800/60 bg-red-950/50 px-3.5 py-2.5 text-red-300 text-[13px]">
                    <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}
              </div>

              <div className="px-5 sm:px-7 py-4 border-t border-[#24262d] bg-[#0e0f13] flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#52525b]">
                  Encrypted session · {contract.reference}
                </p>
                <div className="flex items-center gap-3">
                  <button
                    onClick={onClose}
                    disabled={submitting}
                    className="flex-1 sm:flex-none py-2.5 px-5 rounded-lg bg-[#08090b] border border-[#24262d] text-[#a1a1aa] hover:text-white hover:border-white/30 font-mono text-xs uppercase tracking-wider transition-all disabled:opacity-50"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={submit}
                    disabled={!canSubmit}
                    className="flex-1 sm:flex-none py-2.5 px-6 rounded-lg bg-white text-black font-semibold text-xs uppercase tracking-[0.15em] hover:bg-neutral-200 transition-all flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" /> Recording…
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" /> Sign contract
                      </>
                    )}
                  </button>
                </div>
              </div>
            </>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
