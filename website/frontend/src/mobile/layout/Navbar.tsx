'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import styles from '@/common/styles/home.module.css';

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

        {/* Center: wordmark with diagonal brush-stroke blur */}
        <Link
          href="/"
          aria-label="Amber Flow — home"
          className="absolute left-1/2 -translate-x-1/2 px-2 py-1"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-7 -inset-y-4 z-0 backdrop-blur-md"
            style={{
              backgroundColor: 'rgba(248, 238, 232, 0.28)',
              WebkitMaskImage:
                'url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 260 90%27 preserveAspectRatio=%27none%27%3E%3Cdefs%3E%3Cfilter id=%27f%27 x=%27-20%25%27 y=%27-20%25%27 width=%27140%25%27 height=%27140%25%27%3E%3CfeGaussianBlur stdDeviation=%274.5%27/%3E%3C/filter%3E%3C/defs%3E%3Cg filter=%27url(%23f)%27 stroke=%27%23000%27 stroke-linecap=%27round%27 fill=%27none%27%3E%3Cpath d=%27M24 58 L78 16%27 stroke-width=%2715%27/%3E%3Cpath d=%27M48 64 L112 18%27 stroke-width=%2717%27/%3E%3Cpath d=%27M76 68 L148 20%27 stroke-width=%2718%27/%3E%3Cpath d=%27M106 72 L182 24%27 stroke-width=%2718%27/%3E%3Cpath d=%27M136 74 L214 28%27 stroke-width=%2717%27/%3E%3Cpath d=%27M168 74 L240 34%27 stroke-width=%2715%27/%3E%3C/g%3E%3C/svg%3E")',
              maskImage:
                'url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 260 90%27 preserveAspectRatio=%27none%27%3E%3Cdefs%3E%3Cfilter id=%27f%27 x=%27-20%25%27 y=%27-20%25%27 width=%27140%25%27 height=%27140%25%27%3E%3CfeGaussianBlur stdDeviation=%274.5%27/%3E%3C/filter%3E%3C/defs%3E%3Cg filter=%27url(%23f)%27 stroke=%27%23000%27 stroke-linecap=%27round%27 fill=%27none%27%3E%3Cpath d=%27M24 58 L78 16%27 stroke-width=%2715%27/%3E%3Cpath d=%27M48 64 L112 18%27 stroke-width=%2717%27/%3E%3Cpath d=%27M76 68 L148 20%27 stroke-width=%2718%27/%3E%3Cpath d=%27M106 72 L182 24%27 stroke-width=%2718%27/%3E%3Cpath d=%27M136 74 L214 28%27 stroke-width=%2717%27/%3E%3Cpath d=%27M168 74 L240 34%27 stroke-width=%2715%27/%3E%3C/g%3E%3C/svg%3E")',
              WebkitMaskSize: '100% 100%',
              maskSize: '100% 100%',
              WebkitMaskRepeat: 'no-repeat',
              maskRepeat: 'no-repeat',
            }}
          />
          <span className="relative z-10 font-nichrome text-lg uppercase tracking-normal text-[#C83E00] sm:text-xl">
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
          {NAV_LINKS.map((link) => {
            const current = (pathname?.replace(/\/+$/, '') || '/');
            const target = (link.href.replace(/\/+$/, '') || '/');
            const active = target === '/' ? current === '/' : current === target || current.startsWith(`${target}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => setMenuOpen(false)}
                aria-current={active ? 'page' : undefined}
                className={`font-nichrome text-3xl uppercase leading-tight tracking-normal py-1.5 transition-colors active:text-[#FF5400] ${
                  active ? 'text-[#C83E00]' : 'text-[#333333]'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          {user && (
            <Link
              href="/dashboard"
              tabIndex={menuOpen ? 0 : -1}
              onClick={() => setMenuOpen(false)}
              aria-current={(pathname?.replace(/\/+$/, '') || '/') === '/dashboard' ? 'page' : undefined}
              className={`font-nichrome text-3xl uppercase leading-tight tracking-normal py-1.5 transition-colors active:text-[#FF5400] ${
                (pathname?.replace(/\/+$/, '') || '/') === '/dashboard' ? 'text-[#C83E00]' : 'text-[#333333]'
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
