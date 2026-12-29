'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import styles from '@/common/styles/footer.module.css';
import { STUDIO_EMAIL, STUDIO_HOURS_SHORT } from '@/data/agency';

export function MobileFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="group relative overflow-hidden bg-[#F8EEE8] text-[#333333] border-t border-[#171717]/[0.12] pt-10 pb-8 px-5">
      {/* Centered oversized background wordmark with navbar letter-roll hover animation */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 bottom-3 flex items-center justify-center overflow-hidden z-0"
      >
        <span className="flex overflow-hidden font-nichrome font-bold uppercase tracking-[-0.03em] leading-none whitespace-nowrap text-[22vw] text-[#FF5400]/[0.14]">
          {'AMBER\u00A0FLOW'.split('').map((char, idx) => (
            <span key={idx} className="relative inline-block overflow-hidden">
              <span
                style={{ transitionDelay: `${idx * 22}ms` }}
                className="inline-block font-nichrome transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full"
              >
                {char}
              </span>
              <span
                style={{ transitionDelay: `${idx * 22}ms` }}
                className="absolute left-0 top-full inline-block font-nichrome text-[#C83E00]/[0.24] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full"
              >
                {char}
              </span>
            </span>
          ))}
        </span>
      </div>

      <div className="relative z-10 space-y-8">
        {/* Studio Intro */}
        <div className="space-y-3 pb-7 border-b border-[#171717]/[0.12]">
          <h2 className="font-nichrome text-3xl uppercase tracking-tight text-[#333333] leading-[0.98]">
            Websites, apps &amp; software built to last.
          </h2>
          <p className="text-xs text-[#333333]/75 leading-relaxed">
            Jabalpur &amp; Mumbai. Working with founders and teams worldwide.
          </p>
          <div className="pt-2 flex flex-col gap-2.5">
            <Link href="/start-project" className="two26-btn-orange !py-3 !px-5 text-xs w-full justify-center">
              <span>Start a Project</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <div className="grid grid-cols-2 gap-2.5">
              <Link href="/login" className="two26-btn !py-2.5 !px-3 text-xs justify-center">
                <span>Client Portal</span>
              </Link>
              <Link href="/portal/login" className="two26-btn !py-2.5 !px-3 text-xs justify-center">
                <span>Team Portal</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Compact 2-Column Links */}
        <div className="grid grid-cols-2 gap-6 pb-7 border-b border-[#171717]/[0.12]">
          <div className="space-y-2.5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C83E00] font-bold">
              Navigation
            </p>
            <ul className="space-y-2 text-xs font-medium">
              <li>
                <Link href="/" className="active:text-[#C83E00]">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/services" className="active:text-[#C83E00]">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/process" className="active:text-[#C83E00]">
                  4-Step Process
                </Link>
              </li>
              <li>
                <Link href="/about" className="active:text-[#C83E00]">
                  About Studio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="active:text-[#C83E00]">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C83E00] font-bold">
              Portals
            </p>
            <ul className="space-y-2 text-xs font-medium">
              <li>
                <Link href="/login" className="active:text-[#C83E00]">
                  Client Sign In
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="active:text-[#C83E00]">
                  Client Dashboard
                </Link>
              </li>
              <li>
                <Link href="/portal/login" className="active:text-[#C83E00]">
                  Team Portal
                </Link>
              </li>
              <li>
                <Link href="/work" className="active:text-[#C83E00]">
                  Case Studies
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Direct Desk */}
        <div className="space-y-2">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C83E00] font-bold">
            Direct Studio Desk
          </p>
          <p className="text-sm font-semibold text-[#171717]">
            <a href={`mailto:${STUDIO_EMAIL}`} className="active:text-[#C83E00]">
              {STUDIO_EMAIL}
            </a>
          </p>
          <p className="text-xs font-mono text-[#5C524B]">
            {STUDIO_HOURS_SHORT} · SLA &lt; 24h
          </p>
          <div className="pt-1 flex items-center gap-4 text-xs font-mono uppercase tracking-wider text-[#5C524B]">
            <Link href="/privacy" className="active:text-[#C83E00]">
              Privacy
            </Link>
            <Link href="/terms" className="active:text-[#C83E00]">
              Terms
            </Link>
          </div>
        </div>

        {/* Copyright */}
        <p className="pt-2 font-mono text-xs uppercase tracking-widest text-[#333333]/65">
          © {year} Amber Flow Studio
        </p>
      </div>
    </footer>
  );
}
export default MobileFooter;
