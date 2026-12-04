/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, MotionConfig, useReducedMotion } from 'motion/react';
import { AppShell } from './components/AppShell';
import { ConciergeCallModal } from './components/ConciergeCallModal';
import { CustomCursor } from './components/CustomCursor';
import { SeoHead } from './components/SeoHead';
import { VipPassModal } from './components/VipPassModal';
import { TabId } from './data/veloraData';
import { ExperiencePage } from './pages/ExperiencePage';
import { MenuPage } from './pages/MenuPage';
import { ReservePage } from './pages/ReservePage';
import { TerracePage } from './pages/TerracePage';
import { getTabPath, parseTabFromPathname } from './utils/seo';

interface ReservePreset {
  seatingId?: 'terrace' | 'booth' | 'counter';
  addonIds?: string[];
}

const EASE_LUXURY: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>(() => {
    if (typeof window === 'undefined') return 'experience';
    return parseTabFromPathname(window.location.pathname);
  });
  const [vipPassOpen, setVipPassOpen] = useState(false);
  const [vipPassActive, setVipPassActive] = useState(false);
  const [conciergeOpen, setConciergeOpen] = useState(false);
  const [reservePreset, setReservePreset] = useState<ReservePreset | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const navigateToTab = useCallback((nextTab: TabId) => {
    setActiveTab(nextTab);
    if (typeof window !== 'undefined') {
      const targetPath = getTabPath(nextTab);
      if (window.location.pathname !== targetPath) {
        window.history.pushState({ tab: nextTab }, '', targetPath);
      }
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handlePopState = () => {
      setActiveTab(parseTabFromPathname(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleBookWithPreset = (preset: ReservePreset) => {
    setReservePreset(preset);
    navigateToTab('reserve');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <SeoHead activeTab={activeTab} />
      <CustomCursor />
      <AppShell
        activeTab={activeTab}
        onNavigate={navigateToTab}
        onOpenVipPass={() => setVipPassOpen(true)}
        onOpenConcierge={() => setConciergeOpen(true)}
        vipPassActive={vipPassActive}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.45, ease: EASE_LUXURY }}
          >
            {activeTab === 'experience' && (
              <ExperiencePage
                onNavigate={navigateToTab}
                onOpenVipPass={() => setVipPassOpen(true)}
                onOpenConcierge={() => setConciergeOpen(true)}
                vipPassActive={vipPassActive}
              />
            )}

            {activeTab === 'menu' && (
              <MenuPage
                onBookWithPreset={handleBookWithPreset}
                onNavigate={navigateToTab}
                onOpenConcierge={() => setConciergeOpen(true)}
              />
            )}

            {activeTab === 'reserve' && (
              <ReservePage
                preset={reservePreset}
                onClearPreset={() => setReservePreset(null)}
                onOpenVipPass={() => setVipPassOpen(true)}
              />
            )}

            {activeTab === 'terrace' && (
              <TerracePage
                onNavigate={navigateToTab}
                onOpenConcierge={() => setConciergeOpen(true)}
              />
            )}
          </motion.div>
        </AnimatePresence>

        <VipPassModal
          isOpen={vipPassOpen}
          onClose={() => setVipPassOpen(false)}
          isAdded={vipPassActive}
          onToggleAdd={() => setVipPassActive((prev) => !prev)}
        />

        <ConciergeCallModal
          isOpen={conciergeOpen}
          onClose={() => setConciergeOpen(false)}
        />
      </AppShell>
    </MotionConfig>
  );
}
