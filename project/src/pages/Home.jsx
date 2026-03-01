/**
 * Home Page — Fully Responsive with Rich Animations
 */
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
    ChevronRight, Trophy, Flag, Timer, TrendingUp,
    Calendar, ArrowRight, Zap, Star, Flame,
} from 'lucide-react';
import SectionReveal from '../components/ui/SectionReveal';
import AnimatedCounter from '../components/ui/AnimatedCounter';
import { drivers, teams, races, news } from '../data/racingData';

const CONTAINER = { maxWidth: '1200px', margin: '0 auto', padding: '0 32px' };

// ===== Floating Particle Effect =====
const FloatingParticles = () => (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
        {Array.from({ length: 20 }).map((_, i) => (
            <motion.div
                key={i}
                animate={{
                    y: [0, -600],
                    x: [0, Math.random() * 60 - 30],
                    opacity: [0, 0.6, 0],
                }}
                transition={{
                    duration: 4 + Math.random() * 4,
                    repeat: Infinity,
                    delay: Math.random() * 5,
                    ease: 'linear',
                }}
                style={{
                    position: 'absolute',
                    bottom: `-${Math.random() * 20}%`,
                    left: `${Math.random() * 100}%`,
                    width: `${2 + Math.random() * 3}px`,
                    height: `${2 + Math.random() * 3}px`,
                    borderRadius: '50%',
                    background: i % 3 === 0 ? '#ff1a1a' : i % 3 === 1 ? '#ff6b1a' : '#fff',
                }}
            />
        ))}
    </div>
);

// ===== Speed Lines Effect =====
const SpeedLines = () => (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
        {Array.from({ length: 6 }).map((_, i) => (
            <motion.div
                key={i}
                animate={{ x: ['-100%', '200%'] }}
                transition={{
                    duration: 2 + Math.random() * 3,
                    repeat: Infinity,
                    delay: i * 0.7,
                    ease: 'easeInOut',
                }}
                style={{
                    position: 'absolute',
                    top: `${15 + i * 13}%`,
                    width: '120px',
                    height: '1px',
                    background: `linear-gradient(90deg, transparent, rgba(255,26,26,${0.1 + Math.random() * 0.2}), transparent)`,
                }}
            />
        ))}
    </div>
);

