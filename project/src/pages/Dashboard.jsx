/**
 * Dashboard Page — Laptop Responsive with Rich Animations
 */
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { User, Mail, Calendar, LogOut, Trophy, Flag, Timer, TrendingUp, Star, Zap } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import SectionReveal from '../components/ui/SectionReveal';
import AnimatedCounter from '../components/ui/AnimatedCounter';

const Dashboard = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        const result = await logout();
        if (result.success) navigate('/');
    };

    const quickStats = [
        { icon: Trophy, label: 'Races Watched', value: 24, color: '#fbbf24' },
        { icon: Star, label: 'Fav Drivers', value: 5, color: '#ff1a1a' },
        { icon: Flag, label: 'Predictions', value: 18, color: '#4ade80' },
        { icon: TrendingUp, label: 'Accuracy', value: 72, suffix: '%', color: '#00d4ff' },
    ];

    const upcomingRaces = [
        { name: 'Bahrain GP', date: 'Mar 15' },
        { name: 'Saudi Arabian GP', date: 'Mar 22' },
        { name: 'Australian GP', date: 'Apr 6' },
    ];

    return (
        <div style={{ minHeight: '100vh', paddingBottom: '80px', paddingTop: '16px' }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 32px' }}>

                {/* Welcome Header */}
                <SectionReveal>
                    <motion.div
                        initial={{ opacity: 0, y: 20. }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        whileHover={{ boxShadow: '0 0 40px rgba(255,26,26,0.08)' }}
                        className="glass neon-border"
                        style={{ borderRadius: '16px', padding: '24px', marginBottom: '24px', position: 'relative', overflow: 'hidden' }}
                    >
                        <motion.div
                            animate={{ scale: [1, 1.3, 1], opacity: [0.03, 0.06, 0.03] }}
                            transition={{ duration: 5, repeat: Infinity }}
                            style={{ position: 'absolute', top: 0, right: 0, width: '200px', height: '200px', background: 'rgba(255,26,26,0.05)', borderRadius: '50%', filter: 'blur(60px)' }}
                        />

                        <div style={{ position: 'relative', zIndex: 10, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', minWidth: 0 }}>
                                <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ type: 'spring', bounce: 0.4, delay: 0.2 }}
                                    style={{
                                        width: '52px', height: '52px', borderRadius: '14px',
                                        background: 'linear-gradient(135deg, #ff1a1a, #ff6b1a)',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                                    }}
                                >
                                    <User style={{ width: '26px', height: '26px', color: '#fff' }} />
                                </motion.div>
                                <div style={{ minWidth: 0 }}>
                                    <motion.div
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.3 }}
                                        style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '2px' }}
                                    >
                                        <motion.div animate={{ rotate: [0, 360] }} transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}>
                                            <Zap style={{ width: '14px', height: '14px', color: '#ff1a1a' }} />
                                        </motion.div>
                                        <span style={{ color: '#ff1a1a', fontSize: '11px', fontFamily: 'Rajdhani', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                                            Welcome Back
                                        </span>
                                    </motion.div>
                                    <motion.h1
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.4, duration: 0.5 }}
                                        style={{ fontFamily: 'Orbitron', fontSize: 'clamp(20px, 3vw, 30px)', fontWeight: 900, color: '#fff', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}
                                    >
                                        {user?.name || 'Racer'}
                                    </motion.h1>
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ delay: 0.5 }}
                                        style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '2px' }}
                                    >
                                        <Mail style={{ width: '12px', height: '12px', color: '#888' }} />
                                        <span style={{ color: '#888', fontSize: '13px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user?.email}</span>
                                    </motion.div>
                                </div>
                            </div>

                            <motion.button
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.6, type: 'spring' }}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={handleLogout}
                                style={{
                                    display: 'flex', alignItems: 'center', gap: '8px',
                                    padding: '10px 20px', borderRadius: '12px',
                                    background: 'rgba(255,26,26,0.08)', border: '1px solid rgba(255,26,26,0.25)',
                                    fontFamily: 'Rajdhani', fontWeight: 700, fontSize: '14px', color: '#ff1a1a',
                                    cursor: 'pointer',
                                }}
                            >
                                <LogOut style={{ width: '16px', height: '16px' }} />
                                Sign Out
                            </motion.button>
                        </div>
                    </motion.div>
                </SectionReveal>

                {/* Quick Stats */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px', marginBottom: '24px' }}>
                    {quickStats.map((stat, index) => (
                        <SectionReveal key={stat.label} delay={index * 0.1}>
                            <motion.div
                                whileHover={{ y: -5, boxShadow: `0 8px 24px ${stat.color}15` }}
                                className="glass neon-border"
                                style={{ borderRadius: '14px', padding: '18px', textAlign: 'center', cursor: 'default' }}
                            >
                                <motion.div animate={{ y: [0, -3, 0] }} transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}>
                                    <stat.icon style={{ width: '22px', height: '22px', color: stat.color, margin: '0 auto 8px' }} />
                                </motion.div>
                                <div style={{ fontFamily: 'Orbitron', fontSize: '22px', fontWeight: 900, color: '#fff' }}>
                                    <AnimatedCounter target={stat.value} duration={1.5} suffix={stat.suffix || ''} />
                                </div>
                                <div style={{ color: '#888', fontSize: '10px', fontFamily: 'Rajdhani', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: '4px' }}>
                                    {stat.label}
                                </div>
                            </motion.div>
                        </SectionReveal>
                    ))}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    {/* Account Info */}
                    <SectionReveal delay={0.2}>
                        <div className="glass neon-border" style={{ borderRadius: '14px', padding: '20px' }}>
                            <h2 style={{ fontFamily: 'Orbitron', fontSize: '15px', fontWeight: 700, color: '#fff', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <User style={{ width: '16px', height: '16px', color: '#ff1a1a' }} />
                                Account Details
                            </h2>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                {[
                                    { label: 'Name', value: user?.name || 'N/A' },
                                    { label: 'Email', value: user?.email || 'N/A' },
                                    { label: 'Member Since', value: user?.registration ? new Date(user.registration).toLocaleDateString() : '2026' },
                                ].map((item, i) => (
                                    <motion.div
                                        key={item.label}
                                        initial={{ opacity: 0, x: -15 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.3 + i * 0.1 }}
                                        whileHover={{ backgroundColor: 'rgba(255,26,26,0.03)' }}
                                        style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 12px', borderRadius: '8px', background: 'rgba(255,255,255,0.015)', transition: 'background 0.3s' }}
                                    >
                                        <span style={{ color: '#888', fontSize: '13px', fontFamily: 'Rajdhani' }}>{item.label}</span>
                                        <span style={{ color: '#fff', fontSize: '13px', fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '60%', textAlign: 'right' }}>{item.value}</span>
                                    </motion.div>
                                ))}
                                <motion.div
                                    initial={{ opacity: 0, x: -15 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.6 }}
                                    style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 12px', borderRadius: '8px', background: 'rgba(255,255,255,0.015)' }}
                                >
                                    <span style={{ color: '#888', fontSize: '13px', fontFamily: 'Rajdhani' }}>Status</span>
                                    <motion.span
                                        animate={{ opacity: [1, 0.6, 1] }}
                                        transition={{ duration: 2, repeat: Infinity }}
                                        style={{ padding: '3px 10px', borderRadius: '9999px', background: 'rgba(74,222,128,0.1)', color: '#4ade80', fontSize: '11px', fontFamily: 'Rajdhani', fontWeight: 700 }}
                                    >
                                        Active
                                    </motion.span>
                                </motion.div>
                            </div>
                        </div>
                    </SectionReveal>

                    {/* Upcoming Races */}
                    <SectionReveal delay={0.3}>
                        <div className="glass neon-border" style={{ borderRadius: '14px', padding: '20px' }}>
                            <h2 style={{ fontFamily: 'Orbitron', fontSize: '15px', fontWeight: 700, color: '#fff', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <Timer style={{ width: '16px', height: '16px', color: '#ff1a1a' }} />
                                Upcoming Races
                            </h2>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                {upcomingRaces.map((race, i) => (
                                    <motion.div
                                        key={race.name}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.4 + i * 0.12 }}
                                        whileHover={{ x: 5, backgroundColor: 'rgba(255,26,26,0.03)' }}
                                        className="glass"
                                        style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 14px', borderRadius: '10px', cursor: 'pointer', transition: 'background 0.3s' }}
                                    >
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                                            <motion.div
                                                initial={{ height: 0 }}
                                                animate={{ height: '30px' }}
                                                transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
                                                style={{ width: '4px', borderRadius: '2px', background: 'linear-gradient(to bottom, #ff1a1a, #ff6b1a)', flexShrink: 0 }}
                                            />
                                            <div style={{ minWidth: 0 }}>
                                                <div style={{ color: '#fff', fontFamily: 'Rajdhani', fontWeight: 600, fontSize: '14px' }}>{race.name}</div>
                                                <div style={{ color: '#888', fontSize: '11px' }}>{race.date}</div>
                                            </div>
                                        </div>
                                        <motion.span
                                            animate={{ opacity: [1, 0.4, 1] }}
                                            transition={{ repeat: Infinity, duration: 2, delay: i * 0.3 }}
                                            style={{ padding: '3px 10px', borderRadius: '9999px', background: 'rgba(255,26,26,0.1)', color: '#ff1a1a', fontSize: '10px', fontFamily: 'Rajdhani', fontWeight: 700, flexShrink: 0 }}
                                        >
                                            Upcoming
                                        </motion.span>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </SectionReveal>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
