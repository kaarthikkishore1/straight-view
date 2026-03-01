/**
 * ScrollProgress Component
 * 
 * Fixed progress bar at the top of the page
 * that tracks scroll position.
 */
import { motion, useScroll } from 'framer-motion';

const ScrollProgress = () => {
    const { scrollYProgress } = useScroll();

    return (
        <motion.div
            className="scroll-progress"
            style={{ scaleX: scrollYProgress, transformOrigin: '0%' }}
        />
    );
};

export default ScrollProgress;
