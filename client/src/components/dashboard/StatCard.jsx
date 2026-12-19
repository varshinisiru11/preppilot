import { useCountUp } from '../../hooks/useCountUp';

export default function StatCard({ label, value, suffix = '', hint, icon: Icon, color }) {
  const shown = useCountUp(value);
  return (
    <div className="rounded-card border border-border bg-surface p-4 shadow-soft">
      <span
        className="flex h-9 w-9 items-center justify-center rounded-control"
        style={{ background: `color-mix(in srgb, ${color} 14%, transparent)`, color }}
      >
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <span className="sr-only">{`${label}: ${value}${suffix}`}</span>
      <span className="mt-3 block font-display text-2xl font-bold" aria-hidden="true">
        {shown}
        {suffix}
      </span>
      <span className="text-sm text-muted" aria-hidden="true">
        {label}
      </span>
      {hint && <span className="mt-0.5 block text-xs text-muted">{hint}</span>}
    </div>
  );
}
