import { useEffect, useId, useRef, useState } from 'react';

/**
 * Small dropdown menu. `children` is a render function receiving `close`.
 * Closes on outside click and Esc (focus returns to the trigger).
 */
export default function Menu({
  label,
  trigger,
  children,
  align = 'right',
  buttonClassName = '',
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const buttonRef = useRef(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (event) => {
      if (rootRef.current && !rootRef.current.contains(event.target)) setOpen(false);
    };
    const onKey = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div className="relative" ref={rootRef}>
      <button
        ref={buttonRef}
        type="button"
        aria-label={label}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        onClick={() => setOpen((value) => !value)}
        className={`inline-flex h-11 min-w-[44px] items-center justify-center gap-2 rounded-control hover:bg-bg ${buttonClassName}`}
      >
        {trigger}
      </button>
      {open && (
        <div
          id={panelId}
          role="menu"
          className={`absolute z-40 mt-2 min-w-[200px] rounded-card border border-border bg-surface p-1 shadow-lift ${align === 'right' ? 'right-0' : 'left-0'}`}
        >
          {children(() => setOpen(false))}
        </div>
      )}
    </div>
  );
}

export function MenuItem({
  icon: Icon,
  children,
  active = false,
  className = '',
  ...props
}) {
  return (
    <button
      type="button"
      role="menuitem"
      className={`flex min-h-[44px] w-full items-center gap-2 rounded-control px-3 py-2 text-left text-sm hover:bg-bg ${active ? 'font-semibold text-brand' : ''} ${className}`}
      {...props}
    >
      {Icon && <Icon className="h-4 w-4" aria-hidden="true" />}
      {children}
    </button>
  );
}
