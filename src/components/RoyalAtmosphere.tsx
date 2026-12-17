import React, { useEffect, useRef } from 'react';

interface RoyalAtmosphereProps {
  variant?: 'gold-petals' | 'embers';
  className?: string;
}

const PETAL_TONES = [
  { lit: '#DC4C64', mid: '#A81D37', back: '#690E20', rim: '#F8B4C0' }, // Deep royal crimson velvet
  { lit: '#E6677D', mid: '#BD2E49', back: '#7B152A', rim: '#FAD0D7' }, // Lush garden rose
  { lit: '#F090A1', mid: '#C94B63', back: '#8C2338', rim: '#FDE4E8' }, // Soft blush rose
  { lit: '#C82D49', mid: '#8E142B', back: '#560817', rim: '#EE95A5' }, // Dark burgundy rose
  { lit: '#E8A55A', mid: '#C77728', back: '#8C4D11', rim: '#FCE0B2' }, // Subtle marigold accent
];

function draw3DRosePetal(
  ctx: CanvasRenderingContext2D,
  size: number,
  tone: (typeof PETAL_TONES)[number],
  facingFront: boolean,
  lightFactor: number
) {
  const w = size;
  const h = size * 1.32;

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

  // Delicate curled rim specular highlight on front face
  if (facingFront && lightFactor > 0.35) {
    ctx.strokeStyle = tone.rim;
    ctx.globalAlpha *= 0.42;
    ctx.lineWidth = Math.max(0.6, size * 0.06);
    ctx.stroke();

    // Subtle botanical center vein
    ctx.beginPath();
    ctx.moveTo(0, h * 0.44);
    ctx.quadraticCurveTo(w * 0.04, 0, 0, -h * 0.3);
    ctx.strokeStyle = tone.rim;
    ctx.globalAlpha *= 0.55;
    ctx.lineWidth = Math.max(0.45, size * 0.04);
    ctx.stroke();
  }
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
    const FOV = 360;

    const petals = Array.from({ length: count }, (_, i) => {
      const tone = PETAL_TONES[i % PETAL_TONES.length];
      // z from 30 (close foreground) to 340 (distant background)
      const z = 35 + Math.random() * 300;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        z,
        baseSize: 9 + Math.random() * 7,
        vy: variant === 'embers' ? -(0.4 + Math.random() * 0.6) : 0.65 + Math.random() * 0.85,
        vx: (Math.random() - 0.5) * 0.45,
        vz: (Math.random() - 0.5) * 0.3,
        rx: Math.random() * Math.PI * 2,
        ry: Math.random() * Math.PI * 2,
        rz: Math.random() * Math.PI * 2,
        vrx: (Math.random() - 0.5) * 0.032,
        vry: (Math.random() - 0.5) * 0.038,
        vrz: (Math.random() - 0.5) * 0.022,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: 0.014 + Math.random() * 0.018,
        tone,
      };
    });

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Sort far-to-near for true 3D depth layering
      petals.sort((a, b) => b.z - a.z);

      for (const p of petals) {
        p.swayPhase += p.swaySpeed;
        const depthSpeed = FOV / (FOV + p.z);

        p.x += (p.vx + Math.sin(p.swayPhase) * 0.85) * depthSpeed;
        p.y += p.vy * (0.65 + depthSpeed * 0.75);
        p.z += p.vz;

        p.rx += p.vrx;
        p.ry += p.vry;
        p.rz += p.vrz;

        if (p.z < 30) p.z = 30;
        if (p.z > 340) p.z = 340;

        if (p.y > height + 36) {
          p.y = -30;
          p.x = Math.random() * width;
          p.z = 35 + Math.random() * 300;
        } else if (p.y < -36) {
          p.y = height + 30;
          p.x = Math.random() * width;
        }
        if (p.x > width + 36) p.x = -30;
        if (p.x < -36) p.x = width + 30;

        const perspScale = FOV / (FOV + p.z);
        const cosX = Math.cos(p.rx);
        const cosY = Math.cos(p.ry);
        const facingFront = cosX * cosY >= 0;
        const scaleX = Math.max(0.22, Math.abs(cosY));
        const scaleY = Math.max(0.26, Math.abs(cosX));
        const lightFactor = Math.abs(cosX * cosY);
        const depthAlpha = Math.min(0.95, 0.38 + perspScale * 0.68);

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rz);
        ctx.scale(scaleX * perspScale * 1.15, scaleY * perspScale * 1.15);
        ctx.globalAlpha = depthAlpha;

        // Soft ambient shadow for foreground 3D petals
        if (p.z < 130) {
          ctx.shadowColor = 'rgba(20, 5, 10, 0.38)';
          ctx.shadowBlur = 7;
          ctx.shadowOffsetX = 2;
          ctx.shadowOffsetY = 4;
        }

        draw3DRosePetal(ctx, p.baseSize, p.tone, facingFront, lightFactor);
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
