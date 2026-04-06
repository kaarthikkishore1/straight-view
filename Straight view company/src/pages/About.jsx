import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { teamMembers } from '../data/siteData';
import './About.css';

function AnimSection({ children, className = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.section ref={ref} className={className} initial={{ opacity: 0, y: 50 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}>
      {children}
    </motion.section>
  );
}

export default function About() {
  const navigate = useNavigate();

  const milestones = [
    { year: '2026', event: 'Straight View Founded', icon: '🚀' },
    { year: '2026', event: '50+ Projects Completed', icon: '📊' },
    { year: '2027', event: '10,000+ Users Registered', icon: '👥' },
    { year: '2028', event: 'Expanded to 20+ Countries', icon: '🌍' },
  ];

  return (
    <div className="about-page">
      <div className="page-header about-header">
        <div className="container">
          <motion.h1 className="section-title" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>About Straight View</motion.h1>
          <p className="section-subtitle">Next-generation freelancing platform connecting skilled professionals with ambitious clients worldwide.</p>
        </div>
      </div>

      <div className="container">
        <AnimSection className="about-intro">
          <div className="intro-grid">
            <div className="intro-card glass-card">
              <h3>🎯 Our Mission</h3>
              <p>To empower freelancers globally by providing a secure and scalable platform where skills meet opportunity.</p>
            </div>
            <div className="intro-card glass-card">
              <h3>🔭 Our Vision</h3>
              <p>To become the most trusted freelancing network in the digital era with innovation-driven growth.</p>
            </div>
            <div className="intro-card glass-card">
              <h3>💎 Core Values</h3>
              <p>Integrity, Innovation, Transparency, and Client Success drive everything we do.</p>
            </div>
            <div className="intro-card glass-card">
              <h3>🌍 Global Reach</h3>
              <p>Serving clients and freelancers across 40+ countries worldwide with 24/7 support.</p>
            </div>
          </div>
        </AnimSection>

        {/* ── Team Members Section ── */}
        <AnimSection className="about-team-section">
          <h2 className="section-title">Our Team</h2>
          <p className="section-subtitle" style={{ marginBottom: '32px' }}>The passionate people behind Straight View</p>
          <div className="about-team-grid">
            {teamMembers.map((member, i) => (
              <motion.div
                key={member.id}
                className="about-team-card glass-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.5 }}
                whileHover={{ y: -4 }}
              >
                <img src={member.img} alt={member.name} className="about-team-avatar" />
                <h4 className="about-team-name">{member.name}</h4>
                <p className="about-team-role">{member.role}</p>
                <p className="about-team-bio">{member.bio}</p>
                <button
                  className="about-team-msg-btn"
                  onClick={() => navigate('/messages', { state: { selectedMember: member } })}
                >
                  💬 Message
                </button>
              </motion.div>
            ))}
          </div>
        </AnimSection>

        <AnimSection className="timeline-section">
          <h2 className="section-title">Our Journey</h2>
          <div className="timeline">
            {milestones.map((m, i) => (
              <motion.div key={i} className="timeline-item glass-card" initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }}>
                <span className="timeline-icon">{m.icon}</span>
                <div>
                  <span className="timeline-year">{m.year}</span>
                  <p>{m.event}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </AnimSection>

        <AnimSection className="about-stats">
          <div className="stats-row">
            {[{ n: '1,500+', l: 'Projects Completed' }, { n: '30+', l: 'Active Freelancers' }, { n: '980+', l: 'Clients Served' }, { n: '98%', l: 'Success Rate' }].map(s => (
              <div key={s.l} className="about-stat-card glass-card">
                <h3>{s.n}</h3>
                <p>{s.l}</p>
              </div>
            ))}
          </div>
        </AnimSection>
      </div>
    </div>
  );
}