// ===== HERO SECTION =====
const HeroSection = () => {
    const { scrollY } = useScroll();
    const heroY = useTransform(scrollY, [0, 500], [0, 150]);
    const heroOpacity = useTransform(scrollY, [0, 400], [1, 0]);

    return (
        <section style={{ position: 'relative', minHeight: '90vh', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
            {/* Animated background effects */}
            <FloatingParticles />
            <SpeedLines />

            {/* Gradient overlays */}
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent, rgba(10,10,15,0.5), #0a0a0f)', zIndex: 1 }} />
            <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [0.05, 0.08, 0.05] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '700px', height: '700px', background: 'radial-gradient(circle, rgba(255,26,26,0.08), transparent)', borderRadius: '50%', zIndex: 0 }}
            />

            <motion.div style={{ ...CONTAINER, position: 'relative', zIndex: 10, textAlign: 'center', y: heroY, opacity: heroOpacity }}>
                {/* Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 30, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ delay: 0.2, type: 'spring', bounce: 0.3 }}
                    className="glass neon-border"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '9999px', marginBottom: '32px' }}
                >
                    <motion.div animate={{ rotate: [0, 360] }} transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}>
                        <Zap style={{ width: '16px', height: '16px', color: '#ff1a1a' }} />
                    </motion.div>
                    <span style={{ fontSize: '13px', fontFamily: "'Rajdhani', sans-serif", fontWeight: 600, color: '#c8c8d8', letterSpacing: '0.1em' }}>
                        SEASON 2026 • LIVE NOW
                    </span>
                </motion.div>

                {/* Main Headline with staggered letter animation */}
                <motion.h1
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(32px, 6vw, 80px)', fontWeight: 900, lineHeight: 1.1, marginBottom: '24px' }}
                >
                    <motion.span
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 0.8, ease: 'easeOut' }}
                        style={{ color: '#fff', display: 'block' }}
                    >
                        THE FUTURE OF
                    </motion.span>
                    <motion.span
                        initial={{ opacity: 0, y: 40, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ delay: 0.6, duration: 0.8, ease: 'easeOut' }}
                        className="gradient-text"
                        style={{ display: 'block' }}
                    >
                        RACING IS HERE
                    </motion.span>
                </motion.h1>

                {/* Subtitle */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                    style={{ color: '#8888a0', fontSize: 'clamp(14px, 1.5vw, 20px)', maxWidth: '640px', margin: '0 auto 40px', fontFamily: "'Inter', sans-serif", lineHeight: 1.6 }}
                >
                    Experience the thrill of speed. Live standings, driver stats, and race schedules —
                    all in one electrifying hub.
                </motion.p>

                {/* CTA Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.0 }}
                    style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', justifyContent: 'center' }}
                >
                    <motion.div whileHover={{ scale: 1.05, y: -3 }} whileTap={{ scale: 0.95 }}>
                        <Link
                            to="/drivers"
                            style={{
                                display: 'flex', alignItems: 'center', gap: '8px', padding: '14px 32px',
                                borderRadius: '12px', background: 'linear-gradient(90deg, #ff1a1a, #cc0000)',
                                fontFamily: "'Orbitron', sans-serif", fontWeight: 700, fontSize: '14px',
                                color: '#fff', textDecoration: 'none', transition: 'all 0.3s',
                                boxShadow: '0 4px 24px rgba(255,26,26,0.3)',
                            }}
                        >
                            Explore Drivers
                            <ChevronRight style={{ width: '20px', height: '20px' }} />
                        </Link>
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.05, y: -3 }} whileTap={{ scale: 0.95 }}>
                        <Link
                            to="/schedule"
                            className="glass neon-border"
                            style={{
                                display: 'flex', alignItems: 'center', gap: '8px', padding: '14px 32px',
                                borderRadius: '12px', fontFamily: "'Orbitron', sans-serif", fontWeight: 700,
                                fontSize: '14px', color: '#c8c8d8', textDecoration: 'none', transition: 'all 0.3s',
                            }}
                        >
                            Race Calendar
                            <Calendar style={{ width: '20px', height: '20px' }} />
                        </Link>
                    </motion.div>
                </motion.div>

                {/* Stats Row */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.2 }}
                    style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px', marginTop: '64px', maxWidth: '600px', margin: '64px auto 0' }}
                >
                    {[
                        { label: 'Drivers', value: 20, icon: Star },
                        { label: 'Teams', value: 10, icon: Flag },
                        { label: 'Races', value: 24, icon: Trophy },
                        { label: 'Countries', value: 21, icon: TrendingUp },
                    ].map((stat, index) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 1.3 + index * 0.1 }}
                            whileHover={{ y: -5 }}
                            style={{ textAlign: 'center', cursor: 'default' }}
                        >
                            <motion.div
                                animate={{ y: [0, -3, 0] }}
                                transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                            >
                                <stat.icon style={{ width: '18px', height: '18px', color: '#ff1a1a', margin: '0 auto 8px' }} />
                            </motion.div>
                            <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(20px, 2.5vw, 32px)', fontWeight: 900, color: '#fff' }}>
                                <AnimatedCounter target={stat.value} duration={1.5} />
                            </div>
                            <div style={{ color: '#8888a0', fontSize: '11px', fontFamily: "'Rajdhani', sans-serif", letterSpacing: '0.1em', textTransform: 'uppercase', marginTop: '4px' }}>
                                {stat.label}
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </motion.div>

            {/* Animated scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2 }}
                style={{ position: 'absolute', bottom: '24px', left: '50%', transform: 'translateX(-50%)', zIndex: 10 }}
            >
                <motion.div
                    animate={{ y: [0, 12, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
                >
                    <div style={{ width: '24px', height: '40px', borderRadius: '9999px', border: '2px solid #2a2a3a', display: 'flex', justifyContent: 'center', paddingTop: '8px' }}>
                        <motion.div
                            animate={{ height: ['6px', '14px', '6px'], opacity: [0.3, 1, 0.3] }}
                            transition={{ repeat: Infinity, duration: 1.5 }}
                            style={{ width: '6px', borderRadius: '9999px', background: '#ff1a1a' }}
                        />
                    </div>
                </motion.div>
            </motion.div>
        </section>
    );
};

// ===== COUNTDOWN TIMER =====
const CountdownTimer = () => {
    const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, mins: 0, secs: 0 });
    const nextRace = races[0];

    useEffect(() => {
        const targetDate = new Date(`${nextRace.date}T${nextRace.time}:00`);
        const updateTimer = () => {
            const now = new Date();
            const diff = targetDate - now;
            if (diff <= 0) {
                setTimeLeft({ days: 0, hours: 0, mins: 0, secs: 0 });
                return;
            }
            setTimeLeft({
                days: Math.floor(diff / (1000 * 60 * 60 * 24)),
                hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
                mins: Math.floor((diff / (1000 * 60)) % 60),
                secs: Math.floor((diff / 1000) % 60),
            });
        };
        updateTimer();
        const interval = setInterval(updateTimer, 1000);
        return () => clearInterval(interval);
    }, [nextRace]);

    const timeBlocks = [
        { label: 'Days', value: timeLeft.days },
        { label: 'Hours', value: timeLeft.hours },
        { label: 'Minutes', value: timeLeft.mins },
        { label: 'Seconds', value: timeLeft.secs },
    ];

    return (
        <section style={{ position: 'relative', padding: '60px 0' }}>
            <div style={CONTAINER}>
                <SectionReveal>
                    <motion.div
                        whileHover={{ boxShadow: '0 0 40px rgba(255,26,26,0.1)' }}
                        className="glass neon-border"
                        style={{ borderRadius: '16px', padding: '32px', position: 'relative', overflow: 'hidden', transition: 'box-shadow 0.5s' }}
                    >
                        {/* Animated glow */}
                        <motion.div
                            animate={{ scale: [1, 1.3, 1], opacity: [0.03, 0.08, 0.03] }}
                            transition={{ duration: 4, repeat: Infinity }}
                            style={{ position: 'absolute', top: '-20%', right: '-10%', width: '300px', height: '300px', background: 'rgba(255,26,26,0.1)', borderRadius: '50%', filter: 'blur(60px)' }}
                        />
                        <div style={{ position: 'relative', zIndex: 10 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                                <motion.div animate={{ rotate: [0, 360] }} transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}>
                                    <Timer style={{ width: '20px', height: '20px', color: '#ff1a1a' }} />
                                </motion.div>
                                <span style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 600, color: '#ff1a1a', letterSpacing: '0.1em', textTransform: 'uppercase', fontSize: '13px' }}>
                                    Next Race
                                </span>
                            </div>
                            <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(22px, 3vw, 40px)', fontWeight: 900, color: '#fff', marginBottom: '4px' }}>
                                {nextRace.name}
                            </h2>
                            <p style={{ color: '#8888a0', fontFamily: "'Inter', sans-serif", fontSize: '14px', marginBottom: '28px' }}>
                                {nextRace.circuit} • {nextRace.location}
                            </p>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px' }}>
                                {timeBlocks.map((block, i) => (
                                    <motion.div
                                        key={block.label}
                                        whileHover={{ scale: 1.08, y: -4 }}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: i * 0.1 }}
                                        className="glass"
                                        style={{ borderRadius: '12px', padding: '16px', textAlign: 'center', cursor: 'default' }}
                                    >
                                        <motion.div
                                            key={block.value}
                                            initial={{ scale: 1.2, color: '#ff1a1a' }}
                                            animate={{ scale: 1 }}
                                            transition={{ duration: 0.3 }}
                                            style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(24px, 4vw, 52px)', fontWeight: 900 }}
                                            className="gradient-text"
                                        >
                                            {String(block.value).padStart(2, '0')}
                                        </motion.div>
                                        <div style={{ color: '#8888a0', fontSize: '11px', fontFamily: "'Rajdhani', sans-serif", letterSpacing: '0.2em', textTransform: 'uppercase', marginTop: '4px' }}>
                                            {block.label}
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </SectionReveal>
            </div>
        </section>
    );
};

