import { motion } from 'motion/react';
import { GraduationCap, Calendar, MapPin } from 'lucide-react';

const EDUCATION = [
  {
    level: 'Postgraduate',
    degree: 'Master of Computer Applications (MCA)',
    institution: 'Amity University Online',
    location: 'Noida, India',
    period: 'Jul 2024 – Jun 2026',
    focus: 'Advanced Software Engineering, Distributed Systems & Applied AI',
  },
  {
    level: 'Undergraduate',
    degree: 'Bachelor of Science',
    institution: 'Lucknow Christian College',
    location: 'Lucknow, India',
    period: 'Jul 2021 – Jun 2024',
    focus: 'Computer Science & Quantitative Foundations',
  },
];

export default function Education() {
  return (
    <section
      id="education"
      className="relative py-14 sm:py-20 md:py-28 bg-[#0C0C0F] border-t border-white/[0.06] overflow-x-clip"
    >
      <motion.div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 md:mb-16">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 mb-3">
              <span className="text-emerald-400">04</span> / Academic Background
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.03em] text-zinc-100 leading-tight">
              Formal{' '}
              <span className="font-serif italic font-normal text-zinc-300 text-[1.12em]">
                Education
              </span>
            </h2>
          </div>
          <p className="text-sm text-zinc-400 max-w-sm leading-relaxed md:text-right">
            Computer science and engineering foundations backing my production backend and AI work.
          </p>
        </div>

        {/* Education Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-7">
          {EDUCATION.map((edu, index) => (
            <motion.article
              key={edu.degree}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group min-w-0 atelier-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-6 hover:-translate-y-1"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.08] group-hover:border-emerald-400/30 flex items-center justify-center text-zinc-300 group-hover:text-emerald-300 transition-colors shrink-0">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
                      {edu.level}
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-300/90 bg-emerald-500/[0.08] border border-emerald-400/20 px-3 py-1 rounded-full">
                    <Calendar className="w-3 h-3 shrink-0" />
                    {edu.period}
                  </span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-zinc-100 leading-snug">
                  {edu.degree}
                </h3>

                <p className="text-sm sm:text-base text-zinc-300 font-medium mt-2">
                  {edu.institution}
                </p>

                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mt-3">
                  {edu.focus}
                </p>
              </div>

              <div className="pt-4 border-t border-white/[0.06] flex items-center gap-2 text-xs font-mono text-zinc-500">
                <MapPin className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                <span>{edu.location}</span>
              </div>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
