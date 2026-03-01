/**
 * Race Schedule Page — Laptop Responsive with Rich Animations
 */
import { motion } from 'framer-motion';
import { MapPin, Calendar, Clock, Flag, Gauge } from 'lucide-react';
import SectionReveal from '../components/ui/SectionReveal';
import { races } from '../data/racingData';

const monthNames = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
const dayNames = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

const RaceCard = ({ race, index }) => {
    const raceDate = new Date(race.date);
    const isPast = raceDate < new Date();
    const isNext = index === 0 && !isPast;

    return (
        <SectionReveal delay={index * 0.05}>
            <motion.div
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                whileHover={{ scale: 1.01, y: -3, boxShadow: isNext ? '0 8px 30px rgba(255,26,26,0.15)' : '0 8px 30px rgba(0,0,0,0.3)' }}
                className="glass cursor-pointer group"
                style={{
                    borderRadius: '14px', overflow: 'hidden',
                    opacity: isPast ? 0.5 : 1,
                    border: isNext ? '1px solid rgba(255,26,26,0.2)' : '1px solid rgba(255,255,255,0.05)',
                }}
            >
                <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.05 }}
                    style={{
                        height: '3px',
                        background: isNext ? 'linear-gradient(90deg, #ff1a1a, #ff6b1a)' : 'linear-gradient(90deg, rgba(255,26,26,0.3), transparent)',
                        transformOrigin: 'left',
                    }}
                />

                <div style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: '20px' }}>
                    {/* Date Block */}
                    <motion.div
                        whileHover={{ scale: 1.1 }}
                        style={{ textAlign: 'center', minWidth: '64px', flexShrink: 0 }}
                    >
                        <div style={{ fontFamily: 'Orbitron', fontSize: '24px', fontWeight: 900, background: 'linear-gradient(135deg, #ff1a1a, #ff6b1a)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', lineHeight: 1 }}>
                            {raceDate.getDate()}
                        </div>
                        <div style={{ fontFamily: 'Rajdhani', fontWeight: 700, fontSize: '11px', color: '#ccc', letterSpacing: '0.05em' }}>
                            {monthNames[raceDate.getMonth()]}
                        </div>
                        <div style={{ fontSize: '10px', color: '#666' }}>
                            {dayNames[raceDate.getDay()]}
                        </div>
                    </motion.div>

                    {/* Divider */}
                    <motion.div
                        initial={{ height: 0 }}
                        whileInView={{ height: '50px' }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 + index * 0.05 }}
                        style={{ width: '1px', background: isNext ? 'rgba(255,26,26,0.3)' : 'rgba(255,255,255,0.08)', flexShrink: 0 }}
                    />

                    {/* Race Info */}
                    <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                            <span style={{ fontFamily: 'Orbitron', fontSize: '10px', fontWeight: 700, color: '#666', letterSpacing: '0.15em' }}>
                                ROUND {String(index + 1).padStart(2, '0')}
                            </span>
                            {isNext && (
                                <motion.span
                                    animate={{ opacity: [1, 0.4, 1], scale: [1, 1.05, 1] }}
                                    transition={{ repeat: Infinity, duration: 1.5 }}
                                    style={{ padding: '2px 8px', borderRadius: '9999px', background: 'rgba(255,26,26,0.15)', color: '#ff1a1a', fontSize: '10px', fontFamily: 'Rajdhani', fontWeight: 700 }}
                                >
                                    NEXT RACE
                                </motion.span>
                            )}
                        </div>
                        <h3 style={{ fontFamily: 'Orbitron', fontSize: '15px', fontWeight: 700, color: '#fff', marginBottom: '2px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                            {race.name}
                        </h3>
                        <p style={{ color: '#888', fontSize: '12px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                            {race.circuit}
                        </p>
                    </div>

                    {/* Race Details */}
                    <div style={{ display: 'flex', gap: '16px', flexShrink: 0, alignItems: 'center' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#888', fontSize: '11px' }}>
                            <MapPin style={{ width: '12px', height: '12px', color: '#ff1a1a60' }} />
                            <span>{race.location}</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#888', fontSize: '11px' }}>
                            <Clock style={{ width: '12px', height: '12px', color: '#ff1a1a60' }} />
                            <span>{race.time}</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#888', fontSize: '11px' }}>
                            <Flag style={{ width: '12px', height: '12px', color: '#ff1a1a60' }} />
                            <span>{race.laps}L</span>
                        </div>
                    </div>
                </div>
            </motion.div>
        </SectionReveal>
    );
};

const Schedule = () => {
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
                        2026 Calendar
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.6 }}
                        style={{ fontFamily: 'Orbitron', fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 900, color: '#fff', margin: '4px 0 8px' }}
                    >
                        Race Schedule
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        style={{ color: '#888', fontSize: '15px', maxWidth: '600px', lineHeight: 1.6 }}
                    >
                        The complete 2026 season calendar. From street circuits to legendary tracks,
                        follow every race across the globe.
                    </motion.p>
                </SectionReveal>

                {/* Quick Stats */}
                <SectionReveal delay={0.2}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px', marginTop: '24px' }}>
                        {[
                            { icon: Calendar, label: 'Races', value: races.length },
                            { icon: MapPin, label: 'Countries', value: races.length },
                            { icon: Flag, label: 'Sprints', value: 6 },
                            { icon: Gauge, label: 'Night Races', value: 3 },
                        ].map((stat, i) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 + i * 0.1 }}
                                whileHover={{ y: -5, boxShadow: '0 8px 24px rgba(255,26,26,0.1)' }}
                                className="glass neon-border"
                                style={{ borderRadius: '12px', padding: '14px', textAlign: 'center', cursor: 'default' }}
                            >
                                <motion.div animate={{ y: [0, -3, 0] }} transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}>
                                    <stat.icon style={{ width: '18px', height: '18px', color: '#ff1a1a', margin: '0 auto 6px' }} />
                                </motion.div>
                                <div style={{ fontFamily: 'Orbitron', fontSize: '20px', fontWeight: 900, color: '#fff' }}>{stat.value}</div>
                                <div style={{ color: '#888', fontSize: '10px', fontFamily: 'Rajdhani', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>
                </SectionReveal>
            </div>

            {/* Race List */}
            <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 32px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {races.map((race, index) => (
                        <RaceCard key={race.id} race={race} index={index} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Schedule;
