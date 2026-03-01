/**
 * Drivers Page — Laptop Responsive with Rich Animations
 */
import { motion } from 'framer-motion';
import { Trophy, Flag, Target, Gauge } from 'lucide-react';
import SectionReveal from '../components/ui/SectionReveal';
import AnimatedCounter from '../components/ui/AnimatedCounter';
import { drivers } from '../data/racingData';

const StatBar = ({ label, value, color = '#ff1a1a', delay = 0 }) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <span style={{ color: '#888', fontSize: '10px', fontFamily: 'Rajdhani', textTransform: 'uppercase', letterSpacing: '0.05em', minWidth: '80px' }}>
            {label}
        </span>
        <div style={{ flex: 1, height: '4px', background: '#1a1a2e', borderRadius: '2px', overflow: 'hidden' }}>
            <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${value}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: 'easeOut', delay: delay + 0.2 }}
                style={{ height: '100%', borderRadius: '2px', background: `linear-gradient(90deg, ${color}, ${color}88)` }}
            />
        </div>
        <span style={{ color: '#fff', fontSize: '11px', fontFamily: 'Orbitron', fontWeight: 700, minWidth: '24px', textAlign: 'right' }}>
            {value}
        </span>
    </div>
);

const DriverCard = ({ driver, index }) => {
    return (
        <SectionReveal delay={index * 0.05}>
            <motion.div
                whileHover={{ y: -8, scale: 1.02, boxShadow: `0 12px 40px ${driver.color}15` }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="glass cursor-pointer group"
                style={{ borderRadius: '16px', overflow: 'hidden', height: '100%', border: '1px solid rgba(255,255,255,0.05)' }}
            >
                <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.05 }}
                    style={{ height: '4px', background: `linear-gradient(90deg, ${driver.color}, transparent)`, transformOrigin: 'left' }}
                />

                <div style={{ padding: '16px' }}>
                    {/* Header */}
                    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '12px', gap: '8px' }}>
                        <div style={{ minWidth: 0, flex: 1 }}>
                            <span style={{ fontFamily: 'Orbitron', fontSize: '28px', fontWeight: 900, color: 'rgba(255,255,255,0.05)', lineHeight: 1, display: 'block' }}>
                                {String(driver.number).padStart(2, '0')}
                            </span>
                            <h3 style={{ fontFamily: 'Orbitron', fontSize: '15px', fontWeight: 700, color: '#fff', marginTop: '-6px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                {driver.name}
                            </h3>
                            <p style={{ color: '#888', fontSize: '12px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                {driver.team} • {driver.nationality}
                            </p>
                        </div>
                        <motion.div
                            whileHover={{ scale: 1.3, rotate: 10 }}
                            style={{ fontSize: '28px', flexShrink: 0 }}
                        >
                            {driver.image}
                        </motion.div>
                    </div>

                    {/* Quick Stats Row */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '6px', marginBottom: '12px' }}>
                        {[
                            { label: 'PTS', value: driver.points, icon: Target },
                            { label: 'WINS', value: driver.wins, icon: Trophy },
                            { label: 'POD', value: driver.podiums, icon: Flag },
                            { label: 'POLES', value: driver.poles, icon: Gauge },
                        ].map((stat, i) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 + i * 0.08 }}
                                whileHover={{ scale: 1.05 }}
                                className="glass"
                                style={{ borderRadius: '8px', padding: '6px 4px', textAlign: 'center' }}
                            >
                                <div style={{ fontFamily: 'Orbitron', fontSize: '13px', fontWeight: 700, color: '#fff' }}>
                                    <AnimatedCounter target={stat.value} duration={1} />
                                </div>
                                <div style={{ color: '#888', fontSize: '9px', fontFamily: 'Rajdhani', textTransform: 'uppercase' }}>{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Compact Progress Bars */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '10px' }}>
                        <StatBar label="Speed" value={driver.stats.speed} color="#ff1a1a" delay={0} />
                        <StatBar label="Racecraft" value={driver.stats.racecraft} color="#ff6b1a" delay={0.1} />
                        <StatBar label="Consistency" value={driver.stats.consistency} color="#00d4ff" delay={0.2} />
                        <StatBar label="Experience" value={driver.stats.experience} color="#8b5cf6" delay={0.3} />
                    </div>
                </div>
            </motion.div>
        </SectionReveal>
    );
};

const Drivers = () => {
    return (
        <div style={{ minHeight: '100vh', paddingBottom: '80px', paddingTop: '16px' }}>
            {/* Page Header */}
            <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 32px', marginBottom: '32px' }}>
                <SectionReveal>
                    <motion.span
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 }}
                        style={{ fontFamily: 'Rajdhani', fontWeight: 600, color: '#ff1a1a', letterSpacing: '0.1em', textTransform: 'uppercase', fontSize: '13px', display: 'block' }}
                    >
                        Season 2026
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.6 }}
                        style={{ fontFamily: 'Orbitron', fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 900, color: '#fff', margin: '4px 0 8px' }}
                    >
                        Driver Lineup
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        style={{ color: '#888', fontSize: '15px', maxWidth: '600px', lineHeight: 1.6 }}
                    >
                        Meet the finest drivers competing for glory this season.
                        Explore their stats, performance, and championship standings.
                    </motion.p>
                </SectionReveal>
            </div>

            {/* Driver Grid */}
            <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 32px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '16px' }}>
                    {drivers.map((driver, index) => (
                        <DriverCard key={driver.id} driver={driver} index={index} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Drivers;
