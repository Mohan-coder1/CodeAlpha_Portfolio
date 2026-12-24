import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap } from 'lucide-react';
import { EDUCATION } from '../../data/portfolioData';
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref';
import SectionHeader from '../ui/SectionHeader';

gsap.registerPlugin(ScrollTrigger);

export default function EducationSection() {
  const railRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotionPref();

  useEffect(() => {
    const rail = railRef.current;
    if (!rail || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        rail,
        { scaleY: 0, transformOrigin: 'top center' },
        {
          scaleY: 1,
          duration: 0.9,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: rail,
            start: 'top 80%',
            once: true,
          },
        }
      );
    }, railRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section id="education" className="relative z-10 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="04 // Education"
          title="Academic Background"
          subtitle="Current postgraduate studies in Computer Science and Engineering."
        />

        <div className="relative pl-8 sm:pl-12">
          {/* Animated Vertical Timeline Rail */}
          <div
            ref={railRef}
            className="absolute bottom-2 left-3 top-2 w-[2px] rounded-full bg-gradient-to-b from-cyan-400 via-indigo-400 to-violet-500/30 sm:left-5"
            aria-hidden="true"
          />

          <div className="space-y-8">
            {EDUCATION.map((edu) => (
              <motion.article
                key={edu.degree}
                initial={{ opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55 }}
                className="glass-card glass-card-hover relative rounded-2xl p-6 sm:p-8"
              >
                {/* Glowing Timeline Node */}
                <span
                  className="absolute -left-[29px] top-8 flex h-5 w-5 items-center justify-center rounded-full border-2 border-cyan-300 bg-[#04060D] shadow-[0_0_14px_#22d3ee] sm:-left-[37px]"
                  aria-hidden="true"
                >
                  <span className="h-2 w-2 rounded-full bg-cyan-300" />
                </span>

                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 font-mono text-xs text-cyan-200">
                      <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{edu.studyStatus}</span>
                    </span>
                    <h3 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
                      {edu.degree}
                    </h3>
                    <p className="mt-1.5 text-base font-medium text-indigo-200 sm:text-lg">
                      {edu.institution}
                    </p>
                  </div>
                </div>

                <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
                  {edu.summary}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
