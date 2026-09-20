'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

interface ServiceFAQProps {
  faqs: FAQItem[];
}

export const ServiceFAQ: React.FC<ServiceFAQProps> = ({ faqs }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  if (!faqs || faqs.length === 0) return null;

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Redesigned Section Header */}
      <div className="text-center space-y-3">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight uppercase">
          FAQ
        </h2>
        <p className="text-xs sm:text-sm text-[#a1a1aa] max-w-xl mx-auto">
          Everything you need to know about our delivery model, technology choices, and project execution.
        </p>
      </div>

      {/* Accordion List */}
      <div className="space-y-3.5">
        {faqs.map((faq, idx) => {
          const isOpen = openIndex === idx;

          return (
            <div
              key={idx}
              className={`rounded-2xl border transition-all duration-300 overflow-hidden relative group ${
                isOpen
                  ? 'bg-[#141519] border-white/30 shadow-[0_10px_35px_rgba(0,0,0,0.5)]'
                  : 'bg-[#101114] border-[#24262d] hover:border-white/20'
              }`}
            >
              {/* Subtle top border specular glow when open */}
              {isOpen && (
                <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent" />
              )}

              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 transition-colors select-none"
                aria-expanded={isOpen}
              >
                <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                  <span
                    className={`text-[11px] font-mono px-2.5 py-0.5 rounded-md border shrink-0 transition-colors ${
                      isOpen
                        ? 'bg-white text-black border-white font-bold'
                        : 'bg-white/[0.04] text-[#a1a1aa] border-[#24262d] group-hover:text-white group-hover:border-white/20'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <h3 className="text-sm sm:text-base font-bold text-white tracking-tight leading-snug">
                    {faq.question}
                  </h3>
                </div>

                <div
                  className={`w-7 h-7 shrink-0 rounded-full border flex items-center justify-center transition-all duration-300 ${
                    isOpen
                      ? 'bg-white text-black border-white rotate-45'
                      : 'bg-white/[0.04] text-[#a1a1aa] border-[#24262d] group-hover:border-white/20 group-hover:text-white'
                  }`}
                >
                  <Plus className="w-3.5 h-3.5" />
                </div>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    key="answer-content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: [0.04, 0.62, 0.23, 0.98] }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-1 text-xs sm:text-sm text-[#a1a1aa] leading-relaxed border-t border-[#24262d]/70">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
};
