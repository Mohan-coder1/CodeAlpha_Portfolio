import { motion } from 'framer-motion';
import { Boxes, Code2, GraduationCap, MapPin, Server, Target, User } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import SectionHeader from '../ui/SectionHeader';

const FOCUS_PILLARS = [
  {
    icon: Code2,
    title: 'Core Programming (C & C++)',
    description:
      'Foundational experience with C and C++ covering structured control flow, modular functions, and problem solving.',
    accent: 'text-cyan-300 border-cyan-400/25 bg-cyan-500/10',
  },
  {
    icon: Boxes,
    title: 'Python & Object-Oriented Programming',
    description:
      'Applying OOP principles—encapsulation, inheritance, polymorphism, and abstraction—with clean Python and C++ code.',
    accent: 'text-indigo-300 border-indigo-400/25 bg-indigo-500/10',
  },
  {
    icon: Server,
    title: 'Python Backend Development (Learning)',
    description:
      'Currently learning Python Backend Development, focusing on server-side application structure and relational databases.',
    accent: 'text-violet-300 border-violet-400/25 bg-violet-500/10',
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="relative z-10 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="01 // About Me"
          title="Building Strong Foundations in Python & Core Programming"
          subtitle="Second-year M.Tech Computer Science and Engineering student focused on core programming and Python Backend Development."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Narrative Card + Neutral Profile Placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="glass-card glass-card-hover rounded-2xl p-6 sm:p-8 lg:col-span-7"
          >
            {/* Neutral Profile Avatar Placeholder */}
            <div className="mb-6 flex flex-wrap items-center gap-4 border-b border-slate-800/80 pb-6">
              <div
                className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-dashed border-cyan-400/40 bg-slate-900/75 text-cyan-300"
                aria-label="Neutral profile image placeholder"
              >
                <User className="h-9 w-9 text-cyan-300/80" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-white">{PROFILE.name}</h3>
                <p className="mt-0.5 font-mono text-xs text-cyan-300">
                  {PROFILE.degree} • {PROFILE.studyStatus}
                </p>
                <p className="mt-1.5 inline-block rounded-md border border-slate-700/80 bg-slate-900/70 px-2.5 py-0.5 font-mono text-[11px] text-slate-400">
                  Profile photo placeholder — upload actual photo later
                </p>
              </div>
            </div>

            <div className="space-y-4 text-base leading-relaxed text-slate-300">
              {PROFILE.aboutParagraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 grid gap-3 border-t border-slate-800/80 pt-6 sm:grid-cols-3">
              <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-3.5">
                <div className="flex items-center gap-2 font-mono text-xs text-cyan-300">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  <span>Year &amp; Degree</span>
                </div>
                <p className="mt-1.5 text-sm font-semibold text-white">
                  M.Tech CSE ({PROFILE.studyStatus})
                </p>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-3.5">
                <div className="flex items-center gap-2 font-mono text-xs text-indigo-300">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  <span>Campus</span>
                </div>
                <p className="mt-1.5 text-sm font-semibold text-white">{PROFILE.location}</p>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-3.5">
                <div className="flex items-center gap-2 font-mono text-xs text-violet-300">
                  <Target className="h-4 w-4" aria-hidden="true" />
                  <span>Career Interest</span>
                </div>
                <p className="mt-1.5 text-sm font-semibold text-white">
                  {PROFILE.careerInterest}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Engineering Focus Pillars */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            {FOCUS_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.48, delay: idx * 0.1 }}
                  className="glass-card glass-card-hover flex items-start gap-4 rounded-2xl p-5"
                >
                  <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${pillar.accent}`}>
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-white">{pillar.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{pillar.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
