import { MouseEvent, ReactNode, useEffect, useRef, useState } from 'react';

interface TiltFrameProps {
  children: ReactNode;
  className?: string;
  maxDeg?: number;
}

export function TiltFrame({
  children,
  className = '',
  maxDeg = 2.5,
}: TiltFrameProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const sync = () => {
      setEnabled(pointerQuery.matches && !motionQuery.matches);
    };

    sync();
    pointerQuery.addEventListener('change', sync);
    motionQuery.addEventListener('change', sync);
    return () => {
      pointerQuery.removeEventListener('change', sync);
      motionQuery.removeEventListener('change', sync);
    };
  }, []);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!enabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: -py * maxDeg * 2,
      ry: px * maxDeg * 2,
    });
  };

  const handleMouseLeave = () => {
    if (!enabled) return;
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        enabled
          ? {
              transform: `perspective(1100px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
              transition:
                tilt.rx === 0 && tilt.ry === 0
                  ? 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)'
                  : 'transform 0.14s ease-out',
            }
          : undefined
      }
      className={className}
    >
      {children}
    </div>
  );
}
