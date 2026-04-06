import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useJobs } from '../context/JobsContext';
import { useAuth } from '../context/AuthContext';
import './PostJob.css';

export default function PostJob() {
  const [form, setForm] = useState({ title: '', description: '', budget: '', skills: '', type: 'fixed', company: 'Straight View' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const { addJob } = useJobs();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await addJob({
        ...form,
        postedBy: user?.email || 'admin',
      });
      setSubmitted(true);
      setForm({ title: '', description: '', budget: '', skills: '', type: 'fixed', company: 'Straight View' });
      setTimeout(() => {
        setSubmitted(false);
        navigate('/find-work');
      }, 1500);
    } catch (err) {
      alert('Failed to post job: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="post-job-page">
      <div className="page-header">
        <div className="container">
          <motion.h1 className="section-title" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            Post a Job
          </motion.h1>
          <p className="section-subtitle">Find the perfect freelancer for your project.</p>
        </div>
      </div>

      <div className="container">
        <motion.form
          className="post-job-form glass-card"
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="form-group">
            <label htmlFor="job-title">Job Title</label>
            <input
              id="job-title"
              type="text"
              placeholder="e.g. Senior React Developer"
              value={form.title}
              onChange={e => setForm({ ...form, title: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="job-company">Company Name</label>
            <input
              id="job-company"
              type="text"
              placeholder="e.g. Straight View"
              value={form.company}
              onChange={e => setForm({ ...form, company: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label htmlFor="job-desc">Description</label>
            <textarea
              id="job-desc"
              rows={5}
              placeholder="Describe the job requirements, deliverables, and timeline..."
              value={form.description}
              onChange={e => setForm({ ...form, description: e.target.value })}
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="job-budget">Budget ($)</label>
              <input
                id="job-budget"
                type="text"
                placeholder="e.g. 3000 - 5000"
                value={form.budget}
                onChange={e => setForm({ ...form, budget: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="job-type">Project Type</label>
              <select id="job-type" value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
                <option value="fixed">Fixed Price</option>
                <option value="hourly">Hourly</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="job-skills">Skills Required</label>
            <input
              id="job-skills"
              type="text"
              placeholder="e.g. React, Node.js, TypeScript (comma separated)"
              value={form.skills}
              onChange={e => setForm({ ...form, skills: e.target.value })}
              required
            />
          </div>

          <button type="submit" className="btn-primary submit-btn" disabled={loading || submitted}>
            {submitted ? '✅ Job Posted Successfully!' : loading ? 'Posting...' : '🚀 Post Job'}
          </button>
        </motion.form>

        {/* Live Pricing Estimator */}
        <motion.div
          className="pricing-estimator glass-card"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h3>💡 AI Price Estimator</h3>
          <p>Based on your job details, here are estimated costs:</p>
          <div className="estimate-grid">
            <div className="estimate-item">
              <span className="est-label">Junior Developer</span>
              <span className="est-price">$1,500 - $3,000</span>
            </div>
            <div className="estimate-item">
              <span className="est-label">Mid-Level Developer</span>
              <span className="est-price">$3,000 - $6,000</span>
            </div>
            <div className="estimate-item highlight">
              <span className="est-label">Senior Developer</span>
              <span className="est-price">$5,000 - $10,000</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
