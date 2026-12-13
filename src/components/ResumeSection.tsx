import { useState } from 'react';
import { motion } from 'motion/react';
import { Download, ExternalLink, Mail, MapPin, FileText } from 'lucide-react';
import resumePdf from '../assets/SurajPatelResume.pdf';

type ResumeTab = 'all' | 'experience' | 'projects' | 'skills';

const TABS: { id: ResumeTab; label: string }[] = [
  { id: 'all', label: 'Full View' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills & Edu' },
];

export default function ResumeSection() {
  const [activeTab, setActiveTab] = useState<ResumeTab>('all');

  const showSection = (section: Exclude<ResumeTab, 'all'>) =>
    activeTab === 'all' || activeTab === section;

  return (
    <section
      id="resume"
      className="relative py-14 sm:py-20 md:py-28 bg-[#0C0C0F] border-t border-white/[0.06] overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Intro & Actions */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 min-w-0 lg:sticky lg:top-28"
          >
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 mb-3">
              <span className="text-emerald-400">06</span> / Curriculum Vitae
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.03em] text-zinc-100 leading-tight mb-5">
              Interactive{' '}
              <span className="font-serif italic font-normal text-zinc-300 text-[1.12em]">
                Resume
              </span>
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed mb-8 max-w-md">
              A concise, ATS-optimized overview of my full-stack engineering experience, agentic AI
              systems, technical stack, and academic background.
            </p>

            {/* Quick Dossier Summary */}
            <div className="rounded-2xl bg-[#101014] border border-white/[0.07] p-5 mb-8 space-y-3 text-sm">
              <div className="flex items-center justify-between gap-3">
                <span className="text-zinc-500 font-mono text-xs uppercase tracking-wider">Role</span>
                <span className="text-zinc-200 font-medium">Full Stack AI Engineer</span>
              </div>
              <div className="h-px bg-white/[0.06]" />
              <div className="flex items-center justify-between gap-3">
                <span className="text-zinc-500 font-mono text-xs uppercase tracking-wider">Location</span>
                <span className="text-zinc-200 font-medium">Noida, UP, India</span>
              </div>
              <div className="h-px bg-white/[0.06]" />
              <div className="flex items-center justify-between gap-3">
                <span className="text-zinc-500 font-mono text-xs uppercase tracking-wider">Format</span>
                <span className="text-zinc-200 font-mono text-xs">PDF · Single-Page ATS</span>
              </div>
            </div>

            {/* Download / View Actions */}
            <div className="grid grid-cols-2 sm:flex items-center gap-2.5 sm:gap-3">
              <a
                href={resumePdf}
                download="Suraj_Patel_Resume.pdf"
                className="min-h-[46px] inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-3 sm:py-3.5 rounded-full bg-zinc-100 hover:bg-white text-zinc-950 font-semibold text-[13px] sm:text-sm tracking-tight transition-all active:scale-95 shadow-[0_8px_24px_-8px_rgba(255,255,255,0.3)] whitespace-nowrap"
              >
                <Download className="w-4 h-4 shrink-0" />
                <span>Download PDF</span>
              </a>
              <a
                href={resumePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[46px] inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-3 sm:py-3.5 rounded-full bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.1] hover:border-white/[0.2] text-zinc-200 font-semibold text-[13px] sm:text-sm tracking-tight transition-all active:scale-95 whitespace-nowrap"
              >
                <ExternalLink className="w-4 h-4 shrink-0" />
                <span>Open PDF</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Interactive Dark Document Sheet */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 min-w-0 w-full"
          >
            <div className="rounded-3xl bg-[#101014] border border-white/[0.1] shadow-[0_30px_80px_-24px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col">
              {/* Document Chrome + Filter Bar */}
              <div className="px-4 sm:px-7 py-3 bg-[#141419] border-b border-white/[0.07] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <div className="flex items-center gap-2 text-zinc-400">
                  <FileText className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="font-mono text-xs text-zinc-300 truncate">
                    Suraj_Patel_Resume.pdf
                  </span>
                </div>

                <div className="flex items-center gap-1 bg-white/[0.03] border border-white/[0.06] rounded-full p-0.5 overflow-x-auto no-scrollbar max-w-full">
                  {TABS.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`shrink-0 px-3 py-1.5 sm:px-2.5 sm:py-1 rounded-full font-mono text-[11px] transition-colors cursor-pointer ${
                        activeTab === tab.id
                          ? 'bg-zinc-100 text-zinc-950 font-semibold'
                          : 'text-zinc-400 hover:text-zinc-200'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sticky Candidate Header */}
              <div className="px-5 sm:px-8 pt-5 pb-4 sm:pt-6 sm:pb-5 border-b border-white/[0.07] bg-[#101014]">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                  <div>
                    <h3 className="font-display text-2xl font-bold tracking-tight text-zinc-100">
                      Suraj Patel
                    </h3>
                    <p className="font-mono text-xs uppercase tracking-[0.16em] text-emerald-400 mt-1">
                      Full Stack + AI Engineer
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-zinc-400">
                    <span className="inline-flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-zinc-500" />
                      surajpatel9390@gmail.com
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                      Noida, Uttar Pradesh, India
                    </span>
                  </div>
                </div>
              </div>

              {/* Scrollable Sheet Body */}
              <div className="relative">
                <div className="max-h-[420px] sm:max-h-[540px] overflow-y-auto px-5 sm:px-8 py-5 sm:py-6 space-y-6 sm:space-y-7 custom-scrollbar">
                  {/* Summary */}
                  {activeTab === 'all' && (
                    <div>
                      <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-400 mb-2.5">
                        Profile Summary
                      </h4>
                      <p className="text-[13px] sm:text-sm text-zinc-300 leading-relaxed">
                        Full Stack Engineer with 1 year of experience building REST APIs and
                        third-party integrations in Python and Node.js, from job-board search to
                        payment gateways and Celery/Redis job pipelines. Cut a search API&apos;s
                        latency from minutes to seconds.
                      </p>
                    </div>
                  )}

                  {/* Skills */}
                  {showSection('skills') && (
                    <div className={activeTab === 'all' ? 'pt-6 border-t border-white/[0.06]' : ''}>
                      <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-400 mb-3">
                        Technical Skills
                      </h4>
                      <div className="space-y-2 text-[13px] text-zinc-400 leading-relaxed">
                        <p>
                          <span className="font-semibold text-zinc-200">
                            Languages &amp; Frontend:
                          </span>{' '}
                          JavaScript, TypeScript, Python, React, Redux, HTML5, CSS3
                        </p>
                        <p>
                          <span className="font-semibold text-zinc-200">Backend:</span> Node.js,
                          Express.js, FastAPI, REST APIs, JWT, OAuth 2.0
                        </p>
                        <p>
                          <span className="font-semibold text-zinc-200">
                            Databases &amp; Caching:
                          </span>{' '}
                          PostgreSQL, SQL, MongoDB, Redis, Vector DB
                        </p>
                        <p>
                          <span className="font-semibold text-zinc-200">AI:</span> LangChain,
                          LangGraph, LangSmith, RAG
                        </p>
                        <p>
                          <span className="font-semibold text-zinc-200">Tools &amp; DevOps:</span>{' '}
                          AWS (S3), GCP, Docker, Git, GitHub Actions, Linux, Bash/Shell, Celery
                        </p>
                        <p>
                          <span className="font-semibold text-zinc-200">Core Fundamentals:</span>{' '}
                          Data Structures &amp; Algorithms, Object-Oriented Programming (OOP),
                          System Design
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Experience */}
                  {showSection('experience') && (
                    <div className={activeTab === 'all' ? 'pt-6 border-t border-white/[0.06]' : ''}>
                      <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-400 mb-4">
                        Professional Experience
                      </h4>

                      <div className="space-y-6">
                        {/* LandNextRole */}
                        <div>
                          <div className="flex flex-wrap justify-between items-baseline gap-2">
                            <div>
                              <h5 className="font-semibold text-zinc-100 text-sm">
                                Full Stack AI Engineer
                              </h5>
                              <p className="text-zinc-400 text-xs mt-0.5">LandNextRole</p>
                            </div>
                            <span className="font-mono text-[11px] text-emerald-400">
                              Aug 2026 – Present
                            </span>
                          </div>
                          <ul className="mt-3 space-y-2 text-[13px] text-zinc-400 leading-relaxed">
                            <li>
                              • Built a stateful AI career discovery API with Python, FastAPI, and
                              LangGraph, using PostgreSQL checkpointing and rolling conversation
                              summaries to preserve candidate context across turns while bounding
                              LLM token usage.
                            </li>
                            <li>
                              • Built a text-to-video pipeline using LangGraph, Deepgram, and
                              Remotion to automate scene planning, narration, and rendering of
                              captioned MP4s from reusable scene templates.
                            </li>
                            <li>
                              • Prevented duplicate video generation by combining
                              PostgreSQL/pgvector semantic search with LLM verification, backed by
                              FastAPI and Celery/Redis queues supporting priority scheduling,
                              progress tracking, and resumable renders.
                            </li>
                            <li>
                              • Improved career-path job matching by searching job boards in
                              parallel, ranking postings by specialization, and batch-screening
                              cached listings to cut AI screening calls by 60% in testing.
                            </li>
                          </ul>
                        </div>

                        {/* Careerboat */}
                        <div className="pt-5 border-t border-white/[0.05]">
                          <div className="flex flex-wrap justify-between items-baseline gap-2">
                            <div>
                              <h5 className="font-semibold text-zinc-100 text-sm">
                                Full Stack Engineer
                              </h5>
                              <p className="text-zinc-400 text-xs mt-0.5">Careerboat</p>
                            </div>
                            <span className="font-mono text-[11px] text-zinc-500">
                              Dec 2025 – Jul 2026
                            </span>
                          </div>
                          <ul className="mt-3 space-y-2 text-[13px] text-zinc-400 leading-relaxed">
                            <li>
                              • Optimized a high-volume job search API by redesigning search queries
                              and ranking algorithms, reducing search latency from 1–5 minutes to
                              5–10 seconds while improving result relevance.
                            </li>
                            <li>
                              • Integrated the Razorpay payment gateway for secure transactions,
                              with custom backend logic for discount coupons.
                            </li>
                            <li>
                              • Cut LLM token consumption by 40% on the AI interview service by
                              architecting stateful Node.js APIs with MongoDB checkpointing and
                              dynamic context summarization across multi-turn sessions.
                            </li>
                            <li>
                              • Reduced time-to-first-audio to ~2s by engineering a real-time
                              streaming layer over Server-Sent Events, AWS S3, and a TTS pipeline
                              that delivered token-by-token responses to the client.
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Projects */}
                  {showSection('projects') && (
                    <div className={activeTab === 'all' ? 'pt-6 border-t border-white/[0.06]' : ''}>
                      <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-400 mb-3">
                        Projects
                      </h4>
                      <div className="space-y-5">
                        <div>
                          <div className="flex flex-wrap justify-between items-baseline gap-2">
                            <div className="flex items-center gap-2">
                              <h5 className="font-semibold text-zinc-100 text-sm">
                                InsightFlow – Multimodal RAG Platform
                              </h5>
                              <span className="text-zinc-600 text-xs">/</span>
                              <a
                                href="https://github.com/SurajPatel04/ai-multimedia-rag-app"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-mono text-[11px] text-emerald-400 hover:underline"
                              >
                                Source
                              </a>
                            </div>
                            <span className="font-mono text-[11px] text-zinc-500">May 2026</span>
                          </div>
                          <ul className="mt-2 space-y-1.5 text-[13px] text-zinc-400 leading-relaxed">
                            <li>
                              • Built a multimodal RAG platform (FastAPI, LangGraph, React, MongoDB,
                              FAISS, Redis, SSE) for Q&amp;A over documents and audio/video, with
                              Deepgram transcripts and clickable citations that jump to the exact
                              second.
                            </li>
                            <li>
                              • Designed a two-phase ingestion flow that promotes uploads only after
                              confirmation and cleans up the rest, eliminating wasted embedding
                              spend on unconfirmed files.
                            </li>
                            <li>
                              • Implemented Redis semantic caching for repeated queries,
                              LangGraph-based conversation memory management, and GCP deployment
                              using Docker and GitHub Actions CI/CD.
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Education & Certs */}
                  {showSection('skills') && (
                    <>
                      <div className="pt-6 border-t border-white/[0.06]">
                        <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-400 mb-3">
                          Education
                        </h4>
                        <div className="space-y-3.5">
                          <div className="flex flex-wrap justify-between items-baseline gap-2">
                            <div>
                              <h5 className="font-semibold text-zinc-100 text-sm">
                                Master of Computer Applications (MCA)
                              </h5>
                              <p className="text-zinc-400 text-xs mt-0.5">
                                Amity University Online · Noida, India
                              </p>
                            </div>
                            <span className="font-mono text-[11px] text-zinc-500">
                              Jul 2024 – Jun 2026
                            </span>
                          </div>
                          <div className="flex flex-wrap justify-between items-baseline gap-2">
                            <div>
                              <h5 className="font-semibold text-zinc-100 text-sm">
                                Bachelor of Science
                              </h5>
                              <p className="text-zinc-400 text-xs mt-0.5">
                                Lucknow Christian College · Lucknow, India
                              </p>
                            </div>
                            <span className="font-mono text-[11px] text-zinc-500">
                              Jul 2021 – Jun 2024
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="pt-6 border-t border-white/[0.06] pb-2">
                        <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-400 mb-3">
                          Certifications
                        </h4>
                        <div className="space-y-3 text-[13px]">
                          <div className="flex flex-wrap justify-between items-baseline gap-2">
                            <div>
                              <span className="font-semibold text-zinc-100">
                                The Fullstack Developer Path
                              </span>
                              <span className="text-zinc-500"> · Scrimba</span>
                            </div>
                            <a
                              href="https://scrimba.com/certificate-cert23wfboWopQ2SSv6pWzVHgSrmSF9gqPYtSWTLot5DwyAxWL1v"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-mono text-[11px] text-emerald-400 hover:underline"
                            >
                              Verify (2025)
                            </a>
                          </div>
                          <div className="flex flex-wrap justify-between items-baseline gap-2">
                            <div>
                              <span className="font-semibold text-zinc-100">Learn React</span>
                              <span className="text-zinc-500"> · Scrimba</span>
                            </div>
                            <a
                              href="https://scrimba.com/certificate-cert24zAwPPowRQV2xfEN2ZiBrLXtw1vJ4YEgPtEU"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-mono text-[11px] text-emerald-400 hover:underline"
                            >
                              Verify (2025)
                            </a>
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </div>

                {/* Subtle Bottom Fade */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#101014] to-transparent" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
