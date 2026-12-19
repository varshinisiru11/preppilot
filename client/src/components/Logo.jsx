import { useId } from 'react';

export default function Logo({
  size = 32,
  showWordmark = true,
  variant = 'full',
  light = false,
}) {
  const gradId = `logoGrad-${useId().replace(/:/g, '')}`;
  const mark = (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient
          id={gradId}
          x1="8"
          y1="4"
          x2="58"
          y2="60"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#2446D8" />
          <stop offset="1" stopColor="#4F7DFF" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill={`url(#${gradId})`} />
      <path d="M14 36 L50 16 L40 50 L31 39 Z" fill="#fff" />
      <path d="M31 39 L50 16 L35 42 Z" fill="#fff" opacity="0.7" />
      <path d="M12 48c8-1 14-5 18-9" fill="none" stroke="#FF7A3D" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );

  if (variant === 'mark' || !showWordmark) return mark;

  return (
    <span className="inline-flex items-center gap-2">
      {mark}
      <span
        className="font-display text-lg font-bold tracking-tight"
        style={{ color: light ? '#fff' : 'var(--text)' }}
      >
        Prep
        <span style={{ color: light ? '#fff' : 'var(--brand)' }}>Pilot</span>
      </span>
    </span>
  );
}
