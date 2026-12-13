import { motion } from 'motion/react';
import { Briefcase, Sparkles } from 'lucide-react';

interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  current?: boolean;
  summary: string;
  achievements: {
    metric: string;
    highlight?: boolean;
    title: string;
    description: string;
  }[];
  stack: string[];
}

const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'Full Stack AI Engineer',
    company: 'LandNextRole',
    period: 'Aug 2026 – Present',
    current: true,
    summary:
      'Architecting stateful career-discovery APIs, automated LangGraph text-to-video pipelines, pgvector deduplication, and parallel job-matching systems.',
    achievements: [
      {
        metric: 'Stateful API',
        highlight: true,
        title: 'AI Career Discovery with PostgreSQL Checkpointing',
        description:
          'Built a stateful AI career discovery API with Python, FastAPI, and LangGraph, using PostgreSQL checkpointing and rolling conversation summaries to preserve candidate context across turns while bounding LLM token usage.',
      },
      {
        metric: 'Text-to-Video',
        highlight: true,
        title: 'Automated Narration & Remotion Rendering Pipeline',
        description:
          'Built a text-to-video pipeline using LangGraph, Deepgram, and Remotion to automate scene planning, narration, and rendering of captioned MP4s from reusable scene templates.',
      },
      {
        metric: 'pgvector + Celery',
        title: 'Semantic Deduplication & Resumable Render Queues',
        description:
          'Prevented duplicate video generation by combining PostgreSQL/pgvector semantic search with LLM verification, backed by FastAPI and Celery/Redis queues supporting priority scheduling, progress tracking, and resumable renders.',
      },
      {
        metric: '-60% AI Calls',
        highlight: true,
        title: 'Parallel Career-Path Job Matching & Batch Screening',
        description:
          'Improved career-path job matching by searching job boards in parallel, ranking postings by specialization, and batch-screening cached listings to cut AI screening calls by 60% in testing.',
      },
    ],
    stack: [
      'Python',
      'FastAPI',
      'LangGraph',
      'PostgreSQL',
      'pgvector',
      'Deepgram',
      'Remotion',
      'Celery',
      'Redis',
    ],
  },
  {
    role: 'Full Stack Engineer',
    company: 'Careerboat',
    period: 'Dec 2025 – Jul 2026',
    summary:
      'Built high-throughput job search APIs, stateful AI interview services, real-time audio streaming layers, and Razorpay checkout flows.',
    achievements: [
      {
        metric: '1–5m → 5–10s',
        highlight: true,
        title: 'High-Volume Search Engine Overhaul',
        description:
          'Optimized a high-volume job search API by redesigning search queries and ranking algorithms, reducing search latency from 1–5 minutes to 5–10 seconds while improving result relevance.',
      },
      {
        metric: 'Payments',
        title: 'Razorpay Checkout & Coupon System',
        description:
          'Integrated the Razorpay payment gateway for secure transactions, with custom backend logic for discount coupons.',
      },
      {
        metric: '-40% Tokens',
        highlight: true,
        title: 'Stateful Multi-Turn LLM Optimization',
        description:
          'Cut LLM token consumption by 40% on the AI interview service by architecting stateful Node.js APIs with MongoDB checkpointing and dynamic context summarization across multi-turn sessions.',
      },
      {
        metric: '~2s TTFA',
        highlight: true,
        title: 'Real-Time Streaming & Voice Pipeline',
        description:
          'Reduced time-to-first-audio to ~2s by engineering a real-time streaming layer over Server-Sent Events, AWS S3, and a TTS pipeline that delivered token-by-token responses to the client.',
      },
    ],
    stack: [
      'Node.js',
      'Express.js',
      'React',
      'LangChain',
      'LangGraph',
      'MongoDB',
      'MySQL',
      'Redis',
      'AWS S3',
      'GCP TTS',
      'SSE',
      'Razorpay',
    ],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative py-14 sm:py-20 md:py-28 bg-[#0C0C0F] border-t border-white/[0.06] overflow-x-clip"
    >
      <motion.div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Section Header */}
        <div className="mb-10 md:mb-16">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 mb-3">
            <span className="text-emerald-400">02</span> / Work Experience
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.03em] text-zinc-100 leading-tight">
            Professional{' '}
            <span className="font-serif italic font-normal text-zinc-300 text-[1.12em]">
              Journey
            </span>
          </h2>
        </div>

        {/* Stacked Experience Dossiers */}
        <div className="space-y-6 lg:space-y-8">
          {EXPERIENCES.map((exp, expIdx) => (
            <motion.div
              key={`${exp.company}-${exp.period}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.55, delay: expIdx * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className={`atelier-card rounded-3xl p-5 sm:p-8 lg:p-10 relative overflow-hidden ${
                exp.current ? 'border-emerald-400/20' : ''
              }`}
            >
              {exp.current && (
                <div
                  className="absolute inset-x-0 top-0 h-px pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(90deg, transparent, rgba(52,211,153,0.55), transparent)',
                  }}
                />
              )}

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12">
                {/* Left Role Metadata Column */}
                <div className="lg:col-span-4 min-w-0 flex flex-col justify-between gap-6 border-b border-white/[0.07] pb-6 lg:pb-0 lg:border-b-0 lg:border-r lg:pr-8">
                  <div>
                    <div
                      className={`inline-flex items-center gap-2 px-3 py-1 rounded-full font-mono text-[11px] tracking-wide mb-4 sm:mb-5 ${
                        exp.current
                          ? 'bg-emerald-500/10 border border-emerald-400/20 text-emerald-300'
                          : 'bg-white/[0.04] border border-white/[0.08] text-zinc-400'
                      }`}
                    >
                      {exp.current && (
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      )}
                      <span>{exp.period}</span>
                    </div>

                    <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-100">
                      {exp.role}
                    </h3>

                    <div className="flex items-center gap-2 mt-1.5 sm:mt-2 text-zinc-300 font-medium text-sm sm:text-base">
                      <Briefcase className="w-4 h-4 text-zinc-500 shrink-0" />
                      <span>{exp.company}</span>
                    </div>

                    <p className="text-[13.5px] sm:text-sm text-zinc-400 leading-relaxed mt-3.5 sm:mt-4">
                      {exp.summary}
                    </p>
                  </div>

                  {/* Stack used — Desktop sidebar */}
                  <div className="hidden lg:block pt-6 border-t border-white/[0.07]">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500 mb-3">
                      Production Stack
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {exp.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-lg bg-white/[0.035] border border-white/[0.07] text-[11px] font-mono text-zinc-300 hover:border-white/[0.16] hover:text-zinc-100 transition-colors"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Impact Stream Column */}
                <div className="lg:col-span-8 min-w-0 flex flex-col divide-y divide-white/[0.06]">
                  {exp.achievements.map((item, idx) => (
                    <div
                      key={item.title}
                      className={`group flex flex-col sm:flex-row sm:items-start gap-2.5 sm:gap-5 ${
                        idx === 0
                          ? 'pb-4 sm:pb-5'
                          : idx === exp.achievements.length - 1
                          ? 'pt-4 sm:pt-5'
                          : 'py-4 sm:py-5'
                      }`}
                    >
                      <div className="shrink-0 sm:w-36 pt-0.5">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] text-zinc-200 group-hover:border-emerald-400/30 group-hover:text-emerald-300 transition-colors">
                          {item.highlight && (
                            <Sparkles className="w-3 h-3 text-emerald-400 shrink-0" />
                          )}
                          {item.metric}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-display text-[15px] sm:text-base font-semibold text-zinc-100 mb-1">
                          {item.title}
                        </h4>
                        <p className="text-[13.5px] sm:text-sm text-zinc-400 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Stack used — Mobile/Tablet footer */}
              <div className="lg:hidden mt-6 pt-5 border-t border-white/[0.07]">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500 mb-3">
                  Production Stack
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {exp.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg bg-white/[0.035] border border-white/[0.07] text-[11px] font-mono text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
