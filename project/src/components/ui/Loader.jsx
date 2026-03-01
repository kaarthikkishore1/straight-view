/**
 * Loader Component
 * 
 * Racing car intro animation that plays on initial load.
 * Features a track animation and pulsing text.
 */
import { motion } from 'framer-motion';

const Loader = () => {
    return (
        <motion.div
            className="loader-container"
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
        >
            {/* Grid pattern background */}
            <div className="absolute inset-0 opacity-5">
                <div
                    className="w-full h-full"
                    style={{
                        backgroundImage:
                            'linear-gradient(rgba(255,26,26,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,26,26,0.3) 1px, transparent 1px)',
                        backgroundSize: '50px 50px',
                    }}
                />
            </div>

            {/* Logo Animation */}
            <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ duration: 0.8, ease: 'backOut' }}
                className="relative"
            >
                <div className="w-20 h-20 rounded-full border-2 border-apex-red/30 flex items-center justify-center">
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                        className="w-16 h-16 rounded-full border-2 border-transparent border-t-apex-red border-r-apex-orange"
                    />
                    <span className="absolute font-orbitron font-black text-2xl gradient-text">A</span>
                </div>
            </motion.div>

            {/* Brand Name */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
            >
                <span className="loader-text tracking-widest">APEXGRID</span>
            </motion.div>

            {/* Racing Track Animation */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="loader-track"
            >
                <div className="loader-car" />
            </motion.div>

            {/* Loading Text */}
            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="text-apex-gray text-xs font-inter tracking-widest uppercase"
            >
                Initializing Grid Systems...
            </motion.p>
        </motion.div>
    );
};

export default Loader;