// ===== FEATURED DRIVERS =====
const FeaturedDrivers = () => {
    const featured = drivers.slice(0, 6);

    return (
        <section style={{ position: 'relative', padding: '60px 0' }}>
            <div style={CONTAINER}>
                <SectionReveal>
                    <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: '40px' }}>
                        <div>
                            <motion.span
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 600, color: '#ff1a1a', letterSpacing: '0.1em', textTransform: 'uppercase', fontSize: '13px', display: 'block' }}
                            >
                                Top Performers
                            </motion.span>
                            <motion.h2
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.1 }}
                                style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(24px, 3vw, 40px)', fontWeight: 900, color: '#fff', marginTop: '4px' }}
                            >
                                Featured Drivers
                            </motion.h2>
                        </div>
                        <motion.div whileHover={{ x: 5 }}>
                            <Link
                                to="/drivers"
                                style={{ display: 'flex', alignItems: 'center', gap: '8px', fontFamily: "'Rajdhani', sans-serif", fontWeight: 600, fontSize: '14px', color: '#ff1a1a', textDecoration: 'none' }}
                            >
                                View All
                                <ArrowRight style={{ width: '16px', height: '16px' }} />
                            </Link>
                        </motion.div>
                    </div>
                </SectionReveal>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '16px' }}>
                    {featured.map((driver, index) => (
                        <SectionReveal key={driver.id} delay={index * 0.1}>
                            <motion.div
                                whileHover={{ y: -8, scale: 1.02, boxShadow: `0 12px 40px ${driver.color}20` }}
                                transition={{ type: 'spring', stiffness: 300 }}
                                className="glass"
                                style={{ borderRadius: '16px', overflow: 'hidden', cursor: 'pointer', border: '1px solid rgba(255,255,255,0.05)', transition: 'border-color 0.3s' }}
                            >
                                <motion.div
                                    initial={{ scaleX: 0 }}
                                    whileInView={{ scaleX: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.8, delay: index * 0.1 }}
                                    style={{ height: '6px', background: `linear-gradient(90deg, ${driver.color}, transparent)`, transformOrigin: 'left' }}
                                />
                                <div style={{ padding: '20px' }}>
                                    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '16px' }}>
                                        <div style={{ minWidth: 0, flex: 1 }}>
                                            <span style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '36px', fontWeight: 900, color: 'rgba(255,255,255,0.08)' }}>
                                                {String(driver.number).padStart(2, '0')}
                                            </span>
                                            <h3 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '17px', fontWeight: 700, color: '#fff', marginTop: '-8px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                                {driver.name}
                                            </h3>
                                            <p style={{ color: '#8888a0', fontSize: '13px', fontFamily: "'Inter', sans-serif", overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                                {driver.team}
                                            </p>
                                        </div>
                                        <motion.div
                                            whileHover={{ scale: 1.3, rotate: 10 }}
                                            style={{ fontSize: '36px', marginLeft: '8px', flexShrink: 0 }}
                                        >
                                            {driver.image}
                                        </motion.div>
                                    </div>
                                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px', paddingTop: '16px', borderTop: '1px solid rgba(42,42,58,0.3)' }}>
                                        {[
                                            { label: 'Points', value: driver.points, color: '#fff' },
                                            { label: 'Wins', value: driver.wins, color: '#ff1a1a' },
                                            { label: 'Podiums', value: driver.podiums, color: '#fff' },
                                        ].map((stat) => (
                                            <div key={stat.label} style={{ textAlign: 'center' }}>
                                                <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '18px', fontWeight: 700, color: stat.color }}>
                                                    <AnimatedCounter target={stat.value} duration={1.5} />
                                                </div>
                                                <div style={{ color: '#8888a0', fontSize: '10px', fontFamily: "'Rajdhani', sans-serif", textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                                                    {stat.label}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        </SectionReveal>
                    ))}
                </div>
            </div>
        </section>
    );
};

