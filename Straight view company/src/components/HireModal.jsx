import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import './HireModal.css';

const initialForm = {
  clientName: '',
  clientEmail: '',
  clientPhone: '',
  projectTitle: '',
  projectDescription: '',
  budget: '',
  timeline: '',
  requiredSkills: '',
};

export default function HireModal({ isOpen, onClose, freelancer }) {
  const { user } = useAuth();
  const [form, setForm] = useState({
    ...initialForm,
    clientName: user?.name || '',
    clientEmail: user?.email || '',
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null); // 'success' | 'error' | null
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!form.clientName.trim()) errs.clientName = 'Name is required';
    if (!form.clientEmail.trim()) errs.clientEmail = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.clientEmail)) errs.clientEmail = 'Invalid email';
    if (!form.clientPhone.trim()) errs.clientPhone = 'Phone is required';
    else if (!/^[\d\s\-\+\(\)]{7,}$/.test(form.clientPhone)) errs.clientPhone = 'Invalid phone';
    if (!form.projectTitle.trim()) errs.projectTitle = 'Project title is required';
    if (!form.projectDescription.trim()) errs.projectDescription = 'Description is required';
    if (!form.budget.trim()) errs.budget = 'Budget is required';
    if (!form.timeline.trim()) errs.timeline = 'Timeline is required';
    return errs;
  };

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: null }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setLoading(true);
    setStatus(null);

    try {
      // Use FormSubmit to send directly to company email
      const response = await fetch('https://formsubmit.co/ajax/straightview.freelance@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          _subject: `🤝 Hire Request: ${form.clientName} wants to hire ${freelancer.name} — ${form.projectTitle}`,
          _template: 'table',
          'Client Name': form.clientName,
          'Client Email': form.clientEmail,
          'Client Phone': form.clientPhone,
          'Project Title': form.projectTitle,
          'Project Description': form.projectDescription,
          'Budget': form.budget,
          'Timeline': form.timeline,
          'Additional Skills Needed': form.requiredSkills || 'Not specified',
          'Freelancer Requested': freelancer.name,
          'Freelancer Title': freelancer.title,
          'Freelancer Rate': `$${freelancer.hourlyRate}/hr`,
          'Freelancer Skills': freelancer.skills.join(', '),
        }),
      });

      const data = await response.json();

      if (data.success === 'true' || data.success === true) {
        setStatus('success');
        setTimeout(() => {
          onClose();
          setForm({ ...initialForm, clientName: user?.name || '', clientEmail: user?.email || '' });
          setStatus(null);
        }, 3000);
      } else {
        setStatus('error');
      }
    } catch (err) {
      console.error('Hire request failed:', err);
      setStatus('error');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen || !freelancer) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="hire-modal-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="hire-modal glass-card"
          onClick={e => e.stopPropagation()}
          initial={{ opacity: 0, y: 60, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 60, scale: 0.92 }}
          transition={{ type: 'spring', damping: 22, stiffness: 280 }}
        >
          <button className="hire-modal-close" onClick={onClose}>✕</button>

          {/* Success State */}
          {status === 'success' ? (
            <motion.div
              className="hire-success"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', damping: 15 }}
            >
              <div className="hire-success-icon">✅</div>
              <h3>Request Sent Successfully!</h3>
              <p>We'll connect you with <strong>{freelancer.name}</strong> within 24 hours.</p>
              <div className="hire-success-glow"></div>
            </motion.div>
          ) : (
            <>
              {/* Header */}
              <div className="hire-modal-header">
                <div className="hire-fl-info">
                  <img src={freelancer.img} alt={freelancer.name} className="hire-fl-avatar" />
                  <div>
                    <h3>Hire {freelancer.name.split(' ')[0]}</h3>
                    <p className="hire-fl-title">{freelancer.title}</p>
                    <div className="hire-fl-meta">
                      <span className="hire-fl-rate">${freelancer.hourlyRate}/hr</span>
                      <span className="hire-fl-rating">⭐ {freelancer.rating}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Error Banner */}
              {status === 'error' && (
                <motion.div
                  className="hire-error"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  ⚠️ Failed to send request. Please try again.
                </motion.div>
              )}

              {/* Form */}
              <form onSubmit={handleSubmit} className="hire-form">
                <div className="hire-form-grid">
                  <div className={`hire-field ${errors.clientName ? 'has-error' : ''}`}>
                    <label>Your Name <span>*</span></label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      value={form.clientName}
                      onChange={e => handleChange('clientName', e.target.value)}
                    />
                    {errors.clientName && <span className="hire-field-error">{errors.clientName}</span>}
                  </div>

                  <div className={`hire-field ${errors.clientEmail ? 'has-error' : ''}`}>
                    <label>Email <span>*</span></label>
                    <input
                      type="email"
                      placeholder="you@example.com"
                      value={form.clientEmail}
                      onChange={e => handleChange('clientEmail', e.target.value)}
                    />
                    {errors.clientEmail && <span className="hire-field-error">{errors.clientEmail}</span>}
                  </div>

                  <div className={`hire-field ${errors.clientPhone ? 'has-error' : ''}`}>
                    <label>Phone <span>*</span></label>
                    <input
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={form.clientPhone}
                      onChange={e => handleChange('clientPhone', e.target.value)}
                    />
                    {errors.clientPhone && <span className="hire-field-error">{errors.clientPhone}</span>}
                  </div>

                  <div className={`hire-field ${errors.budget ? 'has-error' : ''}`}>
                    <label>Budget <span>*</span></label>
                    <select
                      value={form.budget}
                      onChange={e => handleChange('budget', e.target.value)}
                    >
                      <option value="">Select budget</option>
                      <option value="Under ₹5,000">Under ₹5,000</option>
                      <option value="₹5,000 - ₹15,000">₹5,000 - ₹15,000</option>
                      <option value="₹15,000 - ₹50,000">₹15,000 - ₹50,000</option>
                      <option value="₹50,000 - ₹1,00,000">₹50,000 - ₹1,00,000</option>
                      <option value="₹1,00,000+">₹1,00,000+</option>
                      <option value="Let's Discuss">Let's Discuss</option>
                    </select>
                    {errors.budget && <span className="hire-field-error">{errors.budget}</span>}
                  </div>
                </div>

                <div className={`hire-field ${errors.projectTitle ? 'has-error' : ''}`}>
                  <label>Project Title <span>*</span></label>
                  <input
                    type="text"
                    placeholder="e.g. E-commerce Website Development"
                    value={form.projectTitle}
                    onChange={e => handleChange('projectTitle', e.target.value)}
                  />
                  {errors.projectTitle && <span className="hire-field-error">{errors.projectTitle}</span>}
                </div>

                <div className={`hire-field ${errors.timeline ? 'has-error' : ''}`}>
                  <label>Timeline <span>*</span></label>
                  <select
                    value={form.timeline}
                    onChange={e => handleChange('timeline', e.target.value)}
                  >
                    <option value="">Select timeline</option>
                    <option value="Less than 1 week">Less than 1 week</option>
                    <option value="1-2 weeks">1-2 weeks</option>
                    <option value="2-4 weeks">2-4 weeks</option>
                    <option value="1-3 months">1-3 months</option>
                    <option value="3+ months">3+ months</option>
                    <option value="Ongoing">Ongoing</option>
                  </select>
                  {errors.timeline && <span className="hire-field-error">{errors.timeline}</span>}
                </div>

                <div className={`hire-field ${errors.projectDescription ? 'has-error' : ''}`}>
                  <label>Project Description <span>*</span></label>
                  <textarea
                    placeholder="Describe your project requirements, goals, and expectations..."
                    rows={4}
                    value={form.projectDescription}
                    onChange={e => handleChange('projectDescription', e.target.value)}
                  />
                  {errors.projectDescription && <span className="hire-field-error">{errors.projectDescription}</span>}
                </div>

                <div className="hire-field">
                  <label>Additional Skills Needed</label>
                  <input
                    type="text"
                    placeholder="e.g. React, Node.js, Firebase"
                    value={form.requiredSkills}
                    onChange={e => handleChange('requiredSkills', e.target.value)}
                  />
                </div>

                <button
                  type="submit"
                  className="hire-submit-btn"
                  disabled={loading}
                >
                  {loading ? (
                    <span className="hire-spinner"></span>
                  ) : (
                    <>🚀 Send Hire Request</>
                  )}
                </button>

                <p className="hire-disclaimer">
                  Your request will be sent to our team. We'll review and connect you within 24 hours.
                </p>
              </form>
            </>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
