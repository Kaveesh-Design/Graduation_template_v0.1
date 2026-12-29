import { useEffect, useRef } from 'react';

/**
 * Subtle floating champagne-gold dust particles rendered on a lightweight
 * 2D canvas. Respects prefers-reduced-motion and pauses on unmount.
 */
export default function GoldenParticles({ density = 42, active = true }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!active) return undefined;

    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let animationFrameId = null;
    let width = 0;
    let height = 0;
    let particles = [];

    const isMobile = () => window.innerWidth < 640;

    const createParticles = () => {
      const count = isMobile() ? Math.round(density * 0.58) : density;
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: 0.7 + Math.random() * 2.1,
        speedY: -(0.12 + Math.random() * 0.28),
        driftX: (Math.random() - 0.5) * 0.18,
        phase: Math.random() * Math.PI * 2,
        phaseSpeed: 0.008 + Math.random() * 0.018,
        baseAlpha: 0.16 + Math.random() * 0.36,
        hue: Math.random() > 0.45 ? '198, 169, 107' : '216, 195, 154',
      }));
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.offsetWidth || window.innerWidth;
      height = canvas.offsetHeight || window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createParticles();
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 3.2);
        grad.addColorStop(0, `rgba(${p.hue}, ${p.baseAlpha})`);
        grad.addColorStop(1, `rgba(${p.hue}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.y += p.speedY;
        p.phase += p.phaseSpeed;
        p.x += p.driftX + Math.sin(p.phase) * 0.14;

        if (p.y < -12) {
          p.y = height + 12;
          p.x = Math.random() * width;
        }
        if (p.x < -12) p.x = width + 12;
        if (p.x > width + 12) p.x = -12;

        const twinkle = 0.55 + Math.sin(p.phase * 1.4) * 0.45;
        const alpha = p.baseAlpha * twinkle;
        const glowRadius = p.radius * 3.4;

        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, glowRadius);
        grad.addColorStop(0, `rgba(255, 248, 228, ${alpha})`);
        grad.addColorStop(0.38, `rgba(${p.hue}, ${alpha * 0.78})`);
        grad.addColorStop(1, `rgba(${p.hue}, 0)`);

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, glowRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    resize();
    window.addEventListener('resize', resize);

    if (prefersReduced) {
      drawStatic();
    } else {
      animationFrameId = window.requestAnimationFrame(render);
    }

    return () => {
      window.removeEventListener('resize', resize);
      if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
    };
  }, [active, density]);

  return (
    <canvas
      ref={canvasRef}
      className="golden-particles-canvas"
      aria-hidden="true"
    />
  );
}
