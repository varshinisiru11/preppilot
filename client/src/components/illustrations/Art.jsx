function Frame({ label, className, size = 160, children, decorative = false }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 160 160"
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : label}
      aria-hidden={decorative || undefined}
      fill="none"
    >
      {children}
    </svg>
  );
}

const card = 'var(--surface)';
const line = 'var(--border)';
const primary = 'var(--primary)';
const accent = 'var(--accent)';

export function ErrorState(props) {
  return (
    <Frame label="Something went wrong" {...props}>
      <rect x="36" y="40" width="88" height="72" rx="12" fill={card} stroke={line} />
      <path
        d="M80 62v24"
        stroke="var(--danger)"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx="80" cy="96" r="3" fill="var(--danger)" />
    </Frame>
  );
}

export function NotFound404(props) {
  return (
    <Frame label="Page not found" {...props}>
      <text
        x="80"
        y="92"
        textAnchor="middle"
        fontSize="42"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fill={primary}
      >
        404
      </text>
    </Frame>
  );
}

export function AuthHero(props) {
  return (
    <Frame label="A paper plane climbing above clouds" size={220} {...props}>
      <ellipse cx="52" cy="118" rx="38" ry="13" fill={card} stroke={line} />
      <ellipse cx="112" cy="124" rx="44" ry="14" fill={card} stroke={line} />
      <path d="M40 96c22-2 40-14 52-30" stroke={accent} strokeWidth="4" strokeLinecap="round" strokeDasharray="2 9" />
      <path d="M84 70L136 38 122 96 106 78Z" fill={primary} />
      <path d="M106 78L136 38 112 84Z" fill={primary} opacity="0.55" />
    </Frame>
  );
}

export function JourneyHero({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 320 120" role="img" aria-label="A path climbing to a summit" fill="none">
      <path d="M0 110L70 60l40 30 80-70 60 60 30-22 40 52v10H0Z" fill={primary} opacity="0.1" />
      <path d="M190 20l36 36-12 6-14-12-10 8Z" fill={card} stroke={line} />
      <path d="M12 104c50-6 70-40 110-44s70 26 120-30" stroke={accent} strokeWidth="3" strokeLinecap="round" strokeDasharray="1 8" />
      <circle cx="242" cy="30" r="7" fill={accent} />
      <path d="M242 24v-10l10 4-10 4" fill={accent} />
    </svg>
  );
}
