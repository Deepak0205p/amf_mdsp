'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import styles from './footer.module.css';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#F8EEE8] text-[#333333] border-t border-[#333333]/15 pt-16 pb-12 px-5 sm:px-8">
      <div className="mx-auto max-w-[1600px] space-y-12">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#333333]/12">
          <div className="md:col-span-5 space-y-4">
            <span className="two26-tag">Independent Digital Engineering Studio</span>
            <h2 className="font-nichrome text-4xl sm:text-5xl uppercase tracking-tight text-[#333333] leading-[0.95]">
              Engineered for speed, clarity &amp; measurable commercial conversion.
            </h2>
            <p className="text-sm text-[#333333]/75 max-w-md leading-relaxed">
              Based in Jabalpur &amp; Mumbai, partnering with ambitious founders and product teams across India, the UK, Europe, and North America.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link href="/start-project" className="two26-btn-orange !py-2.5 !px-5 text-xs">
                <span>Start a Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link href="/login" className="two26-btn !py-2.5 !px-5 text-xs">
                <span>Client Portal</span>
              </Link>
              <Link href="/portal/login" className="two26-btn !py-2.5 !px-5 text-xs">
                <span>Staff &amp; Admin Portal</span>
              </Link>
            </div>
          </div>

          <div className="md:col-span-2 space-y-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF5400] font-bold">
              Navigation
            </p>
            <ul className="space-y-2 text-sm font-medium">
              <li>
                <Link href="/services" className="hover:text-[#FF5400] transition-colors">
                  Services &amp; Capabilities
                </Link>
              </li>
              <li>
                <Link href="/process" className="hover:text-[#FF5400] transition-colors">
                  5-Phase Process
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#FF5400] transition-colors">
                  About the Studio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#FF5400] transition-colors">
                  Contact &amp; Inquiry
                </Link>
              </li>
              <li>
                <Link href="/start-project" className="hover:text-[#FF5400] transition-colors">
                  Interactive Brief
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF5400] font-bold">
              Workspaces
            </p>
            <ul className="space-y-2 text-sm font-medium">
              <li>
                <Link href="/login" className="hover:text-[#FF5400] transition-colors">
                  Client Sign In
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-[#FF5400] transition-colors">
                  Client Dashboard
                </Link>
              </li>
              <li>
                <Link href="/portal/login" className="hover:text-[#FF5400] transition-colors">
                  Team Portal Sign In
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-[#FF5400] transition-colors">
                  Admin Control Room
                </Link>
              </li>
              <li>
                <Link href="/work" className="hover:text-[#FF5400] transition-colors">
                  Employee Workbench
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF5400] font-bold">
              Direct Studio Desk
            </p>
            <p className="text-sm font-semibold text-[#333333]">amberflow2026@gmail.com</p>
            <p className="text-xs font-mono text-[#333333]/70">
              Monday–Friday · 10:00 – 17:00 IST
              <br />
              Response SLA: Under 24 Hours
            </p>
            <div className="pt-2 flex items-center gap-4 text-xs font-mono uppercase tracking-wider text-[#333333]/70">
              <Link href="/privacy" className="hover:text-[#FF5400] transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-[#FF5400] transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>

        {/* Monumental Display Wordmark */}
        <div className="pt-2 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className={styles.lineMask}>
            <span className={`${styles.line} font-nichrome text-6xl sm:text-8xl lg:text-9xl uppercase tracking-tight text-[#FF5400] leading-none`}>
              AMBER FLOW STUDIO
            </span>
          </div>
          <p className="font-mono text-xs uppercase tracking-widest text-[#333333]/65">
            © {year} Amber Flow Studio · All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
}
export default Footer;
