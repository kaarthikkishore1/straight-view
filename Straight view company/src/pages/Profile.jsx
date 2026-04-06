import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import './Profile.css';

export default function Profile() {
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  if (!user) return null;

  const stats = [
    { icon: '📋', label: 'Jobs Applied', value: '12' },
    { icon: '✅', label: 'Jobs Completed', value: '8' },
    { icon: '💬', label: 'Messages', value: '34' },
    { icon: '⭐', label: 'Rating', value: '4.9' },
  ];

  const recentActivity = [
    { icon: '📨', text: 'Applied to "Full Stack Developer" position', time: '2 hours ago' },
    { icon: '💬', text: 'Sent a message to Kaarthik Kishore', time: '5 hours ago' },
    { icon: '✅', text: 'Completed "UI/UX Redesign" project', time: '1 day ago' },
    { icon: '🔔', text: 'Received new job notification', time: '2 days ago' },
  ];

  return (
    <div className="profile-page">
      <div className="container">
        {/* Profile Header Card */}
        <motion.div
          className="profile-hero glass-card"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="profile-hero-bg" />
          <div className="profile-hero-content">
            <div className="profile-avatar-large-wrap">
              <img
                src={user.avatar}
                alt={user.name}
                className="profile-avatar-large"
              />
              <span className="profile-online-badge" />
            </div>
            <div className="profile-hero-info">
              <h1 className="profile-name">{user.name}</h1>
              <p className="profile-email">{user.email}</p>
              <div className="profile-badges">
                <span className={`profile-role-badge ${isAdmin ? 'admin' : 'user'}`}>
                  {isAdmin ? '🛡️ Admin' : '👤 User'}
                </span>
                <span className="profile-joined-badge">
                  📅 Joined {new Date(user.joinedAt).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                </span>
              </div>
            </div>
            <div className="profile-hero-actions">
              <button className="btn-outline profile-edit-btn" onClick={() => navigate('/dashboard')}>
                📊 Dashboard
              </button>
              <button className="btn-outline profile-edit-btn" onClick={() => navigate('/messages')}>
                💬 Messages
              </button>
            </div>
          </div>
        </motion.div>

        {/* Stats Row */}
        <motion.div
          className="profile-stats-row"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="profile-stat-card glass-card"
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.2 + i * 0.08 }}
              whileHover={{ y: -4 }}
            >
              <span className="profile-stat-icon">{stat.icon}</span>
              <span className="profile-stat-value">{stat.value}</span>
              <span className="profile-stat-label">{stat.label}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* Tabs */}
        <div className="profile-tabs">
          {['overview', 'activity', 'settings'].map(tab => (
            <button
              key={tab}
              className={`profile-tab ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab === 'overview' && '📋 '}
              {tab === 'activity' && '🕐 '}
              {tab === 'settings' && '⚙️ '}
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <motion.div
          className="profile-tab-content"
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === 'overview' && (
            <div className="profile-overview-grid">
              <div className="profile-info-card glass-card">
                <h3>📝 Account Information</h3>
                <div className="profile-info-list">
                  <div className="profile-info-row">
                    <span className="info-label">Full Name</span>
                    <span className="info-value">{user.name}</span>
                  </div>
                  <div className="profile-info-row">
                    <span className="info-label">Email</span>
                    <span className="info-value">{user.email}</span>
                  </div>
                  <div className="profile-info-row">
                    <span className="info-label">Role</span>
                    <span className="info-value">{isAdmin ? 'Administrator' : 'User'}</span>
                  </div>
                  <div className="profile-info-row">
                    <span className="info-label">Member Since</span>
                    <span className="info-value">
                      {new Date(user.joinedAt).toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })}
                    </span>
                  </div>
                  <div className="profile-info-row">
                    <span className="info-label">Status</span>
                    <span className="info-value status-online">● Active</span>
                  </div>
                </div>
              </div>

              <div className="profile-info-card glass-card">
                <h3>🔗 Quick Actions</h3>
                <div className="profile-quick-actions">
                  <button className="profile-action-btn" onClick={() => navigate('/find-work')}>
                    🔍 Browse Jobs
                  </button>
                  <button className="profile-action-btn" onClick={() => navigate('/portfolio')}>
                    🎨 View Portfolio
                  </button>
                  <button className="profile-action-btn" onClick={() => navigate('/contact')}>
                    📞 Contact Team
                  </button>
                  <button className="profile-action-btn" onClick={() => navigate('/pricing')}>
                    💎 Pricing Plans
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'activity' && (
            <div className="profile-activity-card glass-card">
              <h3>🕐 Recent Activity</h3>
              <div className="profile-activity-list">
                {recentActivity.map((activity, i) => (
                  <motion.div
                    key={i}
                    className="profile-activity-item"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <span className="activity-icon">{activity.icon}</span>
                    <div className="activity-info">
                      <p>{activity.text}</p>
                      <small>{activity.time}</small>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="profile-settings-card glass-card">
              <h3>⚙️ Account Settings</h3>
              <div className="profile-settings-list">
                <div className="profile-setting-item">
                  <div>
                    <h4>🔔 Notifications</h4>
                    <p>Receive email notifications for new messages and jobs</p>
                  </div>
                  <label className="toggle-switch">
                    <input type="checkbox" defaultChecked />
                    <span className="toggle-slider" />
                  </label>
                </div>
                <div className="profile-setting-item">
                  <div>
                    <h4>📧 Email Updates</h4>
                    <p>Get weekly summary of new opportunities</p>
                  </div>
                  <label className="toggle-switch">
                    <input type="checkbox" defaultChecked />
                    <span className="toggle-slider" />
                  </label>
                </div>
                <div className="profile-setting-item">
                  <div>
                    <h4>🌐 Profile Visibility</h4>
                    <p>Make your profile visible to employers</p>
                  </div>
                  <label className="toggle-switch">
                    <input type="checkbox" defaultChecked />
                    <span className="toggle-slider" />
                  </label>
                </div>
              </div>
              <div className="profile-danger-zone">
                <h4>Danger Zone</h4>
                <button className="profile-logout-action" onClick={handleLogout}>
                  🚪 Sign Out
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
