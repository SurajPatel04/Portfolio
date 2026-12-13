import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import {
  Loader2,
  Send,
  CheckCircle2,
  AlertCircle,
  Mail,
  Copy,
  Check,
  ArrowUpRight,
} from 'lucide-react';

const GithubIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Contact() {
  const [status, setStatus] = useState<'IDLE' | 'SUBMITTING' | 'SUCCESS' | 'ERROR'>('IDLE');
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('surajpatel9390@gmail.com');
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = 'mailto:surajpatel9390@gmail.com';
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('SUBMITTING');

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const res = await fetch('https://formsubmit.co/ajax/3ff67b6fefbf366175f9d537ac575e25', {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json',
        },
      });

      const data = await res.json();
      if (data.success) {
        setStatus('SUCCESS');
        form.reset();
        setTimeout(() => setStatus('IDLE'), 5000);
      } else {
        setStatus('ERROR');
      }
    } catch {
      setStatus('ERROR');
    }
  };

  return (
    <section
      id="contact"
      className="relative py-14 sm:py-20 md:py-28 bg-[#09090B] border-t border-white/[0.06] overflow-hidden"
    >
      {/* Subtle radial backdrop glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[780px] h-[320px] pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at bottom, rgba(52,211,153,0.06) 0%, transparent 70%)',
        }}
      />

      <motion.div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Column: Editorial Intro & Direct Channels */}
          <div className="lg:col-span-5 min-w-0 flex flex-col">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 mb-3">
              <span className="text-emerald-400">07</span> / Get in Touch
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-zinc-100 leading-[1.06] mb-5">
              Let&apos;s build something{' '}
              <span className="font-serif italic font-normal text-zinc-300 text-[1.12em]">
                remarkable.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed mb-9 max-w-md">
              Currently open to full-stack &amp; AI engineering opportunities, high-impact system
              collaborations, or a quick technical conversation.
            </p>

            {/* Direct Channels */}
            <div className="flex flex-col gap-3">
              {/* Email with Copy */}
              <div className="flex items-center justify-between gap-3 px-4 py-3.5 rounded-2xl bg-[#101014] border border-white/[0.08] hover:border-white/[0.16] transition-colors">
                <a
                  href="mailto:surajpatel9390@gmail.com"
                  className="flex items-center gap-3 min-w-0 group"
                >
                  <div className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-zinc-300 group-hover:text-emerald-300 shrink-0 transition-colors">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                      Direct Email
                    </p>
                    <p className="text-sm font-medium text-zinc-200 group-hover:text-white truncate">
                      surajpatel9390@gmail.com
                    </p>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  title="Copy email address"
                  className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] hover:bg-white/[0.1] border border-white/[0.08] text-xs font-mono text-zinc-300 hover:text-white transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-300">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Social Links */}
              <div className="grid grid-cols-2 gap-3">
                <a
                  href="https://github.com/SurajPatel04"
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between px-4 py-3.5 rounded-2xl bg-[#101014] border border-white/[0.08] hover:border-white/[0.18] transition-all"
                >
                  <div className="flex items-center gap-2.5">
                    <GithubIcon className="w-4 h-4 text-zinc-400 group-hover:text-zinc-100 transition-colors" />
                    <span className="text-sm font-medium text-zinc-200 group-hover:text-white">
                      GitHub
                    </span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-zinc-200 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <a
                  href="https://www.linkedin.com/in/suraj-patel-9201b2381/"
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between px-4 py-3.5 rounded-2xl bg-[#101014] border border-white/[0.08] hover:border-white/[0.18] transition-all"
                >
                  <div className="flex items-center gap-2.5">
                    <LinkedinIcon className="w-4 h-4 text-zinc-400 group-hover:text-zinc-100 transition-colors" />
                    <span className="text-sm font-medium text-zinc-200 group-hover:text-white">
                      LinkedIn
                    </span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-zinc-200 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Minimal Architectural Form */}
          <div className="lg:col-span-7 min-w-0 w-full">
            <div className="atelier-card rounded-3xl p-5 sm:p-8 lg:p-10">
              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                <input
                  type="hidden"
                  name="_autoresponse"
                  value="Thank you for reaching out! I have received your message and will get back to you as soon as possible. - Suraj Patel"
                />
                <input type="hidden" name="_captcha" value="false" />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <div className="space-y-2">
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      disabled={status === 'SUBMITTING'}
                      placeholder="Your name"
                      className="w-full bg-[#0A0A0D] border border-white/[0.09] focus:border-zinc-300/60 focus:ring-2 focus:ring-white/[0.08] rounded-xl px-4 py-3.5 text-base sm:text-sm text-zinc-100 placeholder-zinc-600 outline-none transition-all [&:-webkit-autofill]:shadow-[0_0_0_1000px_#0a0a0d_inset] [&:-webkit-autofill]:[-webkit-text-fill-color:#f4f4f5]"
                    />
                  </div>
                  <div className="space-y-2">
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      disabled={status === 'SUBMITTING'}
                      placeholder="you@company.com"
                      className="w-full bg-[#0A0A0D] border border-white/[0.09] focus:border-zinc-300/60 focus:ring-2 focus:ring-white/[0.08] rounded-xl px-4 py-3.5 text-base sm:text-sm text-zinc-100 placeholder-zinc-600 outline-none transition-all [&:-webkit-autofill]:shadow-[0_0_0_1000px_#0a0a0d_inset] [&:-webkit-autofill]:[-webkit-text-fill-color:#f4f4f5]"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="contact-subject"
                    className="block font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400"
                  >
                    Subject <span className="text-zinc-600">(Optional)</span>
                  </label>
                  <input
                    id="contact-subject"
                    name="_subject"
                    type="text"
                    disabled={status === 'SUBMITTING'}
                    placeholder="Role, project, or collaboration"
                    className="w-full bg-[#0A0A0D] border border-white/[0.09] focus:border-zinc-300/60 focus:ring-2 focus:ring-white/[0.08] rounded-xl px-4 py-3.5 text-base sm:text-sm text-zinc-100 placeholder-zinc-600 outline-none transition-all [&:-webkit-autofill]:shadow-[0_0_0_1000px_#0a0a0d_inset] [&:-webkit-autofill]:[-webkit-text-fill-color:#f4f4f5]"
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    disabled={status === 'SUBMITTING'}
                    placeholder="Tell me about what you're building..."
                    className="w-full bg-[#0A0A0D] border border-white/[0.09] focus:border-zinc-300/60 focus:ring-2 focus:ring-white/[0.08] rounded-xl px-4 py-3.5 text-base sm:text-sm text-zinc-100 placeholder-zinc-600 outline-none transition-all min-h-[132px] sm:min-h-[144px] resize-none [&:-webkit-autofill]:shadow-[0_0_0_1000px_#0a0a0d_inset] [&:-webkit-autofill]:[-webkit-text-fill-color:#f4f4f5]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === 'SUBMITTING' || status === 'SUCCESS'}
                  className={`w-full relative overflow-hidden group font-semibold text-sm tracking-tight py-4 rounded-full transition-all active:scale-[0.99] disabled:cursor-not-allowed flex items-center justify-center min-h-[54px] cursor-pointer ${
                    status === 'SUCCESS'
                      ? 'bg-emerald-400 text-zinc-950'
                      : status === 'ERROR'
                      ? 'bg-red-500/90 text-white'
                      : 'bg-zinc-100 hover:bg-white text-zinc-950 shadow-[0_8px_24px_-8px_rgba(255,255,255,0.3)]'
                  }`}
                >
                  <AnimatePresence mode="wait">
                    {status === 'IDLE' && (
                      <motion.div
                        key="idle"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="flex items-center gap-2"
                      >
                        <span>Send Message</span>
                        <Send className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </motion.div>
                    )}
                    {status === 'SUBMITTING' && (
                      <motion.div
                        key="submitting"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="flex items-center gap-2"
                      >
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Sending Message...</span>
                      </motion.div>
                    )}
                    {status === 'SUCCESS' && (
                      <motion.div
                        key="success"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="flex items-center gap-2"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Message Sent Successfully</span>
                      </motion.div>
                    )}
                    {status === 'ERROR' && (
                      <motion.div
                        key="error"
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 8 }}
                        className="flex items-center gap-2"
                      >
                        <AlertCircle className="w-4 h-4" />
                        <span>Something went wrong — Try Again</span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              </form>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
