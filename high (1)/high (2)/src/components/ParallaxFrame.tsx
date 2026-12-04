import { ReactNode, useEffect, useRef, useState } from 'react';

interface ParallaxFrameProps {
  children: ReactNode;
  className?: string;
  speed?: number;
}

export function ParallaxFrame({
  children,
  className = '',
  speed = 0.08,
}: ParallaxFrameProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [offsetY, setOffsetY] = useState(0);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const desktopQuery = window.matchMedia('(min-width: 768px)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const updateState = () => {
      setEnabled(desktopQuery.matches && !motionQuery.matches);
      if (!desktopQuery.matches || motionQuery.matches) {
        setOffsetY(0);
      }
    };

    updateState();
    desktopQuery.addEventListener('change', updateState);
    motionQuery.addEventListener('change', updateState);
    return () => {
      desktopQuery.removeEventListener('change', updateState);
      motionQuery.removeEventListener('change', updateState);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let rafId = 0;

    const updateOffset = () => {
      rafId = 0;
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewportCenter = window.innerHeight / 2;
      const elCenter = rect.top + rect.height / 2;
      const delta = (viewportCenter - elCenter) * speed;
      const clamped = Math.max(-24, Math.min(24, delta));
      setOffsetY(clamped);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateOffset);
      }
    };

    updateOffset();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [enabled, speed]);

  return (
    <div ref={containerRef} className={`overflow-hidden ${className}`}>
      <div
        className="w-full h-full will-change-transform"
        style={
          enabled
            ? {
                transform: `translate3d(0, ${offsetY.toFixed(1)}px, 0) scale(1.06)`,
              }
            : undefined
        }
      >
        {children}
      </div>
    </div>
  );
}
