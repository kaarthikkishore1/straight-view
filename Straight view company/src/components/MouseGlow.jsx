import { useEffect, useRef, useState } from 'react';

export default function MouseGlow() {
  const canvasRef = useRef(null);
  const cursorRef = useRef(null);
  const ringRef = useRef(null);
  const rippleRef = useRef(null);
  const mousePos = useRef({ x: -100, y: -100 });
  const [hovering, setHovering] = useState(false);
  const [clicking, setClicking] = useState(false);

  // Canvas particle trail + cursor position
  useEffect(() => {
    if ('ontouchstart' in window) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let particles = [];
    let hue = 180;
    let animId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const onMove = (e) => {
      mousePos.current.x = e.clientX;
      mousePos.current.y = e.clientY;

      // Move DOM cursor elements directly for zero-lag tracking
      if (cursorRef.current) {
        cursorRef.current.style.top = e.clientY + 'px';
        cursorRef.current.style.left = e.clientX + 'px';
      }
      if (ringRef.current) {
        ringRef.current.style.top = e.clientY + 'px';
        ringRef.current.style.left = e.clientX + 'px';
      }
      if (rippleRef.current) {
        rippleRef.current.style.top = e.clientY + 'px';
        rippleRef.current.style.left = e.clientX + 'px';
      }

      for (let i = 0; i < 3; i++) {
        particles.push({
          x: e.clientX + (Math.random() - 0.5) * 4,
          y: e.clientY + (Math.random() - 0.5) * 4,
          size: Math.random() * 3.5 + 1.5,
          speedX: (Math.random() - 0.5) * 1.5,
          speedY: (Math.random() - 0.5) * 1.5,
          life: 1,
          decay: Math.random() * 0.02 + 0.015,
          hue: hue + Math.random() * 40 - 20,
        });
      }
    };

    const onOver = (e) => {
      if (e.target.closest('a, button, input, textarea, select, [role="button"], .glass-card, .tilt-card, .btn-primary, .btn-secondary, .btn-outline, .nav-link, .filter-chip, .action-btn, .skill-tag, .dot, .save-btn, .freelancer-card, .team-card, .product-card, .service-card')) {
        setHovering(true);
      }
    };
    const onOut = () => setHovering(false);
    const onDown = () => setClicking(true);
    const onUp = () => setClicking(false);

    window.addEventListener('mousemove', onMove);
    document.addEventListener('mouseover', onOver);
    document.addEventListener('mouseout', onOut);
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      hue += 0.3;
      if (hue > 300) hue = 160;

      const mx = mousePos.current.x;
      const my = mousePos.current.y;

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.speedX;
        p.y += p.speedY;
        p.life -= p.decay;
        p.size *= 0.98;

        if (p.life <= 0 || p.size < 0.3) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = p.life * 0.6;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `hsl(${p.hue}, 100%, 70%)`;
        ctx.shadowColor = `hsl(${p.hue}, 100%, 60%)`;
        ctx.shadowBlur = 12;
        ctx.fill();
        ctx.restore();
      }

      if (particles.length > 180) particles.splice(0, particles.length - 180);

      // Ambient glow at cursor
      ctx.save();
      const g = ctx.createRadialGradient(mx, my, 0, mx, my, 90);
      g.addColorStop(0, `hsla(${hue}, 100%, 65%, 0.12)`);
      g.addColorStop(0.4, `hsla(${hue + 30}, 100%, 55%, 0.06)`);
      g.addColorStop(1, 'transparent');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(mx, my, 90, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseout', onOut);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
    };
  }, []);

  if (typeof window !== 'undefined' && 'ontouchstart' in window) return null;

  return (
    <>
      {/* Particle trail canvas — no CSS sizing, only canvas attribute sizing */}
      <canvas
        ref={canvasRef}
        style={{
          position: 'fixed', top: 0, left: 0,
          pointerEvents: 'none', zIndex: 9998,
        }}
      />

      {/* Custom cursor — glowing circle */}
      <div
        ref={cursorRef}
        style={{
          position: 'fixed',
          top: -100,
          left: -100,
          width: clicking ? 10 : hovering ? 20 : 14,
          height: clicking ? 10 : hovering ? 20 : 14,
          borderRadius: '50%',
          background: hovering
            ? 'linear-gradient(135deg, #a855f7, #f0abfc)'
            : 'linear-gradient(135deg, #00f0ff, #a855f7)',
          pointerEvents: 'none',
          zIndex: 10001,
          transform: 'translate(-50%, -50%)',
          transition: 'width 0.15s ease, height 0.15s ease, background 0.2s ease',
          boxShadow: hovering
            ? '0 0 12px rgba(168,85,247,0.8), 0 0 24px rgba(168,85,247,0.4)'
            : '0 0 10px rgba(0,240,255,0.7), 0 0 20px rgba(168,85,247,0.3)',
        }}
      />

      {/* Animated ring around cursor on hover */}
      {hovering && (
        <div
          ref={ringRef}
          style={{
            position: 'fixed',
            top: mousePos.current.y,
            left: mousePos.current.x,
            width: 44,
            height: 44,
            borderRadius: '50%',
            border: '2px solid rgba(168,85,247,0.5)',
            pointerEvents: 'none',
            zIndex: 10000,
            animation: 'cursorRingSpin 2s linear infinite',
            boxShadow: '0 0 15px rgba(168,85,247,0.3)',
          }}
        />
      )}

      {/* Click ripple */}
      {clicking && (
        <div
          ref={rippleRef}
          style={{
            position: 'fixed',
            top: mousePos.current.y,
            left: mousePos.current.x,
            width: 40,
            height: 40,
            borderRadius: '50%',
            border: '2px solid rgba(0,240,255,0.6)',
            pointerEvents: 'none',
            zIndex: 10000,
            animation: 'cursorRipple 0.4s ease-out forwards',
          }}
        />
      )}

      <style>{`
        *, *::before, *::after { cursor: none !important; }
        @keyframes cursorRingSpin {
          0% { transform: translate(-50%, -50%) rotate(0deg) scale(1); border-color: rgba(168,85,247,0.5); }
          50% { transform: translate(-50%, -50%) rotate(180deg) scale(1.1); border-color: rgba(0,240,255,0.5); }
          100% { transform: translate(-50%, -50%) rotate(360deg) scale(1); border-color: rgba(168,85,247,0.5); }
        }
        @keyframes cursorRipple {
          0% { transform: translate(-50%, -50%) scale(0.5); opacity: 1; }
          100% { transform: translate(-50%, -50%) scale(2.5); opacity: 0; }
        }
      `}</style>
    </>
  );
}
