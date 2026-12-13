import { motion } from 'motion/react';
import { ArrowUpRight, Award } from 'lucide-react';
import fullStackImg from '../assets/FullStack.png';
import reactImg from '../assets/React.png';

const certs = [
  {
    title: 'Full Stack Developer Path',
    issuer: 'Scrimba',
    year: '2025',
    credentialType: 'Verified Specialization',
    img: fullStackImg,
    link: 'https://scrimba.com/certificate-cert23wfboWopQ2SSv6pWzVHgSrmSF9gqPYtSWTLot5DwyAxWL1v',
  },
  {
    title: 'Learn React',
    issuer: 'Scrimba',
    year: '2025',
    credentialType: 'Verified Certificate',
    img: reactImg,
    link: 'https://scrimba.com/certificate-cert24zAwPPowRQV2xfEN2ZiBrLXtw1vJ4YEgPtEU',
  },
];

export default function Certifications() {
  return (
    <section
      id="certifications"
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
              <span className="text-emerald-400">05</span> / Verified Credentials
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.03em] text-zinc-100 leading-tight">
              Certifications &amp;{' '}
              <span className="font-serif italic font-normal text-zinc-300 text-[1.12em]">
                Training
              </span>
            </h2>
          </div>
          <p className="text-sm text-zinc-400 max-w-sm leading-relaxed md:text-right">
            Verified full-stack engineering and frontend architecture credentials.
          </p>
        </motion.div>

        {/* Credential Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {certs.map((cert, index) => (
            <motion.a
              key={cert.title}
              href={cert.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group min-w-0 atelier-card rounded-3xl overflow-hidden flex flex-col hover:-translate-y-1"
            >
              {/* Matted Certificate Display */}
              <div className="relative p-3.5 sm:p-7 bg-[#0A0A0D] border-b border-white/[0.06] overflow-hidden">
                <div className="absolute inset-0 bg-dot-matrix opacity-35 pointer-events-none" />
                <div className="relative rounded-xl overflow-hidden border border-white/[0.08] bg-zinc-950 shadow-2xl">
                  <img
                    src={cert.img}
                    alt={`${cert.title} Certificate`}
                    className="w-full h-auto object-contain transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                  />
                </div>
              </div>

              {/* Metadata Footer */}
              <div className="p-5 sm:p-7 flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-emerald-300/90 mb-2">
                    <Award className="w-3.5 h-3.5 shrink-0" />
                    <span>{cert.credentialType}</span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-zinc-100 group-hover:text-white transition-colors">
                    {cert.title}
                  </h3>
                  <div className="flex items-center gap-2.5 mt-2 text-sm text-zinc-400">
                    <span className="font-medium text-zinc-300">{cert.issuer}</span>
                    <span className="w-1 h-1 rounded-full bg-zinc-600" />
                    <span className="font-mono text-xs text-zinc-400">{cert.year}</span>
                  </div>
                </div>

                <span className="w-10 h-10 rounded-full bg-white/[0.04] group-hover:bg-zinc-100 border border-white/[0.08] group-hover:border-zinc-100 flex items-center justify-center text-zinc-400 group-hover:text-zinc-950 transition-all duration-300 shrink-0 mt-1">
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
