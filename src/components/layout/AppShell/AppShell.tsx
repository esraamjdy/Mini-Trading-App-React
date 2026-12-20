import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Sidebar } from '../Sidebar/Sidebar';
import { Topbar } from '../Topbar/Topbar';
import './AppShell.css';

export function AppShell() {
  const { pathname } = useLocation();
  const [openedOnPath, setOpenedOnPath] = useState<string | null>(null);
  const isSidebarOpen = openedOnPath === pathname;

  useEffect(() => {
    if (!isSidebarOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenedOnPath(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSidebarOpen]);

  return (
    <div className="app-shell">
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setOpenedOnPath(null)}
      />

      <div className="app-shell__content">
        <Topbar
          onOpenMenu={() => setOpenedOnPath(pathname)}
          isMenuOpen={isSidebarOpen}
        />

        <main className="app-shell__main">
          <div className="app-shell__container">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
