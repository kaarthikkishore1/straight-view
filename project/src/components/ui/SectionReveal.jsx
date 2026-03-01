/**
 * SectionReveal Component
 * 
 * Wraps content with a scroll-triggered reveal animation.
 * Uses Framer Motion's viewport detection.
 */
import { motion } from 'framer-motion';

const SectionReveal = ({ children, className = '', delay = 0, direction = 'up' }) => {
    const directions = {
        up: { y: 40, x: 0 },
        down: { y: -40, x: 0 },
        left: { y: 0, x: 40 },
        right: { y: 0, x: -40 },
    };

    return (
        <motion.div
            initial={{ opacity: 0, ...directions[direction] }}
            whileInView={{ opacity: 1, y: 0, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay, ease: 'easeOut' }}
            className={className}
        >
            {children}
        </motion.div>
    );
};

export default SectionReveal;
