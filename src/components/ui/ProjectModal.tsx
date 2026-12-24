import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ExternalLink, Github, Layers, Server, X } from 'lucide-react';
import type { ProjectItem } from '../../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

// Safe scientific evaluator (no eval/Function) supporting DEG/RAD demo expressions
function evaluateDemoExpression(expr: string, angleMode: 'DEG' | 'RAD'): string {
  const factor = angleMode === 'DEG' ? Math.PI / 180 : 1;
  const presets: Record<string, number> = {
    'sin(30) + cos(60)': Math.sin(30 * factor) + Math.cos(60 * factor),
    'sqrt(144) + 2^5': Math.sqrt(144) + 32,
    'log(1000) * 5': Math.log10(1000) * 5,
    'tan(45) * pi': Math.tan(45 * factor) * Math.PI,
  };
  if (expr in presets) {
    const val = presets[expr];
    return Number.isFinite(val) ? Number(val.toPrecision(10)).toString() : 'Error';
  }
  return '0';
}

const BUDGET_MODULES = ['Accounts', 'Expenses', 'Income', 'Budgets', 'Goals', 'Dashboard'];

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [angleMode, setAngleMode] = useState<'DEG' | 'RAD'>('DEG');
  const [selectedExpr, setSelectedExpr] = useState('sin(30) + cos(60)');

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  const demoExpressions = [
    'sin(30) + cos(60)',
    'sqrt(144) + 2^5',
    'log(1000) * 5',
    'tan(45) * pi',
  ];

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[95] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-700/70 bg-[#080D1B] p-6 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project preview"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900/90 text-slate-300 transition hover:border-cyan-400/60 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">
              {project.subtitle}
            </span>
            <h3 id="project-modal-title" className="mt-2 pr-10 font-display text-2xl font-bold text-white sm:text-3xl">
              {project.title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              {project.detailedSummary}
            </p>

            {/* Project Preview Area */}
            <div className="mt-6">
              {project.previewType === 'rippleos-arch' && (
                <div className="grid gap-4 rounded-xl border border-slate-700/60 bg-[#050914] p-5 sm:grid-cols-2">
                  <div className="rounded-xl border border-cyan-400/25 bg-slate-900/65 p-4">
                    <div className="flex items-center gap-2 font-mono text-xs text-cyan-300">
                      <Layers className="h-4 w-4" aria-hidden="true" />
                      <span>Frontend Architecture</span>
                    </div>
                    <p className="mt-2 font-display text-lg font-semibold text-white">
                      React + TypeScript
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300">
                      Separate client application interfacing with the backend simulation service.
                    </p>
                  </div>

                  <div className="rounded-xl border border-indigo-400/25 bg-slate-900/65 p-4">
                    <div className="flex items-center gap-2 font-mono text-xs text-indigo-300">
                      <Server className="h-4 w-4" aria-hidden="true" />
                      <span>Backend &amp; Database</span>
                    </div>
                    <p className="mt-2 font-display text-lg font-semibold text-white">
                      Python + PostgreSQL
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300">
                      Independent backend architecture managing consequence simulation and persistence.
                    </p>
                  </div>
                </div>
              )}

              {project.previewType === 'budget-modules' && (
                <div className="rounded-xl border border-slate-700/60 bg-[#050914] p-5">
                  <p className="font-mono text-xs uppercase tracking-wider text-indigo-300">
                    Confirmed Application Modules
                  </p>
                  <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {BUDGET_MODULES.map((mod) => (
                      <div
                        key={mod}
                        className="rounded-xl border border-slate-800 bg-slate-900/70 px-3.5 py-3 text-center font-display text-sm font-semibold text-slate-100"
                      >
                        {mod}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {project.previewType === 'calculator-interactive' && (
                <div className="rounded-xl border border-slate-700/60 bg-[#050914] p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
                    <span className="font-mono text-xs text-violet-300">
                      Interactive Scientific Expression Preview
                    </span>
                    <button
                      type="button"
                      onClick={() => setAngleMode((m) => (m === 'DEG' ? 'RAD' : 'DEG'))}
                      className="rounded-lg border border-cyan-400/40 bg-cyan-500/10 px-3 py-1 font-mono text-xs text-cyan-200 transition hover:bg-cyan-500/20"
                    >
                      Mode: {angleMode}
                    </button>
                  </div>

                  <div className="mt-4 rounded-xl border border-slate-800 bg-slate-950/80 p-4 text-right">
                    <div className="font-mono text-xs text-slate-400">{selectedExpr}</div>
                    <div className="mt-1 font-display text-2xl font-bold text-cyan-300">
                      = {evaluateDemoExpression(selectedExpr, angleMode)}
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {demoExpressions.map((expr) => (
                      <button
                        key={expr}
                        type="button"
                        onClick={() => setSelectedExpr(expr)}
                        className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition ${
                          selectedExpr === expr
                            ? 'border-violet-400/60 bg-violet-500/20 text-violet-200'
                            : 'border-slate-800 bg-slate-900/70 text-slate-300 hover:border-slate-600'
                        }`}
                      >
                        {expr}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Key Capabilities */}
            <ul className="mt-6 space-y-2.5">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Tech Tags */}
            <div className="mt-6 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-slate-700/70 bg-slate-900/80 px-2.5 py-1 font-mono text-xs text-slate-300"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Action Links */}
            {(project.githubUrl || project.liveDemoUrl) && (
              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-slate-800 pt-5">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition hover:border-cyan-400/60 hover:text-cyan-200"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>View GitHub Repo</span>
                  </a>
                )}

                {project.liveDemoUrl && (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:brightness-110"
                  >
                    <span>Open Live Demo</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
