import { ArrowUpRight, MapPin } from 'lucide-react';
import { TabId } from '../data/veloraData';
import { getTabPath } from '../utils/seo';
import { Reveal } from './Reveal';

interface SiteFooterProps {
  activeTab: TabId;
  onNavigate: (tab: TabId) => void;
  onOpenVipPass: () => void;
  onOpenConcierge: () => void;
}

const FOOTER_LINKS: { id: TabId; label: string }[] = [
  { id: 'experience', label: 'Experience' },
  { id: 'menu', label: 'Menu & Cellar' },
  { id: 'reserve', label: 'Reservations' },
  { id: 'terrace', label: 'Private Events' },
];

export function SiteFooter({
  activeTab,
  onNavigate,
  onOpenVipPass,
  onOpenConcierge,
}: SiteFooterProps) {
  const handleLinkClick = (e: React.MouseEvent, tab: TabId) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onNavigate(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      aria-label="VELORA Footer"
      className="w-full bg-[#101112] border-t border-[#C6A46A]/15 text-[#F2EDE4]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 pt-10 pb-8 flex flex-col gap-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* 1. Branding Block */}
          <Reveal delay={0} y={16} duration={0.8} className="md:col-span-4 flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-8 w-8 rounded-md bg-[#242629] border border-[#C6A46A]/45 flex items-center justify-center shrink-0"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4 text-[#C6A46A]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                >
                  <path
                    d="M5 6.5L12 18.5L19 6.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M8.5 6.5H15.5"
                    strokeLinecap="round"
                    strokeOpacity="0.45"
                  />
                </svg>
              </span>
              <div className="flex flex-col">
                <span className="font-serif text-lg tracking-[0.24em] uppercase text-[#C6A46A]">
                  VELORA
                </span>
                <span className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#A9A29A]">
                  Level 52 Penthouse
                </span>
              </div>
            </div>
            <p className="text-xs text-[#A9A29A] leading-relaxed max-w-xs">
              VELORA Café &amp; Bistro — morning coffee house and twilight
              wood-fired dining suspended above the Financial District skyline.
            </p>
          </Reveal>

          {/* 2. Navigation & Concierge Links */}
          <Reveal delay={0.1} y={16} duration={0.8} className="md:col-span-4 flex flex-col gap-3">
            <span className="text-[10px] font-semibold tracking-[0.18em] uppercase text-[#C6A46A]">
              Explore Level 52
            </span>
            <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-x-4 gap-y-2">
              {FOOTER_LINKS.map((link) => {
                const isActive = activeTab === link.id;
                return (
                  <a
                    key={link.id}
                    href={getTabPath(link.id)}
                    onClick={(e) => handleLinkClick(e, link.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`min-h-[32px] flex items-center text-left text-xs tracking-wide transition-colors duration-300 cursor-pointer ${
                      isActive
                        ? 'text-[#C6A46A] font-semibold'
                        : 'text-[#CAC6BD] hover:text-[#F2EDE4]'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
              <button
                type="button"
                onClick={onOpenVipPass}
                className="min-h-[32px] text-left text-xs tracking-wide text-[#CAC6BD] hover:text-[#C6A46A] transition-colors duration-300 inline-flex items-center gap-1 cursor-pointer"
              >
                <span>VIP Lift Pass</span>
                <ArrowUpRight className="w-3 h-3 text-[#C6A46A]" />
              </button>
              <button
                type="button"
                onClick={onOpenConcierge}
                className="min-h-[32px] text-left text-xs tracking-wide text-[#CAC6BD] hover:text-[#C6A46A] transition-colors duration-300 inline-flex items-center gap-1 cursor-pointer"
              >
                <span>Concierge Desk</span>
                <ArrowUpRight className="w-3 h-3 text-[#C6A46A]" />
              </button>
            </nav>
          </Reveal>

          {/* 3. Address & Operational Hours */}
          <Reveal delay={0.2} y={16} duration={0.8} className="md:col-span-4 flex flex-col gap-3">
            <span className="text-[10px] font-semibold tracking-[0.18em] uppercase text-[#C6A46A]">
              Address &amp; Arrival
            </span>
            <div className="flex items-start gap-2 text-xs text-[#F2EDE4] leading-relaxed">
              <MapPin className="w-3.5 h-3.5 text-[#C6A46A] shrink-0 mt-0.5" />
              <div>
                <p>Level 52, Sky Tower · Tower One</p>
                <p className="text-[#A9A29A]">
                  Financial District · Express Lift 04
                </p>
              </div>
            </div>
            <p className="text-xs text-[#A9A29A] tabular-nums">
              Café 08:00 – 16:00 · Dinner 17:30 – 01:00
            </p>
          </Reveal>
        </div>

        {/* 4. Bottom Fine-Print Row */}
        <Reveal delay={0.28} y={12} duration={0.8}>
          <div className="pt-5 border-t border-[#C6A46A]/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-[#A9A29A] text-center sm:text-left">
            <span>
              Reservations recommended 14 days in advance · Smart elegant dress
              code
            </span>
            <span className="tracking-[0.16em] uppercase text-[#C6A46A]/80">
              VELORA · MMXXIV
            </span>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
