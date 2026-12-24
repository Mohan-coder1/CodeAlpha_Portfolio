import { type MouseEvent, useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Boxes, Braces, Cpu, Terminal } from 'lucide-react';
import { PROFILE, SKILLS, type SkillItem } from '../../data/portfolioData';
import SectionHeader from '../ui/SectionHeader';

const ICON_MAP = {
  c: Terminal,
  cpp: Cpu,
  python: Braces,
  oop: Boxes,
} as const;

const ACCENT_MAP: Record<SkillItem['accent'], string> = {
  cyan: 'border-cyan-400/25 bg-cyan-500/10 text-cyan-300',
  sky: 'border-sky-400/25 bg-sky-500/10 text-sky-300',
  indigo: 'border-indigo-400/25 bg-indigo-500/10 text-indigo-300',
  violet: 'border-violet-400/25 bg-violet-500/10 text-violet-300',
};

function SkillCard({ skill, index }: { skill: SkillItem; index: number }) {
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });
  const Icon = ICON_MAP[skill.id as keyof typeof ICON_MAP] ?? Terminal;

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpotlight({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.06, 0.25) }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpotlight((prev) => ({ ...prev, active: false }))}
      className="glass-card glass-card-hover group relative overflow-hidden rounded-2xl p-6"
    >
      {/* Interactive pointer spotlight */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spotlight.active ? 1 : 0,
          background: `radial-gradient(240px circle at ${spotlight.x}% ${spotlight.y}%, rgba(34,211,238,0.12), transparent 65%)`,
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 flex items-start justify-between gap-3">
        <div className={`flex h-11 w-11 items-center justify-center rounded-xl border ${ACCENT_MAP[skill.accent]}`}>
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
        <span className="rounded-full border border-slate-700/70 bg-slate-900/80 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-slate-400">
          {skill.category}
        </span>
      </div>

      <h3 className="relative z-10 mt-4 font-display text-lg font-semibold text-white transition group-hover:text-cyan-200">
        {skill.name}
      </h3>
      <p className="relative z-10 mt-1 font-mono text-xs text-cyan-300/85">{skill.focus}</p>
      <p className="relative z-10 mt-2.5 text-sm leading-relaxed text-slate-300">{skill.description}</p>
    </motion.article>
  );
}

export default function SkillsSection() {
  return (
    <section id="skills" className="relative z-10 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="02 // Confirmed Skills"
          title="Core Programming Skills"
          subtitle="Confirmed foundational programming skills, paired with ongoing learning in Python Backend Development."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SKILLS.map((skill, idx) => (
            <SkillCard key={skill.id} skill={skill} index={idx} />
          ))}
        </div>

        {/* Honest Current Learning Status Callout */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.15 }}
          className="glass-card mt-8 flex flex-col gap-3 rounded-2xl border border-indigo-400/25 p-5 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-start gap-3.5 sm:items-center">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-indigo-400/30 bg-indigo-500/10 text-indigo-300">
              <BookOpen className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-indigo-300">
                Current Learning Track
              </p>
              <p className="mt-0.5 text-sm font-medium text-white sm:text-base">
                {PROFILE.learningStatus}
              </p>
            </div>
          </div>
          <span className="inline-flex w-fit items-center rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 font-mono text-xs text-cyan-200">
            In Progress
          </span>
        </motion.div>
      </div>
    </section>
  );
}
