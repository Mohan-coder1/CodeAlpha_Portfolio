import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref';

export default function Preloader() {
  const reducedMotion = useReducedMotionPref();
  const [visible, setVisible] = useState(() => !reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setVisible(false);
      return;
    }
    const timer = window.setTimeout(() => setVisible(false), 900);
    return () => window.clearTimeout(timer);
  }, [reducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: 'easeOut' } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#04060D]"
          aria-label="Loading portfolio"
          role="status"
        >
          <div className="relative flex h-24 w-24 items-center justify-center">
            <motion.span
              animate={{ rotate: 360 }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 rounded-full border-2 border-cyan-400/20 border-t-cyan-400"
            />
            <motion.span
              animate={{ rotate: -360 }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-3 rounded-full border border-indigo-400/25 border-b-indigo-400"
            />
            <span className="font-display text-lg font-bold tracking-widest text-cyan-300">MA</span>
          </div>

          <p className="mt-5 font-mono text-xs uppercase tracking-[0.28em] text-slate-400">
            Initializing 3D Environment
          </p>

          <button
            type="button"
            onClick={() => setVisible(false)}
            className="mt-4 text-xs text-slate-500 underline-offset-4 transition hover:text-cyan-300 hover:underline"
          >
            Skip intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
