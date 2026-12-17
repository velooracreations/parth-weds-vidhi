import React, { useEffect, useRef } from 'react';

interface RoyalAtmosphereProps {
  variant?: 'gold-petals' | 'embers';
  className?: string;
}

const PETAL_TONES = [
  { lit: '#DC4C64', mid: '#A81D37', back: '#690E20', rim: '#F8B4C0' },
  { lit: '#E6677D', mid: '#BD2E49', back: '#7B152A', rim: '#FAD0D7' },
  { lit: '#F090A1', mid: '#C94B63', back: '#8C2338', rim: '#FDE4E8' },
  { lit: '#C82D49', mid: '#8E142B', back: '#560817', rim: '#EE95A5' },
  { lit: '#E8A55A', mid: '#C77728', back: '#8C4D11', rim: '#FCE0B2' },
];

function createPetalSprite(
  tone: (typeof PETAL_TONES)[number],
  facingFront: boolean
): HTMLCanvasElement {
  const sprite = document.createElement('canvas');
  const s = 48;
  sprite.width = s;
  sprite.height = s;
  const ctx = sprite.getContext('2d');
  if (!ctx) return sprite;

  const w = 15;
  const h = 20;
  ctx.translate(s / 2, s / 2);

  const grad = ctx.createRadialGradient(-w * 0.2, -h * 0.18, w * 0.06, 0, 0, h * 0.92);
  if (facingFront) {
    grad.addColorStop(0, tone.rim);
    grad.addColorStop(0.28, tone.lit);
    grad.addColorStop(0.85, tone.mid);
    grad.addColorStop(1, tone.back);
  } else {
    grad.addColorStop(0, tone.mid);
    grad.addColorStop(1, tone.back);
  }

  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(0, h * 0.54);
  ctx.bezierCurveTo(-w * 0.78, h * 0.3, -w * 0.84, -h * 0.44, -w * 0.16, -h * 0.52);
  ctx.quadraticCurveTo(0, -h * 0.35, w * 0.16, -h * 0.52);
  ctx.bezierCurveTo(w * 0.84, -h * 0.44, w * 0.78, h * 0.3, 0, h * 0.54);
  ctx.closePath();
  ctx.fill();

  if (facingFront) {
    ctx.strokeStyle = tone.rim;
    ctx.globalAlpha = 0.42;
    ctx.lineWidth = 0.9;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, h * 0.42);
    ctx.quadraticCurveTo(w * 0.04, 0, 0, -h * 0.3);
    ctx.globalAlpha = 0.28;
    ctx.lineWidth = 0.7;
    ctx.stroke();
  }

  return sprite;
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

    // Pre-render 3D petal sprites once (zero per-frame gradient or path work)
    const frontSprites = PETAL_TONES.map((t) => createPetalSprite(t, true));
    const backSprites = PETAL_TONES.map((t) => createPetalSprite(t, false));

    let animationId = 0;
    let isVisible = true;
    let width = (canvas.width = canvas.offsetWidth || window.innerWidth);
    let height = (canvas.height = canvas.offsetHeight || window.innerHeight);

    const onResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth || window.innerWidth;
      height = canvas.height = canvas.offsetHeight || window.innerHeight;
    };
    window.addEventListener('resize', onResize, { passive: true });

    const count = window.innerWidth < 640 ? 18 : 30;
    const FOV = 360;

    const petals = Array.from({ length: count }, (_, i) => {
      const toneIdx = i % PETAL_TONES.length;
      const z = 40 + Math.random() * 290;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        z,
        baseScale: 0.55 + Math.random() * 0.45,
        vy: variant === 'embers' ? -(0.4 + Math.random() * 0.55) : 0.6 + Math.random() * 0.8,
        vx: (Math.random() - 0.5) * 0.4,
        rx: Math.random() * Math.PI * 2,
        ry: Math.random() * Math.PI * 2,
        rz: Math.random() * Math.PI * 2,
        vrx: (Math.random() - 0.5) * 0.028,
        vry: (Math.random() - 0.5) * 0.032,
        vrz: (Math.random() - 0.5) * 0.02,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: 0.014 + Math.random() * 0.016,
        toneIdx,
      };
    });

    const render = () => {
      if (!isVisible) {
        animationId = 0;
        return;
      }

      ctx.clearRect(0, 0, width, height);

      for (const p of petals) {
        p.swayPhase += p.swaySpeed;
        const depthSpeed = FOV / (FOV + p.z);

        p.x += (p.vx + Math.sin(p.swayPhase) * 0.75) * depthSpeed;
        p.y += p.vy * (0.65 + depthSpeed * 0.7);
        p.rx += p.vrx;
        p.ry += p.vry;
        p.rz += p.vrz;

        if (p.y > height + 32) {
          p.y = -28;
          p.x = Math.random() * width;
        } else if (p.y < -32) {
          p.y = height + 28;
          p.x = Math.random() * width;
        }
        if (p.x > width + 32) p.x = -28;
        if (p.x < -32) p.x = width + 28;

        const perspScale = (FOV / (FOV + p.z)) * p.baseScale * 1.15;
        const cosX = Math.cos(p.rx);
        const cosY = Math.cos(p.ry);
        const facingFront = cosX * cosY >= 0;
        const scaleX = Math.max(0.24, Math.abs(cosY)) * perspScale;
        const scaleY = Math.max(0.28, Math.abs(cosX)) * perspScale;

        const sprite = facingFront ? frontSprites[p.toneIdx] : backSprites[p.toneIdx];

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rz);
        ctx.scale(scaleX, scaleY);
        ctx.globalAlpha = Math.min(0.92, 0.36 + (FOV / (FOV + p.z)) * 0.65);
        ctx.drawImage(sprite, -24, -24);
        ctx.restore();
      }

      animationId = window.requestAnimationFrame(render);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible && !animationId) {
          animationId = window.requestAnimationFrame(render);
        }
      },
      { threshold: 0 }
    );
    observer.observe(canvas);

    animationId = window.requestAnimationFrame(render);
    return () => {
      if (animationId) window.cancelAnimationFrame(animationId);
      observer.disconnect();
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
