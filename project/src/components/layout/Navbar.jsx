/**
 * Navbar Component — Premium Racing Edition
 * 
 * Unique glassmorphism navbar with racing accent line,
 * proper sticky behavior, responsive with JS-based breakpoint.
 */
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Gauge, LogIn, LogOut, User, ChevronRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Drivers', path: '/drivers' },
    { name: 'Teams', path: '/teams' },
    { name: 'Schedule', path: '/schedule' },
];

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    const location = useLocation();
    const { user, logout } = useAuth();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // JS-based responsive breakpoint to avoid Tailwind inline style conflicts
    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 768);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    useEffect(() => {
        setIsOpen(false);
    }, [location]);

    const handleLogout = async () => {
        await logout();
    };

    return (
        <>
            {/* Spacer */}
            <div style={{ height: '76px' }} />

            <motion.header
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100 }}
            >
                {/* Racing accent line */}
                <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 1.0, delay: 0.3, ease: 'easeOut' }}
                    style={{ height: '3px', background: 'linear-gradient(90deg, transparent, #ff1a1a, transparent)', transformOrigin: 'center' }}
                />

                {/* Main navbar */}
                <nav style={{
                    transition: 'all 0.5s',
                    background: scrolled ? 'rgba(10,10,15,0.95)' : 'rgba(10,10,15,0.80)',
                    backdropFilter: 'blur(20px)',
                    WebkitBackdropFilter: 'blur(20px)',
                    borderBottom: scrolled ? '1px solid rgba(255,26,26,0.1)' : '1px solid rgba(255,255,255,0.03)',
                    boxShadow: scrolled ? '0 4px 30px rgba(0,0,0,0.5)' : 'none',
                }}>
                    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 32px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '72px' }}>

                            {/* Logo */}
                            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', flexShrink: 0 }}>
                                <motion.div
                                    whileHover={{ rotate: 180 }}
                                    transition={{ duration: 0.5 }}
                                    style={{
                                        width: '40px', height: '40px', borderRadius: '12px',
                                        background: 'linear-gradient(135deg, #ff1a1a, #ff6b1a)',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        boxShadow: '0 4px 12px rgba(255,26,26,0.2)',
                                    }}
                                >
                                    <Gauge style={{ width: '20px', height: '20px', color: '#fff' }} />
                                </motion.div>
                                <div style={{ display: 'flex', flexDirection: 'column' }}>
                                    <span style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '18px', fontWeight: 900, letterSpacing: '0.1em', color: '#fff', lineHeight: 1 }}>
                                        APEX<span style={{ color: '#ff1a1a' }}>GRID</span>
                                    </span>
                                    <span style={{ fontSize: '9px', fontFamily: "'Rajdhani', sans-serif", fontWeight: 600, color: '#8888a0', letterSpacing: '0.3em', textTransform: 'uppercase', lineHeight: 1, marginTop: '2px' }}>
                                        Racing Hub
                                    </span>
                                </div>
                            </Link>

                            {/* Desktop Navigation — conditionally rendered */}
                            {!isMobile && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: 0.2 }}
                                    style={{ display: 'flex', alignItems: 'center' }}
                                >
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', background: 'rgba(255,255,255,0.03)', borderRadius: '9999px', padding: '6px', border: '1px solid rgba(255,255,255,0.05)' }}>
                                        {navLinks.map((link) => (
                                            <Link
                                                key={link.path}
                                                to={link.path}
                                                style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', padding: '8px 20px', borderRadius: '9999px', textDecoration: 'none', fontFamily: "'Rajdhani', sans-serif", fontWeight: 600, fontSize: '14px', letterSpacing: '0.08em', textTransform: 'uppercase', color: location.pathname === link.path ? '#fff' : '#8888a0', transition: 'color 0.3s' }}
                                            >
                                                {location.pathname === link.path && (
                                                    <motion.div
                                                        layoutId="activeNavPill"
                                                        style={{ position: 'absolute', inset: 0, borderRadius: '9999px', background: 'linear-gradient(90deg, #ff1a1a, #cc0000)', boxShadow: '0 4px 12px rgba(255,26,26,0.3)' }}
                                                        transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
                                                    />
                                                )}
                                                <span style={{ position: 'relative', zIndex: 10 }}>{link.name}</span>
                                            </Link>
                                        ))}
                                    </div>
                                </motion.div>
                            )}

                            {/* Desktop Auth — conditionally rendered */}
                            {!isMobile && (
                                <motion.div
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.5, delay: 0.4 }}
                                    style={{ display: 'flex', alignItems: 'center', gap: '12px', flexShrink: 0 }}
                                >
                                    {user ? (
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                            <Link
                                                to="/dashboard"
                                                style={{
                                                    display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px',
                                                    borderRadius: '9999px', background: 'rgba(255,255,255,0.05)',
                                                    border: '1px solid rgba(255,255,255,0.08)', textDecoration: 'none',
                                                    fontFamily: "'Rajdhani', sans-serif", fontWeight: 600, fontSize: '14px',
                                                    color: '#c8c8d8', transition: 'all 0.3s',
                                                }}
                                            >
                                                <div style={{
                                                    width: '24px', height: '24px', borderRadius: '50%',
                                                    background: 'linear-gradient(135deg, #ff1a1a, #ff6b1a)',
                                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                }}>
                                                    <User style={{ width: '12px', height: '12px', color: '#fff' }} />
                                                </div>
                                                <span style={{ maxWidth: '100px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                                    {user.name || 'Dashboard'}
                                                </span>
                                            </Link>
                                            <motion.button
                                                whileHover={{ scale: 1.1 }}
                                                whileTap={{ scale: 0.9 }}
                                                onClick={handleLogout}
                                                style={{
                                                    display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 12px',
                                                    borderRadius: '9999px', color: '#8888a0', cursor: 'pointer',
                                                    background: 'none', border: 'none', transition: 'color 0.3s',
                                                }}
                                                title="Sign Out"
                                            >
                                                <LogOut style={{ width: '16px', height: '16px' }} />
                                            </motion.button>
                                        </div>
                                    ) : (
                                        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                            <Link
                                                to="/login"
                                                style={{
                                                    display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px',
                                                    borderRadius: '9999px', background: 'linear-gradient(90deg, #ff1a1a, #cc0000)',
                                                    fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: '14px',
                                                    color: '#fff', letterSpacing: '0.08em', textTransform: 'uppercase',
                                                    textDecoration: 'none', transition: 'all 0.3s', boxShadow: '0 4px 12px rgba(255,26,26,0.2)',
                                                }}
                                            >
                                                <LogIn style={{ width: '16px', height: '16px' }} />
                                                Login
                                            </Link>
                                        </motion.div>
                                    )}
                                </motion.div>
                            )}

                            {/* Mobile Menu Button — conditionally rendered */}
                            {isMobile && (
                                <motion.button
                                    whileTap={{ scale: 0.9 }}
                                    onClick={() => setIsOpen(!isOpen)}
                                    style={{
                                        width: '40px', height: '40px', borderRadius: '12px',
                                        background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', cursor: 'pointer',
                                    }}
                                >
                                    <AnimatePresence mode="wait">
                                        {isOpen ? (
                                            <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                                                <X style={{ width: '20px', height: '20px' }} />
                                            </motion.div>
                                        ) : (
                                            <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                                                <Menu style={{ width: '20px', height: '20px' }} />
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </motion.button>
                            )}
                        </div>
                    </div>
                </nav>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {isOpen && isMobile && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3, ease: 'easeInOut' }}
                            style={{ background: 'rgba(10,10,15,0.98)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(255,26,26,0.1)', overflow: 'hidden' }}
                        >
                            <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '16px 32px' }}>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                    {navLinks.map((link, i) => (
                                        <motion.div
                                            key={link.path}
                                            initial={{ x: -20, opacity: 0 }}
                                            animate={{ x: 0, opacity: 1 }}
                                            transition={{ delay: i * 0.08 }}
                                        >
                                            <Link
                                                to={link.path}
                                                style={{
                                                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                                                    padding: '14px 16px', borderRadius: '12px', textDecoration: 'none',
                                                    fontFamily: "'Rajdhani', sans-serif", fontWeight: 600, fontSize: '16px',
                                                    letterSpacing: '0.08em',
                                                    color: location.pathname === link.path ? '#ff1a1a' : '#c8c8d8',
                                                    background: location.pathname === link.path ? 'rgba(255,26,26,0.1)' : 'transparent',
                                                    transition: 'all 0.3s',
                                                }}
                                            >
                                                {link.name}
                                                <ChevronRight style={{ width: '16px', height: '16px', color: location.pathname === link.path ? '#ff1a1a' : '#2a2a3a' }} />
                                            </Link>
                                        </motion.div>
                                    ))}

                                    <motion.div
                                        initial={{ x: -20, opacity: 0 }}
                                        animate={{ x: 0, opacity: 1 }}
                                        transition={{ delay: navLinks.length * 0.08 }}
                                        style={{ paddingTop: '12px', marginTop: '8px', borderTop: '1px solid rgba(255,255,255,0.05)' }}
                                    >
                                        {user ? (
                                            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                                <Link to="/dashboard" style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '14px 16px', borderRadius: '12px', textDecoration: 'none', color: '#c8c8d8' }}>
                                                    <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'linear-gradient(135deg, #ff1a1a, #ff6b1a)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                        <User style={{ width: '16px', height: '16px', color: '#fff' }} />
                                                    </div>
                                                    <div>
                                                        <div style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 600, color: '#fff' }}>{user.name || 'Dashboard'}</div>
                                                        <div style={{ fontSize: '12px', color: '#8888a0' }}>{user.email}</div>
                                                    </div>
                                                </Link>
                                                <button
                                                    onClick={handleLogout}
                                                    style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 16px', borderRadius: '12px', fontFamily: "'Rajdhani', sans-serif", fontWeight: 600, color: '#ff1a1a', background: 'none', border: 'none', cursor: 'pointer' }}
                                                >
                                                    <LogOut style={{ width: '16px', height: '16px' }} />
                                                    Sign Out
                                                </button>
                                            </div>
                                        ) : (
                                            <Link to="/login" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '14px 16px', borderRadius: '12px', background: 'linear-gradient(90deg, #ff1a1a, #cc0000)', color: '#fff', fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, letterSpacing: '0.08em', textDecoration: 'none' }}>
                                                <LogIn style={{ width: '16px', height: '16px' }} />
                                                Login / Sign Up
                                            </Link>
                                        )}
                                    </motion.div>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.header>
        </>
    );
};

export default Navbar;
