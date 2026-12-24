import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ExternalLink, Github, Layers, Sparkles } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../../data/portfolioData';
import SectionHeader from '../ui/SectionHeader';
import ProjectModal from '../ui/ProjectModal';

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section id="projects" className="relative z-10 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="03 // Projects"
          title="Featured Projects"
          subtitle="Software and web applications built across backend/frontend architectures and responsive client-side tools."
        />

        <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">
          {PROJECTS.map((project, idx) => {
            const isCyan = project.accent === 'cyan';
            const isIndigo = project.accent === 'indigo';
            const accentText = isCyan
              ? 'text-cyan-300'
              : isIndigo
              ? 'text-indigo-300'
              : 'text-violet-300';
            const accentCheck = isCyan
              ? 'text-cyan-400'
              : isIndigo
              ? 'text-indigo-400'
              : 'text-violet-400';

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -4 }}
                className="glass-card glass-card-hover group flex flex-col overflow-hidden rounded-2xl"
              >
                {/* Project Visual Preview Container */}
                <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-slate-800/80 bg-[#050914]">
                  <img
                    src={project.screenshotPath}
                    alt={project.screenshotAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070B16] via-transparent to-transparent opacity-80"
                    aria-hidden="true"
                  />

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-xl border border-cyan-400/40 bg-[#070B16]/90 px-3 py-1.5 font-mono text-xs text-cyan-200 backdrop-blur-md transition hover:border-cyan-300 hover:bg-cyan-500/20"
                  >
                    {project.previewType === 'calculator-interactive' ? (
                      <Sparkles className="h-3.5 w-3.5 text-violet-300" aria-hidden="true" />
                    ) : (
                      <Layers className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
                    )}
                    <span>
                      {project.previewType === 'calculator-interactive'
                        ? 'Interactive Preview'
                        : 'Project Details'}
                    </span>
                  </button>
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col p-6">
                  <span className={`font-mono text-xs uppercase tracking-[0.16em] ${accentText}`}>
                    {project.subtitle}
                  </span>

                  <h3 className="mt-2 font-display text-xl font-bold text-white sm:text-2xl">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {project.description}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {project.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-2 text-xs text-slate-300 sm:text-sm">
                        <CheckCircle2
                          className={`mt-0.5 h-4 w-4 shrink-0 ${accentCheck}`}
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech Tags */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-slate-700/70 bg-slate-900/75 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="mt-auto flex flex-wrap items-center gap-3 border-t border-slate-800/80 pt-5">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/90 px-4 py-2.5 text-xs font-semibold text-white transition hover:border-cyan-400/60 hover:text-cyan-200 sm:text-sm"
                      >
                        <Github className="h-4 w-4" aria-hidden="true" />
                        <span>GitHub</span>
                      </a>
                    )}

                    {project.liveDemoUrl && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 px-4 py-2.5 text-xs font-semibold text-slate-950 transition hover:brightness-110 sm:text-sm"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      </a>
                    )}

                    {!project.githubUrl && !project.liveDemoUrl && (
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-2 rounded-xl border border-indigo-400/40 bg-indigo-500/10 px-4 py-2.5 text-xs font-semibold text-indigo-200 transition hover:border-indigo-300 hover:bg-indigo-500/20 sm:text-sm"
                      >
                        <Layers className="h-4 w-4" aria-hidden="true" />
                        <span>View Modules</span>
                      </button>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
