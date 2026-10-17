'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Menu, X, ArrowUpRight, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { user } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    if (typeof document !== 'undefined') {
      document.title = 'Amber Flow';
    }
  }, [pathname]);

  const navLinks = [
    { name: 'HOME', href: '/' },
    { name: 'SERVICES', href: '/services' },
    { name: 'ABOUT', href: '/about' },
    { name: 'PROCESS', href: '/process' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 h-16 transition-all duration-300 ${
        scrolled
          ? 'bg-[#08090b]/85 backdrop-blur-md specular-border-b'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-[1400px] mx-auto h-full px-5 sm:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <div className="flex items-center gap-4">
          <Link href="/" className="flex items-center gap-2 group focus:outline-none">
            <span className="text-sm font-bold tracking-[0.2em] uppercase text-[#fafafa] group-hover:text-[#a1a1aa] transition-colors">
              AMBER FLOW
            </span>
          </Link>
        </div>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive =
              pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));

            return (
              <Link
                key={link.name}
                href={link.href}
                className={`text-[11px] font-mono uppercase tracking-[0.15em] transition-colors ${
                  isActive ? 'text-[#fafafa] font-bold' : 'text-[#a1a1aa] hover:text-[#fafafa]'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Action CTA */}
        <div className="hidden lg:flex items-center gap-4">
          {user ? (
            <Link
              href="/dashboard"
              className="flex items-center gap-2 py-1.5 px-3 rounded-md bg-[#141519] border border-[#24262d] hover:border-white/40 text-[11px] font-mono uppercase tracking-[0.15em] text-[#fafafa] transition-all"
            >
              <User className="w-3.5 h-3.5 text-emerald-400" />
              <span>{user.name.split(' ')[0]}</span>
            </Link>
          ) : (
            <Link
              href="/login"
              className="text-[11px] font-mono uppercase tracking-[0.15em] text-[#a1a1aa] hover:text-[#fafafa] transition-colors px-2 py-1"
            >
              SIGN IN
            </Link>
          )}

          <Button href="/start-project" variant="primary" size="sm">
            START A PROJECT →
          </Button>
        </div>

        {/* Mobile Menu Toggle Button */}
        <div className="flex lg:hidden items-center">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-[#fafafa] focus:outline-none"
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Full-Screen Mobile Navigation Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="fixed inset-0 top-16 z-[999] lg:hidden bg-[#09090b] flex flex-col justify-between p-6 sm:p-10 border-t border-[#27272a]"
          >
            <div className="space-y-4 pt-4">
              {navLinks.map((link, idx) => {
                const isActive = pathname === link.href;
                return (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05, duration: 0.25 }}
                    className="border-b border-[#27272a] pb-4"
                  >
                    <Link
                      href={link.href}
                      className={`text-3xl font-bold uppercase tracking-tight flex items-center justify-between ${
                        isActive ? 'text-[#fafafa]' : 'text-[#a1a1aa] hover:text-[#fafafa]'
                      }`}
                    >
                      <span>{link.name}</span>
                      <ArrowUpRight className="w-6 h-6 text-[#a1a1aa]" />
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            <div className="pt-6 border-t border-[#27272a] space-y-3">
              {user ? (
                <Link
                  href="/dashboard"
                  className="w-full py-3 px-4 rounded-lg bg-[#141519] border border-[#24262d] text-white flex items-center justify-between text-sm font-mono uppercase tracking-wider"
                >
                  <span className="flex items-center gap-2">
                    <User className="w-4 h-4 text-emerald-400" />
                    {user.name}
                  </span>
                  <span className="text-xs text-[#a1a1aa]">Dashboard →</span>
                </Link>
              ) : (
                <Link
                  href="/login"
                  className="w-full py-3 px-4 rounded-lg bg-[#141519] border border-[#24262d] text-white flex items-center justify-center text-sm font-mono uppercase tracking-wider"
                >
                  SIGN IN TO PORTAL
                </Link>
              )}

              <Button href="/start-project" variant="primary" size="lg" className="w-full justify-center">
                START A PROJECT →
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
