import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Github, Menu, Sparkles, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../../data/portfolioData';

interface NavbarProps {
  activeSection: string;
}

export default function Navbar({ activeSection }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <div
        className={`mx-auto max-w-7xl rounded-2xl transition-all duration-300 ${
          scrolled
            ? 'glass-card border-slate-700/50 bg-[#070B16]/85 shadow-glass'
            : 'border border-transparent bg-[#04060D]/40 backdrop-blur-md'
        }`}
      >
        {/* Top scroll progress hairline */}
        <div className="h-[2px] w-full overflow-hidden rounded-t-2xl bg-slate-800/40">
          <div
            className="h-full bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-400 transition-[width] duration-150"
            style={{ width: `${scrollProgress * 100}%` }}
          />
        </div>

        <nav
          aria-label="Primary Navigation"
          className="flex items-center justify-between px-4 py-3 sm:px-6"
        >
          {/* Brand */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className="group flex items-center gap-2.5 rounded-lg focus-visible:outline-cyan-400"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-400/35 bg-cyan-500/10 text-cyan-300 shadow-[0_0_16px_rgba(34,211,238,0.18)] transition group-hover:border-cyan-300/60 group-hover:bg-cyan-500/20">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="leading-tight">
              <span className="block font-display text-sm font-bold tracking-wider text-white sm:text-base">
                {PROFILE.displayName}
              </span>
              <span className="block font-mono text-[10px] tracking-widest text-cyan-300/80">
                3D PORTFOLIO
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={`relative rounded-xl px-3 py-2 text-xs font-medium tracking-wide transition-colors xl:text-sm ${
                      isActive ? 'text-cyan-200' : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 -z-10 rounded-xl border border-cyan-400/30 bg-cyan-500/12"
                      />
                    )}
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <a
              href={PROFILE.githubProfile}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Mohan A. GitHub profile"
              className="hidden items-center gap-2 rounded-xl border border-slate-700/70 bg-slate-900/60 px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:border-cyan-400/50 hover:text-cyan-200 sm:inline-flex"
            >
              <Github className="h-4 w-4 text-cyan-300" aria-hidden="true" />
              <span>GitHub</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-menu"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700/70 bg-slate-900/70 text-slate-200 transition hover:border-cyan-400/50 hover:text-cyan-200 lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile Dropdown Navigation */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-nav-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.24, ease: 'easeOut' }}
              className="overflow-hidden border-t border-slate-800/80 lg:hidden"
            >
              <ul className="grid grid-cols-2 gap-2 p-4 sm:grid-cols-4">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavClick(item.id);
                        }}
                        className={`block rounded-xl border px-3 py-2.5 text-center text-sm font-medium transition ${
                          isActive
                            ? 'border-cyan-400/45 bg-cyan-500/15 text-cyan-200'
                            : 'border-slate-800 bg-slate-900/50 text-slate-300 hover:border-slate-700 hover:text-white'
                        }`}
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
