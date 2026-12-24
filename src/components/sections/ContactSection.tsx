import { type FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  ExternalLink,
  Github,
  Info,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import SectionHeader from '../ui/SectionHeader';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function ContactSection() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedPayload, setSubmittedPayload] = useState<FormValues | null>(null);
  const [copied, setCopied] = useState(false);

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (data.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!EMAIL_PATTERN.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (data.subject.trim().length < 3) {
      nextErrors.subject = 'Please add a short subject (at least 3 characters).';
    }
    if (data.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }
    setSubmittedPayload({
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
    });
    setValues(INITIAL_VALUES);
    setCopied(false);
  };

  const handleCopyMessage = async () => {
    if (!submittedPayload) return;
    const formatted = `From: ${submittedPayload.name} <${submittedPayload.email}>\nSubject: ${submittedPayload.subject}\n\n${submittedPayload.message}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const mailtoHref = submittedPayload
    ? `mailto:${PROFILE.email}?subject=${encodeURIComponent(submittedPayload.subject)}&body=${encodeURIComponent(
        `From: ${submittedPayload.name} (${submittedPayload.email})\n\n${submittedPayload.message}`
      )}`
    : `mailto:${PROFILE.email}`;

  return (
    <section id="contact" className="relative z-10 py-24 pb-32 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="07 // Contact"
          title="Get In Touch"
          subtitle="Connect via email, GitHub, or LinkedIn regarding Python Backend Development learning, projects, or academic collaboration."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Functional Contact Channels */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="space-y-4 lg:col-span-5"
          >
            {/* Email */}
            <a
              href={`mailto:${PROFILE.email}`}
              className="glass-card glass-card-hover flex items-center justify-between gap-4 rounded-2xl p-5"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violet-400/30 bg-violet-500/10 text-violet-300">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-xs uppercase tracking-wider text-violet-300">Email</p>
                  <p className="mt-0.5 truncate text-sm font-semibold text-white">{PROFILE.email}</p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
            </a>

            {/* GitHub */}
            <a
              href={PROFILE.githubProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card glass-card-hover flex items-center justify-between gap-4 rounded-2xl p-5"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/10 text-cyan-300">
                  <Github className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-xs uppercase tracking-wider text-cyan-300">GitHub</p>
                  <p className="mt-0.5 truncate text-sm font-semibold text-white">github.com/Mohan-coder1</p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
            </a>

            {/* LinkedIn */}
            <a
              href={PROFILE.linkedinProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card glass-card-hover flex items-center justify-between gap-4 rounded-2xl p-5"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-indigo-400/30 bg-indigo-500/10 text-indigo-300">
                  <Linkedin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-xs uppercase tracking-wider text-indigo-300">LinkedIn</p>
                  <p className="mt-0.5 truncate text-sm font-semibold text-white">
                    linkedin.com/in/mohan-a-215924381
                  </p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
            </a>
          </motion.div>

          {/* Interactive Contact Form with Honest Frontend-Only Disclosure */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass-card rounded-2xl p-6 sm:p-8 lg:col-span-7"
          >
            <div className="mb-6 flex items-start gap-3 rounded-xl border border-cyan-400/25 bg-cyan-500/10 p-3.5 text-xs leading-relaxed text-cyan-100">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" aria-hidden="true" />
              <p>
                <strong>Frontend-only form:</strong> Validation runs locally in your browser. Once
                validated, you can open your email client directly or copy the formatted message.
              </p>
            </div>

            {submittedPayload ? (
              <div
                role="status"
                aria-live="polite"
                className="space-y-4 rounded-xl border border-emerald-400/35 bg-emerald-500/10 p-5"
              >
                <div className="flex items-center gap-2 text-emerald-300">
                  <Check className="h-5 w-5" aria-hidden="true" />
                  <h3 className="font-display text-lg font-semibold text-white">
                    Message Validated Locally (Not Sent)
                  </h3>
                </div>
                <p className="text-xs leading-relaxed text-slate-300">
                  All inputs passed validation. Click <strong>Open in Email App</strong> to compose
                  this message to {PROFILE.email}, or copy the formatted text below.
                </p>
                <div className="rounded-lg border border-slate-800 bg-slate-950/80 p-3.5 font-mono text-xs text-slate-300">
                  <div>From: {submittedPayload.name} &lt;{submittedPayload.email}&gt;</div>
                  <div>Subject: {submittedPayload.subject}</div>
                  <div className="mt-2 whitespace-pre-wrap text-slate-200">{submittedPayload.message}</div>
                </div>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 px-4 py-2 text-xs font-semibold text-slate-950 transition hover:brightness-110"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Open in Email App</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/45 bg-cyan-500/15 px-4 py-2 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-500/25"
                  >
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{copied ? 'Copied!' : 'Copy Message'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSubmittedPayload(null)}
                    className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-medium text-slate-200 transition hover:border-slate-600"
                  >
                    Compose Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="mb-1.5 block font-mono text-xs text-slate-300">
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={values.name}
                      onChange={(e) => {
                        setValues((v) => ({ ...v, name: e.target.value }));
                        if (errors.name) setErrors((err) => ({ ...err, name: undefined }));
                      }}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'error-name' : undefined}
                      placeholder="Your full name"
                      className="w-full rounded-xl border border-slate-700/80 bg-slate-950/75 px-4 py-2.5 text-sm text-white placeholder-slate-500 transition focus:border-cyan-400 focus:outline-none"
                    />
                    {errors.name && (
                      <p id="error-name" className="mt-1 text-xs text-rose-400">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="mb-1.5 block font-mono text-xs text-slate-300">
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={values.email}
                      onChange={(e) => {
                        setValues((v) => ({ ...v, email: e.target.value }));
                        if (errors.email) setErrors((err) => ({ ...err, email: undefined }));
                      }}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'error-email' : undefined}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-slate-700/80 bg-slate-950/75 px-4 py-2.5 text-sm text-white placeholder-slate-500 transition focus:border-cyan-400 focus:outline-none"
                    />
                    {errors.email && (
                      <p id="error-email" className="mt-1 text-xs text-rose-400">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="mb-1.5 block font-mono text-xs text-slate-300">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={values.subject}
                    onChange={(e) => {
                      setValues((v) => ({ ...v, subject: e.target.value }));
                      if (errors.subject) setErrors((err) => ({ ...err, subject: undefined }));
                    }}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'error-subject' : undefined}
                    placeholder="Project inquiry or message subject"
                    className="w-full rounded-xl border border-slate-700/80 bg-slate-950/75 px-4 py-2.5 text-sm text-white placeholder-slate-500 transition focus:border-cyan-400 focus:outline-none"
                  />
                  {errors.subject && (
                    <p id="error-subject" className="mt-1 text-xs text-rose-400">
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-message" className="mb-1.5 block font-mono text-xs text-slate-300">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={values.message}
                    onChange={(e) => {
                      setValues((v) => ({ ...v, message: e.target.value }));
                      if (errors.message) setErrors((err) => ({ ...err, message: undefined }));
                    }}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'error-message' : undefined}
                    placeholder="Write your message here..."
                    className="w-full resize-y rounded-xl border border-slate-700/80 bg-slate-950/75 px-4 py-2.5 text-sm text-white placeholder-slate-500 transition focus:border-cyan-400 focus:outline-none"
                  />
                  {errors.message && (
                    <p id="error-message" className="mt-1 text-xs text-rose-400">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-neonCyan transition hover:brightness-110"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Validate &amp; Prepare Message</span>
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
