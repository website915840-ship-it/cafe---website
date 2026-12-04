import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import { TabId } from '../data/veloraData';
import { shouldShowScrollTop } from '../utils/scrollTop';
import { MagneticButton } from './MagneticButton';

interface ScrollToTopButtonProps {
  activeTab: TabId;
}

const EASE_LUXURY: [number, number, number, number] = [0.22, 1, 0.36, 1];
const HEADER_HEIGHT_PX = 64;

export function ScrollToTopButton({ activeTab }: ScrollToTopButtonProps) {
  const [visible, setVisible] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const evaluateVisibility = useCallback(() => {
    if (typeof window === 'undefined') return;
    const heroEl = document.querySelector('main section, main header');
    const heroBottom = heroEl ? heroEl.getBoundingClientRect().bottom : null;

    setVisible(
      shouldShowScrollTop({
        scrollY: window.scrollY,
        heroBottom,
        headerHeight: HEADER_HEIGHT_PX,
      }),
    );
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    let rafId = 0;
    const scheduleEval = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        evaluateVisibility();
      });
    };

    evaluateVisibility();
    // Re-evaluate shortly after AnimatePresence route swap settles
    const routeTimer = window.setTimeout(evaluateVisibility, 520);

    window.addEventListener('scroll', scheduleEval, { passive: true });
    window.addEventListener('resize', scheduleEval, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.clearTimeout(routeTimer);
      window.removeEventListener('scroll', scheduleEval);
      window.removeEventListener('resize', scheduleEval);
    };
  }, [activeTab, evaluateVisibility]);

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  // On desktop, stack neatly above the Open Tonight bar when it is shown;
  // on Reserve page (where Open Tonight is hidden), anchor directly at bottom-6.
  const positionClass =
    activeTab === 'reserve'
      ? 'right-4 bottom-[calc(4.75rem+env(safe-area-inset-bottom,0px))] md:right-6 md:bottom-6'
      : 'right-4 bottom-[calc(4.75rem+env(safe-area-inset-bottom,0px))] md:right-6 md:bottom-24';

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="scroll-to-top"
          initial={
            prefersReducedMotion
              ? { opacity: 0 }
              : { opacity: 0, y: 18, scale: 0.9 }
          }
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={
            prefersReducedMotion
              ? { opacity: 0 }
              : { opacity: 0, y: 14, scale: 0.92 }
          }
          transition={{
            duration: prefersReducedMotion ? 0.15 : 0.42,
            ease: EASE_LUXURY,
          }}
          className={`fixed ${positionClass} z-30`}
        >
          <MagneticButton strength={0.2}>
            <button
              type="button"
              onClick={handleScrollToTop}
              aria-label="Scroll to top"
              title="Back to top"
              className="group relative w-11 h-11 rounded-full bg-[#17191B]/92 backdrop-blur-xl border border-[#C6A46A]/40 hover:border-[#C6A46A] text-[#C6A46A] hover:text-[#F2EDE4] shadow-[0_12px_32px_-6px_rgba(0,0,0,0.8)] flex items-center justify-center transition-colors duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A46A]"
            >
              <span
                aria-hidden="true"
                className="absolute inset-[3px] rounded-full border border-[#C6A46A]/15 group-hover:border-[#C6A46A]/35 transition-colors duration-300 pointer-events-none"
              />
              <ArrowUp className="w-4 h-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5" />
            </button>
          </MagneticButton>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
