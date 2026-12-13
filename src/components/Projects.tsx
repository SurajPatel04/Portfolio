import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Play,
  Network,
  X,
  ChevronDown,
  Layers,
  Cpu,
  AlertTriangle,
  Lightbulb,
} from 'lucide-react';

import aiInterviewImg from '../assets/Ai-Interview.png';
import mainmVideoImg from '../assets/MainmVIdeo.png';
import architectureImg from '../assets/markdown-mainm-Video.png';
import insightFlowImg from '../assets/InsightFlow.png';
import insightFlowArchitectureImg from '../assets/markdown-InsightFlow.png';
import timestampCitationImg from '../assets/timestamp_citation_ux.png';

const GithubIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

interface DeepDive {
  problemStatement?: string;
  architectureImg?: string;
  timestampUxImg?: string;
  decisions?: { title: string; text: string }[];
  challenges?: { title: string; text: string }[];
}

interface Project {
  id: number;
  featured?: boolean;
  category: string;
  tagline: string;
  title: string;
  image: string;
  sourceLink?: string;
  liveLink?: string;
  demoLink?: string;
  metrics: string[];
  bullets: string[];
  techStack: string[];
  status: string;
  deepDive?: DeepDive;
}

const projectsData: Project[] = [
  {
    id: 1,
    featured: true,
    category: 'Multimodal RAG · Agentic Memory',
    title: 'InsightFlow RAG Platform',
    tagline:
      'Conversational intelligence over PDFs, audio, and video with seekable timestamp citations and semantic caching.',
    image: insightFlowImg,
    sourceLink: 'https://github.com/SurajPatel04/ai-multimedia-rag-app',
    liveLink: 'https://insightflow.surajpatel.dev/',
    metrics: ['Two-Phase Ingestion', '≥95% Redis Semantic Cache', 'Timestamped Citations'],
    bullets: [
      'Architected a multi-modal RAG platform (FastAPI + LangGraph + FAISS) enabling semantic search over PDFs, audio, and video with AI-generated answers and clickable media timestamp citations.',
      'Designed a cost-efficient two-phase ingestion pipeline that stages files in MongoDB before confirmation, eliminating unnecessary embedding costs for cancelled uploads.',
      'Built agentic conversation memory using LangGraph with auto-triggered summarization to condense history when token thresholds are exceeded, enabling indefinitely long sessions.',
      'Implemented Redis semantic caching with cosine similarity matching (≥95% threshold) to stream cached responses instantly, bypassing the LLM entirely for near-duplicate queries.',
      'Integrated Deepgram transcription with timestamped utterance chunking, surfacing precise [start - end] citations seekable via a plyr-react media player.',
      'Deployed on GCP using Docker and Docker Compose, with GitHub Actions CI/CD pipeline to build and push images to Docker Hub.',
    ],
    techStack: [
      'React',
      'Tailwind CSS',
      'Shadcn UI',
      'FastAPI',
      'LangGraph',
      'MongoDB',
      'FAISS',
      'Supabase',
      'Deepgram',
      'OpenAI',
      'Gemini',
      'Redis',
      'SSE',
      'JWT Auth',
      'Docker',
      'GitHub Actions',
    ],
    status: 'COMPLETED',
    deepDive: {
      problemStatement:
        'Most RAG tools treat upload as a one-step process — I wanted to avoid charging users embedding costs for files they might cancel. This led to the intentional design of the two-phase ingestion pipeline.',
      architectureImg: insightFlowArchitectureImg,
      timestampUxImg: timestampCitationImg,
      decisions: [
        {
          title: 'FAISS over Managed Vector DB',
          text: 'Chose FAISS for zero-latency local retrieval and to eliminate cloud database costs during development and scale testing.',
        },
        {
          title: 'LangGraph over plain LangChain',
          text: "Required cyclic execution and persistent state for long-term memory and auto-summarization, which plain DAGs couldn't support.",
        },
        {
          title: '95% Cosine Similarity Threshold',
          text: 'Calibrated to aggressively cache exact and highly similar phrasing without sacrificing context specificity.',
        },
      ],
      challenges: [
        {
          title: 'Long-context Memory without Token Bloat',
          text: 'Solved token bloat by triggering background summarization nodes in LangGraph when message count or token usage thresholds are exceeded.',
        },
        {
          title: 'Multi-modal Chunking Strategies',
          text: 'Engineered separate chunking strategies: text splitting for PDFs vs. timestamped utterance chunking for Deepgram audio/video transcripts.',
        },
      ],
    },
  },
  {
    id: 2,
    category: 'Real-Time Voice · WebRTC',
    title: 'AI Interview Platform',
    tagline:
      'Low-latency voice interview simulator generating adaptive resume-aware questions with streaming TTS.',
    image: aiInterviewImg,
    sourceLink: 'https://github.com/SurajPatel04/AI-Interview',
    liveLink: 'https://interview.surajpatel.dev/',
    metrics: ['~8–10s → ~3–6s Latency', 'WebRTC + Socket.io', 'Redis Context Cache'],
    bullets: [
      'Engineered a real-time AI interview system (React + Node.js + MongoDB) with WebRTC and Socket.io, enabling low-latency voice interactions with streaming audio and TTS.',
      'Reduced next-question API latency from ~8–10s → ~3–6s by caching interview context and responses in Redis, avoiding redundant LLM calls on each user interaction.',
      'Built context-aware interview workflows using LangChain and Gemini, generating questions dynamically from resumes, selected skills, and live user responses.',
      'Developed a production-ready backend with Node.js and MongoDB supporting authentication, interview history, and the end-to-end interview pipeline.',
      'Deployed on GCP using Docker and Docker Compose, with GitHub Actions CI/CD pipeline to build and push images to Docker Hub.',
    ],
    techStack: [
      'React',
      'Material UI',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Redis',
      'LangChain',
      'WebSockets',
      'JWT Auth',
      'Docker',
      'GCP',
      'GCP TTS / Piper',
      'GitHub Actions',
    ],
    status: 'COMPLETED',
  },
  {
    id: 3,
    category: 'Multi-Agent Pipeline · Codegen',
    title: 'AI Manim Video Gen',
    tagline:
      'Autonomous multi-agent LangGraph pipeline transforming natural-language prompts into rendered math animations.',
    image: mainmVideoImg,
    demoLink: 'https://www.youtube.com/watch?v=yanGT_wRSms',
    sourceLink: 'https://github.com/SurajPatel04/manimVideoGenerate',
    metrics: ['~60% → 90%+ Success', 'Self-Healing Repair Loop', 'Celery + Redis Queue'],
    bullets: [
      'Built an end-to-end AI pipeline (React + FastAPI + MongoDB) that converts text prompts into rendered Manim animations.',
      'Designed a multi-agent LangGraph workflow with query validation, description expansion, code generation, and self-healing repair loops boosting execution success from ~60% → 90%+.',
      'Implemented a Celery + Redis async task queue for concurrent CPU-intensive renders, significantly improving stability under load.',
      'Deployed on GCP using Docker and Docker Compose, with GitHub Actions CI/CD pipeline to build and push images to Docker Hub, utilizing Supabase for robust video storage.',
    ],
    techStack: [
      'React',
      'Shadcn UI',
      'FastAPI',
      'LangGraph',
      'LangChain',
      'LangSmith',
      'Celery',
      'MongoDB (Beanie)',
      'Redis',
      'JWT / OAuth',
      'Docker',
      'GCP',
      'GitHub Actions',
      'Supabase',
    ],
    status: 'COMPLETED',
    deepDive: {
      architectureImg: architectureImg,
    },
  },
];

