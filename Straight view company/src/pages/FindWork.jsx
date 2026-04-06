import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useJobs } from '../context/JobsContext';
import { useAuth } from '../context/AuthContext';
import AuthModal from '../components/AuthModal';
import ApplicationModal from '../components/ApplicationModal';
import './FindWork.css';

export default function FindWork() {
  const { jobs } = useJobs();
  const { isAuthenticated } = useAuth();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [savedJobs, setSavedJobs] = useState([]);

  // Modal states
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showAppModal, setShowAppModal] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [pendingJobApply, setPendingJobApply] = useState(null);

  // Applied jobs tracking
  const [appliedJobs, setAppliedJobs] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('straightview_applied_jobs') || '[]');
    } catch {
      return [];
    }
  });

  // Sync applied jobs from localStorage on mount
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('straightview_applied_jobs') || '[]');
    setAppliedJobs(stored);
  }, []);

  const filteredJobs = jobs.filter(job => {
    const matchSearch = job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.skills.some(s => s.toLowerCase().includes(search.toLowerCase()));
    const matchFilter = filter === 'all' || job.type.toLowerCase().includes(filter);
    return matchSearch && matchFilter;
  });

  const toggleSave = (id) => {
    setSavedJobs(prev => prev.includes(id) ? prev.filter(j => j !== id) : [...prev, id]);
  };

  const handleApplyClick = (job) => {
    if (appliedJobs.includes(job.id)) return; // Already applied

    if (!isAuthenticated) {
      setPendingJobApply(job);
      setShowAuthModal(true);
    } else {
      setSelectedJob(job);
      setShowAppModal(true);
    }
  };

  const handleAuthSuccess = () => {
    // After login/signup, open the application modal for the pending job
    if (pendingJobApply) {
      setTimeout(() => {
        setSelectedJob(pendingJobApply);
        setShowAppModal(true);
        setPendingJobApply(null);
      }, 300);
    }
  };

  const handleApplicationSuccess = (jobId) => {
    setAppliedJobs(prev => {
      const updated = [...prev, jobId];
      return updated;
    });
  };

  return (
    <div className="find-work-page">
      <div className="page-header">
        <div className="container">
          <motion.h1 className="section-title" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            Find Work
          </motion.h1>
          <p className="section-subtitle">Discover opportunities that match your skills and ambitions.</p>
        </div>
      </div>

      <div className="container">
        <div className="search-filters">
          <div className="search-bar">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search jobs by title, skills, or keywords..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <div className="filter-chips">
            {['all', 'fixed', 'hourly'].map(f => (
              <button
                key={f}
                className={`filter-chip ${filter === f ? 'active' : ''}`}
                onClick={() => setFilter(f)}
              >
                {f === 'all' ? 'All Jobs' : f === 'fixed' ? 'Fixed Price' : 'Hourly'}
              </button>
            ))}
          </div>
        </div>

        <div className="jobs-list">
          {filteredJobs.map((job, i) => {
            const isApplied = appliedJobs.includes(job.id);
            return (
              <motion.div
                key={job.id}
                className={`job-card glass-card ${isApplied ? 'is-applied' : ''}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="job-header">
                  <div>
                    <h3>{job.title}</h3>
                    <p className="job-company">{job.company} · {job.postedAgo}</p>
                  </div>
                  <button
                    className={`save-btn ${savedJobs.includes(job.id) ? 'saved' : ''}`}
                    onClick={() => toggleSave(job.id)}
                  >
                    {savedJobs.includes(job.id) ? '❤️' : '🤍'}
                  </button>
                </div>
                <p className="job-desc">{job.description}</p>
                <div className="job-skills">
                  {job.skills.map(s => <span key={s} className="skill-tag">{s}</span>)}
                </div>
                <div className="job-footer">
                  <div className="job-meta">
                    <span className="job-budget">{job.budget}</span>
                    <span className="job-type">{job.type}</span>
                    <span className="job-proposals">{job.proposals} proposals</span>
                  </div>
                  {isApplied ? (
                    <span className="applied-badge">✓ Applied</span>
                  ) : (
                    <button
                      className="btn-primary"
                      style={{ padding: '10px 24px', fontSize: '0.85rem' }}
                      onClick={() => handleApplyClick(job)}
                    >
                      Apply Now
                    </button>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Auth Modal */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => { setShowAuthModal(false); setPendingJobApply(null); }}
        onSuccess={handleAuthSuccess}
      />

      {/* Application Form Modal */}
      <ApplicationModal
        isOpen={showAppModal}
        job={selectedJob}
        onClose={() => { setShowAppModal(false); setSelectedJob(null); }}
        onSubmitSuccess={handleApplicationSuccess}
      />
    </div>
  );
}
