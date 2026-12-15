import React, { useEffect, useRef } from 'react';

interface RoyalAtmosphereProps {
  variant?: 'gold-petals' | 'embers';
  className?: string;
}

export const RoyalAtmosphere: React.FC<RoyalAtmosphereProps> = ({
  variant = 'gold-petals',
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId = 0;
    let width = (canvas.width = canvas.offsetWidth || window.innerWidth);
    let height = (canvas.height = canvas.offsetHeight || window.innerHeight);

    const onResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth || window.innerWidth;
      height = canvas.height = canvas.offsetHeight || window.innerHeight;
    };
    window.addEventListener('resize', onResize, { passive: true });

    const count = window.innerWidth < 640 ? 22 : 38;
    const particles = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: variant === 'embers' ? 1.2 + Math.random() * 2.2 : 1.5 + Math.random() * 3.5,
      vx: (Math.random() - 0.5) * 0.35,
      vy: variant === 'embers' ? -(0.2 + Math.random() * 0.45) : 0.25 + Math.random() * 0.55,
      alpha: 0.25 + Math.random() * 0.55,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.02,
      isPetal: variant === 'gold-petals' && i % 3 === 0,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.x += p.vx + Math.sin(p.angle) * 0.22;
        p.y += p.vy;
        p.angle += p.spin;

        if (p.y > height + 16) {
          p.y = -12;
          p.x = Math.random() * width;
        } else if (p.y < -16) {
          p.y = height + 12;
          p.x = Math.random() * width;
        }
        if (p.x > width + 16) p.x = -12;
        if (p.x < -16) p.x = width + 12;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.globalAlpha = p.alpha;

        if (p.isPetal) {
          ctx.fillStyle = '#E8A5AE';
          ctx.beginPath();
          ctx.ellipse(0, 0, p.r * 1.6, p.r * 0.9, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = '#E5D2A4';
          ctx.beginPath();
          ctx.arc(0, 0, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      animationId = window.requestAnimationFrame(render);
    };

    animationId = window.requestAnimationFrame(render);
    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener('resize', onResize);
    };
  }, [variant]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`absolute inset-0 w-full h-full pointer-events-none ${className}`}
    />
  );
};
