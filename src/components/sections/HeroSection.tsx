import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, Cpu, Eye, Mail, Sparkles } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref';
import Hero3DFallback from '../three/Hero3DFallback';

const HeroCanvas = lazy(() => import('../three/HeroCanvas'));

export default function HeroSection() {
  const reducedMotion = useReducedMotionPref();
  const [roleIndex, setRoleIndex] = useState(0);
  const [forceFallback, setForceFallback] = useState(false);
  const [webglActive, setWebglActive] = useState(true);
  const [pulseCount, setPulseCount] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.animatedRoles.length);
    }, 3400);
    return () => window.clearInterval(interval);
  }, [reducedMotion]);

  const handleCoreInteract = useCallback(() => {
    setPulseCount((c) => c + 1);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      aria-label="Home Hero Section"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16 sm:pt-28"
    >
      {/* Subtle Architectural Grid & Radial Ambient Glow */}
      <div className="bg-grid-architect pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -left-32 top-16 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-12 h-[420px] w-[420px] rounded-full bg-indigo-500/15 blur-[130px]"
        aria-hidden="true"
      />

      {/* Interactive 3D Three.js Layer (Lazy-Loaded with Graceful Fallback) */}
      <div className="absolute inset-0 z-10">
        <Suspense fallback={<Hero3DFallback reason="unsupported" />}>
          <HeroCanvas
            forceFallback={forceFallback}
            onCoreInteract={handleCoreInteract}
            onWebGLStatusChange={setWebglActive}
          />
        </Suspense>
      </div>

      {/* Foreground Hero Content (Pointer-events pass through to 3D canvas except interactive UI) */}
      <div className="pointer-events-none relative z-20 mx-auto w-full max-w-7xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="pointer-events-auto inline-flex flex-wrap items-center gap-2 rounded-full border border-cyan-400/30 bg-[#080E1F]/80 px-4 py-1.5 backdrop-blur-md"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
            <span className="font-mono text-xs text-slate-200">
              {PROFILE.degree} • {PROFILE.studyStatus}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="mt-6 font-display text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            <span className="block font-mono text-sm font-medium uppercase tracking-[0.28em] text-cyan-300/90 sm:text-base">
              Hello, I am
            </span>
            <span className="text-gradient-cyber mt-2 block drop-shadow-[0_4px_24px_rgba(34,211,238,0.2)]">
              {PROFILE.displayName}
            </span>
          </motion.h1>

          {/* Animated Role Banner */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2 }}
            className="mt-4 min-h-[2.25rem]"
          >
            <motion.p
              key={roleIndex}
              initial={reducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="font-mono text-base font-medium text-cyan-200 sm:text-xl"
              aria-live="polite"
            >
              {PROFILE.animatedRoles[roleIndex]}
            </motion.p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.3 }}
            className="mt-5 max-w-xl rounded-2xl border border-slate-800/70 bg-[#050814]/55 p-4 text-base leading-relaxed text-slate-300 backdrop-blur-sm sm:p-5 sm:text-lg"
          >
            {PROFILE.heroIntro}
          </motion.p>

          {/* Primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.4 }}
            className="pointer-events-auto mt-8 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={() => scrollTo('projects')}
              className="group inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-500 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-neonCyan transition hover:scale-[1.02] hover:brightness-110 active:scale-[0.99]"
            >
              <span>Explore My Work</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => scrollTo('contact')}
              className="inline-flex items-center gap-2.5 rounded-xl border border-slate-700/80 bg-[#090F20]/80 px-6 py-3.5 text-sm font-semibold text-slate-100 backdrop-blur-md transition hover:border-cyan-400/60 hover:bg-cyan-500/10 hover:text-cyan-200"
            >
              <Mail className="h-4 w-4 text-cyan-300" aria-hidden="true" />
              <span>Contact Me</span>
            </button>
          </motion.div>
        </div>
      </div>

      {/* Bottom HUD: Scroll Indicator & 3D Mode / Fallback Toggle */}
      <div className="pointer-events-none absolute inset-x-0 bottom-5 z-20 mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 sm:px-6">
        <a
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            scrollTo('about');
          }}
          className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-slate-800 bg-[#070B16]/80 px-3.5 py-1.5 font-mono text-xs text-slate-400 backdrop-blur-md transition hover:border-cyan-400/40 hover:text-cyan-200"
        >
          <ArrowDown className="h-3.5 w-3.5 animate-bounce text-cyan-400" aria-hidden="true" />
          <span>Scroll to explore</span>
        </a>

        <div className="pointer-events-auto flex items-center gap-2">
          {webglActive && (
            <span className="hidden items-center gap-1.5 rounded-full border border-slate-800 bg-[#070B16]/80 px-3 py-1.5 font-mono text-[11px] text-slate-400 backdrop-blur-md sm:inline-flex">
              <Sparkles className="h-3 w-3 text-cyan-300" aria-hidden="true" />
              <span>
                Move cursor or click 3D core{pulseCount > 0 ? ` (${pulseCount})` : ''}
              </span>
            </span>
          )}

          <button
            type="button"
            onClick={() => setForceFallback((prev) => !prev)}
            data-testid="toggle-webgl-fallback"
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-700/80 bg-[#080E1E]/85 px-3 py-1.5 font-mono text-[11px] text-slate-300 backdrop-blur-md transition hover:border-cyan-400/50 hover:text-cyan-200"
            title="Switch between Three.js 3D scene and lightweight geometric fallback"
          >
            {forceFallback ? (
              <>
                <Cpu className="h-3.5 w-3.5 text-indigo-300" aria-hidden="true" />
                <span>Fallback Mode • Enable 3D</span>
              </>
            ) : (
              <>
                <Eye className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
                <span>{webglActive ? '3D WebGL Active' : 'WebGL Fallback'}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
