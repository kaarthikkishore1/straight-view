import { motion } from 'framer-motion';
import { services } from '../data/siteData';
import './Services.css';

export default function ServicesPage() {
  return (
    <div className="services-page">
      <div className="page-header">
        <div className="container">
          <motion.h1 className="section-title" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>Our Services</motion.h1>
          <p className="section-subtitle">End-to-end digital solutions powered by cutting-edge technology and expert talent.</p>
        </div>
      </div>

      <div className="container">
        <div className="svc-grid">
          {services.map((svc, i) => (
            <motion.div
              key={svc.id}
              className="svc-card glass-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="svc-icon" style={{ color: svc.color, textShadow: `0 0 30px ${svc.color}60` }}>{svc.icon}</div>
              <h3>{svc.title}</h3>
              <p>{svc.description}</p>
              <div className="svc-features">
                <span>✓ Expert Team</span>
                <span>✓ Fast Delivery</span>
                <span>✓ 24/7 Support</span>
              </div>
              <div className="svc-glow" style={{ background: `radial-gradient(circle, ${svc.color}10, transparent)` }}></div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
