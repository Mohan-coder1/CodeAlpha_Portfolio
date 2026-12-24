import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref';

export default function CustomCursor() {
  const reducedMotion = useReducedMotionPref();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hoverInteractive, setHoverInteractive] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const ringX = useSpring(cursorX, { stiffness: 320, damping: 28, mass: 0.45 });
  const ringY = useSpring(cursorY, { stiffness: 320, damping: 28, mass: 0.45 });

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined' || !window.matchMedia) {
      setEnabled(false);
      return;
    }

    const mq = window.matchMedia('(pointer: fine)');
    const updatePointerType = () => setEnabled(mq.matches);
    updatePointerType();
    mq.addEventListener('change', updatePointerType);
    return () => mq.removeEventListener('change', updatePointerType);
  }, [reducedMotion]);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest('a, button, input, textarea, [role="button"], canvas');
      setHoverInteractive(Boolean(interactive));
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [enabled, cursorX, cursorY]);

  if (!enabled || !visible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[90]" aria-hidden="true">
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          scale: hoverInteractive ? 1.55 : 1,
          borderColor: hoverInteractive ? 'rgba(34, 211, 238, 0.85)' : 'rgba(129, 140, 248, 0.5)',
        }}
        transition={{ duration: 0.16 }}
        className="fixed left-0 top-0 -ml-4 -mt-4 h-8 w-8 rounded-full border bg-cyan-400/5"
      />
      <motion.div
        style={{ x: cursorX, y: cursorY }}
        animate={{ scale: hoverInteractive ? 0.65 : 1 }}
        className="fixed left-0 top-0 -ml-1 -mt-1 h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_10px_#22d3ee]"
      />
    </div>
  );
}
