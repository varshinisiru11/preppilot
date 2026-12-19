import { Link, useNavigate } from 'react-router-dom';
import {
  LogOut,
  Menu as MenuIcon,
  Monitor,
  Moon,
  Play,
  Settings,
  Sun,
} from 'lucide-react';
import XpChip from '../level/XpChip';
import Logo from '../Logo';
import UserAvatar from '../UserAvatar';
import Button from '../ui/Button';
import Menu, { MenuItem } from '../ui/Menu';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';

const THEMES = [
  { value: 'light', label: 'Light', icon: Sun },
  { value: 'dark', label: 'Dark', icon: Moon },
  { value: 'system', label: 'System', icon: Monitor },
];

export default function Topbar({ onOpenNav }) {
  const { user, logout } = useAuth();
  const { theme, setTheme, resolved } = useTheme();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-2 border-b border-border bg-bg/90 px-3 backdrop-blur sm:px-6">
      <button
        type="button"
        onClick={onOpenNav}
        aria-label="Open navigation"
        className="flex h-11 w-11 items-center justify-center rounded-control hover:bg-surface md:hidden"
      >
        <MenuIcon className="h-5 w-5" aria-hidden="true" />
      </button>
      <Link to="/" className="md:hidden" aria-label="PrepPilot home">
        <Logo variant="mark" size={32} />
      </Link>

      <div className="ml-auto flex items-center gap-2">
        <XpChip />
        <Menu
          label="Change theme"
          trigger={
            resolved === 'dark' ? (
              <Moon className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Sun className="h-5 w-5" aria-hidden="true" />
            )
          }
        >
          {(close) =>
            THEMES.map(({ value, label, icon }) => (
              <MenuItem
                key={value}
                icon={icon}
                active={theme === value}
                onClick={() => {
                  setTheme(value);
                  close();
                }}
              >
                {label}
              </MenuItem>
            ))
          }
        </Menu>

        <Button onClick={() => navigate('/practice')} className="hidden md:inline-flex">
          <Play className="h-4 w-4" aria-hidden="true" />
          Practice now
        </Button>

        <Menu label="Account menu" trigger={<UserAvatar name={user?.name} size={36} />}>
          {(close) => (
            <>
              <div className="border-b border-border px-3 py-2">
                <p className="truncate text-sm font-semibold">{user?.name}</p>
                <p className="truncate text-xs text-muted">{user?.email}</p>
              </div>
              <MenuItem
                icon={Settings}
                onClick={() => {
                  close();
                  navigate('/settings');
                }}
              >
                Settings
              </MenuItem>
              <MenuItem
                icon={LogOut}
                onClick={() => {
                  close();
                  logout();
                  navigate('/login');
                }}
              >
                Log out
              </MenuItem>
            </>
          )}
        </Menu>
      </div>
    </header>
  );
}
