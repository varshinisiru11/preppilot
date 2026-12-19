export default function UserAvatar({ name = '', size = 36 }) {
  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');
  return (
    <span
      className="inline-flex shrink-0 items-center justify-center rounded-full font-display text-sm font-bold text-white"
      style={{
        width: size,
        height: size,
        background: 'linear-gradient(135deg, #2446D8, #4F7DFF)',
      }}
      aria-hidden="true"
    >
      {initials || '?'}
    </span>
  );
}
