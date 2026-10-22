'use client';

import React from 'react';
import { processData } from '@/data/process';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { ArrowLeft, ArrowRight, CheckCircle2, ChevronRight, Wrench, FileText } from 'lucide-react';
import { useMaskedLineReveal } from './reveal';
import styles from './process.module.css';

interface StepExplorerProps {
  activeIndex: number;
  onChange: (index: number) => void;
}

/* Reference panel motion (the reference accordion, which is the site's
   panel-open/close treatment):
     open  → scale 0 → 1 (0.5s, back.out(1.6)); text opacity 0 → 1, y 20 → 0
             (0.4s, power2.out)
     close → scale → 0, opacity → 0 (0.4s, power2.inOut); text opacity 0,
             y 15 (0.22s, power2.in)
   The transform is driven by a spring so the panel settles with the
   reference's characteristic bounce. */
const PANEL_SPRING = { type: 'spring' as const, stiffness: 320, damping: 28, mass: 0.9 };
const POWER2_OUT: [number, number, number, number] = [0.215, 0.61, 0.355, 1];
const POWER2_IN: [number, number, number, number] = [0.55, 0.055, 0.675, 0.19];

/**
 * /process/detail — phase selector + phase detail panel, rebuilt in the
 * reference system: black pill tags, thin-rule rows, rounded cards,
 * a pink big-statement block and orange circular prev/next controls.
 * All data comes from @/data/process.
 */
export function StepExplorer({ activeIndex, onChange }: StepExplorerProps) {
  const total = processData.length;
  const activeStep = processData[activeIndex];
  const isFirst = activeIndex === 0;
  const isLast = activeIndex === total - 1;
  const scopeRef = useMaskedLineReveal<HTMLDivElement>();

  const go = (delta: number) => {
    const next = Math.min(total - 1, Math.max(0, activeIndex + delta));
    if (next !== activeIndex) onChange(next);
  };

  if (!activeStep) return null;

  return (
    /* reducedMotion="user" — panel fades stay, transforms/layout springs
       become instant when the visitor prefers reduced motion. */
    <MotionConfig reducedMotion="user">
      <div ref={scopeRef} className="contents">
      <section
        className={`${styles.sectionShell} ${styles.spacedTop}`}
        aria-labelledby="phases-heading"
      >
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 py-16 sm:py-24">
        <div className={styles.sectionHead}>
          <span className="two26-pill-tag">Phases</span>
          <div className={styles.sectionHeadRow}>
            <h2 id="phases-heading" className={styles.sectionTitle} data-reveal-group>
              <span className={styles.revealMaskInline}>
                <span className={styles.revealLine} data-reveal-line>
                  Inside every
                </span>
              </span>{' '}
              <span className={styles.revealMaskInline}>
                <span className={`${styles.revealLine} ${styles.sectionTitleAccent}`} data-reveal-line>
                  phase
                </span>
              </span>
            </h2>
            <p className={styles.sectionLead}>
              Pick a phase to open its summary, deep-dive notes, key activities, tools and guaranteed
              documents.
            </p>
          </div>
        </div>

        <div className={styles.explorerGrid}>
          {/* --- Thin-rule selector rows ---------------------------------- */}
          <div>
            <ul className={styles.selectorList}>
              {processData.map((step, index) => {
                const isActive = index === activeIndex;
                return (
                  <li key={step.number}>
                    <button
                      type="button"
                      onClick={() => onChange(index)}
                      aria-pressed={isActive}
                      className={`${styles.selectorRow} ${isActive ? styles.selectorRowActive : ''}`}
                    >
                      {isActive ? (
                        <motion.span
                          layoutId="activeStepLineDetail"
                          className={styles.selectorBar}
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        />
                      ) : null}
                      <span className={styles.selectorInfo}>
                        <span className={styles.selectorPhase}>
                          {step.number} — {step.phase}
                        </span>
                        <span className={styles.selectorTitle}>{step.title}</span>
                      </span>
                      <ChevronRight size={16} className={styles.selectorChevron} aria-hidden="true" />
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* --- Phase detail panel --------------------------------------- */}
          <AnimatePresence mode="wait">
            <motion.article
              key={activeStep.number}
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 15, scale: 0.96 }}
              transition={{
                default: PANEL_SPRING,
                opacity: { duration: 0.4, ease: POWER2_OUT },
              }}
              className={styles.panel}
            >
              <div className={styles.panelHead}>
                <div className={styles.panelMeta}>
                  <span className={styles.panelNumber}>{activeStep.number}</span>
                  <span className="two26-pill-tag">{activeStep.phase}</span>
                  <span className={styles.duration}>{activeStep.duration}</span>
                </div>
                <motion.h3
                  className={styles.panelTitle}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.15, ease: POWER2_OUT }}
                >
                  {activeStep.title}
                </motion.h3>
                <motion.p
                  className={styles.panelSummary}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.22, ease: POWER2_OUT }}
                >
                  {activeStep.summary}
                </motion.p>
              </div>

              {/* Big statement block — deep dive */}
              <div className={styles.statement}>
                <span className="two26-pill-tag">Deep dive</span>
                <h4 className={styles.statementTitle}>{activeStep.deepDiveDetails.heading}</h4>
                <p className={styles.statementText}>{activeStep.deepDiveDetails.body}</p>
              </div>

              {/* Key activities — thin-rule rows */}
              <div>
                <p className={styles.blockLabel}>Key activities</p>
                <ul className={styles.plainList}>
                  {activeStep.keyActivities.map((activity) => (
                    <li key={activity}>
                      <div className={styles.plainRow}>
                        <span className={styles.plainDot} aria-hidden="true" />
                        <p className={styles.plainText}>{activity}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tools — pill tags */}
              <div>
                <p className={styles.blockLabel}>
                  <Wrench size={13} aria-hidden="true" />
                  Tools
                </p>
                <ul className={styles.toolsRow}>
                  {activeStep.deepDiveDetails.toolsUsed.map((tool) => (
                    <li key={tool} className={styles.toolChip}>
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Deliverables — rounded cards */}
              <div>
                <p className={styles.blockLabel}>
                  <FileText size={13} aria-hidden="true" />
                  Guaranteed documents
                </p>
                <ul className={styles.deliverGridMini}>
                  {activeStep.deliverables.map((item) => (
                    <li key={item} className={styles.deliverItem}>
                      <CheckCircle2 size={15} className={styles.deliverCheck} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Prev / next — orange circular controls */}
              <nav className={styles.prevNext} aria-label="Phase navigation">
                <button
                  type="button"
                  className={styles.prevNextSide}
                  onClick={() => go(-1)}
                  disabled={isFirst}
                >
                  <span className={`${styles.roundBtn} ${styles.roundBtnDark}`} aria-hidden="true">
                    <ArrowLeft size={16} />
                  </span>
                  Previous
                </button>

                <span className={styles.prevNextCount}>
                  {activeStep.number} / {String(total).padStart(2, '0')}
                </span>

                <button type="button" className={styles.prevNextSide} onClick={() => go(1)} disabled={isLast}>
                  Next
                  <span className={styles.roundBtn} aria-hidden="true">
                    <ArrowRight size={16} />
                  </span>
                </button>
              </nav>
            </motion.article>
          </AnimatePresence>
        </div>
      </div>
      </section>
      </div>
    </MotionConfig>
  );
}
