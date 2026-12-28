'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import styles from '@/components/home/home.module.css';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/process', label: 'Process' },
  { href: '/contact', label: 'Contact' },
];

export function MobileNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const { user } = useAuth();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 15);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close the drawer whenever the route changes
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMenuOpen(false);
  }, [pathname]);

  // Lock body scroll while the mobile drawer is open
  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [menuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        menuOpen
          ? 'bg-[#F8EEE8]/95 backdrop-blur-md border-b border-[#171717]/[0.12]'
          : 'bg-transparent'
      }`}
    >
      <nav
        aria-label="Main mobile"
        className="mx-auto flex w-full items-center justify-between px-4 py-3.5 sm:px-6"
      >
        {/* Left: hamburger toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          className="flex h-10 w-10 items-center justify-center rounded-[6px] border-2 border-[#FF5400] bg-[#F0E3DA] text-[#C83E00] transition-colors active:bg-[#FF5400] active:text-[#F0E3DA]"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        {/* Center: wordmark */}
        <Link
          href="/"
          aria-label="Amber Flow — home"
          className="absolute left-1/2 -translate-x-1/2 rounded-full px-3 py-1 backdrop-blur-md"
        >
          <span className="font-nichrome text-lg uppercase tracking-normal text-[#C83E00] sm:text-xl">
            Amber&nbsp;Flow
          </span>
        </Link>

        {/* Right: compact touch-friendly CTA */}
        <div>
          {user ? (
            <Link href="/dashboard" className={styles.navPill}>
              Dashboard
            </Link>
          ) : (
            <Link
              href="/contact"
              className="inline-flex items-center gap-1 rounded-full bg-[#171717] px-3.5 py-2 text-xs font-semibold text-white transition-colors duration-180 hover:bg-[#C83E00] active:scale-[0.98]"
            >
              <span>Talk</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>
      </nav>

      {/* Mobile slide-down drawer */}
      <div
        className={`overflow-hidden border-t border-[#171717]/[0.12] bg-[#F8EEE8] transition-[max-height,opacity] duration-300 ease-out ${
          menuOpen ? 'max-h-[85vh] opacity-100' : 'max-h-0 opacity-0'
        }`}
        aria-hidden={!menuOpen}
      >
        <div className="flex flex-col gap-2 px-5 py-6">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              tabIndex={menuOpen ? 0 : -1}
              onClick={() => setMenuOpen(false)}
              className={`font-nichrome text-3xl uppercase leading-tight tracking-normal py-1.5 transition-colors active:text-[#FF5400] ${
                pathname === link.href ? 'text-[#C83E00]' : 'text-[#333333]'
              }`}
            >
              {link.label}
            </Link>
          ))}
          {user && (
            <Link
              href="/dashboard"
              tabIndex={menuOpen ? 0 : -1}
              onClick={() => setMenuOpen(false)}
              className={`font-nichrome text-3xl uppercase leading-tight tracking-normal py-1.5 transition-colors active:text-[#FF5400] ${
                pathname === '/dashboard' ? 'text-[#C83E00]' : 'text-[#333333]'
              }`}
            >
              Dashboard
            </Link>
          )}
          <div className="mt-4">
            <Link
              href="/start-project"
              onClick={() => setMenuOpen(false)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#171717] px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-180 hover:bg-[#C83E00] active:scale-[0.98]"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
