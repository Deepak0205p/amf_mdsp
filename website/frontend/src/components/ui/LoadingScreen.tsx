'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function LoadingScreen() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setLoading(false);
      return;
    }

    const startTime = Date.now();
    const duration = 1400; // ~1.4s sweep, then fade out by 1.8s

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min(100, Math.floor((elapsed / duration) * 100));
      setProgress(pct);

      if (elapsed >= duration) {
        clearInterval(interval);
        setTimeout(() => setLoading(false), 300);
      }
    }, 20);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="fixed inset-0 z-[10000] bg-[#09090b] flex flex-col items-center justify-center select-none"
        >
          {/* Logo Brand Name */}
          <div className="text-[#fafafa] font-bold text-xl uppercase tracking-[0.3em] mb-6">
            AMBER FLOW
          </div>

          {/* 192px Hairline Track with White Progress Bar Sweep */}
          <div className="w-[192px] h-[1px] bg-[#27272a] relative overflow-hidden">
            <motion.div
              className="absolute top-0 left-0 bottom-0 bg-[#fafafa]"
              style={{ width: `${progress}%` }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
