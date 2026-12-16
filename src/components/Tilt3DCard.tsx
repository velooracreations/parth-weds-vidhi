import React, { useRef, useState } from 'react';

interface Tilt3DCardProps {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
  glare?: boolean;
}

export const Tilt3DCard: React.FC<Tilt3DCardProps> = ({
  children,
  className = '',
  intensity = 8,
  glare = true,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * (intensity * 2);
    const rx = -(py - 0.5) * (intensity * 2);
    setTilt({
      rx,
      ry,
      gx: Math.round(px * 100),
      gy: Math.round(py * 100),
      active: true,
    });
  };

  const handlePointerLeave = () => {
    setTilt((prev) => ({ ...prev, rx: 0, ry: 0, active: false }));
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        perspective: '1200px',
      }}
      className={className}
    >
      <div
        style={{
          transformStyle: 'preserve-3d',
          transform: `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) translateZ(${
            tilt.active ? '12px' : '0px'
          })`,
          transition: tilt.active
            ? 'transform 140ms cubic-bezier(0.2, 0.8, 0.2, 1)'
            : 'transform 550ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className="relative w-full h-full will-change-transform"
      >
        {children}

        {glare && (
          <div
            aria-hidden="true"
            style={{
              opacity: tilt.active ? 0.28 : 0,
              background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255, 249, 239, 0.85) 0%, rgba(229, 210, 164, 0.35) 28%, transparent 65%)`,
              transition: 'opacity 320ms ease',
            }}
            className="pointer-events-none absolute inset-0 rounded-[inherit] mix-blend-overlay z-20"
          />
        )}
      </div>
    </div>
  );
};
