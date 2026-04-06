import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useJobs } from '../context/JobsContext';
import { usersService, applicationsService, contactsService } from '../lib/db';
import { useNavigate } from 'react-router-dom';
import './AdminDashboard.css';

export default function AdminDashboard() {
  const { user, isAdmin, logout } = useAuth();
  const { jobs, addJob, updateJob, deleteJob } = useJobs();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('overview');
  const [users, setUsers] = useState([]);
  const [applications, setApplications] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Job form state
  const [showJobForm, setShowJobForm] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [jobForm, setJobForm] = useState({ title: '', description: '', budget: '', skills: '', type: 'fixed', company: 'Straight View' });

  // User form state
  const [showUserForm, setShowUserForm] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [userForm, setUserForm] = useState({ name: '', email: '', role: 'user' });

  // Redirect non-admin users
  useEffect(() => {
    if (!isAdmin && !loading) {
      navigate('/dashboard', { replace: true });
    }
  }, [isAdmin, loading, navigate]);

  // Load all data
  useEffect(() => {
    loadAllData();
  }, []);

  const loadAllData = async () => {
    setLoading(true);
    try {
      const [usersData, appsData, contactsData] = await Promise.all([
        usersService.list(),
        applicationsService.list(),
        contactsService.list(),
      ]);
      setUsers(usersData);
      setApplications(appsData);
      setContacts(contactsData);
    } catch (err) {
      console.error('Failed to load admin data:', err);
    } finally {
      setLoading(false);
    }
  };

  // Stats
  const stats = [
    { label: 'Total Users', value: users.length, icon: '👥', color: '#a855f7' },
    { label: 'Job Postings', value: jobs.length, icon: '💼', color: '#00f0ff' },
    { label: 'Applications', value: applications.length, icon: '📋', color: '#22d3ee' },
    { label: 'Messages', value: contacts.length, icon: '💬', color: '#f0abfc' },
  ];

  // ── JOB HANDLERS ──
  const handleJobSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingJob) {
        await updateJob(editingJob.id, {
          title: jobForm.title,
          description: jobForm.description,
          budget: jobForm.budget,
          skills: jobForm.skills.split(',').map(s => s.trim()).filter(Boolean),
          type: jobForm.type === 'hourly' ? 'Hourly' : 'Fixed Price',
          company: jobForm.company,
        });
      } else {
        await addJob({
          ...jobForm,
          postedBy: user?.email || 'admin',
        });
      }
      resetJobForm();
    } catch (err) {
      alert('Failed to save job: ' + err.message);
    }
  };

  const startEditJob = (job) => {
    setEditingJob(job);
    setJobForm({
      title: job.title,
      description: job.description || '',
      budget: job.budget || '',
      skills: Array.isArray(job.skills) ? job.skills.join(', ') : job.skills || '',
      type: (job.type || '').toLowerCase().includes('hourly') ? 'hourly' : 'fixed',
      company: job.company || 'Straight View',
    });
    setShowJobForm(true);
  };

  const resetJobForm = () => {
    setShowJobForm(false);
    setEditingJob(null);
    setJobForm({ title: '', description: '', budget: '', skills: '', type: 'fixed', company: 'Straight View' });
  };

  const handleDeleteJob = async (id) => {
    if (!confirm('Are you sure you want to delete this job?')) return;
    try {
      await deleteJob(id);
    } catch (err) {
      alert('Failed to delete job');
    }
  };

  // ── USER HANDLERS ──
  const handleUserSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingUser) {
        await usersService.update(editingUser.$id, {
          name: userForm.name,
          email: userForm.email,
          role: userForm.role,
        });
      }
      resetUserForm();
      loadAllData();
    } catch (err) {
      alert('Failed to save user: ' + err.message);
    }
  };

  const startEditUser = (u) => {
    setEditingUser(u);
    setUserForm({ name: u.name, email: u.email, role: u.role || 'user' });
    setShowUserForm(true);
  };

  const resetUserForm = () => {
    setShowUserForm(false);
    setEditingUser(null);
    setUserForm({ name: '', email: '', role: 'user' });
  };

  const handleDeleteUser = async (id) => {
    if (!confirm('Are you sure you want to delete this user?')) return;
    try {
      await usersService.remove(id);
      loadAllData();
    } catch (err) {
      alert('Failed to delete user');
    }
  };

  // ── APPLICATION HANDLERS ──
  const handleAppStatus = async (id, status) => {
    try {
      await applicationsService.updateStatus(id, status);
      setApplications(prev => prev.map(a => a.$id === id ? { ...a, status } : a));
    } catch (err) {
      alert('Failed to update application');
    }
  };

  // ── CONTACT HANDLERS ──
  const handleMarkRead = async (id) => {
    try {
      await contactsService.markRead(id);
      setContacts(prev => prev.map(c => c.$id === id ? { ...c, status: 'read' } : c));
    } catch (err) {
      console.error('Failed to mark as read:', err);
    }
  };

  const handleDeleteContact = async (id) => {
    if (!confirm('Delete this message?')) return;
    try {
      await contactsService.remove(id);
      setContacts(prev => prev.filter(c => c.$id !== id));
    } catch (err) {
      alert('Failed to delete message');
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const tabs = [
    { id: 'overview', label: '📊 Overview', icon: '📊' },
    { id: 'users', label: '👥 Users', icon: '👥' },
    { id: 'jobs', label: '💼 Jobs', icon: '💼' },
    { id: 'applications', label: '📋 Applications', icon: '📋' },
    { id: 'messages', label: '💬 Messages', icon: '💬' },
  ];

  if (loading && activeTab === 'overview') {
    return (
      <div className="admin-page">
        <div className="admin-loading">
          <div className="admin-spinner"></div>
          <p>Loading admin panel...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-page">
      {/* Sidebar */}
      <aside className="admin-sidebar glass-card">
        <div className="admin-brand">
          <h2>Straight<span>View</span></h2>
          <p>Admin Panel</p>
        </div>

        <nav className="admin-nav">
          {tabs.map(tab => (
            <button
              key={tab.id}
              className={`admin-nav-btn ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        <div className="admin-sidebar-footer">
          <div className="admin-user-info">
            <img src={user?.avatar} alt={user?.name} />
            <div>
              <h4>{user?.name}</h4>
              <span>Admin</span>
            </div>
          </div>
          <button className="admin-logout-btn" onClick={handleLogout}>🚪 Logout</button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="admin-main">
        <div className="admin-topbar">
          <h1>{tabs.find(t => t.id === activeTab)?.label}</h1>
          <div className="admin-topbar-actions">
            {activeTab === 'jobs' && (
              <button className="admin-add-btn" onClick={() => setShowJobForm(true)}>
                ➕ Add Job
              </button>
            )}
            <button className="admin-refresh-btn" onClick={loadAllData}>🔄 Refresh</button>
          </div>
        </div>

        {/* ── OVERVIEW TAB ── */}
        {activeTab === 'overview' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="admin-stats-grid">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  className="admin-stat-card glass-card"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="admin-stat-icon" style={{ background: `${stat.color}15`, color: stat.color }}>
                    {stat.icon}
                  </div>
                  <div>
                    <p className="admin-stat-label">{stat.label}</p>
                    <h3 className="admin-stat-value">{stat.value}</h3>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Recent Activity */}
            <div className="admin-overview-grid">
              <div className="admin-card glass-card">
                <h3>📋 Recent Applications</h3>
                <div className="admin-list">
                  {applications.slice(0, 5).map(app => (
                    <div key={app.$id} className="admin-list-item">
                      <div>
                        <h4>{app.name}</h4>
                        <p>{app.jobTitle || 'Job Application'}</p>
                      </div>
                      <span className={`admin-badge badge-${app.status || 'pending'}`}>
                        {app.status || 'pending'}
                      </span>
                    </div>
                  ))}
                  {applications.length === 0 && <p className="admin-empty">No applications yet</p>}
                </div>
              </div>

              <div className="admin-card glass-card">
                <h3>💬 Recent Messages</h3>
                <div className="admin-list">
                  {contacts.slice(0, 5).map(msg => (
                    <div key={msg.$id} className="admin-list-item">
                      <div>
                        <h4>{msg.name}</h4>
                        <p>{msg.subject || msg.message?.substring(0, 50)}</p>
                      </div>
                      <span className={`admin-badge badge-${msg.status || 'unread'}`}>
                        {msg.status || 'unread'}
                      </span>
                    </div>
                  ))}
                  {contacts.length === 0 && <p className="admin-empty">No messages yet</p>}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* ── USERS TAB ── */}
        {activeTab === 'users' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="admin-table-wrap glass-card">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Last Login</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(u => (
                    <tr key={u.$id}>
                      <td>
                        <div className="admin-user-cell">
                          <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(u.name)}&background=a855f7&color=fff&size=32`} alt="" />
                          <span>{u.name}</span>
                        </div>
                      </td>
                      <td>{u.email}</td>
                      <td><span className={`admin-badge badge-${u.role}`}>{u.role}</span></td>
                      <td>{u.lastLogin ? new Date(u.lastLogin).toLocaleDateString() : '—'}</td>
                      <td>
                        <div className="admin-actions">
                          <button className="admin-action-btn edit" onClick={() => startEditUser(u)} title="Edit">✏️</button>
                          <button className="admin-action-btn delete" onClick={() => handleDeleteUser(u.$id)} title="Delete">🗑️</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {users.length === 0 && <p className="admin-empty">No users registered yet</p>}
            </div>

            {/* Edit User Modal */}
            <AnimatePresence>
              {showUserForm && (
                <motion.div className="admin-modal-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={resetUserForm}>
                  <motion.div className="admin-modal glass-card" initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} onClick={e => e.stopPropagation()}>
                    <h3>{editingUser ? 'Edit User' : 'Add User'}</h3>
                    <form onSubmit={handleUserSubmit}>
                      <div className="admin-form-group">
                        <label>Name</label>
                        <input type="text" value={userForm.name} onChange={e => setUserForm({ ...userForm, name: e.target.value })} required />
                      </div>
                      <div className="admin-form-group">
                        <label>Email</label>
                        <input type="email" value={userForm.email} onChange={e => setUserForm({ ...userForm, email: e.target.value })} required />
                      </div>
                      <div className="admin-form-group">
                        <label>Role</label>
                        <select value={userForm.role} onChange={e => setUserForm({ ...userForm, role: e.target.value })}>
                          <option value="user">User</option>
                          <option value="admin">Admin</option>
                        </select>
                      </div>
                      <div className="admin-modal-actions">
                        <button type="button" className="admin-btn-cancel" onClick={resetUserForm}>Cancel</button>
                        <button type="submit" className="admin-btn-save">💾 Save</button>
                      </div>
                    </form>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}

        {/* ── JOBS TAB ── */}
        {activeTab === 'jobs' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="admin-jobs-grid">
              {jobs.map(job => (
                <div key={job.id} className="admin-job-card glass-card">
                  <div className="admin-job-header">
                    <h4>{job.title}</h4>
                    <span className="admin-job-type">{job.type}</span>
                  </div>
                  <p className="admin-job-company">{job.company}</p>
                  <p className="admin-job-desc">{job.description?.substring(0, 100)}...</p>
                  <div className="admin-job-skills">
                    {(Array.isArray(job.skills) ? job.skills : []).slice(0, 4).map(s => (
                      <span key={s} className="skill-tag">{s}</span>
                    ))}
                  </div>
                  <div className="admin-job-footer">
                    <span className="admin-job-budget">{job.budget}</span>
                    <div className="admin-actions">
                      <button className="admin-action-btn edit" onClick={() => startEditJob(job)}>✏️</button>
                      <button className="admin-action-btn delete" onClick={() => handleDeleteJob(job.id)}>🗑️</button>
                    </div>
                  </div>
                </div>
              ))}
              {jobs.length === 0 && <p className="admin-empty">No jobs posted yet</p>}
            </div>

            {/* Job Form Modal */}
            <AnimatePresence>
              {showJobForm && (
                <motion.div className="admin-modal-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={resetJobForm}>
                  <motion.div className="admin-modal glass-card" initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} onClick={e => e.stopPropagation()}>
                    <h3>{editingJob ? '✏️ Edit Job' : '➕ Add New Job'}</h3>
                    <form onSubmit={handleJobSubmit}>
                      <div className="admin-form-group">
                        <label>Job Title</label>
                        <input type="text" value={jobForm.title} onChange={e => setJobForm({ ...jobForm, title: e.target.value })} placeholder="e.g. Senior React Developer" required />
                      </div>
                      <div className="admin-form-group">
                        <label>Company</label>
                        <input type="text" value={jobForm.company} onChange={e => setJobForm({ ...jobForm, company: e.target.value })} placeholder="Straight View" />
                      </div>
                      <div className="admin-form-group">
                        <label>Description</label>
                        <textarea value={jobForm.description} onChange={e => setJobForm({ ...jobForm, description: e.target.value })} rows={4} placeholder="Job description..." required />
                      </div>
                      <div className="admin-form-row">
                        <div className="admin-form-group">
                          <label>Budget</label>
                          <input type="text" value={jobForm.budget} onChange={e => setJobForm({ ...jobForm, budget: e.target.value })} placeholder="e.g. 3000" required />
                        </div>
                        <div className="admin-form-group">
                          <label>Type</label>
                          <select value={jobForm.type} onChange={e => setJobForm({ ...jobForm, type: e.target.value })}>
                            <option value="fixed">Fixed Price</option>
                            <option value="hourly">Hourly</option>
                          </select>
                        </div>
                      </div>
                      <div className="admin-form-group">
                        <label>Skills (comma separated)</label>
                        <input type="text" value={jobForm.skills} onChange={e => setJobForm({ ...jobForm, skills: e.target.value })} placeholder="React, Node.js, TypeScript" required />
                      </div>
                      <div className="admin-modal-actions">
                        <button type="button" className="admin-btn-cancel" onClick={resetJobForm}>Cancel</button>
                        <button type="submit" className="admin-btn-save">💾 {editingJob ? 'Update' : 'Create'} Job</button>
                      </div>
                    </form>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}

        {/* ── APPLICATIONS TAB ── */}
        {activeTab === 'applications' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="admin-table-wrap glass-card">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Applicant</th>
                    <th>Email</th>
                    <th>Job</th>
                    <th>Phone</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {applications.map(app => (
                    <tr key={app.$id}>
                      <td><strong>{app.name}</strong></td>
                      <td>{app.email}</td>
                      <td>{app.jobTitle || '—'}</td>
                      <td>{app.phone || '—'}</td>
                      <td>
                        <span className={`admin-badge badge-${app.status || 'pending'}`}>
                          {app.status || 'pending'}
                        </span>
                      </td>
                      <td>
                        <div className="admin-actions">
                          <button
                            className="admin-action-btn approve"
                            onClick={() => handleAppStatus(app.$id, 'approved')}
                            title="Approve"
                            disabled={app.status === 'approved'}
                          >✅</button>
                          <button
                            className="admin-action-btn reject"
                            onClick={() => handleAppStatus(app.$id, 'rejected')}
                            title="Reject"
                            disabled={app.status === 'rejected'}
                          >❌</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {applications.length === 0 && <p className="admin-empty">No applications received yet</p>}
            </div>
          </motion.div>
        )}

        {/* ── MESSAGES TAB ── */}
        {activeTab === 'messages' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="admin-messages-list">
              {contacts.map(msg => (
                <motion.div
                  key={msg.$id}
                  className={`admin-message-card glass-card ${msg.status === 'unread' ? 'unread' : ''}`}
                  layout
                >
                  <div className="admin-msg-header">
                    <div>
                      <h4>{msg.name} {msg.status === 'unread' && <span className="unread-dot">●</span>}</h4>
                      <p className="admin-msg-email">{msg.email}</p>
                    </div>
                    <span className="admin-msg-date">
                      {msg.$createdAt ? new Date(msg.$createdAt).toLocaleDateString() : '—'}
                    </span>
                  </div>
                  {msg.subject && <h5 className="admin-msg-subject">{msg.subject}</h5>}
                  <p className="admin-msg-body">{msg.message}</p>
                  <div className="admin-msg-actions">
                    {msg.status !== 'read' && (
                      <button className="admin-btn-small" onClick={() => handleMarkRead(msg.$id)}>
                        ✓ Mark Read
                      </button>
                    )}
                    <a href={`mailto:${msg.email}`} className="admin-btn-small reply">
                      ↩ Reply
                    </a>
                    <button className="admin-btn-small danger" onClick={() => handleDeleteContact(msg.$id)}>
                      🗑️ Delete
                    </button>
                  </div>
                </motion.div>
              ))}
              {contacts.length === 0 && <p className="admin-empty">No messages received yet</p>}
            </div>
          </motion.div>
        )}
      </main>
    </div>
  );
}
