import React, { useEffect, useRef } from 'react';

interface RoyalAtmosphereProps {
  variant?: 'gold-petals' | 'embers';
  className?: string;
}

const ROSE_PETAL_PALETTE = [
  { base: '#A6213A', highlight: '#D85C72' }, // Deep royal crimson rose
  { base: '#C93B56', highlight: '#ED8A9B' }, // Velvet rose pink
  { base: '#DF6C82', highlight: '#F7B7C3' }, // Soft blush rose
  { base: '#8B1A30', highlight: '#C2465D' }, // Rich maroon-rose
  { base: '#E09A4F', highlight: '#F5CA86' }, // Subtle marigold accent
];

function drawRosePetal(
  ctx: CanvasRenderingContext2D,
  size: number,
  baseColor: string,
  highlightColor: string
) {
  // Organic cupped rose-petal silhouette (wide rounded top, gently tapered base)
  const w = size;
  const h = size * 1.28;

  const grad = ctx.createRadialGradient(-w * 0.18, -h * 0.2, w * 0.08, 0, 0, h * 0.9);
  grad.addColorStop(0, highlightColor);
  grad.addColorStop(1, baseColor);

  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(0, h * 0.52);
  ctx.bezierCurveTo(-w * 0.72, h * 0.28, -w * 0.78, -h * 0.42, -w * 0.14, -h * 0.5);
  ctx.quadraticCurveTo(0, -h * 0.36, w * 0.14, -h * 0.5);
  ctx.bezierCurveTo(w * 0.78, -h * 0.42, w * 0.72, h * 0.28, 0, h * 0.52);
  ctx.closePath();
  ctx.fill();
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

    const count = window.innerWidth < 640 ? 20 : 34;
    const petals = Array.from({ length: count }, (_, i) => {
      const palette = ROSE_PETAL_PALETTE[i % ROSE_PETAL_PALETTE.length];
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        size: 6.5 + Math.random() * 6.5,
        vx: (Math.random() - 0.5) * 0.45,
        vy: variant === 'embers' ? -(0.35 + Math.random() * 0.55) : 0.45 + Math.random() * 0.75,
        alpha: 0.62 + Math.random() * 0.3,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.022,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: 0.015 + Math.random() * 0.018,
        flipPhase: Math.random() * Math.PI * 2,
        flipSpeed: 0.022 + Math.random() * 0.025,
        baseColor: palette.base,
        highlightColor: palette.highlight,
      };
    });

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (const p of petals) {
        p.swayPhase += p.swaySpeed;
        p.flipPhase += p.flipSpeed;
        p.x += p.vx + Math.sin(p.swayPhase) * 0.55;
        p.y += p.vy;
        p.angle += p.spin;

        if (p.y > height + 24) {
          p.y = -20;
          p.x = Math.random() * width;
        } else if (p.y < -24) {
          p.y = height + 20;
          p.x = Math.random() * width;
        }
        if (p.x > width + 24) p.x = -20;
        if (p.x < -24) p.x = width + 20;

        // 3D breeze flutter foreshortening
        const flutterY = 0.42 + 0.58 * Math.abs(Math.cos(p.flipPhase));

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.scale(1, flutterY);
        ctx.globalAlpha = p.alpha;
        drawRosePetal(ctx, p.size, p.baseColor, p.highlightColor);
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
      className={`pointer-events-none absolute inset-0 w-full h-full ${className}`}
    />
  );
};
