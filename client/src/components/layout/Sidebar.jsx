import { NavLink } from 'react-router-dom';
import { ChevronsLeft, ChevronsRight } from 'lucide-react';
import Logo from '../Logo';
import { NAV } from './navItems';

export default function Sidebar({ collapsed = false, onToggle, onNavigate }) {
  return (
    <div className="flex h-full flex-col border-r border-border bg-surface">
      <div className={`flex h-16 items-center ${collapsed ? 'justify-center' : 'px-4'}`}>
        <Logo variant={collapsed ? 'mark' : 'full'} size={32} />
      </div>
      <nav aria-label="Main" className="flex-1 space-y-1 px-2 py-2">
        {NAV.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            title={collapsed ? label : undefined}
            aria-label={collapsed ? label : undefined}
            onClick={onNavigate}
            className={({ isActive }) =>
              `relative flex min-h-[44px] items-center gap-3 rounded-control px-3 text-sm font-medium transition ${
                collapsed ? 'justify-center' : ''
              } ${isActive ? 'bg-primary/10 text-brand before:absolute before:-left-2 before:bottom-2 before:top-2 before:w-1 before:rounded-r-full before:bg-primary' : 'text-muted hover:bg-bg hover:text-text'}`
            }
          >
            <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
            {!collapsed && <span>{label}</span>}
          </NavLink>
        ))}
      </nav>
      <div className="border-t border-border p-2">
        {onToggle && (
          <button
            type="button"
            onClick={onToggle}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className={`flex min-h-[44px] w-full items-center gap-3 rounded-control px-3 text-sm text-muted hover:bg-bg hover:text-text ${collapsed ? 'justify-center' : ''}`}
          >
            {collapsed ? (
              <ChevronsRight className="h-5 w-5" aria-hidden="true" />
            ) : (
              <>
                <ChevronsLeft className="h-5 w-5" aria-hidden="true" />
                <span>Collapse</span>
              </>
            )}
          </button>
        )}
        {!collapsed && <p className="px-3 py-2 text-xs text-muted">PrepPilot v1.0</p>}
      </div>
    </div>
  );
}
