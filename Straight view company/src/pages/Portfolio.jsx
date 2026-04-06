import { motion } from 'framer-motion';
import { teamMembers } from '../data/siteData';
import './Portfolio.css';

// Portfolio links for each team member (from reference)
const portfolioLinks = {
  'Kaarthik Kishore': { view: 'https://kaarthikkishore1.github.io/portfolio/', code: 'https://github.com/kaarthikkishore1/portfolio' },
  'Poojaa': { view: 'https://poojaa1007.github.io/', code: '#' },
  'Fayaz': { view: 'https://sfayazk.github.io/', code: '#' },
  'Mathivathani': { view: '#', code: '#' },
  'Bala': { view: '#', code: '#' },
  'Harish': { view: '#', code: '#' },
  'Ruba Sowndhriya': { view: 'https://rubasowndhriya.github.io/Portfolio/', code: '#' },
  'Mithun': { view: '#', code: '#' },
  'Mithra': { view: '#', code: '#' },
  'Hemanth Kumar': { view: '#', code: '#' },
};

export default function Portfolio() {
  return (
    <div className="portfolio-page">
      <div className="page-header">
        <div className="container">
          <motion.h1
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Our Team Portfolio
          </motion.h1>
          <p className="section-subtitle">
            Meet the talented minds behind Straight View. Click to explore their work.
          </p>
        </div>
      </div>

      <div className="container">
        <div className="team-portfolio-grid">
          {teamMembers.map((member, i) => {
            const links = portfolioLinks[member.name] || { view: '#', code: '#' };
            const hasPortfolio = links.view !== '#';

            return (
              <motion.div
                key={member.id}
                className="team-port-card glass-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -6 }}
              >
                {/* B&W Photo */}
                <div className="team-port-photo-wrap">
                  <img
                    src={member.img}
                    alt={member.name}
                    className="team-port-photo"
                  />
                  {hasPortfolio && (
                    <a
                      href={links.view}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="team-port-overlay"
                    >
                      <span className="team-port-view-text">View Portfolio</span>
                    </a>
                  )}
                </div>

                {/* Info */}
                <div className="team-port-info">
                  <h3>{member.name}</h3>
                  <p className="team-port-role">{member.role}</p>

                  <div className="team-port-skills">
                    {member.skills.map(s => (
                      <span key={s} className="skill-tag">{s}</span>
                    ))}
                  </div>

                  {/* Buttons */}
                  <div className="team-port-actions">
                    {hasPortfolio ? (
                      <a
                        href={links.view}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="port-btn port-btn-primary"
                      >
                        View Portfolio
                      </a>
                    ) : (
                      <span className="port-btn port-btn-disabled">Coming Soon</span>
                    )}
                    {links.code !== '#' && (
                      <a
                        href={links.code}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="port-btn port-btn-outline"
                      >
                        Source Code
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
