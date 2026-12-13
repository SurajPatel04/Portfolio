import { useId } from 'react';

export default function BrandLogo({ className = 'w-8 h-8' }: { className?: string }) {
  const uid = useId();
  const bgId = `${uid}-bg`;
  const borderId = `${uid}-border`;
  const glowId = `${uid}-glow`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={bgId} x1="8" y1="4" x2="56" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1C1C22" />
          <stop offset="100%" stopColor="#09090B" />
        </linearGradient>
        <linearGradient id={borderId} x1="8" y1="4" x2="56" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.28" />
          <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#34D399" stopOpacity="0.35" />
        </linearGradient>
        <radialGradient id={glowId} cx="49" cy="43" r="13" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#34D399" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#34D399" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect x="2" y="2" width="60" height="60" rx="15" fill={`url(#${bgId})`} />
      <rect
        x="2.75"
        y="2.75"
        width="58.5"
        height="58.5"
        rx="14.25"
        stroke={`url(#${borderId})`}
        strokeWidth="1.5"
      />
      <circle cx="49" cy="43" r="13" fill={`url(#${glowId})`} />

      <path
        d="M 27.5 23.5 C 27.5 20.6 25 19.2 21.2 19.2 H 18.2 C 14.8 19.2 12.6 21.2 12.6 24.1 C 12.6 27.2 14.6 29 18.4 30 L 22.4 31 C 26.2 32 28.4 33.9 28.4 37.6 C 28.4 41.2 25.8 43.4 21.6 43.4 H 17.6 C 14.1 43.4 12.2 41.8 12.2 38.9"
        stroke="#FAFAFA"
        strokeWidth="4.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <path
        d="M 36.2 43.4 V 19.2 H 44.2 C 48.4 19.2 51 21.6 51 25.6 C 51 29.6 48.4 32 44.2 32 H 36.2"
        stroke="#FAFAFA"
        strokeWidth="4.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <circle cx="49" cy="42.4" r="3.6" fill="#34D399" />
    </svg>
  );
}
