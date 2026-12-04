import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveCursorModeFromFlags, stepCursorMotion } from './cursorMath';

test('stepCursorMotion moves smoothly toward target and snaps when close', () => {
  const step1 = stepCursorMotion({ x: 0, y: 0 }, { x: 100, y: 0 }, 0.2, 16.6667);
  assert.ok(step1.x > 19 && step1.x < 21);
  assert.equal(step1.y, 0);
  assert.equal(step1.settled, false);
  assert.ok(step1.scaleX > 1 && step1.scaleX <= 1.140001);
  assert.ok(step1.scaleY < 1 && step1.scaleY >= 0.9);

  const settled = stepCursorMotion({ x: 99.98, y: 50 }, { x: 100, y: 50 }, 0.2, 16.6667);
  assert.equal(settled.x, 100);
  assert.equal(settled.y, 50);
  assert.equal(settled.scaleX, 1);
  assert.equal(settled.scaleY, 1);
  assert.equal(settled.settled, true);
});

test('stepCursorMotion clamps extreme dt and caps elongation', () => {
  const step = stepCursorMotion({ x: 0, y: 0 }, { x: 1000, y: 1000 }, 0.18, 500);
  assert.ok(step.scaleX <= 1.140001);
  assert.ok(step.x > 0 && step.x < 1000);
});

test('resolveCursorModeFromFlags prioritizes media unless interactive is strictly nested inside media', () => {
  assert.equal(resolveCursorModeFromFlags({ isMedia: true, isInteractive: true }), 'media');
  assert.equal(
    resolveCursorModeFromFlags({
      isMedia: true,
      isInteractive: true,
      interactiveStrictlyInsideMedia: true,
    }),
    'interactive',
  );
  assert.equal(resolveCursorModeFromFlags({ isMedia: false, isInteractive: true }), 'interactive');
  assert.equal(resolveCursorModeFromFlags({ isMedia: false, isInteractive: false }), 'default');
});
