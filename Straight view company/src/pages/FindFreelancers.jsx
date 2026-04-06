import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { freelancers } from '../data/siteData';
import { useAuth } from '../context/AuthContext';
import AuthModal from '../components/AuthModal';
import HireModal from '../components/HireModal';
import './FindFreelancers.css';

export default function FindFreelancers() {
  const [search, setSearch] = useState('');
  const [levelFilter, setLevelFilter] = useState('all');
  const [budgetFilter, setBudgetFilter] = useState('all');
  const [selectedFreelancer, setSelectedFreelancer] = useState(null);
  const [hireTarget, setHireTarget] = useState(null);
  const [showAuth, setShowAuth] = useState(false);
  const { isAuthenticated } = useAuth();

  const filtered = freelancers.filter(f => {
    const matchSearch = f.name.toLowerCase().includes(search.toLowerCase()) ||
      f.skills.some(s => s.toLowerCase().includes(search.toLowerCase()));
    const matchLevel = levelFilter === 'all' || f.level.toLowerCase() === levelFilter;
    const matchBudget = budgetFilter === 'all' ||
      (budgetFilter === 'low' && f.hourlyRate < 75) ||
      (budgetFilter === 'mid' && f.hourlyRate >= 75 && f.hourlyRate < 100) ||
      (budgetFilter === 'high' && f.hourlyRate >= 100);
    return matchSearch && matchLevel && matchBudget;
  });

  const handleHireClick = (e, freelancer) => {
    e.stopPropagation();
    if (!isAuthenticated) {
      setShowAuth(true);
      return;
    }
    setSelectedFreelancer(null);
    setTimeout(() => setHireTarget(freelancer), 150);
  };

  const handleAuthSuccess = () => {
    setShowAuth(false);
    if (selectedFreelancer) {
      const fl = selectedFreelancer;
      setSelectedFreelancer(null);
      setTimeout(() => setHireTarget(fl), 150);
    }
  };

  return (
    <div className="find-freelancers-page">
      {/* Animated Background Orbs */}
      <div className="ff-bg-orbs">
        <div className="ff-orb ff-orb-1"></div>
        <div className="ff-orb ff-orb-2"></div>
        <div className="ff-orb ff-orb-3"></div>
      </div>

      <div className="page-header">
        <div className="container">
          <motion.h1
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Find Freelancers
          </motion.h1>
          <motion.p
            className="section-subtitle"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            Discover top-tier talent for your next project.
          </motion.p>
        </div>
      </div>

      <div className="container">
        <motion.div
          className="search-filters ff-search-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          <div className="search-bar">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search by name, skills, or keywords..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <div className="filter-row">
            <div className="filter-group">
              <label>Experience Level</label>
              <select value={levelFilter} onChange={e => setLevelFilter(e.target.value)}>
                <option value="all">All Levels</option>
                <option value="expert">Expert</option>
                <option value="advanced">Advanced</option>
                <option value="intermediate">Intermediate</option>
              </select>
            </div>
            <div className="filter-group">
              <label>Budget Range</label>
              <select value={budgetFilter} onChange={e => setBudgetFilter(e.target.value)}>
                <option value="all">All Rates</option>
                <option value="low">Under $75/hr</option>
                <option value="mid">$75 - $100/hr</option>
                <option value="high">$100+/hr</option>
              </select>
            </div>
          </div>
        </motion.div>

        {/* Results Count */}
        <motion.div
          className="ff-results-count"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <span>{filtered.length}</span> freelancer{filtered.length !== 1 ? 's' : ''} found
        </motion.div>

        <div className="freelancers-grid">
          {filtered.map((f, i) => (
            <motion.div
              key={f.id}
              className="freelancer-card"
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: i * 0.06, type: 'spring', damping: 20 }}
              onClick={() => setSelectedFreelancer(f)}
              whileHover={{ y: -8 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="fl-card-glow"></div>
              <div className="fl-top">
                <img src={f.img} alt={f.name} className="fl-avatar" />
                <div className="fl-online"></div>
              </div>
              <h3>{f.name}</h3>
              <p className="fl-title">{f.title}</p>
              <div className="fl-rating">
                <span>⭐ {f.rating}</span>
                <span className="fl-level">{f.level}</span>
              </div>
              <div className="fl-skills">
                {f.skills.slice(0, 3).map(s => <span key={s} className="skill-tag">{s}</span>)}
              </div>
              <div className="fl-footer">
                <span className="fl-rate">${f.hourlyRate}/hr</span>
                <span className="fl-jobs">{f.completedJobs} jobs</span>
              </div>
              <button
                className="fl-card-hire-btn"
                onClick={(e) => handleHireClick(e, f)}
              >
                🚀 Hire {f.name.split(' ')[0]}
              </button>
            </motion.div>
          ))}
        </div>

        {filtered.length === 0 && (
          <motion.div
            className="ff-empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="ff-empty-icon">🔎</div>
            <h3>No freelancers found</h3>
            <p>Try adjusting your search or filters</p>
          </motion.div>
        )}
      </div>

      {/* Freelancer Profile Modal */}
      <AnimatePresence>
        {selectedFreelancer && (
          <motion.div
            className="fl-modal-overlay"
            onClick={() => setSelectedFreelancer(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="fl-modal"
              onClick={e => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.88, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.88, y: 40 }}
              transition={{ type: 'spring', damping: 22, stiffness: 280 }}
            >
              <button className="fl-modal-close" onClick={() => setSelectedFreelancer(null)}>✕</button>
              <div className="fl-modal-header">
                <img src={selectedFreelancer.img} alt={selectedFreelancer.name} />
                <div>
                  <h3>{selectedFreelancer.name}</h3>
                  <p className="fl-title">{selectedFreelancer.title}</p>
                  <div className="fl-rating">
                    <span>⭐ {selectedFreelancer.rating}</span>
                    <span className="fl-level">{selectedFreelancer.level}</span>
                    <span>{selectedFreelancer.successRate}% success</span>
                  </div>
                </div>
              </div>
              <div className="fl-modal-stats">
                <div><strong>${selectedFreelancer.hourlyRate}</strong><span>/hour</span></div>
                <div><strong>{selectedFreelancer.completedJobs}</strong><span>Jobs Done</span></div>
                <div><strong>{selectedFreelancer.successRate}%</strong><span>Success</span></div>
              </div>
              <div className="fl-modal-skills">
                {selectedFreelancer.skills.map(s => <span key={s} className="skill-tag">{s}</span>)}
              </div>
              <motion.button
                className="fl-hire-btn"
                onClick={(e) => handleHireClick(e, selectedFreelancer)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                🚀 Hire {selectedFreelancer.name.split(' ')[0]}
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hire Modal */}
      <HireModal
        isOpen={!!hireTarget}
        onClose={() => setHireTarget(null)}
        freelancer={hireTarget}
      />

      {/* Auth Modal */}
      <AuthModal
        isOpen={showAuth}
        onClose={() => setShowAuth(false)}
        onSuccess={handleAuthSuccess}
      />
    </div>
  );
}
