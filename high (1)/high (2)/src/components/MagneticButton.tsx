import { MouseEvent, ReactNode, useEffect, useRef, useState } from 'react';

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

export function MagneticButton({
  children,
  className = '',
  strength = 6,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const update = () => {
      setEnabled(pointerQuery.matches && !motionQuery.matches);
    };

    update();
    pointerQuery.addEventListener('change', update);
    motionQuery.addEventListener('change', update);
    return () => {
      pointerQuery.removeEventListener('change', update);
      motionQuery.removeEventListener('change', update);
    };
  }, []);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!enabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
    const relY = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
    setOffset({
      x: Math.max(-1, Math.min(1, relX)) * strength,
      y: Math.max(-1, Math.min(1, relY)) * strength,
    });
  };

  const handleMouseLeave = () => {
    if (!enabled) return;
    setOffset({ x: 0, y: 0 });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        enabled
          ? {
              transform: `translate3d(${offset.x.toFixed(2)}px, ${offset.y.toFixed(2)}px, 0)`,
              transition:
                offset.x === 0 && offset.y === 0
                  ? 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)'
                  : 'transform 0.12s ease-out',
            }
          : undefined
      }
      className={className}
    >
      {children}
    </div>
  );
}
