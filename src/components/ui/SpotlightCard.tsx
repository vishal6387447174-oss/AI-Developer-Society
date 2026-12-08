import React, { useRef, useState } from 'react';
import { useEcosystem } from '@/context/EcosystemContext';
import { cn } from '@/utils/cn';

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  as?: 'div' | 'article' | 'section';
}

export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className,
  as: Tag = 'div',
  ...rest
}) => {
  const { effectiveAnimationsEnabled } = useEcosystem();
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [spot, setSpot] = useState({ x: -200, y: -200, active: false });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!effectiveAnimationsEnabled || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setSpot({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  return (
    <Tag
      ref={cardRef as React.RefObject<HTMLDivElement>}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setSpot((s) => ({ ...s, active: false }))}
      className={cn('glass-card relative overflow-hidden', className)}
      {...rest}
    >
      {effectiveAnimationsEnabled && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px rounded-[inherit] transition-opacity duration-300"
          style={{
            opacity: spot.active ? 1 : 0,
            background: `radial-gradient(360px circle at ${spot.x}px ${spot.y}px, rgba(var(--color-accent-secondary), 0.14), transparent 60%)`,
          }}
        />
      )}
      <div className="relative z-10 flex h-full flex-col">{children}</div>
    </Tag>
  );
};
