import Logo from './Logo';

export default function AppLoader({ label = 'Loading PrepPilot' }) {
  return (
    <div
      className="flex min-h-[40vh] flex-col items-center justify-center gap-3"
      role="status"
    >
      <span className="motion-safe:animate-pulse">
        <Logo variant="mark" size={48} showWordmark={false} />
      </span>
      <span className="text-sm text-muted">{label}</span>
    </div>
  );
}
