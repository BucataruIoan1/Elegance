import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import './DashboardSidebar.css';

type MenuItem = {
  title: string;
  url: string;
  icon: React.FC;
  disabled?: boolean;
};

type DashboardSidebarProps = {
  collapsed: boolean;
  onLogout: () => void;
  onNavigate?: () => void;
  mobileOpen?: boolean;
  onClose?: () => void;
};

const DashboardSidebar: React.FC<DashboardSidebarProps> = ({ collapsed, onLogout, onNavigate, mobileOpen, onClose }) => {
  const navigate = useNavigate();

  const menuItems: readonly MenuItem[] = [
    { title: 'Programări', url: '/dashboard', icon: CalendarIcon },
    { title: 'Mesaje', url: '/dashboard/mesaje', icon: MessageIcon },
  ];

  return (
    <aside className="dashboard-sidebar" aria-label="Sidebar">
      {mobileOpen && (
        <button type="button" className="dashboard-sidebar-close" aria-label="Închide meniul" onClick={onClose}>
          <CloseIcon />
        </button>
      )}
      {!collapsed && (
        <div
          className="dashboard-brand"
          role="button"
          tabIndex={0}
          onClick={() => {
            onNavigate?.();
            navigate('/');
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onNavigate?.();
              navigate('/');
            }
          }}
        >
          ELEGANCE
        </div>
      )}

      <nav className="dashboard-nav" aria-label="Dashboard">
        {menuItems.map((item) => (
          <div key={item.title} className="dashboard-menu-item">
            <NavLink
              to={item.url}
              end={item.url === '/dashboard'}
              className={({ isActive }) => {
                const base = 'dashboard-menu-link';
                const active = isActive ? ' dashboard-menu-link-active' : '';
                const disabled = item.disabled ? ' dashboard-menu-link-disabled' : '';
                return base + active + disabled;
              }}
              onClick={(e) => {
                if (item.disabled) {
                  e.preventDefault();
                  return;
                }
                onNavigate?.();
              }}
            >
              <span className="dashboard-menu-icon" aria-hidden="true">
                <item.icon />
              </span>
              {!collapsed && <span className="dashboard-menu-label">{item.title}</span>}
            </NavLink>
          </div>
        ))}
      </nav>

      <button
        type="button"
        className="dashboard-logout"
        onClick={() => {
          onNavigate?.();
          onLogout();
        }}
      >
        <span className="dashboard-menu-icon" aria-hidden="true">
          <LogoutIcon />
        </span>
        {!collapsed && <span className="dashboard-menu-label">Deconectare</span>}
      </button>
    </aside>
  );
};

export default DashboardSidebar;

const CalendarIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
    <path d="M8 2v3M16 2v3" />
    <path d="M3 9h18" />
    <path d="M5 6h14a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z" />
  </svg>
);

const MessageIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
    <path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4Z" />
  </svg>
);

const LogoutIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
    <path d="M10 17l5-5-5-5" />
    <path d="M15 12H3" />
    <path d="M21 21V3" />
  </svg>
);

const CloseIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
);
