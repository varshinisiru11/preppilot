import Button from './Button';

export default function EmptyState({
  illustration: Illustration,
  title,
  text,
  actionLabel,
  onAction,
}) {
  return (
    <div className="flex flex-col items-center gap-3 px-4 py-12 text-center">
      {Illustration && <Illustration size={140} />}
      <h2 className="font-display text-lg font-semibold">{title}</h2>
      {text && <p className="max-w-md text-sm text-muted">{text}</p>}
      {actionLabel && <Button onClick={onAction}>{actionLabel}</Button>}
    </div>
  );
}
