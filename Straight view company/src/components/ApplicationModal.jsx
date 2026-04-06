import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { applicationsService } from '../lib/db';
import './ApplicationModal.css';

export default function ApplicationModal({ isOpen, job, onClose, onSubmitSuccess }) {
  const { user } = useAuth();
  const resumeRef = useRef(null);
  const photoRef = useRef(null);
  const extraFileRef = useRef(null);

  const [form, setForm] = useState({
    fullName: user?.name || '',
    email: user?.email || '',
    phone: '',
    coverLetter: '',
    experience: '',
    relevantSkills: '',
  });
  const [resume, setResume] = useState(null);
  const [photo, setPhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);
  const [extraFiles, setExtraFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState('form');
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');

  if (!isOpen || !job) return null;

  const formatSize = (bytes) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / 1048576).toFixed(1) + ' MB';
  };

  const validateForm = () => {
    const newErrors = {};
    if (!form.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!form.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = 'Invalid email';
    if (!form.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!form.coverLetter.trim()) newErrors.coverLetter = 'Cover letter is required';
    if (!resume) newErrors.resume = 'Resume is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ── Resume handlers ──────────────────────────────────────
  const handleResumeChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const allowed = ['application/pdf', 'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (!allowed.includes(file.type)) {
      setErrors(p => ({ ...p, resume: 'Only PDF, DOC, DOCX files allowed' }));
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setErrors(p => ({ ...p, resume: 'File must be under 10MB' }));
      return;
    }
    setResume(file);
    setErrors(p => ({ ...p, resume: '' }));
  };

  // ── Photo handlers ───────────────────────────────────────
  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const allowed = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp'];
    if (!allowed.includes(file.type)) {
      setErrors(p => ({ ...p, photo: 'Only PNG, JPG, WEBP images allowed' }));
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setErrors(p => ({ ...p, photo: 'Photo must be under 5MB' }));
      return;
    }
    setPhoto(file);
    setPhotoPreview(URL.createObjectURL(file));
    setErrors(p => ({ ...p, photo: '' }));
  };

  // ── Extra documents handlers ─────────────────────────────
  const handleExtraFiles = (e) => {
    const files = Array.from(e.target.files);
    const validFiles = files.filter(f => f.size <= 10 * 1024 * 1024);
    setExtraFiles(prev => [...prev, ...validFiles].slice(0, 5));
  };

  const removeExtraFile = (index) => {
    setExtraFiles(prev => prev.filter((_, i) => i !== index));
  };

  // ── Submit ───────────────────────────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    setSubmitError('');

    try {
      // Build FormData so files can be attached
      const formData = new FormData();
      formData.append('access_key', ''); // FormSubmit doesn't need this field name
      formData.append('_subject', `📩 New Job Application: ${form.fullName} — ${job.title}`);
      formData.append('_template', 'table');
      formData.append('_captcha', 'false');

      // Application details
      formData.append('Applicant Name', form.fullName);
      formData.append('Applicant Email', form.email);
      formData.append('Phone Number', form.phone);
      formData.append('Job Title', job.title || 'N/A');
      formData.append('Company', job.company || 'N/A');
      formData.append('Job Type', job.type || 'N/A');
      formData.append('Budget', job.budget || 'N/A');
      formData.append('Experience Level', form.experience || 'Not specified');
      formData.append('Relevant Skills', form.relevantSkills || 'Not specified');
      formData.append('Cover Letter', form.coverLetter);
      formData.append('Applied At', new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }));

      // Attach files
      if (resume) {
        formData.append('Resume', resume, resume.name);
      }
      if (photo) {
        formData.append('Photo', photo, photo.name);
      }
      extraFiles.forEach((file, i) => {
        formData.append(`Document_${i + 1}`, file, file.name);
      });

      const response = await fetch('https://formsubmit.co/ajax/straightview.freelance@gmail.com', {
        method: 'POST',
        headers: { 'Accept': 'application/json' },
        body: formData,
      });

      const result = await response.json();

      if (result.success) {
        // Save to Appwrite database
        try {
          await applicationsService.create({
            jobId: String(job.id),
            jobTitle: job.title,
            name: form.fullName,
            email: form.email,
            phone: form.phone,
            coverLetter: form.coverLetter,
            appliedBy: user?.id || 'anonymous',
          });
        } catch (dbErr) {
          console.warn('DB save failed (email was sent):', dbErr);
        }

        // Also save to localStorage for tracking
        const appliedIds = JSON.parse(localStorage.getItem('straightview_applied_jobs') || '[]');
        if (!appliedIds.includes(job.id)) {
          appliedIds.push(job.id);
          localStorage.setItem('straightview_applied_jobs', JSON.stringify(appliedIds));
        }


        setStep('success');

        setTimeout(() => {
          onSubmitSuccess(job.id);
          setStep('form');
          setForm({ fullName: user?.name || '', email: user?.email || '', phone: '', coverLetter: '', experience: '', relevantSkills: '' });
          setResume(null);
          setPhoto(null);
          setPhotoPreview(null);
          setExtraFiles([]);
          onClose();
        }, 2500);
      } else {
        throw new Error(result.message || 'Failed to send application');
      }
    } catch (error) {
      console.error('Submission error:', error);
      setSubmitError(error.message || 'Something went wrong. Please try again.');
      setStep('error');
    } finally {
      setLoading(false);
    }
  };

  const overlayVariants = { hidden: { opacity: 0 }, visible: { opacity: 1 } };
  const panelVariants = {
    hidden: { opacity: 0, x: '100%' },
    visible: { opacity: 1, x: 0, transition: { type: 'spring', damping: 28, stiffness: 300 } },
    exit: { opacity: 0, x: '100%', transition: { duration: 0.25 } },
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="app-modal-overlay"
          variants={overlayVariants}
          initial="hidden" animate="visible" exit="hidden"
          onClick={step === 'form' ? onClose : undefined}
        >
          <motion.div
            className="app-modal-panel"
            variants={panelVariants}
            initial="hidden" animate="visible" exit="exit"
            onClick={e => e.stopPropagation()}
          >
            {/* Header */}
            <div className="app-modal-head">
              <div>
                <h2>Apply for Position</h2>
                <p className="app-job-title">{job.title}</p>
                <p className="app-job-company">{job.company} · {job.type}</p>
              </div>
              {step === 'form' && (
                <button className="app-modal-close" onClick={onClose}>✕</button>
              )}
            </div>

            {/* ── Error State ── */}
            {step === 'error' && (
              <motion.div className="app-state-screen" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
                <div className="app-error-icon">
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', damping: 12, delay: 0.2 }}>❌</motion.div>
                </div>
                <h3>Submission Failed</h3>
                <p className="app-error-message">{submitError}</p>
                <div className="app-error-actions">
                  <button className="app-retry-btn" onClick={() => { setStep('form'); setSubmitError(''); }}>← Back to Form</button>
                  <button className="app-retry-btn primary" onClick={(e) => { setStep('form'); setSubmitError(''); setTimeout(() => handleSubmit(e), 100); }}>🔄 Retry</button>
                </div>
              </motion.div>
            )}

            {/* ── Success State ── */}
            {step === 'success' && (
              <motion.div className="app-state-screen" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
                <div className="app-success-icon">
                  <motion.div initial={{ scale: 0, rotate: -180 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', damping: 12, delay: 0.2 }}>✅</motion.div>
                </div>
                <h3>Application Submitted!</h3>
                <p>Your application for <strong>{job.title}</strong> has been sent successfully.</p>
                <p className="app-success-sub">The company will review your application and contact you soon.</p>
              </motion.div>
            )}

            {/* ── Form ── */}
            {step === 'form' && (
              <form className="app-form" onSubmit={handleSubmit}>
                <div className="app-form-scroll">

                  {/* Required Skills */}
                  {job.skills && job.skills.length > 0 && (
                    <div className="app-required-skills">
                      <span className="app-req-label">Required Skills:</span>
                      <div className="app-req-tags">
                        {job.skills.map(s => <span key={s} className="skill-tag">{s}</span>)}
                      </div>
                    </div>
                  )}

                  {/* Name + Email row */}
                  <div className="app-form-row">
                    <div className={`app-field ${errors.fullName ? 'has-error' : ''}`}>
                      <label>Full Name <span className="req">*</span></label>
                      <input type="text" placeholder="Enter your full name" value={form.fullName}
                        onChange={e => { setForm({ ...form, fullName: e.target.value }); setErrors(p => ({ ...p, fullName: '' })); }} />
                      {errors.fullName && <span className="field-error">{errors.fullName}</span>}
                    </div>
                    <div className={`app-field ${errors.email ? 'has-error' : ''}`}>
                      <label>Email Address <span className="req">*</span></label>
                      <input type="email" placeholder="you@example.com" value={form.email}
                        onChange={e => { setForm({ ...form, email: e.target.value }); setErrors(p => ({ ...p, email: '' })); }} />
                      {errors.email && <span className="field-error">{errors.email}</span>}
                    </div>
                  </div>

                  {/* Phone */}
                  <div className={`app-field ${errors.phone ? 'has-error' : ''}`}>
                    <label>Phone Number <span className="req">*</span></label>
                    <input type="tel" placeholder="+91 98765 43210" value={form.phone}
                      onChange={e => { setForm({ ...form, phone: e.target.value }); setErrors(p => ({ ...p, phone: '' })); }} />
                    {errors.phone && <span className="field-error">{errors.phone}</span>}
                  </div>

                  {/* ── Photo Upload ── */}
                  <div className={`app-field ${errors.photo ? 'has-error' : ''}`}>
                    <label>Your Photo <span className="optional">(optional)</span></label>
                    <div className={`app-file-drop photo-drop ${photo ? 'has-file' : ''}`}
                      onClick={() => photoRef.current?.click()}>
                      <input ref={photoRef} type="file" accept="image/png,image/jpeg,image/jpg,image/webp"
                        onChange={handlePhotoChange} hidden />
                      {photo ? (
                        <div className="app-photo-preview">
                          <img src={photoPreview} alt="Preview" className="photo-thumb" />
                          <div className="app-photo-info">
                            <p className="app-file-name">{photo.name}</p>
                            <p className="app-file-size">{formatSize(photo.size)}</p>
                          </div>
                          <button type="button" className="app-file-remove"
                            onClick={(e) => { e.stopPropagation(); setPhoto(null); setPhotoPreview(null); }}>✕</button>
                        </div>
                      ) : (
                        <div className="app-file-placeholder">
                          <span className="app-upload-icon">📷</span>
                          <p>Click to upload your photo</p>
                          <p className="app-file-hint">PNG, JPG, WEBP · Max 5MB</p>
                        </div>
                      )}
                    </div>
                    {errors.photo && <span className="field-error">{errors.photo}</span>}
                  </div>

                  {/* ── Resume Upload ── */}
                  <div className={`app-field ${errors.resume ? 'has-error' : ''}`}>
                    <label>Resume / CV <span className="req">*</span></label>
                    <div className={`app-file-drop ${resume ? 'has-file' : ''}`}
                      onClick={() => resumeRef.current?.click()}>
                      <input ref={resumeRef} type="file" accept=".pdf,.doc,.docx"
                        onChange={handleResumeChange} hidden />
                      {resume ? (
                        <div className="app-file-info">
                          <span className="app-file-icon">📄</span>
                          <div>
                            <p className="app-file-name">{resume.name}</p>
                            <p className="app-file-size">{formatSize(resume.size)}</p>
                          </div>
                          <button type="button" className="app-file-remove"
                            onClick={(e) => { e.stopPropagation(); setResume(null); }}>✕</button>
                        </div>
                      ) : (
                        <div className="app-file-placeholder">
                          <span className="app-upload-icon">📎</span>
                          <p>Click to upload resume</p>
                          <p className="app-file-hint">PDF, DOC, DOCX · Max 10MB</p>
                        </div>
                      )}
                    </div>
                    {errors.resume && <span className="field-error">{errors.resume}</span>}
                  </div>

                  {/* ── Extra Documents ── */}
                  <div className="app-field">
                    <label>Additional Documents <span className="optional">(optional)</span></label>
                    <div className="app-file-drop extra" onClick={() => extraFileRef.current?.click()}>
                      <input ref={extraFileRef} type="file" multiple onChange={handleExtraFiles} hidden />
                      <div className="app-file-placeholder small">
                        <span className="app-upload-icon">📂</span>
                        <p>Add certificates, portfolio, etc.</p>
                      </div>
                    </div>
                    {extraFiles.length > 0 && (
                      <div className="app-extra-files">
                        {extraFiles.map((f, i) => (
                          <div key={i} className="app-extra-file-item">
                            <span>📄 {f.name}</span>
                            <span className="app-file-size">{formatSize(f.size)}</span>
                            <button type="button" onClick={() => removeExtraFile(i)}>✕</button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Relevant Skills */}
                  <div className="app-field">
                    <label>Relevant Skills & Experience</label>
                    <input type="text" placeholder="e.g. 3 years React, 2 years Node.js"
                      value={form.relevantSkills} onChange={e => setForm({ ...form, relevantSkills: e.target.value })} />
                  </div>

                  {/* Years of Experience */}
                  <div className="app-field">
                    <label>Years of Experience</label>
                    <select value={form.experience} onChange={e => setForm({ ...form, experience: e.target.value })}>
                      <option value="">Select experience level</option>
                      <option value="0-1 years">0 - 1 years</option>
                      <option value="1-3 years">1 - 3 years</option>
                      <option value="3-5 years">3 - 5 years</option>
                      <option value="5-10 years">5 - 10 years</option>
                      <option value="10+ years">10+ years</option>
                    </select>
                  </div>

                  {/* Cover Letter */}
                  <div className={`app-field ${errors.coverLetter ? 'has-error' : ''}`}>
                    <label>Cover Letter <span className="req">*</span></label>
                    <textarea rows={5} placeholder="Tell the employer why you're the best fit for this role..."
                      value={form.coverLetter}
                      onChange={e => { setForm({ ...form, coverLetter: e.target.value }); setErrors(p => ({ ...p, coverLetter: '' })); }} />
                    {errors.coverLetter && <span className="field-error">{errors.coverLetter}</span>}
                  </div>
                </div>

                {/* Submit Footer */}
                <div className="app-form-footer">
                  <button type="button" className="app-cancel-btn" onClick={onClose}>Cancel</button>
                  <button type="submit" className="app-submit-btn" disabled={loading}>
                    {loading ? (<><span className="btn-spinner"></span>Sending...</>) : '🚀 Submit Application'}
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
