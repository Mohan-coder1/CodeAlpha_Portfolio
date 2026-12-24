import { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Download, FileText, FolderOpen } from 'lucide-react';
import { CERTIFICATIONS, PROFILE, PROJECTS, SKILLS } from '../../data/portfolioData';
import SectionHeader from '../ui/SectionHeader';

export default function ResumeSection() {
  const [showPlaceholderGuide, setShowPlaceholderGuide] = useState(false);

  return (
    <section id="resume" className="relative z-10 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="06 // Resume"
          title="Resume & Profile Snapshot"
          subtitle="Verified academic status, confirmed skills, and project summary."
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="glass-card rounded-2xl p-6 sm:p-8"
        >
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            {/* Verified Resume Snapshot */}
            <div className="space-y-5 lg:col-span-8">
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/10 text-cyan-300">
                  <FileText className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-bold text-white">{PROFILE.name}</h3>
                  <p className="font-mono text-xs text-cyan-300">
                    {PROFILE.degree} ({PROFILE.studyStatus}) • {PROFILE.college}
                  </p>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-xl border border-slate-800 bg-slate-900/55 p-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    Career Interest
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-white">{PROFILE.careerInterest}</p>
                </div>

                <div className="rounded-xl border border-slate-800 bg-slate-900/55 p-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    Confirmed Skills
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-white">
                    {SKILLS.length} Core Skills (C, C++, Python, OOP)
                  </p>
                </div>

                <div className="rounded-xl border border-slate-800 bg-slate-900/55 p-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    Portfolio Entries
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-white">
                    {PROJECTS.length} Projects • {CERTIFICATIONS.length} Certificates
                  </p>
                </div>
              </div>
            </div>

            {/* Download Action Box */}
            <div className="flex flex-col gap-3 rounded-2xl border border-slate-800/90 bg-slate-950/65 p-5 lg:col-span-4">
              {PROFILE.hasResumePdf ? (
                <>
                  <div className="flex items-center gap-2 font-mono text-xs text-emerald-300">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    <span>Resume PDF Ready</span>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-300">
                    Download the latest PDF resume for Mohan A.
                  </p>
                  <a
                    href={PROFILE.resumePath}
                    download="Mohan_A_Resume.pdf"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-neonCyan transition hover:brightness-110"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Download Resume</span>
                  </a>
                </>
              ) : (
                <>
                  <div className="flex items-center gap-2 font-mono text-xs text-amber-300">
                    <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Resume PDF Placeholder</span>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-300">
                    Resume PDF is not uploaded yet. No synthetic resume file is generated.
                  </p>
                  <button
                    type="button"
                    onClick={() => setShowPlaceholderGuide((prev) => !prev)}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-cyan-400/45 bg-cyan-500/12 px-5 py-3 text-sm font-semibold text-cyan-200 transition hover:border-cyan-300 hover:bg-cyan-500/20"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Download Resume (Placeholder)</span>
                  </button>
                </>
              )}
            </div>
          </div>

          {!PROFILE.hasResumePdf && showPlaceholderGuide && (
            <div
              role="status"
              className="mt-6 flex flex-col gap-2 rounded-xl border border-dashed border-cyan-400/40 bg-cyan-950/20 p-4 text-xs text-slate-200 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-start gap-2.5">
                <FolderOpen className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-cyan-200">How to attach your real PDF resume:</p>
                  <p className="mt-1 text-slate-300">
                    Save your PDF at{' '}
                    <code className="rounded bg-slate-900 px-1.5 py-0.5 font-mono text-cyan-300">
                      public/resume/Mohan_A_Resume.pdf
                    </code>{' '}
                    and run <code className="rounded bg-slate-900 px-1.5 py-0.5 font-mono text-cyan-300">npm run build</code>. The
                    download button activates automatically.
                  </p>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
