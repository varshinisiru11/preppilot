export default function Spinner({ label = 'Loading' }) {
  return (
    <span
      className="inline-block h-4 w-4 rounded-full border-2 border-current border-r-transparent motion-safe:animate-spin"
      role="status"
      aria-label={label}
    />
  );
}
