'use client';

import React, { useRef, useEffect } from 'react';
import { useInView, motion, useMotionValue, useTransform, animate } from 'framer-motion';

function AnimatedCounter({ target, decimals = 0, prefix = '', suffix = '' }: { target: number; decimals?: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const motionVal = useMotionValue(0);
  const display = useTransform(motionVal, (v) => {
    const num = decimals > 0 ? v.toFixed(decimals) : Math.floor(v).toString();
    return `${prefix}${num}${suffix}`;
  });

  useEffect(() => {
    if (inView) {
      animate(motionVal, target, { duration: 2, ease: [0.25, 0.46, 0.45, 0.94] });
    }
  }, [inView, motionVal, target]);

  return <motion.span ref={ref}>{display}</motion.span>;
}

const metrics = [
  {
    target: 150,
    prefix: '+',
    suffix: '%',
    decimals: 0,
    label: 'CONVERSION LIFT',
    subtext: 'AVERAGE POST-LAUNCH LIFT ACROSS CLIENTS',
    sparkline: 'M0,25 Q30,22 60,18 T120,8 T180,3',
  },
  {
    target: 99.8,
    prefix: '',
    suffix: '',
    decimals: 1,
    label: 'PERFORMANCE SCORE',
    subtext: 'LIGHTHOUSE MOBILE & DESKTOP AVERAGE',
    sparkline: 'M0,28 L40,24 L80,12 L120,6 L180,2',
  },
  {
    target: 48,
    prefix: '',
    suffix: '+',
    decimals: 0,
    label: 'PROJECTS DELIVERED',
    subtext: 'SHIPPED ON TIME & FIXED BUDGET',
    sparkline: 'M0,28 L30,22 L60,20 L100,12 L180,4',
  },
  {
    target: 12,
    prefix: '',
    suffix: 'ms',
    decimals: 0,
    label: 'MEDIAN LATENCY',
    subtext: 'GLOBAL CDN EDGE RESPONSE TIME',
    sparkline: 'M0,4 L40,8 L90,14 L140,22 L180,26',
  },
];

export function StatsSection() {
  return (
    <section className="py-24 md:py-32 bg-[#08090b] border-t border-[#24262d]">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="mb-16">
          
          <h2 className="heading-1 font-medium tracking-tight uppercase text-[#fafafa]">
            MEASURABLE PERFORMANCE
          </h2>
        </div>

        {/* Stats 4-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {metrics.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="spotlight-card specular-border-t p-8 bg-[#141519] border border-[#24262d] flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="metric-value font-medium text-[#fafafa]">
                    <AnimatedCounter
                      target={stat.target}
                      decimals={stat.decimals}
                      prefix={stat.prefix}
                      suffix={stat.suffix}
                    />
                  </span>
                </div>

                <span className="metadata-label text-[#fafafa] font-bold block mb-4">
                  {stat.label}
                </span>

                {/* Hairline Sparkline Visualization */}
                <div className="w-full h-8 mb-4 opacity-40 group-hover:opacity-90 transition-opacity">
                  <svg className="w-full h-full overflow-visible" viewBox="0 0 180 30" preserveAspectRatio="none">
                    <path
                      d={stat.sparkline}
                      fill="none"
                      stroke="rgba(250,250,250,0.8)"
                      strokeWidth="1.5"
                    />
                  </svg>
                </div>
              </div>

              <span className="metadata-sublabel text-[#a1a1aa] pt-4 border-t border-[#24262d] block">
                {stat.subtext}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