function BrowserFrame({
  src,
  alt,
  urlLabel,
}: {
  src: string;
  alt: string;
  urlLabel: string;
}) {
  return (
    <div className="relative w-full min-w-0 rounded-2xl overflow-hidden border border-white/[0.08] bg-[#06090F] shadow-2xl">
      {/* Minimal browser chrome */}
      <div className="flex items-center justify-between gap-2 px-3 py-2 bg-[#121216] border-b border-white/[0.06]">
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="w-2.5 h-2.5 rounded-full bg-zinc-700/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-zinc-700/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-zinc-700/80" />
        </div>
        <span className="font-mono text-[10px] tracking-wider text-zinc-500 truncate min-w-0 flex-1 text-center">
          {urlLabel}
        </span>
        <span className="w-6 shrink-0" />
      </div>
      <div className="relative aspect-[16/9] overflow-hidden bg-[#05080D] flex items-center justify-center">
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-contain object-center transition-transform duration-700 ease-out group-hover:scale-[1.025]"
        />
        <div className="absolute inset-0 ring-1 ring-inset ring-white/[0.04] pointer-events-none" />
      </div>
    </div>
  );
}

function ProjectDetailsModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (project) {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
      window.addEventListener('keydown', handleEscape);
    } else {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      window.removeEventListener('keydown', handleEscape);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && project.deepDive && (
        <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/82 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-5xl max-h-[92dvh] sm:max-h-[90vh] bg-[#101014] border-t sm:border border-white/[0.12] rounded-t-3xl sm:rounded-3xl shadow-[0_32px_90px_rgba(0,0,0,0.85)] overflow-hidden flex flex-col"
          >
            {/* Mobile drag handle indicator */}
            <div className="sm:hidden flex justify-center pt-2.5 pb-1 bg-[#131318]">
              <span className="w-10 h-1 rounded-full bg-white/20" />
            </div>

            {/* Header */}
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 sm:px-8 sm:py-5 border-b border-white/[0.08] bg-[#131318] shrink-0">
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-400">
                  System Architecture
                </p>
                <h3 className="font-display text-base sm:text-xl font-bold text-zinc-100 truncate mt-0.5">
                  {project.title}
                </h3>
              </div>
              <button
                onClick={onClose}
                className="w-10 h-10 rounded-full bg-white/[0.06] hover:bg-white/[0.14] border border-white/[0.08] flex items-center justify-center text-zinc-300 hover:text-zinc-100 active:scale-95 transition-all cursor-pointer shrink-0"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="overflow-y-auto px-4 py-5 sm:p-8 space-y-6 sm:space-y-8 custom-scrollbar pb-8">
              {project.deepDive.problemStatement && (
                <div className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-5 sm:p-6">
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-emerald-300 mb-2.5">
                    <Lightbulb className="w-3.5 h-3.5" />
                    <span>Design Rationale</span>
                  </div>
                  <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                    {project.deepDive.problemStatement}
                  </p>
                </div>
              )}

              {project.deepDive.architectureImg && (
                <div>
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400 mb-3">
                    <Layers className="w-3.5 h-3.5 text-zinc-400" />
                    <span>High-Level System Diagram</span>
                  </div>
                  <div className="rounded-2xl bg-[#09090B] border border-white/[0.08] p-3 sm:p-5 flex justify-center">
                    <img
                      src={project.deepDive.architectureImg}
                      alt={`${project.title} System Architecture`}
                      className="max-w-full rounded-xl"
                    />
                  </div>
                </div>
              )}

              {project.deepDive.decisions && project.deepDive.decisions.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400 mb-3">
                    <Cpu className="w-3.5 h-3.5 text-zinc-400" />
                    <span>Key Architectural Decisions</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {project.deepDive.decisions.map((decision) => (
                      <div
                        key={decision.title}
                        className="rounded-2xl bg-[#15151A] border border-white/[0.07] p-5"
                      >
                        <h4 className="font-display text-sm font-semibold text-zinc-100 mb-2">
                          {decision.title}
                        </h4>
                        <p className="text-xs sm:text-[13px] text-zinc-400 leading-relaxed">
                          {decision.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {project.deepDive.challenges && project.deepDive.challenges.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400 mb-3">
                    <AlertTriangle className="w-3.5 h-3.5 text-zinc-400" />
                    <span>Engineering Challenges Solved</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {project.deepDive.challenges.map((challenge) => (
                      <div
                        key={challenge.title}
                        className="rounded-2xl bg-[#15151A] border border-white/[0.07] p-5"
                      >
                        <h4 className="font-display text-sm font-semibold text-zinc-100 mb-2">
                          {challenge.title}
                        </h4>
                        <p className="text-xs sm:text-[13px] text-zinc-400 leading-relaxed">
                          {challenge.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {project.deepDive.timestampUxImg && (
                <div>
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400 mb-3">
                    <span>Media Timestamp Citation UX</span>
                  </div>
                  <div className="rounded-2xl bg-[#09090B] border border-white/[0.08] p-3 sm:p-5 flex justify-center">
                    <img
                      src={project.deepDive.timestampUxImg}
                      alt="Timestamp Citation UX"
                      className="max-w-full rounded-xl"
                    />
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [expandedIds, setExpandedIds] = useState<number[]>([]);
  const [expandedStackIds, setExpandedStackIds] = useState<number[]>([]);

  const toggleExpand = (id: number) => {
    setExpandedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const toggleStack = (id: number) => {
    setExpandedStackIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const featuredProject = projectsData[0];
  const secondaryProjects = projectsData.slice(1);

  return (
    <section
      id="projects"
      className="relative py-14 sm:py-20 md:py-28 bg-[#09090B] border-t border-white/[0.06] overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 md:mb-16"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 mb-3">
              <span className="text-emerald-400">03</span> / Selected Engineering Work
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.03em] text-zinc-100 leading-tight">
              Featured{' '}
              <span className="font-serif italic font-normal text-zinc-300 text-[1.12em]">
                Projects
              </span>
            </h2>
          </div>
          <p className="text-sm text-zinc-400 max-w-sm leading-relaxed md:text-right">
            Production-grade AI platforms architected from first principles — complete with caching,
            streaming, and CI/CD.
          </p>
        </motion.div>

        {/* Flagship Featured Project */}
        <motion.article
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="group atelier-card rounded-3xl p-4 sm:p-7 lg:p-9 mb-6 lg:mb-8 overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
            {/* Left Media Preview */}
            <div className="lg:col-span-6 min-w-0 flex flex-col gap-4">
              <BrowserFrame
                src={featuredProject.image}
                alt={featuredProject.title}
                urlLabel="insightflow.surajpatel.dev"
              />
              <div className="flex flex-wrap gap-2">
                {featuredProject.metrics.map((m) => (
                  <span
                    key={m}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/[0.08] border border-emerald-400/20 font-mono text-[11px] text-emerald-300"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    {m}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Project Case Study */}
            <div className="lg:col-span-6 min-w-0 flex flex-col h-full">
              <div className="flex items-center justify-between gap-3 mb-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500">
                  Flagship · {featuredProject.category}
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-100 mb-3">
                {featuredProject.title}
              </h3>

              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed mb-5">
                {featuredProject.tagline}
              </p>

              {/* Key Highlights (expandable) */}
              <ul className="space-y-2.5 text-sm text-zinc-400 leading-relaxed mb-4">
                {(expandedIds.includes(featuredProject.id)
                  ? featuredProject.bullets
                  : featuredProject.bullets.slice(0, 3)
                ).map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-zinc-500 mt-2 shrink-0" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              {featuredProject.bullets.length > 3 && (
                <button
                  onClick={() => toggleExpand(featuredProject.id)}
                  className="self-start inline-flex items-center gap-1.5 font-mono text-xs text-zinc-300 hover:text-white mb-6 cursor-pointer transition-colors"
                >
                  <span>
                    {expandedIds.includes(featuredProject.id)
                      ? 'Show fewer details'
                      : `Read ${featuredProject.bullets.length - 3} more technical highlights`}
                  </span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      expandedIds.includes(featuredProject.id) ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              )}

              {/* Tech Stack */}
              <div className="pt-5 border-t border-white/[0.07] mb-6">
                <div className="flex flex-wrap gap-1.5">
                  {featuredProject.techStack.map((tech, idx) => (
                    <span
                      key={tech}
                      className={`px-2.5 py-1 rounded-lg bg-white/[0.035] border border-white/[0.06] font-mono text-[11px] text-zinc-300 ${
                        idx >= 6 && !expandedStackIds.includes(featuredProject.id)
                          ? 'hidden sm:inline-flex'
                          : ''
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                  {featuredProject.techStack.length > 6 && (
                    <button
                      type="button"
                      onClick={() => toggleStack(featuredProject.id)}
                      className="sm:hidden px-2.5 py-1 rounded-lg bg-white/[0.06] border border-white/[0.12] font-mono text-[11px] text-emerald-300 cursor-pointer"
                    >
                      {expandedStackIds.includes(featuredProject.id)
                        ? 'Less'
                        : `+${featuredProject.techStack.length - 6} more`}
                    </button>
                  )}
                </div>
              </div>

              {/* Action Row */}
              <div className="mt-auto flex flex-wrap items-center gap-2.5 sm:gap-3">
                {featuredProject.deepDive && (
                  <button
                    onClick={() => setSelectedProject(featuredProject)}
                    className="min-h-[42px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-zinc-100 hover:bg-white text-zinc-950 font-semibold text-xs sm:text-sm tracking-tight transition-all active:scale-95 cursor-pointer"
                  >
                    <Network className="w-4 h-4" />
                    <span>Architecture</span>
                  </button>
                )}
                {featuredProject.sourceLink && (
                  <a
                    href={featuredProject.sourceLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[42px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.1] hover:border-white/[0.2] text-zinc-200 font-semibold text-xs sm:text-sm tracking-tight transition-all active:scale-95"
                  >
                    <GithubIcon className="w-4 h-4" />
                    <span>Source</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </motion.article>

        {/* Secondary Case-Study Grid (2 Columns) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {secondaryProjects.map((project, index) => {
            const isExpanded = expandedIds.includes(project.id);
            const visibleBullets = isExpanded ? project.bullets : project.bullets.slice(0, 3);
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group min-w-0 w-full atelier-card rounded-3xl p-4 sm:p-7 flex flex-col h-full overflow-hidden"
              >
                <BrowserFrame
                  src={project.image}
                  alt={project.title}
                  urlLabel={
                    project.id === 2
                      ? 'interview.surajpatel.dev'
                      : 'github.com/SurajPatel04/manimVideoGenerate'
                  }
                />

                <div className="flex flex-wrap gap-2 mt-4 mb-5">
                  {project.metrics.map((m) => (
                    <span
                      key={m}
                      className="px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] font-mono text-[10px] sm:text-[11px] text-zinc-300"
                    >
                      {m}
                    </span>
                  ))}
                </div>

                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500 mb-1.5">
                  {project.category}
                </p>

                <h3 className="font-display text-2xl font-bold tracking-tight text-zinc-100 mb-2.5">
                  {project.title}
                </h3>

                <p className="text-sm text-zinc-300 leading-relaxed mb-4">{project.tagline}</p>

                <ul className="space-y-2.5 text-sm text-zinc-400 leading-relaxed mb-4 flex-grow">
                  {visibleBullets.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-zinc-500 mt-2 shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {project.bullets.length > 3 && (
                  <button
                    onClick={() => toggleExpand(project.id)}
                    className="self-start inline-flex items-center gap-1.5 font-mono text-xs text-zinc-300 hover:text-white mb-5 cursor-pointer transition-colors"
                  >
                    <span>
                      {isExpanded
                        ? 'Show less'
                        : `Read ${project.bullets.length - 3} more highlight${
                            project.bullets.length - 3 > 1 ? 's' : ''
                          }`}
                    </span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                )}

                {/* Stack */}
                <div className="pt-5 border-t border-white/[0.07] mb-6">
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech, idx) => (
                      <span
                        key={tech}
                        className={`px-2.5 py-1 rounded-lg bg-white/[0.035] border border-white/[0.06] font-mono text-[11px] text-zinc-300 ${
                          idx >= 6 && !expandedStackIds.includes(project.id)
                            ? 'hidden sm:inline-flex'
                            : ''
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 6 && (
                      <button
                        type="button"
                        onClick={() => toggleStack(project.id)}
                        className="sm:hidden px-2.5 py-1 rounded-lg bg-white/[0.06] border border-white/[0.12] font-mono text-[11px] text-emerald-300 cursor-pointer"
                      >
                        {expandedStackIds.includes(project.id)
                          ? 'Less'
                          : `+${project.techStack.length - 6} more`}
                      </button>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-auto flex flex-wrap items-center gap-2.5">
                  {project.demoLink && (
                    <a
                      href={project.demoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[42px] inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-zinc-100 hover:bg-white text-zinc-950 font-semibold text-xs sm:text-sm tracking-tight transition-all active:scale-95"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Watch Demo</span>
                    </a>
                  )}
                  {project.deepDive && (
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="min-h-[42px] inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.12] hover:border-white/[0.22] text-zinc-100 font-semibold text-xs sm:text-sm tracking-tight transition-all active:scale-95 cursor-pointer"
                    >
                      <Network className="w-3.5 h-3.5" />
                      <span>Architecture</span>
                    </button>
                  )}
                  {project.sourceLink && (
                    <a
                      href={project.sourceLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[42px] inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.1] hover:border-white/[0.2] text-zinc-200 font-semibold text-xs sm:text-sm tracking-tight transition-all active:scale-95"
                    >
                      <GithubIcon className="w-3.5 h-3.5" />
                      <span>Source</span>
                    </a>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <ProjectDetailsModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
