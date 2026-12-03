import { ReactNode, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Building2,
  Calendar,
  Compass,
  Menu,
  PhoneCall,
  UtensilsCrossed,
  Wallet,
  X,
} from 'lucide-react';
import { IMAGES, TabId } from '../data/veloraData';
import { getTabPath } from '../utils/seo';
import { SmartImage } from './SmartImage';
import { MagneticButton } from './MagneticButton';
import { ScrollToTopButton } from './ScrollToTopButton';
import { SiteFooter } from './SiteFooter';

interface AppShellProps {
  activeTab: TabId;
  onNavigate: (tab: TabId) => void;
  onOpenVipPass: () => void;
  onOpenConcierge: () => void;
  vipPassActive: boolean;
  children: ReactNode;
}

const NAV_ITEMS: { id: TabId; label: string; icon: typeof Compass }[] = [
  { id: 'experience', label: 'Experience', icon: Compass },
  { id: 'menu', label: 'Menu', icon: UtensilsCrossed },
  { id: 'reserve', label: 'Reserve', icon: Calendar },
  { id: 'terrace', label: 'Terrace', icon: Building2 },
];

const EASE_LUXURY: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function AppShell({
  activeTab,
  onNavigate,
  onOpenVipPass,
  onOpenConcierge,
  vipPassActive,
  children,
}: AppShellProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  const handleNavClick = (tab: TabId) => {
    onNavigate(tab);
    setDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLinkClick = (e: React.MouseEvent, tab: TabId) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    handleNavClick(tab);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#17191B] text-[#F2EDE4]">
      {/* Top Navigation Header */}
      <header className="fixed top-0 inset-x-0 z-40 pt-safe bg-[#17191B]/92 backdrop-blur-xl border-b border-[#C6A46A]/20 shadow-[0_4px_24px_-4px_rgba(0,0,0,0.5)]">
        <div className="max-w-6xl mx-auto h-16 px-4 sm:px-6 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <a
            href={getTabPath('experience')}
            onClick={(e) => handleLinkClick(e, 'experience')}
            aria-label="VELORA Café & Bistro Home"
            className="flex items-center gap-3 text-left whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A46A] rounded-lg"
          >
            <span
              aria-hidden="true"
              className="h-8 w-8 rounded-md bg-[#242629] border border-[#C6A46A]/45 flex items-center justify-center shrink-0 shadow-sm"
            >
              <svg
                viewBox="0 0 24 24"
                className="w-4 h-4 text-[#C6A46A]"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
              >
                <path d="M5 6.5L12 18.5L19 6.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M8.5 6.5H15.5" strokeLinecap="round" strokeOpacity="0.45" />
              </svg>
            </span>
            <span className="font-serif text-xl tracking-[0.22em] uppercase text-[#F2EDE4]">
              VELORA
            </span>
          </a>

          {/* Zone 2: Desktop Single-Line Nav Links */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-8 text-sm font-medium"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <a
                  key={item.id}
                  href={getTabPath(item.id)}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-300 cursor-pointer ${
                    isActive
                      ? 'text-[#C6A46A] border-[#C6A46A]'
                      : 'text-[#CAC6BD] border-transparent hover:text-[#F2EDE4]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action on Desktop + Compact Menu/Profile on Mobile */}
          <div className="flex items-center gap-2 shrink-0">
            <MagneticButton className="hidden md:block">
              <a
                href={getTabPath('reserve')}
                onClick={(e) => handleLinkClick(e, 'reserve')}
                className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-[#C6A46A] hover:bg-[#d8b87f] text-[#17191B] text-xs font-semibold tracking-widest uppercase whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                Reserve a Table
              </a>
            </MagneticButton>
            <button
              type="button"
              onClick={onOpenVipPass}
              aria-label="Open Level 52 VIP Pass"
              className="md:hidden min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full cursor-pointer"
            >
              <SmartImage
                src={IMAGES.avatar}
                alt="VELORA Level 52 guest VIP profile avatar"
                priority
                className={`w-8 h-8 rounded-full object-cover ${
                  vipPassActive ? 'ring-2 ring-[#C6A46A]' : ''
                }`}
              />
            </button>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
              className="min-w-[44px] min-h-[44px] flex items-center justify-center text-[#CAC6BD] hover:text-[#C6A46A] transition-colors cursor-pointer"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full pt-16 pb-24 md:pb-16 flex flex-col justify-between">
        <div>{children}</div>
        <SiteFooter
          key={activeTab}
          activeTab={activeTab}
          onNavigate={handleNavClick}
          onOpenVipPass={onOpenVipPass}
          onOpenConcierge={onOpenConcierge}
        />
      </main>

      {/* Desktop Floating Open Tonight Concierge Bar (hidden on Reserve tab to avoid redundant CTA) */}
      <AnimatePresence>
        {activeTab !== 'reserve' && (
          <motion.aside
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.3, ease: EASE_LUXURY }}
            className="hidden md:block fixed bottom-6 right-6 z-30"
          >
            <div className="bg-[#242629]/95 backdrop-blur-xl border border-[#C6A46A]/25 rounded-xl p-2 shadow-[0_16px_36px_-8px_rgba(0,0,0,0.8)] flex items-center gap-4">
              <div className="pl-2.5 flex flex-col">
                <span className="text-[10px] font-semibold tracking-widest uppercase text-[#F2EDE4]">
                  Open Tonight
                </span>
                <span className="text-[11px] text-[#A9A29A] tabular-nums">
                  17:00 – Late · Level 52
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={onOpenConcierge}
                  aria-label="Call Concierge"
                  className="w-10 h-10 flex items-center justify-center rounded-lg bg-[#17191B] text-[#C6A46A] border border-[#C6A46A]/20 hover:border-[#C6A46A]/50 transition-colors cursor-pointer"
                >
                  <PhoneCall className="w-4 h-4" />
                </button>
                <MagneticButton>
                  <a
                    href={getTabPath('reserve')}
                    onClick={(e) => handleLinkClick(e, 'reserve')}
                    className="inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-[#C6A46A] hover:bg-[#d8b87f] text-[#17191B] text-[11px] font-semibold tracking-widest uppercase whitespace-nowrap luxury-shimmer-btn cursor-pointer"
                  >
                    Reserve a Table
                  </a>
                </MagneticButton>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Floating Scroll-to-Top Control (appears past hero section) */}
      <ScrollToTopButton activeTab={activeTab} />

      {/* Mobile Bottom Tab Bar */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 pb-safe bg-[#101112]/96 backdrop-blur-xl border-t border-[#C6A46A]/20 shadow-[0_-8px_32px_rgba(0,0,0,0.6)]"
      >
        <div className="grid grid-cols-4 h-16 px-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <a
                key={item.id}
                href={getTabPath(item.id)}
                onClick={(e) => handleLinkClick(e, item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex flex-col items-center justify-center gap-1 min-h-[44px] transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#C6A46A]'
                    : 'text-[#A9A29A] hover:text-[#F2EDE4]'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-[10px] font-semibold tracking-wider uppercase whitespace-nowrap">
                  {item.label}
                </span>
              </a>
            );
          })}
        </div>
      </nav>

      {/* Slide-Over Penthouse Concierge Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.25 }}
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label="VELORA Concierge Menu"
          >
            <motion.div
              initial={prefersReducedMotion ? { x: 0 } : { x: '100%' }}
              animate={{ x: 0 }}
              exit={prefersReducedMotion ? { x: 0 } : { x: '100%' }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.34, ease: EASE_LUXURY }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm bg-[#17191B] border-l border-[#C6A46A]/25 h-full flex flex-col justify-between p-6 overflow-y-auto"
            >
              <div className="flex flex-col gap-6">
                <div className="flex items-center justify-between pb-4 border-b border-[#C6A46A]/15">
                  <div>
                    <span className="font-serif text-xl tracking-[0.2em] text-[#C6A46A]">
                      VELORA
                    </span>
                    <p className="text-[11px] text-[#A9A29A] mt-0.5">
                      Level 52, Sky Tower · Financial District
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    aria-label="Close drawer"
                    className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-[#A9A29A] hover:text-[#F2EDE4] cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="flex flex-col gap-2">
                  {NAV_ITEMS.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeTab === item.id;
                    return (
                      <a
                        key={item.id}
                        href={getTabPath(item.id)}
                        onClick={(e) => handleLinkClick(e, item.id)}
                        aria-current={isActive ? 'page' : undefined}
                        className={`w-full min-h-[48px] px-4 py-3 rounded-xl flex items-center gap-3 text-left transition-colors cursor-pointer ${
                          isActive
                            ? 'bg-[#242629] text-[#C6A46A] border border-[#C6A46A]/35'
                            : 'text-[#F2EDE4] hover:bg-[#242629]'
                        }`}
                      >
                        <Icon className="w-5 h-5 shrink-0" />
                        <span className="font-serif text-lg">{item.label}</span>
                      </a>
                    );
                  })}
                </div>

                <div className="p-4 rounded-xl bg-[#242629] border border-[#C6A46A]/15 flex flex-col gap-3">
                  <span className="text-[10px] font-semibold tracking-widest uppercase text-[#C6A46A]">
                    Today&apos;s Hours
                  </span>
                  <div className="flex justify-between text-xs">
                    <span className="text-[#CAC6BD]">Morning Café &amp; Brunch</span>
                    <span className="text-[#F2EDE4] tabular-nums">08:00 – 16:00</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-[#CAC6BD]">Twilight &amp; Dinner</span>
                    <span className="text-[#F2EDE4] tabular-nums">17:30 – 01:00</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3 pt-6 border-t border-[#C6A46A]/15">
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    onOpenVipPass();
                  }}
                  className="w-full min-h-[44px] px-4 py-3 rounded-xl bg-[#242629] border border-[#C6A46A]/25 text-xs font-semibold tracking-wider uppercase text-[#F2EDE4] flex items-center justify-center gap-2 hover:border-[#C6A46A] transition-colors cursor-pointer"
                >
                  <Wallet className="w-4 h-4 text-[#C6A46A]" />
                  <span>
                    {vipPassActive ? 'View Active VIP Pass' : 'Level 52 VIP Pass'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    onOpenConcierge();
                  }}
                  className="w-full min-h-[44px] px-4 py-3 rounded-xl bg-[#C6A46A] text-[#17191B] text-xs font-semibold tracking-wider uppercase flex items-center justify-center gap-2 cursor-pointer"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Contact Front Desk</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

