import React, { useRef } from 'react';

interface Interactive3DCardProps {
  children: React.ReactNode;
  className?: string;
}

export const Interactive3DCard: React.FC<Interactive3DCardProps> = ({ children, className = '' }) => {
  const surfaceRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || !surfaceRef.current) return;

    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    const rotateY = (x - 0.5) * 10;
    const rotateX = (0.5 - y) * 10;
    const surface = surfaceRef.current;

    surface.style.setProperty('--tilt-x', `${rotateX}deg`);
    surface.style.setProperty('--tilt-y', `${rotateY}deg`);
    surface.style.setProperty('--glow-x', `${x * 100}%`);
    surface.style.setProperty('--glow-y', `${y * 100}%`);
  };

  const resetTilt = () => {
    if (!surfaceRef.current) return;
    surfaceRef.current.style.setProperty('--tilt-x', '0deg');
    surfaceRef.current.style.setProperty('--tilt-y', '0deg');
    surfaceRef.current.style.setProperty('--glow-x', '50%');
    surfaceRef.current.style.setProperty('--glow-y', '50%');
  };

  return (
    <div
      className="interactive-3d-card"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
    >
      <div ref={surfaceRef} className={`interactive-3d-card__surface ${className}`}>
        <div className="interactive-3d-card__content">{children}</div>
      </div>
    </div>
  );
};
