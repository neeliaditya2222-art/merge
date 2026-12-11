import { useState } from 'react';
import { NavLink, useNavigate, useLocation, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  FileText,
  FileSearch,
  Settings,
  HelpCircle,
  LogOut,
  Bot,
  Mail,
  CheckSquare,
  GitBranch,
  PanelLeftClose,
  PanelLeftOpen
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { motion } from 'framer-motion';
import MergeLogo from '../Brand/MergeLogo';
import styles from './Sidebar.module.css';

const Sidebar = ({ mobileOpen = false, onCloseMobile }) => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error('Failed to log out', error);
    }
  };

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={18} /> },
    { name: 'Email Generator', path: '/dashboard/automation/email', icon: <Mail size={18} /> },
    { name: 'Meeting Notes', path: '/dashboard/automation/notes', icon: <FileText size={18} /> },
    { name: 'Task Breakdown', path: '/dashboard/automation/tasks', icon: <CheckSquare size={18} /> },
    { name: 'Workflow Creator', path: '/dashboard/automation/workflow', icon: <GitBranch size={18} /> },
    { name: 'Analyzer', path: '/dashboard/documents', icon: <FileSearch size={18} /> },
    { name: 'Luma AI', path: '/dashboard/chat', icon: <Bot size={18} /> },
  ];

  const bottomItems = [
    { name: 'Settings', path: '/settings', icon: <Settings size={18} /> },
    { name: 'Help & Support', path: '/help', icon: <HelpCircle size={18} /> },
  ];

  const renderNavItem = (item, isEnd = false) => {
    const isActive = isEnd
      ? location.pathname === item.path
      : location.pathname.startsWith(item.path);

    return (
      <li key={item.name} className={styles.navItemWrapper}>
        <NavLink
          to={item.path}
          onClick={() => onCloseMobile && onCloseMobile()}
          title={collapsed ? item.name : undefined}
          className={({ isActive: navActive }) => `${styles.navItem} ${navActive ? styles.active : ''}`}
          end={isEnd}
        >
          {isActive && (
            <motion.div
              layoutId="sidebar-active-indicator"
              className={styles.activeIndicator}
              transition={{ type: 'spring', stiffness: 320, damping: 30 }}
            />
          )}
          <span className={styles.iconWrapper}>{item.icon}</span>
          <span className={styles.navText}>{item.name}</span>
        </NavLink>
      </li>
    );
  };

  return (
    <aside className={`${styles.sidebar} ${collapsed ? styles.collapsed : ''} ${mobileOpen ? styles.mobileOpen : ''}`}>
      <div className={styles.header}>
        <Link to="/dashboard" className={styles.logo} onClick={() => onCloseMobile && onCloseMobile()}>
          <MergeLogo size={28} showWordmark={!collapsed} compact />
        </Link>
        <button
          type="button"
          className={styles.collapseBtn}
          onClick={() => setCollapsed(true)}
          title="Collapse sidebar"
          aria-label="Collapse sidebar"
        >
          <PanelLeftClose size={15} />
        </button>
      </div>

      <nav className={styles.nav} aria-label="Workspace navigation">
        <div className={styles.sectionTitle}>Workspace</div>
        <ul className={styles.navList}>
          {renderNavItem(navItems[0], true)}
          {navItems.slice(1).map(item => renderNavItem(item))}
        </ul>
      </nav>

      <div className={styles.footer}>
        {collapsed && (
          <button
            type="button"
            className={`${styles.navItem} ${styles.expandBtn}`}
            onClick={() => setCollapsed(false)}
            title="Expand sidebar"
            aria-label="Expand sidebar"
          >
            <span className={styles.iconWrapper}><PanelLeftOpen size={18} /></span>
          </button>
        )}
        <ul className={styles.navList}>
          {bottomItems.map(item => renderNavItem(item))}
          <li className={styles.navItemWrapper}>
            <button
              type="button"
              className={`${styles.navItem} ${styles.logoutBtn}`}
              onClick={handleLogout}
              title={collapsed ? 'Log out' : undefined}
            >
              <span className={styles.iconWrapper}><LogOut size={18} /></span>
              <span className={styles.navText}>Log out</span>
            </button>
          </li>
        </ul>
      </div>
    </aside>
  );
};

export default Sidebar;
