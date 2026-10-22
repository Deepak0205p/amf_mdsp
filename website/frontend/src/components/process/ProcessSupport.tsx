'use client';

import React from 'react';
import Link from 'next/link';
import { processData } from '@/data/process';
import { ArrowUpRight } from 'lucide-react';
import { useMaskedLineReveal } from './reveal';
import styles from './process.module.css';

/**
 * Supporting blocks restyled in the reference system:
 * thin-rule rows (timeline), rounded cards + orange-border pills (deliverables)
 * and a pink big-statement block with a black pill CTA (orange circular arrow).
 * All copy/data comes from @/data/process.
 *
 * Motion: every section heading uses the reference masked line reveal —
 * each line starts at y 115% / opacity 0 and lifts to y 0% / opacity 1
 * (duration 0.8, stagger 0.1, ease back.out(1.6)).
 */
export function ProcessSupport() {
  const scopeRef = useMaskedLineReveal<HTMLDivElement>();

  return (
    /* `contents` keeps the three sections direct children of <main>. */
    <div ref={scopeRef} className="contents">
      {/* --- Timeline: thin-rule rows ------------------------------------ */}
      <section className={styles.sectionShell} aria-labelledby="timeline-glance-heading">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 py-16 sm:py-24">
          <div className={styles.sectionHead}>
            <span className="two26-pill-tag">At a glance</span>
            <div className={styles.sectionHeadRow}>
              <h2 id="timeline-glance-heading" className={styles.sectionTitle} data-reveal-group>
                <span className={styles.revealMaskInline}>
                  <span className={styles.revealLine} data-reveal-line>
                    The whole
                  </span>
                </span>{' '}
                <span className={styles.revealMaskInline}>
                  <span className={`${styles.revealLine} ${styles.sectionTitleAccent}`} data-reveal-line>
                    timeline
                  </span>
                </span>
              </h2>
              <p className={styles.sectionLead}>
                Number, phase, scope and duration for every step, in the order you see on the path above.
              </p>
            </div>
          </div>

          <ol className={styles.ruleList}>
            {processData.map((step) => (
              <li key={step.number} className={styles.ruleRow}>
                <span className={styles.ruleNum}>{step.number}</span>
                <div className={styles.ruleBody}>
                  <span className={styles.rulePhase}>{step.phase}</span>
                  <h3 className={styles.ruleTitle}>{step.title}</h3>
                  <p className={styles.ruleSummary}>{step.summary}</p>
                </div>
                <span className={`${styles.duration} ${styles.ruleMeta}`}>{step.duration}</span>
              </li>
            ))}
          </ol>

          <div className={styles.ctaRow}>
            <p className={styles.sectionLead}>
              Every phase opens up further — deep-dive notes, tools, activities and deliverables.
            </p>
            <Link href="/process/detail" className={styles.ctaPill}>
              <span>Open the breakdown</span>
              <span className={styles.ctaCircle} aria-hidden="true">
                <ArrowUpRight size={16} />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* --- Deliverables: rounded cards + pill chips --------------------- */}
      <section className={styles.sectionShell} aria-labelledby="deliverables-heading">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 py-16 sm:py-24">
          <div className={styles.sectionHead}>
            <span className="two26-pill-tag">Deliverables</span>
            <div className={styles.sectionHeadRow}>
              <h2 id="deliverables-heading" className={styles.sectionTitle} data-reveal-group>
                <span className={styles.revealMaskInline}>
                  <span className={styles.revealLine} data-reveal-line>
                    What you
                  </span>
                </span>{' '}
                <span className={styles.revealMaskInline}>
                  <span className={`${styles.revealLine} ${styles.sectionTitleAccent}`} data-reveal-line>
                    get
                  </span>
                </span>
              </h2>
              <p className={styles.sectionLead}>
                The full list of deliverables for each of the five phases.
              </p>
            </div>
          </div>

          <div className={styles.deliverGrid}>
            {processData.map((step) => (
              <article className={styles.deliverCard} key={step.number}>
                <div className={styles.deliverCardHead}>
                  <span className={styles.ruleNum}>{step.number}</span>
                  <span className={styles.deliverCardPhase}>{step.phase}</span>
                  <span className={styles.duration}>{step.duration}</span>
                </div>
                <ul className={styles.pillList}>
                  {step.deliverables.map((item) => (
                    <li className={styles.pillChip} key={item}>
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* --- Big statement block + CTA ------------------------------------ */}
      <section className={styles.sectionShell} aria-labelledby="blueprint-heading">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 py-16 sm:py-24">
          <div className={styles.statement}>
            <span className="two26-pill-tag">Full breakdown</span>
            <h2 id="blueprint-heading" className={styles.statementTitle} data-reveal-group>
              <span className={styles.revealMaskInline}>
                <span className={styles.revealLine} data-reveal-line>
                  Interactive Process Blueprint
                </span>
              </span>
            </h2>
            <p className={styles.statementText}>
              Open any phase to read the deep-dive notes, the tools behind it, the key activities and the
              guaranteed documents.
            </p>
            <Link href="/process/detail" className={styles.ctaPill}>
              <span>Explore every phase</span>
              <span className={styles.ctaCircle} aria-hidden="true">
                <ArrowUpRight size={16} />
              </span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
