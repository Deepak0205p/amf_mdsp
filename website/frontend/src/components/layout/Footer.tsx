'use client';

import React from 'react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-[#08090b] specular-border-t py-16 text-[#fafafa]">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-[#24262d]">
          {/* Brand Info (5 cols) */}
          <div className="md:col-span-5">
            <Link href="/" className="text-xl font-bold tracking-[0.2em] uppercase text-[#fafafa] block mb-4">
              AMBER FLOW
            </Link>
            <p className="body-sm text-[#a1a1aa] max-w-sm mb-6">
              Creative technology studio engineering high-frequency scrollytelling web apps,
              autonomous AI agent workflows, and brand identity systems.
            </p>
          </div>

          {/* Navigation Links (3 cols) */}
          <div className="md:col-span-3">
            <span className="metadata-sublabel text-[#a1a1aa] block mb-4">NAVIGATION</span>
            <ul className="space-y-2.5">
              {['HOME', 'SERVICES', 'ABOUT', 'PROCESS'].map((link) => (
                <li key={link}>
                  <Link
                    href={link === 'HOME' ? '/' : `/${link.toLowerCase()}`}
                    className="text-[11px] font-mono uppercase tracking-[0.15em] text-[#a1a1aa] hover:text-[#fafafa] transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#24262d] group-hover:bg-white transition-colors"></span>
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Socials (4 cols) */}
          <div className="md:col-span-4">
            <span className="metadata-sublabel text-[#a1a1aa] block mb-4">CONTACT</span>
            <div className="space-y-2 mb-6">
              <a
                href="mailto:deepakspatel.dev@gmail.com"
                className="body-sm text-[#fafafa] font-mono block hover:text-white transition-colors"
              >
                deepakspatel.dev@gmail.com
              </a>
              <a
                href="mailto:pawankumar.61214@gmail.com"
                className="body-sm text-[#fafafa] font-mono block hover:text-white transition-colors"
              >
                pawankumar.61214@gmail.com
              </a>
              <a
                href="mailto:amanyadav7046302@gmail.com"
                className="body-sm text-[#fafafa] font-mono block hover:text-white transition-colors"
              >
                amanyadav7046302@gmail.com
              </a>
            </div>
            <p className="body-sm text-[#a1a1aa] mb-6">
              INDIA
            </p>

          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-[#a1a1aa]">
          <span>© {new Date().getFullYear()} AMBER FLOW STUDIO. ALL RIGHTS RESERVED.</span>

        </div>
      </div>
    </footer>
  );
}
