'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Zap, ArrowUpRight } from 'lucide-react';

const links = [
  { href: '/', label: 'Home' },
  { href: '/ecosystem', label: 'Ecosystem' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    handler();
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, delay: 2.5, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
          scrolled ? 'py-2.5' : 'py-5'
        }`}
      >
        {/* Floating glass pill on scroll */}
        <div
          className={`mx-auto transition-all duration-500 ${
            scrolled
              ? 'max-w-5xl px-4 sm:px-6'
              : 'max-w-7xl px-4 sm:px-6'
          }`}
        >
          <div
            className={`flex items-center justify-between transition-all duration-500 ${
              scrolled
                ? 'glass-strong border border-white/10 rounded-2xl px-5 py-2.5'
                : 'px-0'
            }`}
            style={
              scrolled
                ? { boxShadow: '0 8px 32px rgba(0,0,0,0.4), 0 0 0 1px rgba(16,185,129,0.06)' }
                : {}
            }
          >
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 group">
              <motion.div
                whileHover={{ scale: 1.05, rotate: 5 }}
                transition={{ type: 'spring', stiffness: 400 }}
                className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#10b981] to-[#06b6d4] flex items-center justify-center"
                style={{ boxShadow: '0 0 16px rgba(16,185,129,0.3)' }}
              >
                <Zap size={16} className="text-white" />
              </motion.div>
              <span
                className="text-[1.05rem] font-bold gradient-text-static"
                style={{ fontFamily: 'var(--font-space-grotesk)' }}
              >
                Awais
              </span>
            </Link>

            {/* Desktop links */}
            <div className="hidden md:flex items-center gap-1">
              {links.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className={`relative px-4 py-2 text-sm font-medium rounded-xl transition-colors duration-200 ${
                    pathname === href
                      ? 'text-[#10b981]'
                      : 'text-[#9ca3af] hover:text-white'
                  }`}
                >
                  {pathname === href && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-xl bg-[#10b981]/10 border border-[#10b981]/20"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{label}</span>
                </Link>
              ))}
            </div>

            {/* CTA */}
            <div className="hidden md:flex items-center gap-3">
              <a
                href="mailto:hello@awais.com"
                className="text-sm text-[#6b7280] hover:text-[#10b981] transition-colors flex items-center gap-1.5"
              >
                <span>hello@awais.com</span>
              </a>
              <Link
                href="/contact"
                className="group inline-flex items-center gap-1.5 px-5 py-2 rounded-xl text-sm font-semibold bg-gradient-to-r from-[#10b981] to-[#06b6d4] text-[#050810] hover:shadow-lg hover:shadow-[#10b981]/25 hover:scale-[1.02] transition-all duration-300"
              >
                Let&apos;s Talk
                <ArrowUpRight size={13} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </div>

            {/* Hamburger */}
            <button
              className="md:hidden p-2 rounded-lg glass-premium border border-white/10 text-[#9ca3af] hover:text-white transition-colors"
              onClick={() => setOpen(!open)}
              aria-label="Toggle navigation menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-[74px] left-4 right-4 z-[99] glass-strong border border-white/10 rounded-2xl px-4 py-5 md:hidden"
            style={{ boxShadow: '0 16px 50px rgba(0,0,0,0.5), 0 0 0 1px rgba(16,185,129,0.06)' }}
          >
            <div className="flex flex-col gap-1.5">
              {links.map(({ href, label }, i) => (
                <motion.div
                  key={href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    href={href}
                    className={`flex items-center px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      pathname === href
                        ? 'text-[#10b981] bg-[#10b981]/10 border border-[#10b981]/20'
                        : 'text-[#9ca3af] hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {label}
                  </Link>
                </motion.div>
              ))}
              <div className="mt-3 pt-3 border-t border-white/8">
                <Link
                  href="/contact"
                  className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold bg-gradient-to-r from-[#10b981] to-[#06b6d4] text-[#050810]"
                >
                  Let&apos;s Talk
                  <ArrowUpRight size={15} />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
