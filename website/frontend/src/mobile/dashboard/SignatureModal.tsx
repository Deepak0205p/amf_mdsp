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
import type { Contract } from '@amberflow/core/projects/types';
import { formatDate, formatMoney } from '@amberflow/core/projects/types';
import { downloadSignedContract } from '@amberflow/core/projects/signedCopy';
import type { SignatureModalProps } from '@/desktop/dashboard/SignatureModal';
import { Pill, Tone } from '@/components/dashboard/ui';

type Method = 'draw' | 'type';

const CONSENT_TEXT = 'I have read, understood and agree to the terms of this agreement.';

export function MobileSignatureModal({ project, contract, onClose, onSigned }: SignatureModalProps) {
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
    ctx.lineWidth = 2.8;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#333333';
  }, []);

  useEffect(() => {
    if (method !== 'draw') return;
    const id = requestAnimationFrame(setupCanvas);
    const onResize = () => {
      inkRef.current = false;
      setHasInk(false);
      setupCanvas();
    };
    window.addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener('resize', onResize);
    };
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
        className="fixed inset-0 z-[90] flex items-end justify-center bg-[#333333]/60 backdrop-blur-sm"
        onMouseDown={(e: React.MouseEvent<HTMLDivElement>) => {
          if (e.target === e.currentTarget && !submitting) onClose();
        }}
        role="dialog"
        aria-modal="true"
        aria-label={`Sign contract ${contract.reference}`}
      >
        <motion.div
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ duration: 0.28, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="w-full max-h-[94vh] flex flex-col bg-[#FFFFFF] border-t border-[#171717]/[0.24] rounded-t-3xl overflow-hidden shadow-2xl text-[#333333]"
        >
          <div className="pt-2.5 pb-1 flex justify-center bg-[#F8EEE8]">
            <div className="w-10 h-1 rounded-full bg-[#333333]/20" />
          </div>

          <div className="flex items-start justify-between gap-3 px-4 py-3 border-b border-[#171717]/[0.12] bg-[#F8EEE8]">
            <div className="flex items-start gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-[#F0E3DA] border border-[#FF5400]/30 flex items-center justify-center text-[#C83E00] shrink-0">
                {signedContract ? <CheckCircle2 className="w-4 h-4 text-[#1A7F4B]" /> : <FileSignature className="w-4 h-4" />}
              </div>
              <div className="min-w-0">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#333333]/65">
                  {signedContract ? 'SHA-256 Recorded' : 'E-Signature Request'}
                </p>
                <h2 className="text-sm font-extrabold uppercase text-[#333333] leading-snug truncate">
                  {contract.title}
                </h2>
                <p className="font-mono text-xs text-[#333333]/70 truncate">
                  {contract.reference} · {formatMoney(contract.value, contract.currency)}
                </p>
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

          {signedContract ? (
            <div className="flex-1 overflow-y-auto px-4 py-6 text-center">
              <div className="mx-auto w-12 h-12 rounded-full bg-[#E6F4EC] border border-[#1A7F4B]/30 flex items-center justify-center mb-3">
                <Check className="w-6 h-6 text-[#1A7F4B]" />
              </div>
              <h3 className="text-xl font-extrabold uppercase text-[#333333]">Countersigned &amp; Locked</h3>
              <p className="text-xs text-[#333333]/75 mt-1">
                {signedContract.reference} is sealed with a SHA-256 cryptographic digest.
              </p>

              <div className="mt-5 border border-[#171717]/[0.12] rounded-2xl bg-[#F8EEE8] p-4 text-left">
                {signedContract.signature?.method === 'draw' ? (
                  <img
                    src={signedContract.signature.value}
                    alt="Signature"
                    className="h-14 object-contain object-left mb-3"
                  />
                ) : (
                  <p className="font-['Brush_Script_MT',_cursive] text-3xl text-[#333333] mb-3">
                    {signedContract.signature?.value}
                  </p>
                )}
                <div className="space-y-1 font-mono text-xs">
                  <div className="flex justify-between gap-2">
                    <span className="text-[#333333]/65 uppercase">Signatory</span>
                    <span className="text-[#333333] font-semibold">{signedContract.signature?.signedBy}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-[#333333]/65 uppercase">Timestamp</span>
                    <span className="text-[#333333]">
                      {signedContract.signature?.signedAt ? formatDate(signedContract.signature.signedAt) : '—'}
                    </span>
                  </div>
                  {signedContract.signature?.sha256 && (
                    <div className="pt-2 border-t border-[#171717]/[0.12]">
                      <span className="block text-[#333333]/65 uppercase text-[8px]">SHA-256</span>
                      <span className="block text-xs text-[#1A7F4B] break-all font-semibold mt-0.5">
                        {signedContract.signature.sha256}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-2">
                <button
                  onClick={() => downloadSignedContract(project, signedContract)}
                  className="two26-btn-orange w-full !py-3 text-xs flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Certificate</span>
                </button>
                <button
                  onClick={onClose}
                  className="w-full py-3 px-4 rounded-full bg-[#F8EEE8] border border-[#171717]/[0.24] text-[#333333] font-mono text-xs uppercase tracking-wider cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
                <div className="flex flex-wrap items-center gap-1.5">
                  <Pill tone={statusTone} pulse={contract.status === 'awaiting_signature'}>
                    {contract.status.replace('_', ' ')}
                  </Pill>
                  <Pill tone="zinc">{contract.clauses.length} clauses</Pill>
                </div>

                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#333333]/70 mb-1.5">
                    Terms — Scroll to Review
                  </p>
                  <div
                    ref={termsRef}
                    onScroll={handleTermsScroll}
                    className="h-32 overflow-y-auto rounded-xl border border-[#171717]/[0.12] bg-[#F8EEE8] p-3 text-[12px] leading-relaxed text-[#333333]/85"
                  >
                    <p className="text-[#333333] font-semibold mb-2">{contract.summary}</p>
                    <ol className="space-y-2 list-decimal list-inside marker:text-[#C83E00] marker:font-bold">
                      {contract.clauses.map((clause, index) => (
                        <li key={index}>{clause}</li>
                      ))}
                    </ol>
                  </div>
                  {!scrolledToEnd && (
                    <p className="font-mono text-xs text-[#C96A00] mt-1 uppercase tracking-wider">
                      ↓ Scroll to review all clauses
                    </p>
                  )}
                </div>

                <label className="block">
                  <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#333333]/75">
                    Signatory Full Name
                  </span>
                  <input
                    value={signerName}
                    onChange={(e) => setSignerName(e.target.value)}
                    placeholder="Full name as per contract"
                    className="mt-1 w-full bg-[#F8EEE8] border border-[#171717]/[0.24] rounded-xl px-3 py-2.5 text-sm text-[#333333] placeholder:text-[#5C524B] focus:border-[#FF5400] focus:outline-none"
                  />
                </label>

                <div>
                  <div className="grid grid-cols-2 gap-2 mb-2.5">
                    <button
                      type="button"
                      onClick={() => setMethod('draw')}
                      className={`flex items-center justify-center gap-1.5 py-2.5 rounded-full font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer ${
                        method === 'draw'
                          ? 'bg-[#FF5400] text-[#171717] font-semibold'
                          : 'bg-[#F8EEE8] border border-[#171717]/[0.24] text-[#333333]'
                      }`}
                    >
                      <PenLine className="w-3.5 h-3.5" /> Draw
                    </button>
                    <button
                      type="button"
                      onClick={() => setMethod('type')}
                      className={`flex items-center justify-center gap-1.5 py-2.5 rounded-full font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer ${
                        method === 'type'
                          ? 'bg-[#FF5400] text-[#171717] font-semibold'
                          : 'bg-[#F8EEE8] border border-[#171717]/[0.24] text-[#333333]'
                      }`}
                    >
                      <Signature className="w-3.5 h-3.5" /> Type
                    </button>
                  </div>

                  {method === 'draw' ? (
                    <div className="relative rounded-xl border border-[#171717]/[0.24] bg-[#F8EEE8] overflow-hidden">
                      <canvas
                        ref={canvasRef}
                        onPointerDown={handlePointerDown}
                        onPointerMove={handlePointerMove}
                        onPointerUp={stopDrawing}
                        onPointerLeave={stopDrawing}
                        onPointerCancel={stopDrawing}
                        className="block w-full h-[180px] touch-none cursor-crosshair"
                      />
                      <div className="absolute left-4 right-4 bottom-8 border-b border-dashed border-[#333333]/30 pointer-events-none" />
                      <span className="absolute left-4 bottom-2.5 font-mono text-xs uppercase tracking-[0.16em] text-[#5C524B] pointer-events-none">
                        {hasInk ? 'CAPTURED ✓' : 'SIGN HERE ×'}
                      </span>
                      <button
                        type="button"
                        onClick={clearPad}
                        className="absolute right-2.5 top-2.5 flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#FFFFFF] border border-[#171717]/[0.24] text-[#333333] font-mono text-xs uppercase tracking-wider cursor-pointer"
                      >
                        <Eraser className="w-3 h-3" /> Clear
                      </button>
                    </div>
                  ) : (
                    <div className="rounded-xl border border-[#171717]/[0.24] bg-[#F8EEE8] p-3.5">
                      <input
                        value={typedSignature}
                        onChange={(e) => setTypedSignature(e.target.value)}
                        placeholder="Type your name"
                        className="w-full bg-transparent border-b border-[#333333]/30 pb-2 font-['Brush_Script_MT',_cursive] text-3xl text-[#333333] placeholder:text-[#5C524B] placeholder:font-sans placeholder:text-sm focus:outline-none focus:border-[#FF5400]"
                      />
                      <p className="font-mono text-xs uppercase tracking-wider text-[#5C524B] mt-2">
                        Stored with SHA-256 cryptographic hash.
                      </p>
                    </div>
                  )}
                </div>

                <label className="flex items-start gap-2.5 rounded-xl border border-[#171717]/[0.12] bg-[#F8EEE8] p-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-0.5 w-4 h-4 accent-[#FF5400] shrink-0"
                  />
                  <span className="text-[12px] leading-relaxed text-[#333333]/85">
                    {CONSENT_TEXT}
                  </span>
                </label>

                {error && (
                  <div className="flex items-start gap-2 rounded-xl border border-[#C92A2A]/30 bg-[#FDECEB] px-3 py-2 text-[#C92A2A] text-[12px]">
                    <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}
              </div>

              <div className="px-4 py-3 border-t border-[#171717]/[0.12] bg-[#F8EEE8] grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={onClose}
                  disabled={submitting}
                  className="py-3 px-4 rounded-full bg-[#FFFFFF] border border-[#171717]/[0.24] text-[#333333] font-mono text-xs uppercase tracking-wider disabled:opacity-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={submit}
                  disabled={!canSubmit}
                  className="two26-btn-orange !py-3 !px-4 text-xs flex items-center justify-center gap-1.5 disabled:opacity-40 cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" /> Saving…
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" /> Sign
                    </>
                  )}
                </button>
              </div>
            </>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
