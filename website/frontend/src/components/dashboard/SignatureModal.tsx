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
  const [signerName, setSignerName] = useState(project.clientName || '');
  const [typedSignature, setTypedSignature] = useState(project.clientName || '');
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
    ctx.strokeStyle = '#333333';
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
    if (!inkRef.current) {
      inkRef.current = true;
      setHasInk(true);
    }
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

  const handleTermsScroll = (event: React.UIEvent<HTMLDivElement>) => {
    const el = event.currentTarget;
    if (el.scrollTop + el.clientHeight >= el.scrollHeight - 24) setScrolledToEnd(true);
  };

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
        className="fixed inset-0 z-[90] flex items-start sm:items-center justify-center overflow-y-auto bg-[#333333]/60 backdrop-blur-sm px-4 py-8"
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
          className="w-full max-w-3xl bg-[#FDF8F5] border border-[#333333]/20 rounded-3xl overflow-hidden shadow-2xl text-[#333333]"
        >
          <div className="flex items-start justify-between gap-4 px-5 sm:px-7 py-5 border-b border-[#333333]/12 bg-[#F8EEE8]">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#F9E2E1] border border-[#FF5400]/30 flex items-center justify-center text-[#FF5400] shrink-0">
                {signedContract ? <CheckCircle2 className="w-5 h-5 text-[#1A7F4B]" /> : <FileSignature className="w-5 h-5" />}
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#333333]/65">
                  {signedContract ? 'SHA-256 Signature Recorded' : 'Electronic Signature Request'}
                </p>
                <h2 className="text-lg sm:text-xl font-extrabold uppercase text-[#333333] leading-snug">{contract.title}</h2>
                <p className="font-mono text-[11px] text-[#333333]/75 mt-0.5">
                  {contract.reference} · {project.title} · {formatMoney(contract.value, contract.currency)}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              disabled={submitting}
              aria-label="Close"
              className="w-8 h-8 rounded-full border border-[#333333]/20 text-[#333333] hover:border-[#FF5400] hover:text-[#FF5400] flex items-center justify-center transition-colors shrink-0 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {signedContract ? (
            <div className="px-5 sm:px-7 py-8 text-center">
              <div className="mx-auto w-14 h-14 rounded-full bg-[#E6F4EC] border border-[#1A7F4B]/30 flex items-center justify-center mb-4">
                <Check className="w-7 h-7 text-[#1A7F4B]" />
              </div>
              <h3 className="text-2xl font-extrabold uppercase text-[#333333]">Contract Countersigned &amp; Locked</h3>
              <p className="text-sm text-[#333333]/75 mt-1 max-w-md mx-auto">
                {signedContract.reference} is now countersigned by Amber Flow Studio and sealed with a SHA-256 cryptographic digest.
              </p>

              <div className="mt-6 mx-auto max-w-lg border border-[#333333]/15 rounded-2xl bg-[#F8EEE8] p-5 text-left">
                {signedContract.signature?.method === 'draw' ? (
                  <img
                    src={signedContract.signature.value}
                    alt="Signature"
                    className="h-16 object-contain object-left mb-3"
                  />
                ) : (
                  <p className="font-['Brush_Script_MT',_cursive] text-4xl text-[#333333] mb-3">
                    {signedContract.signature?.value}
                  </p>
                )}
                <div className="space-y-1.5 font-mono text-[11px]">
                  <div className="flex justify-between gap-3">
                    <span className="text-[#333333]/65 uppercase tracking-wider">Client Signatory</span>
                    <span className="text-[#333333] font-semibold">{signedContract.signature?.signedBy}</span>
                  </div>
                  <div className="flex justify-between gap-3">
                    <span className="text-[#333333]/65 uppercase tracking-wider">Studio Countersign</span>
                    <span className="text-[#333333] font-semibold">{signedContract.signature?.countersignedBy || 'Amber Flow Studio'}</span>
                  </div>
                  <div className="flex justify-between gap-3">
                    <span className="text-[#333333]/65 uppercase tracking-wider">Timestamp</span>
                    <span className="text-[#333333]">
                      {signedContract.signature?.signedAt
                        ? formatDate(signedContract.signature.signedAt)
                        : '—'}
                    </span>
                  </div>
                  {signedContract.signature?.sha256 && (
                    <div className="pt-2 border-t border-[#333333]/10">
                      <span className="block text-[#333333]/65 uppercase tracking-wider text-[9px]">SHA-256 Digest</span>
                      <span className="block text-[10px] text-[#1A7F4B] break-all font-semibold mt-0.5">
                        {signedContract.signature.sha256}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:justify-center gap-3">
                <button
                  onClick={() => downloadSignedContract(project, signedContract)}
                  className="two26-btn-orange !py-2.5 !px-5 text-xs flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Signed Certificate</span>
                </button>
                <button
                  onClick={onClose}
                  className="py-2.5 px-5 rounded-full bg-[#F8EEE8] border border-[#333333]/20 text-[#333333] hover:border-[#333333] font-mono text-xs uppercase tracking-wider transition-all cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="px-5 sm:px-7 py-5 space-y-5">
                <div className="flex flex-wrap items-center gap-2">
                  <Pill tone={statusTone} pulse={contract.status === 'awaiting_signature'}>
                    {contract.status.replace('_', ' ')}
                  </Pill>
                  <Pill tone="zinc">{contract.clauses.length} clauses</Pill>
                  <Pill tone="zinc">Issued {formatDate(contract.createdAt)}</Pill>
                </div>

                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#333333]/70 mb-2">
                    Agreement Terms — Scroll to Review
                  </p>
                  <div
                    ref={termsRef}
                    onScroll={handleTermsScroll}
                    className="h-40 overflow-y-auto rounded-2xl border border-[#333333]/15 bg-[#F8EEE8] p-4 text-[13px] leading-relaxed text-[#333333]/85"
                  >
                    <p className="text-[#333333] font-semibold text-[13px] mb-3">{contract.summary}</p>
                    <ol className="space-y-2.5 list-decimal list-inside marker:text-[#FF5400] marker:font-bold">
                      {contract.clauses.map((clause, index) => (
                        <li key={index}>{clause}</li>
                      ))}
                    </ol>
                  </div>
                  {!scrolledToEnd && (
                    <p className="font-mono text-[10px] text-[#C96A00] mt-1.5 uppercase tracking-wider">
                      ↓ Scroll to review all clauses before signing
                    </p>
                  )}
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <label className="block">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#333333]/75">
                      Signatory Full Name
                    </span>
                    <input
                      value={signerName}
                      onChange={(e) => setSignerName(e.target.value)}
                      placeholder="Full name as per contract"
                      className="mt-1.5 w-full bg-[#F8EEE8] border border-[#333333]/20 rounded-2xl px-3.5 py-2.5 text-sm text-[#333333] placeholder:text-[#333333]/45 focus:border-[#FF5400] focus:outline-none"
                    />
                  </label>
                  <label className="block">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#333333]/75">
                      Signing As (Party)
                    </span>
                    <input
                      readOnly
                      value={`${project.clientName} — Client`}
                      className="mt-1.5 w-full bg-[#F8EEE8]/60 border border-[#333333]/15 rounded-2xl px-3.5 py-2.5 text-sm text-[#333333]/70 cursor-not-allowed"
                    />
                  </label>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <button
                      type="button"
                      onClick={() => setMethod('draw')}
                      className={`flex items-center gap-2 px-3.5 py-2 rounded-full font-mono text-[11px] uppercase tracking-wider transition-colors cursor-pointer ${
                        method === 'draw'
                          ? 'bg-[#FF5400] text-white font-semibold'
                          : 'bg-[#F8EEE8] border border-[#333333]/20 text-[#333333]'
                      }`}
                    >
                      <PenLine className="w-3.5 h-3.5" /> Draw
                    </button>
                    <button
                      type="button"
                      onClick={() => setMethod('type')}
                      className={`flex items-center gap-2 px-3.5 py-2 rounded-full font-mono text-[11px] uppercase tracking-wider transition-colors cursor-pointer ${
                        method === 'type'
                          ? 'bg-[#FF5400] text-white font-semibold'
                          : 'bg-[#F8EEE8] border border-[#333333]/20 text-[#333333]'
                      }`}
                    >
                      <Signature className="w-3.5 h-3.5" /> Type
                    </button>
                    <span className="ml-auto font-mono text-[10px] uppercase tracking-wider text-[#333333]/60">
                      {method === 'draw' ? (hasInk ? 'Signature captured ✓' : 'Draw your signature') : 'Typed signature'}
                    </span>
                  </div>

                  {method === 'draw' ? (
                    <div className="relative rounded-2xl border border-[#333333]/20 bg-[#F8EEE8] overflow-hidden">
                      <canvas
                        ref={canvasRef}
                        onPointerDown={handlePointerDown}
                        onPointerMove={handlePointerMove}
                        onPointerUp={stopDrawing}
                        onPointerLeave={stopDrawing}
                        onPointerCancel={stopDrawing}
                        className="block w-full h-[160px] touch-none cursor-crosshair"
                      />
                      <div className="absolute left-6 right-6 bottom-8 border-b border-dashed border-[#333333]/30 pointer-events-none" />
                      <span className="absolute left-6 bottom-2.5 font-mono text-[9px] uppercase tracking-[0.18em] text-[#333333]/60 pointer-events-none">
                        SIGN HERE ×
                      </span>
                      <button
                        type="button"
                        onClick={clearPad}
                        className="absolute right-3 top-3 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FDF8F5] border border-[#333333]/20 text-[#333333] hover:border-[#FF5400] font-mono text-[10px] uppercase tracking-wider transition-colors cursor-pointer"
                      >
                        <Eraser className="w-3 h-3" /> Clear
                      </button>
                    </div>
                  ) : (
                    <div className="rounded-2xl border border-[#333333]/20 bg-[#F8EEE8] p-4">
                      <input
                        value={typedSignature}
                        onChange={(e) => setTypedSignature(e.target.value)}
                        placeholder="Type your name as your signature"
                        className="w-full bg-transparent border-b border-[#333333]/30 pb-2 font-['Brush_Script_MT',_cursive] text-3xl sm:text-4xl text-[#333333] placeholder:text-[#333333]/40 placeholder:font-sans placeholder:text-sm focus:outline-none focus:border-[#FF5400] transition-colors"
                      />
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#333333]/65 mt-2">
                        Your typed signature is stored with a SHA-256 cryptographic hash as legally binding consent.
                      </p>
                    </div>
                  )}
                </div>

                <label className="flex items-start gap-3 rounded-2xl border border-[#333333]/15 bg-[#F8EEE8] p-3.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-0.5 w-4 h-4 accent-[#FF5400] shrink-0"
                  />
                  <span className="text-[13px] leading-relaxed text-[#333333]/85">
                    {CONSENT_TEXT} This electronic signature is equivalent to a handwritten signature and triggers project kickoff.
                  </span>
                </label>

                {error && (
                  <div className="flex items-start gap-2 rounded-2xl border border-[#C92A2A]/30 bg-[#FDECEB] px-3.5 py-2.5 text-[#C92A2A] text-[13px]">
                    <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}
              </div>

              <div className="px-5 sm:px-7 py-4 border-t border-[#333333]/12 bg-[#F8EEE8] flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#333333]/65">
                  SHA-256 Audited Session · {contract.reference}
                </p>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={onClose}
                    disabled={submitting}
                    className="flex-1 sm:flex-none py-2.5 px-5 rounded-full bg-[#FDF8F5] border border-[#333333]/20 text-[#333333] hover:border-[#333333] font-mono text-xs uppercase tracking-wider transition-all disabled:opacity-50 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={submit}
                    disabled={!canSubmit}
                    className="two26-btn-orange flex-1 sm:flex-none !py-2.5 !px-6 text-xs flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" /> Recording…
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" /> Sign &amp; Countersign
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