// ===== CONSTRUCTORS STANDINGS =====
const ConstructorsStandings = () => {
    return (
        <section style={{ position: 'relative', padding: '60px 0' }}>
            <div style={CONTAINER}>
                <SectionReveal>
                    <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: '40px' }}>
                        <div>
                            <motion.span
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 600, color: '#ff1a1a', letterSpacing: '0.1em', textTransform: 'uppercase', fontSize: '13px', display: 'block' }}
                            >
                                Championship
                            </motion.span>
                            <motion.h2
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.1 }}
                                style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(24px, 3vw, 40px)', fontWeight: 900, color: '#fff', marginTop: '4px' }}
                            >
                                Constructors Standings
                            </motion.h2>
                        </div>
                        <motion.div whileHover={{ x: 5 }}>
                            <Link
                                to="/teams"
                                style={{ display: 'flex', alignItems: 'center', gap: '8px', fontFamily: "'Rajdhani', sans-serif", fontWeight: 600, fontSize: '14px', color: '#ff1a1a', textDecoration: 'none' }}
                            >
                                Full Standings
                                <ArrowRight style={{ width: '16px', height: '16px' }} />
                            </Link>
                        </motion.div>
                    </div>
                </SectionReveal>

                <SectionReveal delay={0.2}>
                    <div className="glass neon-border" style={{ borderRadius: '16px', overflow: 'hidden' }}>
                        <div style={{ overflowX: 'auto' }}>
                            <table style={{ width: '100%', minWidth: '400px', borderCollapse: 'collapse' }}>
                                <thead>
                                    <tr style={{ borderBottom: '1px solid rgba(42,42,58,0.3)' }}>
                                        <th style={{ textAlign: 'left', padding: '14px 16px', fontFamily: "'Orbitron', sans-serif", fontSize: '11px', letterSpacing: '0.1em', color: '#8888a0', textTransform: 'uppercase' }}>Pos</th>
                                        <th style={{ textAlign: 'left', padding: '14px 16px', fontFamily: "'Orbitron', sans-serif", fontSize: '11px', letterSpacing: '0.1em', color: '#8888a0', textTransform: 'uppercase' }}>Team</th>
                                        <th style={{ textAlign: 'right', padding: '14px 16px', fontFamily: "'Orbitron', sans-serif", fontSize: '11px', letterSpacing: '0.1em', color: '#8888a0', textTransform: 'uppercase' }}>Wins</th>
                                        <th style={{ textAlign: 'right', padding: '14px 16px', fontFamily: "'Orbitron', sans-serif", fontSize: '11px', letterSpacing: '0.1em', color: '#8888a0', textTransform: 'uppercase' }}>Points</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {teams.map((team, index) => (
                                        <motion.tr
                                            key={team.id}
                                            initial={{ opacity: 0, x: -30 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: index * 0.08, type: 'spring', stiffness: 200 }}
                                            whileHover={{ backgroundColor: 'rgba(255,26,26,0.03)' }}
                                            style={{ borderBottom: '1px solid rgba(42,42,58,0.1)', transition: 'background 0.3s', cursor: 'pointer' }}
                                        >
                                            <td style={{ padding: '14px 16px' }}>
                                                <span style={{ fontFamily: "'Orbitron', sans-serif", fontWeight: 700, fontSize: '16px', color: index === 0 ? '#fbbf24' : index === 1 ? '#d1d5db' : index === 2 ? '#d97706' : '#8888a0' }}>
                                                    {String(index + 1).padStart(2, '0')}
                                                </span>
                                            </td>
                                            <td style={{ padding: '14px 16px' }}>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                                    <motion.div
                                                        initial={{ height: 0 }}
                                                        whileInView={{ height: '32px' }}
                                                        viewport={{ once: true }}
                                                        transition={{ duration: 0.5, delay: index * 0.1 }}
                                                        style={{ width: '4px', borderRadius: '2px', flexShrink: 0, backgroundColor: team.color }}
                                                    />
                                                    <div style={{ minWidth: 0 }}>
                                                        <div style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: '15px', color: '#fff', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                                            {team.name}
                                                        </div>
                                                        <div style={{ color: '#8888a0', fontSize: '12px' }}>{team.engine}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td style={{ padding: '14px 16px', textAlign: 'right' }}>
                                                <span style={{ fontFamily: "'Orbitron', sans-serif", fontWeight: 700, fontSize: '15px', color: '#fff' }}>
                                                    <AnimatedCounter target={team.wins} duration={1} />
                                                </span>
                                            </td>
                                            <td style={{ padding: '14px 16px', textAlign: 'right' }}>
                                                <span style={{ fontFamily: "'Orbitron', sans-serif", fontWeight: 700, fontSize: '16px' }} className="gradient-text">
                                                    <AnimatedCounter target={team.points} duration={1.5} />
                                                </span>
                                            </td>
                                        </motion.tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </SectionReveal>
            </div>
        </section>
    );
};

// ===== NEWS SLIDER =====
const NewsSlider = () => {
    return (
        <section style={{ position: 'relative', padding: '60px 0' }}>
            <div style={CONTAINER}>
                <SectionReveal>
                    <div style={{ marginBottom: '40px' }}>
                        <motion.span
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 600, color: '#ff1a1a', letterSpacing: '0.1em', textTransform: 'uppercase', fontSize: '13px', display: 'block' }}
                        >
                            Latest Updates
                        </motion.span>
                        <motion.h2
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(24px, 3vw, 40px)', fontWeight: 900, color: '#fff', marginTop: '4px' }}
                        >
                            Racing News
                        </motion.h2>
                    </div>
                </SectionReveal>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '16px' }}>
                    {news.slice(0, 3).map((article, index) => (
                        <SectionReveal key={article.id} delay={index * 0.15}>
                            <motion.div
                                whileHover={{ y: -8, boxShadow: '0 12px 40px rgba(255,26,26,0.1)' }}
                                className="glass"
                                style={{ borderRadius: '16px', overflow: 'hidden', cursor: 'pointer', height: '100%', display: 'flex', flexDirection: 'column', border: '1px solid rgba(255,255,255,0.05)', transition: 'border-color 0.3s' }}
                            >
                                <motion.div
                                    initial={{ scaleX: 0 }}
                                    whileInView={{ scaleX: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.6, delay: index * 0.15 }}
                                    style={{ height: '4px', background: 'linear-gradient(90deg, #ff1a1a, #ff6b1a)', transformOrigin: 'left' }}
                                />
                                <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                                        <motion.span
                                            whileHover={{ scale: 1.1 }}
                                            style={{ padding: '4px 10px', borderRadius: '9999px', background: 'rgba(255,26,26,0.1)', color: '#ff1a1a', fontSize: '11px', fontFamily: "'Rajdhani', sans-serif", fontWeight: 600 }}
                                        >
                                            {article.category}
                                        </motion.span>
                                        <span style={{ color: '#8888a0', fontSize: '11px' }}>{article.readTime} read</span>
                                    </div>
                                    <h3 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '16px', fontWeight: 700, color: '#fff', marginBottom: '8px', flex: 1 }}>
                                        {article.title}
                                    </h3>
                                    <p style={{ color: '#8888a0', fontSize: '13px', lineHeight: 1.6, marginBottom: '12px', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                                        {article.excerpt}
                                    </p>
                                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '12px', borderTop: '1px solid rgba(42,42,58,0.2)' }}>
                                        <span style={{ color: '#8888a0', fontSize: '11px' }}>{article.date}</span>
                                        <motion.span
                                            whileHover={{ x: 5 }}
                                            style={{ color: '#ff1a1a', fontSize: '13px', fontFamily: "'Rajdhani', sans-serif", fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                                        >
                                            Read More <ArrowRight style={{ width: '12px', height: '12px' }} />
                                        </motion.span>
                                    </div>
                                </div>
                            </motion.div>
                        </SectionReveal>
                    ))}
                </div>
            </div>
        </section>
    );
};

// ===== HOME PAGE =====
const Home = () => {
    return (
        <div style={{ position: 'relative' }}>
            <HeroSection />
            <CountdownTimer />
            <FeaturedDrivers />
            <ConstructorsStandings />
            <NewsSlider />
        </div>
    );
};

export default Home;
