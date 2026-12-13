import { lazy, Suspense } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Mail, MapPin } from 'lucide-react';
import surajPhoto from '../assets/Suraj Patel New.png';

const HeroAvatar3D = lazy(() => import('./HeroAvatar3D'));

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

const IMPACT_METRICS = [
  { value: '60%', label: 'Fewer AI calls', detail: 'Batch-screened job matching' },
  { value: '40%', label: 'LLM token savings', detail: 'Stateful session checkpointing' },
  { value: '~2s', label: 'Time-to-first-audio', detail: 'Real-time SSE + TTS pipeline' },
];

export default function Hero() {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const y = element.getBoundingClientRect().top + window.scrollY - 76;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="top"
      className="relative min-h-[100dvh] flex flex-col justify-center pt-20 pb-12 sm:pt-24 sm:pb-16 lg:pt-28 lg:pb-20 overflow-hidden bg-[#09090B]"
    >
      {/* Architectural Grid Background */}
      <div
        className="absolute inset-0 bg-architectural-grid pointer-events-none"
        style={{
          maskImage: 'radial-gradient(ellipse 80% 65% at 50% 30%, #000 30%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 65% at 50% 30%, #000 30%, transparent 100%)',
        }}
      />

      {/* Ambient overhead beam */}
      <div className="absolute inset-x-0 top-0 h-[560px] ambient-beam pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-12 items-center">
          {/* Mobile Studio Portrait Card */}
          <motion.div
            className="lg:hidden flex justify-center min-w-0"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-[24px] p-[1px] bg-gradient-to-b from-white/25 to-white/5 shadow-[0_16px_40px_-12px_rgba(0,0,0,0.8)]">
              <div className="relative w-full h-full rounded-[23px] overflow-hidden bg-[#121217]">
                <div className="absolute inset-0 bg-dot-matrix opacity-40" />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'radial-gradient(circle at 50% 25%, rgba(255,255,255,0.14), transparent 70%)',
                  }}
                />
                <img
                  src={surajPhoto}
                  alt="Suraj Patel"
                  className="w-full h-full object-cover object-top pt-1.5 contrast-[1.03]"
                />
                <div
                  className="absolute inset-x-0 bottom-0 h-10"
                  style={{
                    background: 'linear-gradient(to top, #121217 8%, transparent 100%)',
                  }}
                />
              </div>
              <span className="absolute -bottom-1 -right-1 flex items-center justify-center w-6 h-6 rounded-full bg-[#09090B] border border-white/15 shadow-lg">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              </span>
            </div>
          </motion.div>

          {/* Editorial Hero Copy */}
          <motion.div
            className="lg:col-span-7 min-w-0 flex flex-col items-center lg:items-start text-center lg:text-left"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Status Pill */}
            <div className="inline-flex items-center justify-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.08] mb-5 sm:mb-7 max-w-full">
              <span className="inline-flex items-center gap-1.5 shrink-0">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.12em] sm:tracking-[0.14em] text-zinc-200 font-medium">
                  Available for Hire
                </span>
              </span>
              <span className="text-zinc-700">·</span>
              <span className="inline-flex items-center gap-1 font-mono text-[10px] sm:text-[11px] tracking-wide text-zinc-400 truncate">
                <MapPin className="w-3 h-3 text-zinc-500 shrink-0" />
                Noida, IN
              </span>
            </div>

            {/* Monumental Headline */}
            <h1 className="font-display text-[2.75rem] min-[390px]:text-5xl sm:text-6xl lg:text-[4.65rem] xl:text-[5.2rem] font-bold tracking-[-0.04em] text-zinc-100 leading-[0.98] mb-4 sm:mb-5">
              Suraj Patel
            </h1>

            <p className="text-lg sm:text-2xl lg:text-[1.75rem] text-zinc-400 font-medium tracking-[-0.02em] leading-[1.32] max-w-[340px] sm:max-w-2xl mb-4 sm:mb-5">
              Full Stack &amp; AI Engineer crafting{' '}
              <span className="font-serif italic font-normal text-zinc-100 text-[1.22em] tracking-normal">
                real-time agentic systems
              </span>{' '}
              that scale.
            </p>

            <p className="text-[13.5px] sm:text-base text-zinc-400/90 max-w-md sm:max-w-xl leading-relaxed mb-7 sm:mb-9">
              Specialized in stateful LangChain &amp; LangGraph orchestration, low-latency streaming pipelines,
              multimodal RAG architectures, and resilient Node.js / FastAPI backends.
            </p>

            {/* Primary Actions & Quick Socials */}
            <div className="flex flex-col sm:flex-row items-center gap-3.5 sm:gap-4 w-full sm:w-auto mb-9 sm:mb-12">
              <div className="grid grid-cols-2 sm:flex items-center gap-2.5 sm:gap-3 w-full sm:w-auto max-w-[360px] sm:max-w-none">
                <a
                  href="#projects"
                  onClick={(e) => handleScroll(e, 'projects')}
                  className="group min-h-[46px] inline-flex items-center justify-center gap-1.5 sm:gap-2 px-4 sm:px-6 py-3 sm:py-3.5 rounded-full bg-zinc-100 hover:bg-white text-zinc-950 font-semibold text-[13px] sm:text-sm tracking-tight transition-all duration-200 active:scale-95 shadow-[0_8px_24px_-8px_rgba(255,255,255,0.35)] whitespace-nowrap"
                >
                  <span>Explore Work</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
                </a>
                <a
                  href="#contact"
                  onClick={(e) => handleScroll(e, 'contact')}
                  className="min-h-[46px] inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-3 sm:py-3.5 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.1] hover:border-white/[0.2] text-zinc-200 font-semibold text-[13px] sm:text-sm tracking-tight transition-all duration-200 active:scale-95 whitespace-nowrap"
                >
                  <span>Contact Me</span>
                </a>
              </div>

              <div className="hidden sm:block h-7 w-px bg-white/[0.08] mx-1" />

              <div className="flex items-center gap-2.5">
                <a
                  href="https://github.com/SurajPatel04"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="w-11 h-11 sm:w-10 sm:h-10 rounded-full bg-white/[0.03] hover:bg-white/[0.09] border border-white/[0.08] hover:border-white/[0.18] flex items-center justify-center text-zinc-400 hover:text-zinc-100 active:scale-95 transition-all duration-200"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://www.linkedin.com/in/suraj-patel-9201b2381/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="w-11 h-11 sm:w-10 sm:h-10 rounded-full bg-white/[0.03] hover:bg-white/[0.09] border border-white/[0.08] hover:border-white/[0.18] flex items-center justify-center text-zinc-400 hover:text-zinc-100 active:scale-95 transition-all duration-200"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
                <a
                  href="mailto:surajpatel9390@gmail.com"
                  aria-label="Email"
                  className="w-11 h-11 sm:w-10 sm:h-10 rounded-full bg-white/[0.03] hover:bg-white/[0.09] border border-white/[0.08] hover:border-white/[0.18] flex items-center justify-center text-zinc-400 hover:text-zinc-100 active:scale-95 transition-all duration-200"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Engineering Impact Telemetry Bar */}
            <div className="w-full max-w-2xl grid grid-cols-3 divide-x divide-white/[0.08] rounded-2xl bg-[#101014]/75 border border-white/[0.08] p-3 sm:p-0 sm:bg-transparent sm:border-0 sm:border-t sm:border-white/[0.08] sm:rounded-none sm:pt-6 text-center sm:text-left">
              {IMPACT_METRICS.map((metric, idx) => (
                <div
                  key={metric.label}
                  className={`min-w-0 ${idx > 0 ? 'pl-2 sm:pl-6' : ''} ${idx < IMPACT_METRICS.length - 1 ? 'pr-2 sm:pr-4' : ''}`}
                >
                  <p className="font-mono text-lg min-[380px]:text-xl sm:text-3xl font-semibold text-zinc-100 tracking-tight">
                    {metric.value}
                  </p>
                  <p className="text-[10.5px] min-[380px]:text-[11px] sm:text-[13px] font-medium text-zinc-300 mt-1 leading-snug">
                    {metric.label}
                  </p>
                  <p className="hidden sm:block text-[11px] text-zinc-500 mt-0.5 leading-snug">
                    {metric.detail}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Desktop Editorial Studio Portrait */}
          <motion.div
            className="hidden lg:flex lg:col-span-5 items-center justify-center"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.15, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <Suspense
              fallback={
                <div className="w-[340px] aspect-[4/4.85] rounded-[28px] bg-[#101014] border border-white/[0.08] flex items-center justify-center">
                  <div className="w-8 h-8 rounded-full border-2 border-white/15 border-t-zinc-200 animate-spin" />
                </div>
              }
            >
              <HeroAvatar3D />
            </Suspense>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
