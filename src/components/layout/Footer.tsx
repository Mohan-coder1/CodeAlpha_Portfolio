import { ArrowUpRight, Code2, Github, Linkedin, Mail } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../../data/portfolioData';

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-slate-800/80 bg-[#03050B]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="flex items-center gap-2 font-display text-base font-semibold text-white">
            <Code2 className="h-4 w-4 text-cyan-400" aria-hidden="true" />
            <span>{PROFILE.name}</span>
            <span className="font-mono text-xs text-slate-500">• {PROFILE.studyStatus}</span>
          </div>
          <p className="mt-1.5 text-xs text-slate-400">
            {PROFILE.degree} — {PROFILE.college}
          </p>
        </div>

        <nav aria-label="Footer Navigation" className="flex flex-wrap gap-x-5 gap-y-2">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="text-xs text-slate-400 transition hover:text-cyan-300"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex flex-wrap items-center gap-2.5 text-xs text-slate-400">
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email Mohan A."
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-1.5 text-slate-200 transition hover:border-violet-400/50 hover:text-violet-200"
          >
            <Mail className="h-3.5 w-3.5 text-violet-300" aria-hidden="true" />
            <span>Email</span>
          </a>

          <a
            href={PROFILE.linkedinProfile}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Mohan A. LinkedIn profile"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-1.5 text-slate-200 transition hover:border-indigo-400/50 hover:text-indigo-200"
          >
            <Linkedin className="h-3.5 w-3.5 text-indigo-300" aria-hidden="true" />
            <span>LinkedIn</span>
          </a>

          <a
            href={PROFILE.githubProfile}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-1.5 text-slate-200 transition hover:border-cyan-400/50 hover:text-cyan-200"
          >
            <Github className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
            <span>GitHub</span>
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
