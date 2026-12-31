'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { STUDIO_EMAIL } from '@/data/agency';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/work', label: 'Work' },
  { href: '/contact', label: 'Contact' },
];

const SPRING_EASE = [0.22, 1, 0.36, 1] as const;

export function MobileNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const { user } = useAuth();
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        scrolled || menuOpen
          ? 'bg-[#F8EEE8]/95 backdrop-blur-md border-b border-[#171717]/[0.10]'
          : 'bg-[#F8EEE8]/80 backdrop-blur-sm border-b border-transparent'
      }`}
      style={{ paddingTop: 'env(safe-area-inset-top, 0px)' }}
    >
      {/* Slim sticky mobile bar: logo + hamburger only, >= 48px touch targets */}
      <nav
        aria-label="Main mobile"
        className="mx-auto flex h-14 w-full items-center justify-between px-4"
      >
        <Link
          href="/"
          aria-label="Amber Flow — home"
          className="inline-flex min-h-[48px] items-center pr-3 active:scale-[0.97] transition-transform duration-150 ease-out"
        >
          <span className="font-nichrome text-[1.25rem] font-bold uppercase tracking-[-0.01em] text-[#C83E00] leading-none">
            Amber Flow
          </span>
        </Link>

        <button
          type="button"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-overlay"
          className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#171717]/[0.14] bg-[#FFFFFF] text-[#171717] shadow-[0_2px_8px_-2px_rgba(23,23,23,0.08)] active:scale-[0.97] active:brightness-95 transition-all duration-150 ease-out"
        >
          {menuOpen ? (
            <X className="h-5 w-5 stroke-[2.2]" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5 stroke-[2.2]" aria-hidden="true" />
          )}
        </button>
      </nav>

      {/* Full-screen 100dvh safe-area-aware nav overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: prefersReduced ? 0 : -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: prefersReduced ? 0 : -12 }}
            transition={{ duration: prefersReduced ? 0.15 : 0.28, ease: SPRING_EASE }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#F8EEE8] overflow-y-auto"
            style={{
              height: '100dvh',
              paddingTop: 'calc(env(safe-area-inset-top, 0px) + 4.5rem)',
              paddingBottom: 'calc(env(safe-area-inset-bottom, 0px) + 1.25rem)',
              paddingLeft: 'max(1rem, env(safe-area-inset-left, 0px))',
              paddingRight: 'max(1rem, env(safe-area-inset-right, 0px))',
            }}
          >
            {/* Overlay inner top bar mirror so close button stays reachable */}
            <div
              className="fixed top-0 left-0 right-0 flex h-14 items-center justify-between border-b border-[#171717]/[0.10] bg-[#F8EEE8] px-4"
              style={{ paddingTop: 'env(safe-area-inset-top, 0px)', height: 'calc(3.5rem + env(safe-area-inset-top, 0px))' }}
            >
              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                className="inline-flex min-h-[48px] items-center pr-3"
              >
                <span className="font-nichrome text-[1.25rem] font-bold uppercase tracking-[-0.01em] text-[#C83E00] leading-none">
                  Amber Flow
                </span>
              </Link>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#171717]/[0.14] bg-[#FFFFFF] text-[#171717] active:scale-[0.97] active:brightness-95 transition-all duration-150 ease-out"
              >
                <X className="h-5 w-5 stroke-[2.2]" aria-hidden="true" />
              </button>
            </div>

            {/* Primary navigation links: clean single labels, large tappable rows, staggered entrance */}
            <div className="flex flex-col gap-1 pt-2">
              {NAV_LINKS.map((link, idx) => {
                const current = pathname?.replace(/\/+$/, '') || '/';
                const target = link.href.replace(/\/+$/, '') || '/';
                const active =
                  target === '/'
                    ? current === '/'
                    : current === target || current.startsWith(`${target}/`);

                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, y: prefersReduced ? 0 : 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: prefersReduced ? 0 : idx * 0.055,
                      duration: prefersReduced ? 0.15 : 0.34,
                      ease: SPRING_EASE,
                    }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      aria-current={active ? 'page' : undefined}
                      className={`flex min-h-[58px] items-center justify-between border-b border-[#171717]/[0.08] py-2 active:scale-[0.98] transition-transform duration-150 ease-out ${
                        active ? 'text-[#C83E00]' : 'text-[#171717]'
                      }`}
                    >
                      <span className="font-nichrome text-[2.25rem] font-bold uppercase leading-[1.05] tracking-[-0.02em]">
                        {link.label}
                      </span>
                      <ArrowUpRight
                        className={`h-5 w-5 shrink-0 ${active ? 'text-[#C83E00]' : 'text-[#5C524B]/60'}`}
                        aria-hidden="true"
                      />
                    </Link>
                  </motion.div>
                );
              })}

              {/* Secondary portals row */}
              <motion.div
                initial={{ opacity: 0, y: prefersReduced ? 0 : 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: prefersReduced ? 0 : 0.3,
                  duration: prefersReduced ? 0.15 : 0.32,
                  ease: SPRING_EASE,
                }}
                className="grid grid-cols-2 gap-2.5 pt-5"
              >
                <Link
                  href={user ? '/dashboard' : '/login'}
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-[#171717]/[0.14] bg-[#FFFFFF] px-4 font-montreal text-sm font-semibold text-[#171717] active:scale-[0.97] active:brightness-95 transition-all duration-150 ease-out"
                >
                  {user ? 'Dashboard' : 'Client Portal'}
                </Link>
                <Link
                  href="/portal/login"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-[#171717]/[0.14] bg-[#FFFFFF] px-4 font-montreal text-sm font-semibold text-[#171717] active:scale-[0.97] active:brightness-95 transition-all duration-150 ease-out"
                >
                  Team Portal
                </Link>
              </motion.div>
            </div>

            {/* Bottom pinned CTA + direct email */}
            <motion.div
              initial={{ opacity: 0, y: prefersReduced ? 0 : 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: prefersReduced ? 0 : 0.36,
                duration: prefersReduced ? 0.15 : 0.34,
                ease: SPRING_EASE,
              }}
              className="flex flex-col gap-3 pt-6"
            >
              <a
                href={`mailto:${STUDIO_EMAIL}`}
                className="inline-flex min-h-[48px] items-center justify-center font-montreal text-sm font-medium text-[#5C524B] active:text-[#C83E00]"
              >
                {STUDIO_EMAIL}
              </a>
              <Link
                href="/start-project"
                onClick={() => setMenuOpen(false)}
                className="inline-flex min-h-[54px] w-full items-center justify-between rounded-full bg-[#171717] pl-6 pr-2 font-montreal text-[15px] font-semibold text-[#FFFFFF] shadow-[0_12px_28px_-10px_rgba(23,23,23,0.4)] active:scale-[0.97] active:brightness-95 transition-all duration-150 ease-out"
              >
                <span>Start a Project</span>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FF5400] text-[#171717]">
                  <ArrowUpRight className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
                </span>
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
