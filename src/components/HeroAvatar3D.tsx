import { useRef, useCallback } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import surajPhoto from '../assets/Suraj Patel New.png';

export default function HeroAvatar3D() {
  const containerRef = useRef<HTMLDivElement>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 90, damping: 22 });
  const springY = useSpring(rawY, { stiffness: 90, damping: 22 });

  const rotateY = useTransform(springX, [-1, 1], [-8, 8]);
  const rotateX = useTransform(springY, [-1, 1], [6, -6]);
  const sheenX = useTransform(springX, [-1, 1], ['20%', '80%']);
  const sheenY = useTransform(springY, [-1, 1], ['15%', '75%']);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      rawX.set((e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2));
      rawY.set((e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2));
    },
    [rawX, rawY]
  );

  const handleMouseLeave = useCallback(() => {
    rawX.set(0);
    rawY.set(0);
  }, [rawX, rawY]);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full flex items-center justify-center select-none py-4"
      style={{ perspective: '1200px' }}
    >
      {/* Subtle architectural outer halo */}
      <div
        className="absolute w-[380px] h-[440px] rounded-full pointer-events-none opacity-60"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(255,255,255,0.07) 0%, rgba(52,211,153,0.045) 45%, transparent 72%)',
          filter: 'blur(42px)',
        }}
      />

      <motion.div
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="relative w-[330px] xl:w-[368px]"
      >
        {/* Outer precision frame */}
        <div className="relative rounded-[28px] p-[1px] bg-gradient-to-b from-white/[0.18] via-white/[0.07] to-white/[0.03] shadow-[0_32px_80px_-24px_rgba(0,0,0,0.85)]">
          <div className="relative rounded-[27px] overflow-hidden bg-[#101014] aspect-[4/4.85]">
            {/* Studio dot-matrix backdrop */}
            <div className="absolute inset-0 bg-dot-matrix opacity-50 pointer-events-none" />

            {/* Soft overhead studio key light */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'radial-gradient(ellipse 85% 65% at 50% 24%, rgba(255,255,255,0.11) 0%, rgba(161,161,170,0.04) 45%, rgba(9,9,11,0.5) 100%)',
              }}
            />

            {/* Reactive cursor sheen */}
            <motion.div
              className="absolute w-64 h-64 rounded-full pointer-events-none mix-blend-screen"
              style={{
                left: sheenX,
                top: sheenY,
                transform: 'translate(-50%, -50%)',
                background:
                  'radial-gradient(circle, rgba(255,255,255,0.10) 0%, rgba(52,211,153,0.06) 45%, transparent 72%)',
                filter: 'blur(28px)',
              }}
            />

            {/* Top metadata header inside studio card */}
            <div className="absolute top-4 inset-x-4 z-20 flex items-center justify-between">
              <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-zinc-400 bg-zinc-950/60 backdrop-blur-md border border-white/[0.08] px-2.5 py-1 rounded-full">
                SP // 026
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.14em] uppercase text-emerald-300 bg-emerald-500/10 backdrop-blur-md border border-emerald-400/20 px-2.5 py-1 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Active
              </span>
            </div>

            {/* Precision hairline registration marks */}
            <div className="absolute top-12 left-4 w-3 h-3 border-t border-l border-white/15 pointer-events-none z-10" />
            <div className="absolute top-12 right-4 w-3 h-3 border-t border-r border-white/15 pointer-events-none z-10" />

            {/* Portrait image — seamlessly blended into the dark editorial frame */}
            <img
              src={surajPhoto}
              alt="Suraj Patel"
              className="absolute bottom-6 left-1/2 -translate-x-1/2 h-[88%] w-auto max-w-none object-contain object-bottom z-10 contrast-[1.03] brightness-[0.96] drop-shadow-[0_18px_28px_rgba(0,0,0,0.6)]"
            />

            {/* Smooth editorial vignette so bright shirt shoulders fade organically into dark studio base */}
            <div
              className="absolute inset-x-0 bottom-0 h-[44%] z-20 pointer-events-none"
              style={{
                background:
                  'linear-gradient(to top, #0D0D11 0%, rgba(13,13,17,0.92) 34%, rgba(13,13,17,0.45) 68%, transparent 100%)',
              }}
            />

            {/* Bottom editorial dossier bar */}
            <div className="absolute bottom-4 inset-x-4 z-30 rounded-2xl bg-zinc-950/75 backdrop-blur-xl border border-white/[0.09] px-4 py-3 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-zinc-500">
                  Current Role
                </p>
                <p className="text-xs font-semibold text-zinc-100 truncate mt-0.5">
                  Full Stack AI Engineer <span className="text-zinc-400 font-normal">@ LandNextRole</span>
                </p>
              </div>
              <div className="shrink-0 text-right">
                <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-zinc-500">
                  Focus
                </p>
                <p className="font-mono text-[11px] font-medium text-emerald-300 mt-0.5">
                  AI Systems
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
