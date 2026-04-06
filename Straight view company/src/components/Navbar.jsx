import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setProfileOpen(false);
    setNotifOpen(false);
  }, [location]);

  const handleLogout = async () => {
    setProfileOpen(false);
    await logout();
    navigate('/login');
  };

  // Public links (visible to everyone)
  const publicLinks = [
    { path: '/', label: 'Home' },
    { path: '/find-work', label: 'Find Work' },
    { path: '/portfolio', label: 'Portfolio' },
    { path: '/services', label: 'Services' },
    { path: '/pricing', label: 'Pricing' },
    { path: '/contact', label: 'Contact' },
  ];

  // Admin-only links
  const adminLinks = [
    { path: '/', label: 'Home' },
    { path: '/admin', label: 'Admin Panel' },
    { path: '/post-job', label: 'Post a Job' },
    { path: '/find-work', label: 'Find Work' },
    { path: '/messages', label: 'Messages' },
    { path: '/portfolio', label: 'Portfolio' },
    { path: '/services', label: 'Services' },
    { path: '/pricing', label: 'Pricing' },
    { path: '/contact', label: 'Contact' },
  ];

  // User links (logged in, non-admin)
  const userLinks = [
    { path: '/', label: 'Home' },
    { path: '/dashboard', label: 'Dashboard' },
    { path: '/find-work', label: 'Find Work' },
    { path: '/messages', label: 'Messages' },
    { path: '/portfolio', label: 'Portfolio' },
    { path: '/services', label: 'Services' },
    { path: '/pricing', label: 'Pricing' },
    { path: '/contact', label: 'Contact' },
  ];

  // Choose which links to show
  const navLinks = isAdmin ? adminLinks : isAuthenticated ? userLinks : publicLinks;

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        {/* Logo */}
        <Link to="/" className="navbar-logo">
          <span className="logo-straight">Straight</span>
          <span className="logo-view">View</span>
        </Link>

        {/* Desktop Nav */}
        <ul className="nav-links">
          {navLinks.map(link => (
            <li key={link.path + link.label}>
              <Link
                to={link.path}
                className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
              >
                {link.label}
                {location.pathname === link.path && (
                  <motion.div className="nav-indicator" layoutId="navIndicator" />
                )}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right Actions */}
        <div className="nav-actions">
          <button className="nav-icon-btn" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>

          {isAuthenticated && (
            <div className="notif-wrapper">
              <button className="nav-icon-btn notif-btn" onClick={() => setNotifOpen(!notifOpen)} aria-label="Notifications">
                🔔
                <span className="notif-badge">3</span>
              </button>
              <AnimatePresence>
                {notifOpen && (
                  <motion.div
                    className="notif-dropdown glass-card"
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                  >
                    <h4>Notifications</h4>
                    <div className="notif-item">
                      <span className="notif-dot"></span>
                      <p>New proposal on "React Developer" job</p>
                      <small>2 min ago</small>
                    </div>
                    <div className="notif-item">
                      <span className="notif-dot"></span>
                      <p>Payment of $2,500 received</p>
                      <small>1 hour ago</small>
                    </div>
                    <div className="notif-item">
                      <span className="notif-dot"></span>
                      <p>New message from Sarah Johnson</p>
                      <small>3 hours ago</small>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

          {/* Profile - Always Visible */}
          <div className="profile-wrapper">
            <button className="profile-btn" onClick={() => isAuthenticated ? setProfileOpen(!profileOpen) : navigate('/login')}>
              {isAuthenticated ? (
                <img src={user?.avatar || '/logo.jpeg'} alt="Profile" className="profile-avatar" />
              ) : (
                <span className="profile-avatar-placeholder">👤</span>
              )}
            </button>
            <AnimatePresence>
              {profileOpen && isAuthenticated && (
                <motion.div
                  className="profile-dropdown glass-card"
                  initial={{ opacity: 0, y: -10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                >
                  <div className="profile-header">
                    <img src={user?.avatar || '/logo.jpeg'} alt="Profile" />
                    <div>
                      <h4>{user?.name || 'User'}</h4>
                      <p>{isAdmin ? '🛡️ Admin' : '👤 User'}</p>
                    </div>
                  </div>
                  <div className="profile-links">
                    <Link to="/profile">👤 My Profile</Link>
                    {isAdmin ? (
                      <Link to="/admin">📊 Admin Panel</Link>
                    ) : (
                      <Link to="/dashboard">📊 Dashboard</Link>
                    )}
                    <Link to="/messages">💬 Messages</Link>
                    <Link to="/find-work">🔍 Find Work</Link>
                    <button onClick={handleLogout} className="profile-logout-btn">🚪 Sign Out</button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {!isAuthenticated && (
            <Link to="/login" className="nav-login-btn">Login</Link>
          )}

          {/* Hamburger */}
          <button
            className={`hamburger ${mobileOpen ? 'open' : ''}`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-menu glass-card"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            {navLinks.map(link => (
              <Link
                key={link.path + link.label}
                to={link.path}
                className={`mobile-link ${location.pathname === link.path ? 'active' : ''}`}
              >
                {link.label}
              </Link>
            ))}
            {isAuthenticated ? (
              <button onClick={handleLogout} className="mobile-link login-link" style={{ border: 'none', cursor: 'pointer', width: '100%' }}>
                Sign Out
              </button>
            ) : (
              <Link to="/login" className="mobile-link login-link">Login / Signup</Link>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
