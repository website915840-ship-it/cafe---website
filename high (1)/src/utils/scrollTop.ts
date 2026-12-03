export interface ScrollTopVisibilityInput {
  scrollY: number;
  heroBottom: number | null;
  headerHeight?: number;
  minScrollY?: number;
}

const DEFAULT_HEADER_HEIGHT = 64;
const DEFAULT_MIN_SCROLL_Y = 180;
const FALLBACK_SCROLL_Y = 480;

/**
 * Determines whether the floating scroll-to-top control should be shown.
 * Appears only after the user has scrolled past the hero section (below the fixed header).
 */
export function shouldShowScrollTop({
  scrollY,
  heroBottom,
  headerHeight = DEFAULT_HEADER_HEIGHT,
  minScrollY = DEFAULT_MIN_SCROLL_Y,
}: ScrollTopVisibilityInput): boolean {
  if (scrollY <= minScrollY) {
    return false;
  }

  if (heroBottom === null || Number.isNaN(heroBottom)) {
    return scrollY > FALLBACK_SCROLL_Y;
  }

  return heroBottom <= headerHeight;
}
