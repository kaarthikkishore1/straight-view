/**
 * AnimatedBackground Component
 * 
 * Combines light streaks and floating particles
 * for a dynamic racing atmosphere.
 */

const AnimatedBackground = () => {
    return (
        <>
            {/* Light Streaks */}
            <div className="racing-bg">
                {[...Array(10)].map((_, i) => (
                    <div key={i} className="light-streak" />
                ))}
            </div>

            {/* Floating Particles */}
            {[...Array(20)].map((_, i) => (
                <div
                    key={`particle-${i}`}
                    className="particle"
                    style={{
                        left: `${Math.random() * 100}%`,
                        animationDuration: `${5 + Math.random() * 10}s`,
                        animationDelay: `${Math.random() * 5}s`,
                        width: `${1 + Math.random() * 3}px`,
                        height: `${1 + Math.random() * 3}px`,
                    }}
                />
            ))}
        </>
    );
};

export default AnimatedBackground;
