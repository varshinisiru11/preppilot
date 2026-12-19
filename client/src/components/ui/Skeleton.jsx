export default function Skeleton({ className = '' }) {
  return (
    <div
      className={`animate-pulse rounded-control bg-border/70 ${className}`}
      aria-hidden="true"
    />
  );
}
