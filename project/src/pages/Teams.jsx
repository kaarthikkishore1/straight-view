/**
 * Teams Page — Laptop Responsive with Rich Animations
 */
import { motion } from 'framer-motion';
import { Users, Trophy, MapPin, Wrench, ArrowUpRight } from 'lucide-react';
import SectionReveal from '../components/ui/SectionReveal';
import AnimatedCounter from '../components/ui/AnimatedCounter';
import { teams } from '../data/racingData';

const TeamCard = ({ team, index }) => {
    const posColors = ['#fbbf24', '#d1d5db', '#d97706', '#888', '#888', '#888'];

    return (
        <SectionReveal delay={index * 0.1}>
            <motion.div
                whileHover={{ y: -8, boxShadow: `0 12px 40px ${team.color}15` }}
                transition={{ type: 'spring', stiffness: 300 }}
                className="glass group cursor-pointer"
                style={{ borderRadius: '16px', overflow: 'hidden', height: '100%', border: '1px solid rgba(255,255,255,0.05)' }}
            >
                {/* Team color header bar */}
                <div style={{
                    height: '90px',
                    background: `linear-gradient(135deg, ${team.color}30, ${team.color}08, transparent)`,
                    position: 'relative',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    padding: '14px 16px',
                }}>
                    <motion.span
                        initial={{ opacity: 0, scale: 0.5 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ type: 'spring', bounce: 0.4, delay: index * 0.1 }}
                        style={{ fontFamily: 'Orbitron', fontSize: '26px', fontWeight: 900, color: posColors[index] || '#888' }}
                    >
                        P{index + 1}
                    </motion.span>
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 + index * 0.1 }}
                        className="glass"
                        style={{ borderRadius: '8px', padding: '6px 10px', textAlign: 'center' }}
                    >
                        <span style={{ fontFamily: 'Orbitron', fontSize: '16px', fontWeight: 900, background: 'linear-gradient(135deg, #ff1a1a, #ff6b1a)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                            <AnimatedCounter target={team.points} duration={1.5} />
                        </span>
                        <span style={{ display: 'block', color: '#888', fontSize: '9px', fontFamily: 'Rajdhani', letterSpacing: '0.1em' }}>POINTS</span>
                    </motion.div>
                </div>

                <div style={{ padding: '16px' }}>
                    <h3 style={{ fontFamily: 'Orbitron', fontSize: '16px', fontWeight: 700, color: '#fff', marginBottom: '12px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {team.name}
                    </h3>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                        {[
                            { icon: MapPin, text: team.base },
                            { icon: Users, text: `TP: ${team.teamPrincipal}` },
                            { icon: Wrench, text: `PU: ${team.engine}` },
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -10 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.3 + i * 0.08 }}
                                style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#888', fontSize: '12px' }}
                            >
                                <item.icon style={{ width: '13px', height: '13px', color: '#ff1a1a80', flexShrink: 0 }} />
                                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.text}</span>
                            </motion.div>
                        ))}
                    </div>

                    {/* Drivers */}
                    <div style={{ marginTop: '14px', paddingTop: '14px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                        <span style={{ color: '#888', fontSize: '10px', fontFamily: 'Rajdhani', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Drivers</span>
                        <div style={{ display: 'flex', gap: '6px', marginTop: '6px', flexWrap: 'wrap' }}>
                            {team.drivers.map((driver, i) => (
                                <motion.span
                                    key={driver}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.4 + i * 0.1 }}
                                    whileHover={{ scale: 1.08, y: -2 }}
                                    className="glass"
                                    style={{ padding: '4px 10px', borderRadius: '6px', fontSize: '12px', fontFamily: 'Rajdhani', fontWeight: 600, color: '#ccc', cursor: 'pointer' }}
                                >
                                    {driver}
                                </motion.span>
                            ))}
                        </div>
                    </div>

                    {/* Stats */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginTop: '14px' }}>
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            className="glass"
                            style={{ borderRadius: '8px', padding: '10px', textAlign: 'center' }}
                        >
                            <Trophy style={{ width: '14px', height: '14px', color: '#ff1a1a', margin: '0 auto 4px' }} />
                            <div style={{ fontFamily: 'Orbitron', fontSize: '15px', fontWeight: 700, color: '#fff' }}>
                                <AnimatedCounter target={team.wins} duration={1} />
                            </div>
                            <div style={{ color: '#888', fontSize: '9px', fontFamily: 'Rajdhani', textTransform: 'uppercase' }}>Wins</div>
                        </motion.div>
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            className="glass"
                            style={{ borderRadius: '8px', padding: '10px', textAlign: 'center' }}
                        >
                            <ArrowUpRight style={{ width: '14px', height: '14px', color: '#4ade80', margin: '0 auto 4px' }} />
                            <div style={{ fontFamily: 'Orbitron', fontSize: '15px', fontWeight: 700, color: '#fff' }}>
                                <AnimatedCounter target={team.points} duration={1.5} />
                            </div>
                            <div style={{ color: '#888', fontSize: '9px', fontFamily: 'Rajdhani', textTransform: 'uppercase' }}>Points</div>
                        </motion.div>
                    </div>
                </div>
            </motion.div>
        </SectionReveal>
    );
};

const Teams = () => {
    return (
        <div style={{ minHeight: '100vh', paddingBottom: '80px', paddingTop: '16px' }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 32px', marginBottom: '32px' }}>
                <SectionReveal>
                    <motion.span
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 }}
                        style={{ fontFamily: 'Rajdhani', fontWeight: 600, color: '#ff1a1a', letterSpacing: '0.1em', textTransform: 'uppercase', fontSize: '13px', display: 'block' }}
                    >
                        2026 Constructors
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.6 }}
                        style={{ fontFamily: 'Orbitron', fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 900, color: '#fff', margin: '4px 0 8px' }}
                    >
                        Team Standings
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        style={{ color: '#888', fontSize: '15px', maxWidth: '600px', lineHeight: 1.6 }}
                    >
                        The engineering powerhouses battling for constructor supremacy.
                        Explore team stats, driver lineups, and championship performance.
                    </motion.p>
                </SectionReveal>
            </div>

            <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 32px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '16px' }}>
                    {teams.map((team, index) => (
                        <TeamCard key={team.id} team={team} index={index} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Teams;
