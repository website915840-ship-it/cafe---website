export type CursorMode = 'default' | 'interactive' | 'media';

export interface CursorPoint {
  x: number;
  y: number;
}

export interface CursorMotionOutput {
  x: number;
  y: number;
  angleDeg: number;
  scaleX: number;
  scaleY: number;
  settled: boolean;
}

const MAX_DT_MS = 50;
const BASE_FRAME_MS = 16.6667;
const MAX_STRETCH = 0.14;

/**
 * Frame-rate independent exponential smoothing toward target coordinates,
 * plus subtle velocity-aligned elongation for an organic luxury cursor feel.
 */
export function stepCursorMotion(
  current: CursorPoint,
  target: CursorPoint,
  baseFactor: number,
  dtMs: number,
): CursorMotionOutput {
  const clampedDt = Math.max(0.5, Math.min(dtMs, MAX_DT_MS));
  const clampedFactor = Math.max(0.01, Math.min(0.99, baseFactor));
  const alpha = 1 - Math.pow(1 - clampedFactor, clampedDt / BASE_FRAME_MS);

  const dx = target.x - current.x;
  const dy = target.y - current.y;
  const dist = Math.hypot(dx, dy);

  if (dist < 0.05) {
    return {
      x: target.x,
      y: target.y,
      angleDeg: 0,
      scaleX: 1,
      scaleY: 1,
      settled: true,
    };
  }

  const nextX = current.x + dx * alpha;
  const nextY = current.y + dy * alpha;

  // Restrained velocity-based stretch (max +14% along travel axis)
  const stretch = Math.min(MAX_STRETCH, dist * 0.0022);
  const angleDeg = (Math.atan2(dy, dx) * 180) / Math.PI;

  return {
    x: nextX,
    y: nextY,
    angleDeg,
    scaleX: 1 + stretch,
    scaleY: 1 - stretch * 0.45,
    settled: false,
  };
}

export function resolveCursorModeFromFlags(flags: {
  isMedia: boolean;
  isInteractive: boolean;
  interactiveStrictlyInsideMedia?: boolean;
}): CursorMode {
  if (flags.interactiveStrictlyInsideMedia && flags.isInteractive) {
    return 'interactive';
  }
  if (flags.isMedia) return 'media';
  if (flags.isInteractive) return 'interactive';
  return 'default';
}
