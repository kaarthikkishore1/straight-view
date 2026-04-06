import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import './Dashboard.css';

export default function Dashboard() {
  const { user, isAuthenticated, isAdmin } = useAuth();
  const navigate = useNavigate();

  // Redirect admin to admin dashboard
  useEffect(() => {
    if (isAdmin) {
      navigate('/admin', { replace: true });
    }
  }, [isAdmin, navigate]);

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  if (!user) return null;

  const quickActions = [
    { label: '🔍 Find Work', path: '/find-work' },
    { label: '📝 Post a Job', path: '/post-job' },
    { label: '💬 Messages', path: '/messages' },
    { label: '📞 Contact', path: '/contact' },
  ];

  return (
    <div className="dashboard-page">
      <div className="container">
        <motion.div
          className="dash-header"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div>
            <h1>Welcome, {user.name}! 👋</h1>
            <p>Here&apos;s your profile overview.</p>
          </div>
        </motion.div>

        {/* User Profile Card */}
        <div className="dash-stats">
          <motion.div
            className="dash-stat-card glass-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div className="stat-icon">👤</div>
            <div className="stat-info">
              <p className="stat-label">Account</p>
              <h3 className="stat-value">{user.name}</h3>
              <span className="stat-change">{user.email}</span>
            </div>
          </motion.div>
          <motion.div
            className="dash-stat-card glass-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="stat-icon">🏷️</div>
            <div className="stat-info">
              <p className="stat-label">Role</p>
              <h3 className="stat-value" style={{ textTransform: 'capitalize' }}>{user.role}</h3>
              <span className="stat-change">Active Member</span>
            </div>
          </motion.div>
          <motion.div
            className="dash-stat-card glass-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="stat-icon">📅</div>
            <div className="stat-info">
              <p className="stat-label">Joined</p>
              <h3 className="stat-value">{user.joinedAt ? new Date(user.joinedAt).toLocaleDateString() : '—'}</h3>
              <span className="stat-change">Member since</span>
            </div>
          </motion.div>
          <motion.div
            className="dash-stat-card glass-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <div className="stat-icon">⭐</div>
            <div className="stat-info">
              <p className="stat-label">Status</p>
              <h3 className="stat-value">Active</h3>
              <span className="stat-change">All Good</span>
            </div>
          </motion.div>
        </div>

        {/* Quick Actions */}
        <div className="dash-grid">
          <div className="dash-section glass-card">
            <h3>🚀 Quick Actions</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '20px' }}>
              Explore job opportunities, post jobs, or contact us.
            </p>
            <div className="dash-actions">
              {quickActions.map(action => (
                <Link key={action.path} to={action.path} className="action-btn" style={{ textAlign: 'center', textDecoration: 'none' }}>
                  {action.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="dash-section glass-card">
            <h3>💡 What You Can Do</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ padding: '12px', borderRadius: 'var(--radius-sm)', background: 'rgba(0,240,255,0.04)', border: '1px solid rgba(0,240,255,0.08)' }}>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-primary)' }}>✅ Browse and search job opportunities</p>
              </div>
              <div style={{ padding: '12px', borderRadius: 'var(--radius-sm)', background: 'rgba(168,85,247,0.04)', border: '1px solid rgba(168,85,247,0.08)' }}>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-primary)' }}>✅ Apply for jobs with your profile</p>
              </div>
              <div style={{ padding: '12px', borderRadius: 'var(--radius-sm)', background: 'rgba(0,240,255,0.04)', border: '1px solid rgba(0,240,255,0.08)' }}>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-primary)' }}>✅ Send messages to the admin team</p>
              </div>
              <div style={{ padding: '12px', borderRadius: 'var(--radius-sm)', background: 'rgba(168,85,247,0.04)', border: '1px solid rgba(168,85,247,0.08)' }}>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-primary)' }}>✅ View your profile information</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
