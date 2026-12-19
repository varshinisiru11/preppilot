import { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { X } from 'lucide-react';
import { NAV } from './navItems';
import Sidebar from './Sidebar';
import { useFocusTrap } from '../ui/useFocusTrap';

export function MobileTabBar() {
  return (
    <>
      <nav
        aria-label="Primary"
        className="fixed inset-x-0 bottom-0 z-30 grid grid-flow-col auto-cols-fr border-t border-border bg-surface md:hidden"
      >
        {NAV.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex min-h-[56px] flex-col items-center justify-center gap-0.5 text-[11px] font-medium ${
                isActive ? 'text-brand' : 'text-muted'
              }`
            }
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
            {label}
          </NavLink>
        ))}
      </nav>
    </>
  );
}

export function MobileDrawer({ open, onClose }) {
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
    <div className="fixed inset-0 z-50 flex md:hidden">
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation"
        className="relative z-10 h-full w-64 bg-surface shadow-lift"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close navigation"
          className="absolute right-2 top-3 flex h-11 w-11 items-center justify-center rounded-control"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
        <Sidebar onNavigate={onClose} />
      </div>
      <button
        className="flex-1 bg-slate-950/50"
        aria-label="Close navigation"
        tabIndex={-1}
        onClick={onClose}
      />
    </div>
  );
}
