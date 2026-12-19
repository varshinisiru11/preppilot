import { Suspense, useCallback, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import AppLoader from '../AppLoader';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import { MobileDrawer, MobileTabBar } from './MobileNav';

const COLLAPSE_KEY = 'preppilot_sidebar_collapsed';

export default function AppLayout() {
  const location = useLocation();
  const reduce = useReducedMotion();
  const [collapsed, setCollapsed] = useState(
    () => localStorage.getItem(COLLAPSE_KEY) === '1'
  );
  const [navOpen, setNavOpen] = useState(false);
  const closeNav = useCallback(() => setNavOpen(false), []);

  const toggle = () =>
    setCollapsed((value) => {
      localStorage.setItem(COLLAPSE_KEY, value ? '0' : '1');
      return !value;
    });

  return (
    <div className="min-h-screen">
      <a
        href="#main"
        className="sr-only z-[60] rounded-control bg-primary px-4 py-2 text-white focus:not-sr-only focus:fixed focus:left-3 focus:top-3"
      >
        Skip to content
      </a>
      <aside
        className={`fixed inset-y-0 left-0 z-30 hidden transition-[width] duration-200 md:block ${collapsed ? 'w-[72px]' : 'w-60'}`}
      >
        <Sidebar collapsed={collapsed} onToggle={toggle} />
      </aside>
      <MobileDrawer open={navOpen} onClose={closeNav} />

      <div
        className={`transition-[padding] duration-200 ${collapsed ? 'md:pl-[72px]' : 'md:pl-60'}`}
      >
        <Topbar onOpenNav={() => setNavOpen(true)} />
        <main
          id="main"
          tabIndex={-1}
          className="mx-auto max-w-content px-4 py-6 pb-28 outline-none sm:px-6 md:pb-10"
        >
          <motion.div
            key={location.pathname}
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            <Suspense fallback={<AppLoader />}>
              <Outlet />
            </Suspense>
          </motion.div>
        </main>
      </div>

      <MobileTabBar />
    </div>
  );
}
