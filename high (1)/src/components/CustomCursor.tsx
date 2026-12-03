import { useEffect, useRef, useState } from 'react';
import {
  CursorMode,
  resolveCursorModeFromFlags,
  stepCursorMotion,
} from '../utils/cursorMath';

export function CustomCursor() {
  const outerPosRef = useRef<HTMLDivElement | null>(null);
  const outerStretchRef = useRef<HTMLDivElement | null>(null);
  const dotPosRef = useRef<HTMLDivElement | null>(null);

  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hoverMode, setHoverMode] = useState<CursorMode>('default');
  const [pressed, setPressed] = useState(false);

  const visibleRef = useRef(false);
  const hoverModeRef = useRef<CursorMode>('default');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const sync = () => {
      const nextEnabled = pointerQuery.matches && !motionQuery.matches;
      setEnabled(nextEnabled);
      if (!nextEnabled) {
        visibleRef.current = false;
        setVisible(false);
      }
    };

    sync();
    pointerQuery.addEventListener('change', sync);
    motionQuery.addEventListener('change', sync);
    return () => {
      pointerQuery.removeEventListener('change', sync);
      motionQuery.removeEventListener('change', sync);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let dotX = -100;
    let dotY = -100;
    let hasFirstPoint = false;
    let rafId = 0;
    let lastTime = performance.now();

    const applyTransforms = (
      nextRingX: number,
      nextRingY: number,
      angleDeg: number,
      scaleX: number,
      scaleY: number,
      nextDotX: number,
      nextDotY: number,
    ) => {
      if (outerPosRef.current) {
        outerPosRef.current.style.transform = `translate3d(${nextRingX.toFixed(2)}px, ${nextRingY.toFixed(2)}px, 0) translate(-50%, -50%)`;
      }
      if (outerStretchRef.current) {
        outerStretchRef.current.style.transform =
          scaleX === 1 && scaleY === 1
            ? 'rotate(0deg) scale(1, 1)'
            : `rotate(${angleDeg.toFixed(2)}deg) scale(${scaleX.toFixed(3)}, ${scaleY.toFixed(3)})`;
      }
      if (dotPosRef.current) {
        dotPosRef.current.style.transform = `translate3d(${nextDotX.toFixed(2)}px, ${nextDotY.toFixed(2)}px, 0) translate(-50%, -50%)`;
      }
    };

    const tick = (now: number) => {
      const dt = now - lastTime;
      lastTime = now;

      const ringStep = stepCursorMotion(
        { x: ringX, y: ringY },
        { x: targetX, y: targetY },
        0.18,
        dt,
      );
      const dotStep = stepCursorMotion(
        { x: dotX, y: dotY },
        { x: targetX, y: targetY },
        0.65,
        dt,
      );

      ringX = ringStep.x;
      ringY = ringStep.y;
      dotX = dotStep.x;
      dotY = dotStep.y;

      // Apply velocity stretch only in default/interactive states so VIEW text stays crisp
      const allowStretch = hoverModeRef.current !== 'media';
      applyTransforms(
        ringX,
        ringY,
        ringStep.angleDeg,
        allowStretch ? ringStep.scaleX : 1,
        allowStretch ? ringStep.scaleY : 1,
        dotX,
        dotY,
      );

      if (ringStep.settled && dotStep.settled) {
        rafId = 0;
        return;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    const ensureLoop = () => {
      if (!rafId) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    let scrollRafId = 0;

    const updateHoverMode = (target: Element | null) => {
      let nextMode: CursorMode = 'default';
      if (target) {
        const mediaEl = target.closest('[data-cursor="media"]');
        const interactiveEl = target.closest(
          'button, a, [role="button"], input, select, textarea, label',
        );
        nextMode = resolveCursorModeFromFlags({
          isMedia: Boolean(mediaEl),
          isInteractive: Boolean(interactiveEl),
          interactiveStrictlyInsideMedia: Boolean(
            mediaEl && interactiveEl && mediaEl !== interactiveEl && mediaEl.contains(interactiveEl),
          ),
        });
      }

      if (nextMode !== hoverModeRef.current) {
        hoverModeRef.current = nextMode;
        setHoverMode(nextMode);
      }
    };

    const handleMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;

      if (!hasFirstPoint) {
        hasFirstPoint = true;
        ringX = targetX;
        ringY = targetY;
        dotX = targetX;
        dotY = targetY;
        applyTransforms(ringX, ringY, 0, 1, 1, dotX, dotY);
      }

      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }

      updateHoverMode(e.target as Element | null);
      ensureLoop();
    };

    const handleScroll = () => {
      if (!visibleRef.current || !hasFirstPoint || scrollRafId) return;
      scrollRafId = window.requestAnimationFrame(() => {
        scrollRafId = 0;
        const el = document.elementFromPoint(targetX, targetY);
        updateHoverMode(el);
      });
    };

    const handleDown = () => {
      setPressed(true);
      ensureLoop();
    };

    const handleUp = () => {
      setPressed(false);
    };

    const handleLeave = () => {
      visibleRef.current = false;
      setVisible(false);
      setPressed(false);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      if (scrollRafId) {
        window.cancelAnimationFrame(scrollRafId);
        scrollRafId = 0;
      }
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousedown', handleDown, { passive: true });
    window.addEventListener('mouseup', handleUp, { passive: true });
    window.addEventListener('blur', handleLeave);
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (scrollRafId) window.cancelAnimationFrame(scrollRafId);
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
      window.removeEventListener('blur', handleLeave);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  const ringShapeClass =
    hoverMode === 'media'
      ? 'w-[62px] h-[62px] border-[#C6A46A]/85 bg-[#101112]/65 backdrop-blur-[3px] shadow-[0_8px_24px_rgba(0,0,0,0.45)]'
      : hoverMode === 'interactive'
      ? 'w-[40px] h-[40px] border-[#C6A46A]/90 bg-[#C6A46A]/10 shadow-[0_0_18px_rgba(198,164,106,0.22)]'
      : 'w-[24px] h-[24px] border-[#C6A46A]/55 bg-transparent';

  const pressScaleClass = pressed ? 'scale-[0.84]' : 'scale-100';

  return (
    <div
      data-testid="custom-cursor"
      data-visible={visible ? 'true' : 'false'}
      data-mode={hoverMode}
      data-pressed={pressed ? 'true' : 'false'}
      aria-hidden="true"
      className={`fixed inset-0 z-[100] pointer-events-none transition-opacity duration-300 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Trailing Champagne-Gold Halo */}
      <div
        ref={outerPosRef}
        className="fixed top-0 left-0 pointer-events-none will-change-transform"
        style={{ transform: 'translate3d(-100px, -100px, 0) translate(-50%, -50%)' }}
      >
        <div ref={outerStretchRef} className="will-change-transform">
          <div
            className={`relative rounded-full border flex items-center justify-center transition-[width,height,background-color,border-color,box-shadow,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${ringShapeClass} ${pressScaleClass}`}
          >
            {/* Subtle rotating architectural tick ring when hovering interactive controls */}
            <span
              className={`absolute inset-[3px] rounded-full border border-dashed border-[#C6A46A]/45 transition-all duration-300 ${
                hoverMode === 'interactive'
                  ? 'opacity-100 scale-100 animate-[spin_10s_linear_infinite]'
                  : 'opacity-0 scale-75'
              }`}
            />
          </div>
        </div>
      </div>

      {/* Inner Precision Diamond Jewel */}
      <div
        ref={dotPosRef}
        className="fixed top-0 left-0 pointer-events-none will-change-transform"
        style={{ transform: 'translate3d(-100px, -100px, 0) translate(-50%, -50%)' }}
      >
        <div
          className={`rotate-45 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            hoverMode === 'media'
              ? 'w-1.5 h-1.5 bg-[#C6A46A] opacity-0 scale-0'
              : hoverMode === 'interactive'
              ? pressed
                ? 'w-2 h-2 bg-[#F2CA50] opacity-100 scale-90 shadow-[0_0_10px_rgba(242,202,80,0.7)]'
                : 'w-1 h-1 bg-[#F2CA50] opacity-95 scale-100 shadow-[0_0_8px_rgba(242,202,80,0.55)]'
              : pressed
              ? 'w-2 h-2 bg-[#F2CA50] opacity-100 scale-110 shadow-[0_0_10px_rgba(242,202,80,0.6)]'
              : 'w-[5px] h-[5px] bg-[#C6A46A] opacity-95 scale-100 shadow-[0_0_8px_rgba(198,164,106,0.45)]'
          }`}
        />
      </div>
    </div>
  );
}
