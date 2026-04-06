import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { teamMembers, services, products, testimonials } from '../data/siteData';
import './Home.css';

function AnimatedSection({ children, className = '' }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.section
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: 'easeOut' }}
    >
      {children}
    </motion.section>
  );
}

function TiltCard({ children, className = '' }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 12;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -12;
    setTilt({ x: y, y: x });
  };

  const handleLeave = () => setTilt({ x: 0, y: 0 });

  return (
    <div
      className={`tilt-card ${className}`}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ transform: `perspective(800px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
    >
      {children}
    </div>
  );
}

export default function Home() {
  const [selectedMember, setSelectedMember] = useState(null);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  return (
    <div className="home-page">
      {/* ==================== HERO ==================== */}
      <section className="hero-section">
        <div className="hero-bg-effects">
          <div className="hero-orb orb-1"></div>
          <div className="hero-orb orb-2"></div>
          <div className="hero-orb orb-3"></div>
          <div className="hero-grid-pattern"></div>
        </div>

        <div className="container hero-content">
          <motion.div
            className="hero-badge"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            ✨ AI-Powered Freelancing Platform
          </motion.div>

          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            We Build Intelligent
            <br />
            <span className="gradient-text">Digital Experiences</span>
          </motion.h1>

          <motion.p
            className="hero-subtitle"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            Next-generation software company and freelancing platform connecting
            world-class talent with visionary projects through AI-powered matchmaking.
          </motion.p>

          <motion.div
            className="hero-cta"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <Link to="/find-freelancers" className="btn-primary">Hire Talent</Link>
            <Link to="/find-work" className="btn-secondary">Find Work</Link>
          </motion.div>

          <motion.div
            className="hero-stats"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
          >
            <div className="hero-stat">
              <span className="hero-stat-number">1,500+</span>
              <span className="hero-stat-label">Projects Delivered</span>
            </div>
            <div className="hero-stat-divider"></div>
            <div className="hero-stat">
              <span className="hero-stat-number">98%</span>
              <span className="hero-stat-label">Success Rate</span>
            </div>
            <div className="hero-stat-divider"></div>
            <div className="hero-stat">
              <span className="hero-stat-number">40+</span>
              <span className="hero-stat-label">Countries</span>
            </div>
          </motion.div>

          {/* Floating 3D elements */}
          <div className="hero-floating">
            <motion.div
              className="float-element float-1"
              animate={{ y: [-10, 10, -10], rotate: [0, 5, -5, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            >⚡</motion.div>
            <motion.div
              className="float-element float-2"
              animate={{ y: [10, -10, 10], rotate: [0, -5, 5, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            >🚀</motion.div>
            <motion.div
              className="float-element float-3"
              animate={{ y: [-15, 15, -15], rotate: [0, 10, -10, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            >🤖</motion.div>
          </div>
        </div>
      </section>

      {/* ==================== SERVICES ==================== */}
      <AnimatedSection className="services-section">
        <div className="container">
          <h2 className="section-title">Our Services</h2>
          <p className="section-subtitle">Cutting-edge solutions powered by the latest technologies and our expert team.</p>

          <div className="services-grid">
            {services.map((service, i) => (
              <TiltCard key={service.id} className="service-card glass-card">
                <div className="service-icon" style={{ color: service.color, textShadow: `0 0 20px ${service.color}40` }}>
                  {service.icon}
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <div className="service-glow" style={{ background: `radial-gradient(circle, ${service.color}15, transparent)` }}></div>
              </TiltCard>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* ==================== TEAM ==================== */}
      <AnimatedSection className="team-section">
        <div className="container">
          <h2 className="section-title">Meet Our Team</h2>
          <p className="section-subtitle">The brilliant minds powering Straight View&apos;s innovation engine.</p>

          <div className="team-grid">
            {teamMembers.map((member, i) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <TiltCard className="team-card glass-card" >
                  <div className="team-card-inner" onClick={() => setSelectedMember(member)}>
                    <div className="team-img-wrap">
                      <img src={member.img} alt={member.name} loading="lazy" />
                      <div className="team-img-glow"></div>
                    </div>
                    <h4>{member.name}</h4>
                    <p className="team-role">{member.role}</p>
                    <div className="team-skills">
                      {member.skills.map(skill => (
                        <span key={skill} className="skill-tag">{skill}</span>
                      ))}
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Team Member Modal */}
        {selectedMember && (
          <div className="modal-overlay" onClick={() => setSelectedMember(null)}>
            <motion.div
              className="modal-content glass-card"
              onClick={e => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <button className="modal-close" onClick={() => setSelectedMember(null)}>✕</button>
              <div className="modal-body">
                <img src={selectedMember.img} alt={selectedMember.name} className="modal-avatar" />
                <h3>{selectedMember.name}</h3>
                <p className="modal-role">{selectedMember.role}</p>
                <p className="modal-bio">{selectedMember.bio}</p>
                <div className="modal-skills">
                  {selectedMember.skills.map(s => <span key={s} className="skill-tag">{s}</span>)}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatedSection>

      {/* ==================== PRODUCTS ==================== */}
      <AnimatedSection className="products-section">
        <div className="container">
          <h2 className="section-title">Our Products</h2>
          <p className="section-subtitle">Innovative software solutions built for the future.</p>

          <div className="products-grid">
            {products.map((product, i) => (
              <motion.div
                key={product.id}
                className="product-card glass-card"
                whileHover={{ scale: 1.03 }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
              >
                <div className="product-icon-wrap" style={{ background: product.gradient }}>
                  <span>{product.icon}</span>
                </div>
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <button className="btn-outline">Learn More →</button>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* ==================== TESTIMONIALS ==================== */}
      <AnimatedSection className="testimonials-section">
        <div className="container">
          <h2 className="section-title">Client Testimonials</h2>
          <p className="section-subtitle">What our clients say about working with Straight View.</p>

          <div className="testimonial-slider">
            <div className="testimonial-card glass-card">
              <div className="testimonial-stars">{'⭐'.repeat(testimonials[currentTestimonial].rating)}</div>
              <p className="testimonial-text">&ldquo;{testimonials[currentTestimonial].text}&rdquo;</p>
              <div className="testimonial-author">
                <img src={testimonials[currentTestimonial].img} alt={testimonials[currentTestimonial].name} />
                <div>
                  <h4>{testimonials[currentTestimonial].name}</h4>
                  <p>{testimonials[currentTestimonial].role}</p>
                </div>
              </div>
            </div>

            <div className="testimonial-dots">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  className={`dot ${i === currentTestimonial ? 'active' : ''}`}
                  onClick={() => setCurrentTestimonial(i)}
                />
              ))}
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* ==================== CTA ==================== */}
      <AnimatedSection className="cta-section">
        <div className="container">
          <div className="cta-card glass-card">
            <h2>Ready to Build Something Amazing?</h2>
            <p>Join thousands of businesses and freelancers on the next-gen platform.</p>
            <div className="cta-buttons">
              <Link to="/post-job" className="btn-primary">Post a Job</Link>
              <Link to="/contact" className="btn-secondary">Contact Us</Link>
            </div>
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
}
