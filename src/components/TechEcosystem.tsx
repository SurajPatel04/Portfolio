import { motion, AnimatePresence } from 'motion/react';
import { CodeXml, Layers, Server, Database, BrainCircuit, Terminal, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import {
  SiTypescript,
  SiPython,
  SiJavascript,
  SiReact,
  SiTailwindcss,
  SiHtml5,
  SiNodedotjs,
  SiFastapi,
  SiPostgresql,
  SiMongodb,
  SiRedis,
  SiOpenai,
  SiGooglecloud,
  SiDocker,
  SiGithubactions,
} from 'react-icons/si';
import { FaNetworkWired, FaBrain, FaDatabase } from 'react-icons/fa';

const technologies = [
  {
    title: 'AI & Agentic',
    subtitle: 'Stateful orchestration, RAG & LLM pipelines',
    badge: 'Core Specialty',
    featured: true,
    icon: BrainCircuit,
    items: [
      { name: 'LangChain / LangGraph', icon: FaBrain },
      { name: 'OpenAI / Anthropic APIs', icon: SiOpenai },
      { name: 'Vector DBs / RAG', icon: FaDatabase },
    ],
  },
  {
    title: 'Backend',
    subtitle: 'Real-time streaming & resilient APIs',
    icon: Server,
    items: [
      { name: 'Node.js / Express', icon: SiNodedotjs },
      { name: 'FastAPI', icon: SiFastapi },
      { name: 'REST APIs / WebSockets', icon: FaNetworkWired },
    ],
  },
  {
    title: 'Languages',
    subtitle: 'Type-safe full-stack foundations',
    icon: CodeXml,
    items: [
      { name: 'TypeScript', icon: SiTypescript },
      { name: 'Python', icon: SiPython },
      { name: 'JavaScript', icon: SiJavascript },
    ],
  },
  {
    title: 'Frontend',
    subtitle: 'Responsive & interactive interfaces',
    icon: Layers,
    items: [
      { name: 'React / Redux', icon: SiReact },
      { name: 'Tailwind CSS', icon: SiTailwindcss },
      { name: 'HTML5 / CSS3', icon: SiHtml5 },
    ],
  },
  {
    title: 'Databases',
    subtitle: 'Transactional storage & semantic caching',
    icon: Database,
    items: [
      { name: 'PostgreSQL', icon: SiPostgresql },
      { name: 'MongoDB', icon: SiMongodb },
      { name: 'Redis (Caching/Store)', icon: SiRedis },
    ],
  },
  {
    title: 'DevOps & Cloud',
    subtitle: 'Containerized CI/CD & cloud deployment',
    icon: Terminal,
    items: [
      { name: 'GCP (Google Cloud)', icon: SiGooglecloud },
      { name: 'Docker / Containers', icon: SiDocker },
      { name: 'GitHub Actions CI/CD', icon: SiGithubactions },
    ],
  },
];

export default function TechEcosystem() {
  const [openItems, setOpenItems] = useState<number[]>([0, 1]);
  const isAllOpen = openItems.length === technologies.length;

  const toggleAll = () => {
    setOpenItems(isAllOpen ? [] : technologies.map((_, i) => i));
  };

  const toggleItem = (index: number) => {
    setOpenItems((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  return (
    <section
      id="tech"
      className="relative py-14 sm:py-20 md:py-28 bg-[#09090B] border-t border-white/[0.06] overflow-x-clip"
    >
      <motion.div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 md:mb-16">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 mb-3">
              <span className="text-emerald-400">01</span> / Technical Stack
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.03em] text-zinc-100 leading-tight">
              Systems &amp;{' '}
              <span className="font-serif italic font-normal text-zinc-300 text-[1.12em]">
                Capabilities
              </span>
            </h2>
          </div>

          <div className="flex items-center justify-between md:justify-end gap-4">
            <p className="text-sm text-zinc-400 max-w-sm leading-relaxed hidden md:block text-right">
              End-to-end production stack spanning agentic AI workflows, streaming backends, and cloud infrastructure.
            </p>
            <button
              onClick={toggleAll}
              className="md:hidden font-mono text-xs uppercase tracking-wider text-zinc-300 hover:text-white px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] transition-colors cursor-pointer"
            >
              {isAllOpen ? 'Collapse All' : 'Expand All'}
            </button>
          </div>
        </div>

        {/* Desktop Architectural Bento Grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {technologies.map((tech, index) => (
            <motion.div
              key={tech.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className={`group relative rounded-2xl p-6 lg:p-7 overflow-hidden transition-all duration-300 ${
                tech.featured
                  ? 'bg-gradient-to-b from-[#151817] to-[#101014] border border-emerald-400/20 hover:border-emerald-400/40 shadow-[0_20px_50px_-25px_rgba(52,211,153,0.18)]'
                  : 'atelier-card hover:-translate-y-1'
              }`}
            >
              {/* Subtle top hairline accent for featured card */}
              {tech.featured && (
                <div
                  className="absolute inset-x-0 top-0 h-px pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(90deg, transparent, rgba(52,211,153,0.6), transparent)',
                  }}
                />
              )}

              <div className="relative z-10 flex flex-col h-full">
                <div className="flex items-start justify-between gap-3 mb-5">
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center border transition-colors duration-300 ${
                        tech.featured
                          ? 'bg-emerald-500/10 border-emerald-400/25 text-emerald-300'
                          : 'bg-white/[0.04] border-white/[0.08] text-zinc-300 group-hover:text-zinc-100 group-hover:border-white/[0.16]'
                      }`}
                    >
                      <tech.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold tracking-tight text-zinc-100">
                        {tech.title}
                      </h3>
                      <p className="text-xs text-zinc-500 mt-0.5">{tech.subtitle}</p>
                    </div>
                  </div>
                  {tech.badge && (
                    <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-400/20">
                      {tech.badge}
                    </span>
                  )}
                </div>

                <div className="mt-auto pt-4 border-t border-white/[0.06] flex flex-col gap-2.5">
                  {tech.items.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-white/[0.025] border border-white/[0.05] group-hover:border-white/[0.09] hover:bg-white/[0.05] transition-all duration-200"
                    >
                      <item.icon
                        className={`w-4 h-4 shrink-0 transition-colors ${
                          tech.featured
                            ? 'text-emerald-300/90'
                            : 'text-zinc-400 group-hover:text-zinc-200'
                        }`}
                      />
                      <span className="text-sm font-medium text-zinc-200">{item.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile Sleek Accordion */}
        <div className="md:hidden flex flex-col gap-3">
          {technologies.map((tech, index) => {
            const isOpen = openItems.includes(index);
            return (
              <div
                key={tech.title}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  tech.featured
                    ? 'bg-[#121514] border-emerald-400/20'
                    : isOpen
                    ? 'bg-[#131318] border-white/[0.14]'
                    : 'bg-[#101014] border-white/[0.07]'
                }`}
              >
                <button
                  onClick={() => toggleItem(index)}
                  className="w-full min-h-[60px] flex items-center justify-between px-4 py-3.5 text-left cursor-pointer focus:outline-none active:bg-white/[0.02]"
                >
                  <div className="flex items-center gap-3 min-w-0 pr-3">
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border ${
                        tech.featured
                          ? 'bg-emerald-500/10 border-emerald-400/20 text-emerald-300'
                          : 'bg-white/[0.04] border-white/[0.08] text-zinc-300'
                      }`}
                    >
                      <tech.icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-display font-semibold text-sm text-zinc-100">
                          {tech.title}
                        </span>
                        {tech.badge && (
                          <span className="font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-400/20">
                            Core
                          </span>
                        )}
                      </div>
                      {!isOpen && (
                        <p className="text-xs text-zinc-500 truncate mt-0.5">
                          {tech.items.map((i) => i.name).join(' · ')}
                        </p>
                      )}
                    </div>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 text-zinc-400 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-zinc-100' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                    >
                      <div className="px-4 pb-4 pt-3 flex flex-wrap gap-2 border-t border-white/[0.05]">
                        {tech.items.map((item) => (
                          <div
                            key={item.name}
                            className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-white/[0.035] border border-white/[0.06]"
                          >
                            <item.icon className="w-3.5 h-3.5 text-emerald-300/80 shrink-0" />
                            <span className="text-xs font-medium text-zinc-200">{item.name}</span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
