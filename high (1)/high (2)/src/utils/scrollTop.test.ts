import test from 'node:test';
import assert from 'node:assert/strict';
import { shouldShowScrollTop } from './scrollTop';

test('hides scroll-to-top button at top of page and while inside hero section', () => {
  assert.equal(
    shouldShowScrollTop({ scrollY: 0, heroBottom: 684 }),
    false,
  );
  assert.equal(
    shouldShowScrollTop({ scrollY: 320, heroBottom: 364 }),
    false,
  );
  assert.equal(
    shouldShowScrollTop({ scrollY: 600, heroBottom: 84 }),
    false,
  );
});

test('shows scroll-to-top button once hero bottom clears fixed header', () => {
  assert.equal(
    shouldShowScrollTop({ scrollY: 620, heroBottom: 64 }),
    true,
  );
  assert.equal(
    shouldShowScrollTop({ scrollY: 950, heroBottom: -266 }),
    true,
  );
});

test('requires minimum scroll distance even on shorter page headers', () => {
  assert.equal(
    shouldShowScrollTop({ scrollY: 140, heroBottom: 40 }),
    false,
  );
  assert.equal(
    shouldShowScrollTop({ scrollY: 220, heroBottom: 40 }),
    true,
  );
});

test('falls back cleanly to scrollY threshold when hero element is absent', () => {
  assert.equal(
    shouldShowScrollTop({ scrollY: 300, heroBottom: null }),
    false,
  );
  assert.equal(
    shouldShowScrollTop({ scrollY: 520, heroBottom: null }),
    true,
  );
});
