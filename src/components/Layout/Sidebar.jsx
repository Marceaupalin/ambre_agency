import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, FolderKanban, Megaphone, Menu, X } from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const navItems = [
    { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/dashboard/users', icon: Users, label: 'Clients' },
    { path: '/dashboard/projects', icon: FolderKanban, label: 'Projets' },
    { path: '/dashboard/offers', icon: Megaphone, label: 'Offres' }
  ];

  const toggleMobileMenu = () => {
    setIsMobileOpen(!isMobileOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileOpen(false);
  };

  return (
    <>
      {/* Bouton hamburger mobile */}
      <button className="mobile-menu-trigger" onClick={toggleMobileMenu}>
        {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Overlay mobile */}
      <div
        className={`sidebar-overlay ${isMobileOpen ? 'active' : ''}`}
        onClick={closeMobileMenu}
      />

      <aside className={`sidebar ${isMobileOpen ? 'mobile-open' : ''}`}>
        {/* Logo Horama (icône oeil) */}
        <div className="sidebar-logo">
          <img src="/assets/logos/Frame 13.svg" alt="Horama" />
        </div>

        {/* Navigation */}
        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `sidebar-nav-item ${isActive ? 'active' : ''}`}
              end={item.path === '/dashboard'}
              onClick={closeMobileMenu}
            >
              <div className="nav-icon">
                <item.icon size={24} />
              </div>
              <span className="nav-text">{item.label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Footer avec logo texte */}
        <div className="sidebar-footer">
          <div className="sidebar-footer-logo">
            <img src="/assets/logos/Mask group.svg" alt="Horama CRM" />
          </div>
          <p className="sidebar-version">v1.0.0</p>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
