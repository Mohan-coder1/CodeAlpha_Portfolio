import { motion } from 'framer-motion';
import { Award, FileBadge2, Image as ImageIcon } from 'lucide-react';
import { CERTIFICATIONS } from '../../data/portfolioData';
import SectionHeader from '../ui/SectionHeader';

export default function CertificationsSection() {
  return (
    <section id="certifications" className="relative z-10 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="05 // Certifications"
          title="Certificates & Courses"
          subtitle="Listed certification entries with clean placeholders until official certificate files and verification IDs are uploaded."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className="glass-card glass-card-hover flex flex-col rounded-2xl p-6"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-indigo-400/30 bg-indigo-500/10 text-indigo-300">
                  <Award className="h-5 w-5" aria-hidden="true" />
                </div>
                <span className="rounded-full border border-slate-700 bg-slate-900/80 px-2.5 py-1 font-mono text-[11px] text-slate-300">
                  {cert.issuer}
                </span>
              </div>

              <h3 className="mt-5 font-display text-lg font-bold text-white sm:text-xl">
                {cert.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{cert.detailNote}</p>

              {/* Clean Certificate Image Placeholder */}
              <div className="mt-5 flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-slate-700/80 bg-slate-950/60 px-4 py-6 text-center">
                <ImageIcon className="h-6 w-6 text-slate-500" aria-hidden="true" />
                <p className="font-mono text-[11px] text-slate-400">{cert.imagePlaceholder}</p>
              </div>

              <div className="mt-4 flex items-start gap-2 rounded-xl border border-slate-800 bg-slate-900/50 p-3 font-mono text-[11px] text-slate-400">
                <FileBadge2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-300" aria-hidden="true" />
                <span>{cert.credentialPlaceholder}</span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
