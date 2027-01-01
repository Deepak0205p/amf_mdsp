'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Adds subtle scroll-velocity skew to display headings (`section h2`)
 * so typography feels physically responsive during fast scrolling.
 */
export function ScrollVelocityEffects() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const headings = Array.from(document.querySelectorAll<HTMLElement>('main section h2'));
    if (!headings.length) return;

    const proxy = { skew: 0 };
    const setter = gsap.quickSetter(headings, 'skewY', 'deg');
    const clamp = gsap.utils.clamp(-2.8, 2.8);

    const trigger = ScrollTrigger.create({
      onUpdate: (self) => {
        const skew = clamp(self.getVelocity() / -650);
        if (Math.abs(skew) > Math.abs(proxy.skew)) {
          proxy.skew = skew;
          gsap.to(proxy, {
            skew: 0,
            duration: 0.7,
            ease: 'power3.out',
            overwrite: true,
            onUpdate: () => {
              setter(proxy.skew);
            },
          });
        }
      },
    });

    return () => {
      trigger.kill();
      gsap.set(headings, { clearProps: 'skewY' });
    };
  }, []);

  return null;
}
