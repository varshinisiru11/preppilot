import { useEffect } from 'react';
import { useFocusTrap } from './useFocusTrap';

export default function Modal({ open, title, onClose, children, labelledBy }) {
  const ref = useFocusTrap(open);
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-center"
      role="presentation"
    >
      <button
        className="absolute inset-0 bg-slate-950/50"
        aria-label="Close dialog"
        onClick={onClose}
      />
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy || 'dialog-title'}
        className="relative z-10 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-card border border-border bg-surface p-5 shadow-lift"
      >
        {title && (
          <h2
            id={labelledBy || 'dialog-title'}
            className="font-display text-lg font-semibold"
          >
            {title}
          </h2>
        )}
        {children}
      </div>
    </div>
  );
}
