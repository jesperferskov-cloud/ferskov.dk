import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { EDITORIAL_EASE } from './MotionPrimitives';

interface NavbarProps {
  activeSection: string;
}

export function Navbar({ activeSection }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[#141618] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#F8F7F4]"
      >
        {PROFILE.nav.skipToContent}
      </a>

      <header
        className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
          scrolled
            ? 'border-b border-[#E3E1DA] bg-[#F8F7F4]/92 backdrop-blur-md'
            : 'border-b border-transparent bg-[#F8F7F4]/80 backdrop-blur-sm'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1120px] items-center justify-between gap-8 px-6 lg:px-8">
          {/* Zone 1: Minimal JF monogram + single-line wordmark */}
          <a
            href="#top"
            className="group inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-md py-1 text-[#141618] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141618]"
          >
            <span
              aria-hidden="true"
              className="inline-flex h-7 w-7 items-center justify-center rounded-[5px] border border-[#141618]/80 font-[var(--font-display)] text-[11px] font-semibold tracking-tight transition-colors duration-150 group-hover:bg-[#141618] group-hover:text-[#F8F7F4]"
            >
              {PROFILE.monogram}
            </span>
            <span className="font-[var(--font-display)] text-[15px] font-semibold tracking-tight">
              {PROFILE.name}
            </span>
          </a>

          {/* Zone 2: Concise single-line anchor links */}
          <nav
            aria-label="Hovednavigation"
            className="hidden items-center gap-7 md:flex"
          >
            {PROFILE.nav.links.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative shrink-0 whitespace-nowrap py-1 text-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141618] ${
                    isActive
                      ? 'font-medium text-[#141618]'
                      : 'text-[#55595F] hover:text-[#141618]'
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-[#141618] transition-transform duration-200 ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single primary CTA + mobile menu toggle */}
          <div className="flex shrink-0 items-center gap-2.5">
            <a
              href="#kontakt"
              className="hidden h-10 shrink-0 items-center justify-center whitespace-nowrap rounded-md bg-[#141618] px-4 text-sm font-medium text-[#F8F7F4] transition-colors duration-150 hover:bg-[#2B2F34] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141618] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F7F4] sm:inline-flex"
            >
              {PROFILE.nav.ctaLabel}
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={
                mobileOpen ? PROFILE.nav.menuClose : PROFILE.nav.menuOpen
              }
              className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-md border border-[#E3E1DA] text-[#141618] transition-colors hover:bg-[#F2F0EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141618] md:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile dropdown */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
              className="border-t border-[#E3E1DA] bg-[#F8F7F4] px-6 py-4 md:hidden"
            >
              <nav aria-label="Mobilnavigation" className="flex flex-col gap-1">
                {PROFILE.nav.links.map((link) => (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex h-11 items-center text-[15px] font-medium text-[#141618] transition-colors hover:text-[#55595F]"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href="#kontakt"
                  onClick={() => setMobileOpen(false)}
                  className="mt-3 flex h-11 w-full items-center justify-center rounded-md bg-[#141618] text-sm font-medium text-[#F8F7F4]"
                >
                  {PROFILE.nav.ctaLabel}
                </a>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
