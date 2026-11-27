import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Download, Github, Linkedin, Menu, X } from 'lucide-react';
import { navItems, profileData } from '../../data/profile';
import { ThemeToggle } from '../ui/ThemeToggle';

interface TopNavbarProps {
  activeSection: string;
}

export function TopNavbar({ activeSection }: TopNavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const currentNav =
    navItems.find((item) => item.href === activeSection) ?? navItems[0];

  return (
    <div className="sticky top-0 z-50 w-full">
      {/* Signature iQOO 4px yellow top bar */}
      <div
        aria-hidden="true"
        className="w-full shrink-0"
        style={{ height: '4px', backgroundColor: '#F0B31C' }}
      />

      <header
        className={`w-full border-b transition-all duration-200 backdrop-blur-md ${
          scrolled
            ? 'border-black/10 bg-white/94 shadow-xs dark:border-white/10 dark:bg-[#10100C]/94'
            : 'border-black/8 bg-white/90 dark:border-white/10 dark:bg-[#10100C]/88'
        }`}
      >
        <nav
          aria-label="Primary Navigation"
          className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-2 px-4 sm:px-6 lg:px-8"
        >
          {/* Left Brand Mark & Live Dot */}
          <div className="flex shrink-0 items-center">
            <a
              href="#home"
              className="group flex shrink-0 items-center gap-2.5 text-sm text-black dark:text-[#FAFAF7]"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-black font-display text-sm tracking-[0.06em] text-[#F0B31C] transition-transform duration-200 group-hover:scale-105 dark:bg-[#F0B31C] dark:text-black">
                SJ
              </span>
              <span className="font-display text-xl tracking-[0.04em] uppercase">
                JITHAMANYU
              </span>
            </a>

            <div className="ml-3.5 hidden items-center gap-2 border-l border-black/10 pl-3.5 dark:border-white/15 2xl:flex">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                {!prefersReducedMotion && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F0B31C] opacity-70" />
                )}
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#F0B31C]" />
              </span>
              <span className="font-label text-[10px] font-bold tracking-[0.16em] text-black uppercase dark:text-[#FAFAF7]">
                CSE &apos;28 &middot; PVPSIT
              </span>
            </div>
          </div>

          {/* Desktop Links */}
          <ul className="hidden items-center gap-0.5 xl:flex">
            {navItems.map((item) => {
              const isActive = activeSection === item.href;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    aria-current={isActive ? 'location' : undefined}
                    className={`relative inline-flex items-center rounded-lg px-2 py-1.5 font-label text-[10.5px] font-semibold tracking-[0.09em] whitespace-nowrap uppercase transition-colors ${
                      isActive
                        ? 'text-black dark:text-[#F0B31C]'
                        : 'text-black/60 hover:text-black dark:text-[#FAFAF7]/65 dark:hover:text-[#FAFAF7]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="topNavActivePill"
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 380, damping: 30 }
                        }
                        className="absolute inset-0 z-0 rounded-lg border border-[#F0B31C] bg-[#FEF6DD] dark:border-[#F0B31C]/50 dark:bg-[#F0B31C]/15"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right Controls */}
          <div className="flex shrink-0 items-center gap-2">
            <ThemeToggle compact />

            <motion.a
              href={profileData.resumeUrl}
              download="Siripurapu_Jithamanyu_Resume.pdf"
              whileHover={prefersReducedMotion ? undefined : { y: -1 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-black px-3 font-label text-[11px] font-bold tracking-[0.14em] text-[#F0B31C] uppercase transition-colors hover:bg-[#1A1A1A] dark:bg-[#F0B31C] dark:text-black dark:hover:bg-[#E0A510]"
            >
              <Download className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Resume</span>
            </motion.a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-top-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-black/12 bg-white text-black/75 transition-colors hover:border-black/30 hover:text-black dark:border-white/15 dark:bg-[#161611] dark:text-[#FAFAF7] dark:hover:border-[#F0B31C]/60 xl:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Secondary Sub-bar echoing iQOO Guide strip */}
        <div className="border-t border-black/[0.06] bg-black/[0.02] dark:border-white/[0.06] dark:bg-white/[0.02]">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 font-label text-[10px] font-bold tracking-[0.22em] text-black/55 uppercase sm:px-6 lg:px-8 dark:text-[#FAFAF7]/55">
            <span>PORTFOLIO PLAYBOOK &middot; SOFTWARE &amp; ML</span>
            <span className="text-[#C8920A] dark:text-[#F0B31C]">
              {currentNav.label}
            </span>
          </div>
        </div>

        {/* Responsive Tablet & Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-top-drawer"
              initial={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-black/10 bg-[#FAFAF7]/98 px-4 py-4 backdrop-blur-xl dark:border-white/10 dark:bg-[#0B0B09]/98 xl:hidden"
            >
              <ul className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
                {navItems.map((item) => {
                  const isActive = activeSection === item.href;
                  return (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={`block rounded-lg border px-3 py-2 font-label text-xs font-bold tracking-[0.12em] uppercase transition-colors ${
                          isActive
                            ? 'border-[#F0B31C] bg-[#FEF6DD] text-black dark:border-[#F0B31C]/50 dark:bg-[#F0B31C]/15 dark:text-[#F0B31C]'
                            : 'border-transparent text-black/65 hover:bg-black/5 hover:text-black dark:text-[#FAFAF7]/70 dark:hover:bg-white/5 dark:hover:text-[#FAFAF7]'
                        }`}
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-4 grid grid-cols-2 gap-2 border-t border-black/10 pt-4 dark:border-white/10">
                <a
                  href={profileData.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center justify-center gap-2 rounded-lg border border-black/12 bg-white font-label text-xs font-bold tracking-wider text-black/80 uppercase transition-colors hover:border-[#F0B31C] dark:border-white/15 dark:bg-[#161611] dark:text-[#FAFAF7]"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>
                <a
                  href={profileData.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center justify-center gap-2 rounded-lg border border-black/12 bg-white font-label text-xs font-bold tracking-wider text-black/80 uppercase transition-colors hover:border-[#F0B31C] dark:border-white/15 dark:bg-[#161611] dark:text-[#FAFAF7]"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </div>
  );
}
