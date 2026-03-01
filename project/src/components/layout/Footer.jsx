/**
 * Footer Component — with subtle animations
 */
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Gauge, Github, Twitter, Instagram, Youtube, Mail, MapPin, Phone } from 'lucide-react';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const footerLinks = [
        {
            title: 'Racing',
            links: [
                { name: 'Drivers', path: '/drivers' },
                { name: 'Teams', path: '/teams' },
                { name: 'Schedule', path: '/schedule' },
            ],
        },
        {
            title: 'Account',
            links: [
                { name: 'Login', path: '/login' },
                { name: 'Sign Up', path: '/signup' },
                { name: 'Dashboard', path: '/dashboard' },
            ],
        },
        {
            title: 'Info',
            links: [
                { name: 'About', path: '#' },
                { name: 'Privacy', path: '#' },
                { name: 'Terms', path: '#' },
            ],
        },
    ];

    const socialLinks = [
        { icon: Twitter, href: '#', label: 'Twitter' },
        { icon: Instagram, href: '#', label: 'Instagram' },
        { icon: Youtube, href: '#', label: 'YouTube' },
        { icon: Github, href: '#', label: 'GitHub' },
    ];

    return (
        <footer style={{ position: 'relative', marginTop: '80px', borderTop: '1px solid rgba(42,42,58,0.3)' }}>
            {/* Gradient divider */}
            <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.0 }}
                style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px', background: 'linear-gradient(90deg, transparent, rgba(255,26,26,0.5), transparent)', transformOrigin: 'center' }}
            />

            <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '48px 32px 32px' }}>
                {/* Main grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '40px' }}>
                    {/* Brand Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        style={{ gridColumn: 'span 1' }}
                    >
                        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', textDecoration: 'none' }}>
                            <motion.div whileHover={{ rotate: 180 }} transition={{ duration: 0.5 }}>
                                <Gauge style={{ width: '28px', height: '28px', color: '#ff1a1a' }} />
                            </motion.div>
                            <span style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '20px', fontWeight: 700, background: 'linear-gradient(135deg, #ff1a1a, #ff6b1a)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                                APEXGRID
                            </span>
                        </Link>
                        <p style={{ color: '#8888a0', fontSize: '14px', lineHeight: 1.6, marginBottom: '20px', maxWidth: '320px' }}>
                            The ultimate futuristic racing hub. Stay updated with live standings,
                            driver stats, race schedules, and breaking news from the world of motorsport.
                        </p>
                        <div style={{ display: 'flex', gap: '10px' }}>
                            {socialLinks.map((social, i) => (
                                <motion.a
                                    key={social.label}
                                    href={social.href}
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    whileHover={{ scale: 1.15, y: -3 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="glass"
                                    style={{ width: '40px', height: '40px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#8888a0', transition: 'all 0.3s', textDecoration: 'none' }}
                                    aria-label={social.label}
                                >
                                    <social.icon style={{ width: '16px', height: '16px' }} />
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>

                    {/* Footer Link Columns */}
                    {footerLinks.map((column, colIndex) => (
                        <motion.div
                            key={column.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 + colIndex * 0.1 }}
                        >
                            <h4 style={{ fontFamily: "'Orbitron', sans-serif", fontWeight: 700, fontSize: '14px', letterSpacing: '0.1em', color: '#fff', marginBottom: '16px', textTransform: 'uppercase' }}>
                                {column.title}
                            </h4>
                            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                {column.links.map((link) => (
                                    <li key={link.name}>
                                        <motion.div whileHover={{ x: 5 }}>
                                            <Link
                                                to={link.path}
                                                style={{ color: '#8888a0', textDecoration: 'none', fontSize: '14px', fontFamily: "'Inter', sans-serif", transition: 'color 0.3s' }}
                                            >
                                                {link.name}
                                            </Link>
                                        </motion.div>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>

                {/* Contact Info */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    style={{ display: 'flex', flexWrap: 'wrap', gap: '24px', marginTop: '40px', paddingTop: '24px', borderTop: '1px solid rgba(42,42,58,0.2)', justifyContent: 'center' }}
                >
                    {[
                        { icon: Mail, text: 'contact@apexgrid.com' },
                        { icon: MapPin, text: 'Global HQ, London, UK' },
                        { icon: Phone, text: '+44 (0) 123 456 789' },
                    ].map((item, i) => (
                        <motion.div
                            key={i}
                            whileHover={{ y: -2, color: '#fff' }}
                            style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#8888a0', fontSize: '14px', cursor: 'default' }}
                        >
                            <item.icon style={{ width: '16px', height: '16px', color: 'rgba(255,26,26,0.7)' }} />
                            <span>{item.text}</span>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Copyright */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    style={{ marginTop: '24px', paddingTop: '20px', borderTop: '1px solid rgba(42,42,58,0.2)', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '16px' }}
                >
                    <p style={{ color: '#8888a0', fontSize: '12px' }}>
                        © {currentYear} ApexGrid. All rights reserved. Not affiliated with Formula 1.
                    </p>
                    <p style={{ color: 'rgba(136,136,160,0.5)', fontSize: '12px', fontFamily: 'monospace' }}>
                        v2.0.26 • Built with ❤️ & speed
                    </p>
                </motion.div>
            </div>
        </footer>
    );
};

export default Footer;
