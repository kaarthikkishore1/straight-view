import { useState, useRef, useEffect } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { teamMembers } from '../data/siteData';
import { contactsService } from '../lib/db';
import './Contact.css';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [focusedField, setFocusedField] = useState(null);
  const [activeTeamIdx, setActiveTeamIdx] = useState(null);
  const navigate = useNavigate();
  const heroRef = useRef(null);
  const teamRef = useRef(null);
  const formRef = useRef(null);
  const heroInView = useInView(heroRef, { once: true, margin: '-30px' });
  const teamInView = useInView(teamRef, { once: true, margin: '-40px' });
  const formInView = useInView(formRef, { once: true, margin: '-40px' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const [emailResult, dbResult] = await Promise.allSettled([
        fetch('https://formsubmit.co/ajax/straightview.freelance@gmail.com', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify({
            _subject: `New Contact: ${form.subject}`,
            _template: 'table',
            _captcha: 'false',
            Name: form.name, Email: form.email, Subject: form.subject, Message: form.message,
          }),
        }).then(async (res) => {
          const data = await res.json();
          if (!res.ok || data.success === 'false' || data.success === false) throw new Error(data.message || 'Error');
          return data;
        }),
        contactsService.create({ name: form.name, email: form.email, subject: form.subject, message: form.message }),
      ]);
      if (emailResult.status === 'rejected') console.warn('Email failed:', emailResult.reason);
      if (dbResult.status === 'rejected') console.warn('DB failed:', dbResult.reason);
      if (emailResult.status === 'fulfilled' || dbResult.status === 'fulfilled') {
        setSent(true);
        setForm({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setSent(false), 4000);
      } else throw new Error('Both failed');
    } catch (err) {
      alert('Failed to send message. Please try again or email us directly at straightview.freelance@gmail.com');
      console.error('Contact form error:', err);
    } finally { setLoading(false); }
  };

  const handleMessageMember = (member) => {
    navigate('/messages', { state: { selectedMember: member } });
  };

  const formFields = [
    { id: 'contact-name', label: 'Full Name', icon: '👤', type: 'text', placeholder: 'John Doe', key: 'name' },
    { id: 'contact-email', label: 'Email Address', icon: '✉️', type: 'email', placeholder: 'john@example.com', key: 'email' },
    { id: 'contact-subject', label: 'Subject', icon: '📋', type: 'text', placeholder: 'Project Discussion', key: 'subject' },
  ];

  const contactInfo = [
    {
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
          <polyline points="22,6 12,13 2,6"/>
        </svg>
      ),
      title: 'Email Us',
      desc: 'straightview.freelance@gmail.com',
      href: 'mailto:straightview.freelance@gmail.com',
      color: '#00f0ff',
    },
    {
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
        </svg>
      ),
      title: 'WhatsApp',
      desc: 'Chat with us instantly',
      href: 'https://wa.me/919894519673?text=Hi%20Straight%20View%2C%20I%20have%20a%20query',
      color: '#22c55e',
    },
    {
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"/>
          <line x1="2" y1="12" x2="22" y2="12"/>
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
        </svg>
      ),
      title: 'Social',
      desc: 'Follow our journey',
      links: [
        { label: 'LinkedIn', href: 'https://www.linkedin.com/in/straight-view-4a37353a8/' },
        { label: 'Instagram', href: 'https://www.instagram.com/Straightview.in/' },
      ],
      color: '#a855f7',
    },
  ];

  return (
    <div className="contact-page">
      {/* ── Animated Background ── */}
      <div className="contact-bg">
        <div className="contact-bg-orb contact-bg-orb--1" />
        <div className="contact-bg-orb contact-bg-orb--2" />
        <div className="contact-bg-orb contact-bg-orb--3" />
        <div className="contact-bg-mesh" />
      </div>

      {/* ══════════ HERO SECTION ══════════ */}
      <section className="contact-hero" ref={heroRef}>
        <div className="container">
          <motion.div
            className="contact-hero__content"
            initial={{ opacity: 0, y: 30 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <span className="contact-hero__badge">
              <span className="contact-hero__badge-dot" />
              Available for projects
            </span>
            <h1 className="contact-hero__title">
              Let&apos;s Build Something
              <span className="contact-hero__title-accent"> Extraordinary</span>
            </h1>
            <p className="contact-hero__subtitle">
              We&apos;re a team of 10 passionate developers ready to turn your ideas into reality. 
              Reach out and let&apos;s start the conversation.
            </p>
            <div className="contact-hero__stats">
              {[
                { value: '200+', label: 'Projects' },
                { value: '10', label: 'Team Members' },
                { value: '24h', label: 'Response Time' },
                { value: '98%', label: 'Satisfaction' },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  className="contact-hero__stat"
                  initial={{ opacity: 0, y: 20 }}
                  animate={heroInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.08, duration: 0.4 }}
                >
                  <span className="contact-hero__stat-value">{stat.value}</span>
                  <span className="contact-hero__stat-label">{stat.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ══════════ TEAM SECTION ══════════ */}
      <section className="contact-team" ref={teamRef}>
        <div className="container">
          <motion.div
            className="contact-team__header"
            initial={{ opacity: 0, y: 20 }}
            animate={teamInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4 }}
          >
            <h2 className="contact-team__title">
              Meet Our <span className="gradient-text">Team</span>
            </h2>
            <p className="contact-team__subtitle">
              Got a question? Reach out to any of our team members directly!
            </p>
          </motion.div>

          <div className="contact-team__grid">
            {teamMembers.map((member, i) => (
              <motion.div
                key={member.id}
                className={`contact-team__card ${activeTeamIdx === i ? 'is-active' : ''}`}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={teamInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{
                  delay: i * 0.05,
                  duration: 0.35,
                  ease: [0.25, 0.46, 0.45, 0.94],
                }}
                onMouseEnter={() => setActiveTeamIdx(i)}
                onMouseLeave={() => setActiveTeamIdx(null)}
              >
                <div className="contact-team__card-glow" />
                <div className="contact-team__card-shine" />
                <div className="contact-team__avatar-container">
                  <div className="contact-team__avatar-ring" />
                  <img src={member.img} alt={member.name} className="contact-team__avatar" />
                  <span className="contact-team__status" />
                </div>
                <h4 className="contact-team__name">{member.name}</h4>
                <p className="contact-team__role">{member.role}</p>
                <div className="contact-team__skills">
                  {member.skills.slice(0, 3).map((s) => (
                    <span key={s} className="contact-team__skill">{s}</span>
                  ))}
                </div>
                <button
                  className="contact-team__cta"
                  onClick={() => handleMessageMember(member)}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                  </svg>
                  Message
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ FORM + INFO ══════════ */}
      <section className="contact-main" ref={formRef}>
        <div className="container">
          <div className="contact-main__grid">
            {/* ── Form ── */}
            <motion.form
              className="contact-form"
              onSubmit={handleSubmit}
              initial={{ opacity: 0, x: -30 }}
              animate={formInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <div className="contact-form__accent" />
              <div className="contact-form__header">
                <div className="contact-form__header-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                    <polyline points="22,6 12,13 2,6"/>
                  </svg>
                </div>
                <div>
                  <h3 className="contact-form__title">Send Us a Message</h3>
                  <p className="contact-form__desc">We typically respond within 24 hours.</p>
                </div>
              </div>

              <div className="contact-form__fields">
                {formFields.map((field) => (
                  <div
                    key={field.id}
                    className={`contact-field ${focusedField === field.key ? 'is-focused' : ''} ${form[field.key] ? 'has-value' : ''}`}
                  >
                    <label htmlFor={field.id} className="contact-field__label">
                      {field.label}
                    </label>
                    <div className="contact-field__input-wrap">
                      <input
                        id={field.id}
                        type={field.type}
                        placeholder={field.placeholder}
                        value={form[field.key]}
                        onChange={e => setForm({ ...form, [field.key]: e.target.value })}
                        onFocus={() => setFocusedField(field.key)}
                        onBlur={() => setFocusedField(null)}
                        required
                        className="contact-field__input"
                      />
                      <div className="contact-field__border" />
                      <div className="contact-field__glow" />
                    </div>
                  </div>
                ))}

                <div className={`contact-field contact-field--textarea ${focusedField === 'message' ? 'is-focused' : ''} ${form.message ? 'has-value' : ''}`}>
                  <label htmlFor="contact-message" className="contact-field__label">
                    Message
                  </label>
                  <div className="contact-field__input-wrap">
                    <textarea
                      id="contact-message"
                      rows={5}
                      placeholder="Tell us about your project..."
                      value={form.message}
                      onChange={e => setForm({ ...form, message: e.target.value })}
                      onFocus={() => setFocusedField('message')}
                      onBlur={() => setFocusedField(null)}
                      required
                      className="contact-field__input"
                    />
                    <div className="contact-field__border" />
                    <div className="contact-field__glow" />
                  </div>
                </div>
              </div>

              <AnimatePresence mode="wait">
                {sent ? (
                  <motion.div
                    key="success"
                    className="contact-form__success"
                    initial={{ opacity: 0, scale: 0.9, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                      <polyline points="22 4 12 14.01 9 11.01"/>
                    </svg>
                    Message Sent Successfully!
                  </motion.div>
                ) : (
                  <motion.button
                    key="submit"
                    type="submit"
                    className="contact-form__submit"
                    disabled={loading}
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    <span className="contact-form__submit-bg" />
                    {loading ? (
                      <span className="contact-form__spinner" />
                    ) : (
                      <>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <line x1="22" y1="2" x2="11" y2="13"/>
                          <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                        </svg>
                        Send Message
                      </>
                    )}
                  </motion.button>
                )}
              </AnimatePresence>
            </motion.form>

            {/* ── Info Cards ── */}
            <motion.div
              className="contact-info"
              initial="hidden"
              animate={formInView ? "visible" : "hidden"}
              variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}
            >
              {contactInfo.map((item) => (
                <motion.div
                  key={item.title}
                  className="contact-info__card"
                  variants={{
                    hidden: { opacity: 0, x: 20 },
                    visible: { opacity: 1, x: 0, transition: { duration: 0.35 } },
                  }}
                  style={{ '--card-accent': item.color }}
                >
                  <div className="contact-info__icon-wrap">
                    {item.icon}
                  </div>
                  <div className="contact-info__content">
                    <h3 className="contact-info__title">{item.title}</h3>
                    {item.href ? (
                      <a href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="contact-info__link">
                        {item.desc}
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <line x1="7" y1="17" x2="17" y2="7"/>
                          <polyline points="7 7 17 7 17 17"/>
                        </svg>
                      </a>
                    ) : (
                      <div className="contact-info__social-links">
                        {item.links?.map((l) => (
                          <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="contact-info__social-btn">
                            {l.label}
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                              <line x1="7" y1="17" x2="17" y2="7"/>
                              <polyline points="7 7 17 7 17 17"/>
                            </svg>
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="contact-info__card-border" />
                </motion.div>
              ))}

              {/* Quick Connect CTA */}
              <motion.div
                className="contact-info__quick-cta"
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
                }}
              >
                <div className="contact-info__quick-cta-bg" />
                <h4>Need a quick response?</h4>
                <p>Our team is online and ready to help you right now.</p>
                <a href="https://wa.me/919894519673?text=Hi%20Straight%20View%2C%20I%20have%20a%20query" target="_blank" rel="noopener noreferrer" className="contact-info__quick-btn">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
                  </svg>
                  Chat on WhatsApp
                </a>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
