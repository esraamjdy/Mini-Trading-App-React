import { Bookmark, Home, LineChart, TrendingUp, X } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import './Sidebar.css';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const NAV_ITEMS = [
  {
    to: '/',
    label: 'Home',
    icon: Home,
    end: true,
  },
  {
    to: '/markets',
    label: 'Markets',
    icon: LineChart,
    end: true,
  },
  {
    to: '/watchlist',
    label: 'Watchlist',
    icon: Bookmark,
    end: false,
  },
];

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  return (
    <>
      {isOpen && (
        <div
          className="sidebar-backdrop"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        id="app-sidebar"
        className={`sidebar ${isOpen ? 'sidebar--open' : ''}`}
        aria-label="Primary navigation"
      >
        <div className="sidebar__header">
          <NavLink to="/" className="sidebar__brand" onClick={onClose}>
            <span className="sidebar__logo" aria-hidden="true">
              <TrendingUp size={28} strokeWidth={2.25} />
            </span>
            <span className="sidebar__brand-text">
              <span className="sidebar__brand-name">Trading App</span>
            </span>
          </NavLink>

          <button
            type="button"
            className="sidebar__close-btn"
            onClick={onClose}
            aria-label="Close navigation menu"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="sidebar__nav">
          <ul className="sidebar__list">
            {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={end}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `sidebar__link ${isActive ? 'sidebar__link--active' : ''}`
                  }
                >
                  <Icon size={18} className="sidebar__link-icon" aria-hidden="true" />
                  <span>{label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    </>
  );
}
