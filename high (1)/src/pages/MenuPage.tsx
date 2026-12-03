import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  ChevronDown,
  Coffee,
  Leaf,
  PhoneCall,
  Snowflake,
  Verified,
  Wine,
} from 'lucide-react';
import { IMAGES, MENU_TABS, MenuCategory, TabId } from '../data/veloraData';
import { SmartImage } from '../components/SmartImage';
import { Reveal, SplitTextReveal } from '../components/Reveal';
import { ParallaxFrame } from '../components/ParallaxFrame';
import { MagneticButton } from '../components/MagneticButton';

interface MenuPageProps {
  onBookWithPreset: (preset: {
    seatingId?: 'terrace' | 'booth' | 'counter';
    addonIds?: string[];
  }) => void;
  onNavigate: (tab: TabId) => void;
  onOpenConcierge: () => void;
}

const EASE_LUXURY: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function MenuPage({
  onBookWithPreset,
  onNavigate,
  onOpenConcierge,
}: MenuPageProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('all');
  const [notesExpanded, setNotesExpanded] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const showHero =
    activeCategory === 'all' ||
    activeCategory === 'degustation' ||
    activeCategory === 'caviar';
  const showBakery =
    activeCategory === 'all' || activeCategory === 'patisserie';
  const showTwilight =
    activeCategory === 'all' || activeCategory === 'twilight';
  const showTastingJourney =
    activeCategory === 'all' || activeCategory === 'degustation';
  const showCaviarJourney =
    activeCategory === 'all' ||
    activeCategory === 'degustation' ||
    activeCategory === 'caviar';

  return (
    <div className="w-full bg-[#17191B] text-[#F2EDE4]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 pt-7 pb-10 flex flex-col gap-8">
        {/* Editorial Header & Filter Rail */}
        <section className="flex flex-col gap-3">
          <Reveal immediate y={10} duration={0.65}>
            <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#C6A46A]">
              Seasonal Menu · Edition 6
            </span>
          </Reveal>

          <SplitTextReveal
            as="h1"
            immediate
            baseDelay={0.08}
            className="font-serif text-3xl sm:text-5xl leading-tight font-normal text-[#F2EDE4]"
            segments={[
              { text: 'Seasonal Dining' },
              { text: '&', italic: true, className: 'font-light text-[#C6A46A]' },
              { text: 'Rare Drinks' },
            ]}
          />

          <Reveal immediate delay={0.18} y={12} duration={0.75}>
            <p className="text-sm sm:text-base text-[#A9A29A] max-w-xl leading-relaxed">
              Freshly prepared dishes and handcrafted rare drinks served daily on
              the 52nd floor with panoramic city skyline views.
            </p>
          </Reveal>

          {/* Interactive Filter Horizontal Rail */}
          <Reveal immediate delay={0.25} y={10} duration={0.7}>
            <div
              role="tablist"
              aria-label="Menu categories"
              className="flex items-center gap-2 overflow-x-auto no-scrollbar pt-3 pb-1 -mx-5 px-5 sm:mx-0 sm:px-0"
            >
              {MENU_TABS.map((tab) => {
                const isSelected = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveCategory(tab.id)}
                    className={`min-h-[40px] px-4 py-2 rounded-lg text-[11px] font-semibold tracking-[0.12em] uppercase whitespace-nowrap shrink-0 transition-all duration-300 cursor-pointer ${
                      isSelected
                        ? 'bg-[#C6A46A] text-[#17191B] shadow-[0_4px_16px_rgba(198,164,106,0.28)]'
                        : 'bg-[#242629] text-[#A9A29A] border border-[#C6A46A]/20 hover:text-[#C6A46A] hover:border-[#C6A46A]/45'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </Reveal>
        </section>

        {/* Animated Category Content (~450ms transition) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.45, ease: EASE_LUXURY }}
            className="flex flex-col gap-8"
          >
            {/* Featured Dish of the Season */}
            {showHero && (
              <motion.section
                aria-label="Featured seasonal special"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.5, ease: EASE_LUXURY }}
              >
                <div className="group rounded-2xl overflow-hidden bg-[#242629] border border-[#C6A46A]/25 shadow-2xl grid grid-cols-1 lg:grid-cols-12 lg:items-stretch">
                  <div
                    data-cursor="media"
                    className="relative lg:col-span-6 aspect-[4/3] lg:aspect-auto lg:min-h-[380px] bg-black/40 overflow-hidden"
                  >
                    <ParallaxFrame speed={0.05} className="w-full h-full">
                      <SmartImage
                        src={IMAGES.menuHeroScallop}
                        alt="Sliced Hokkaido Scallop and Seared Wagyu Beef with Gold Leaf"
                        priority
                        className="w-full h-full object-cover hero-bg-zoom luxury-img-hover"
                      />
                    </ParallaxFrame>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#242629] via-transparent to-black/40 lg:bg-gradient-to-r lg:from-transparent lg:to-[#242629]/40 pointer-events-none" />
                    <div className="absolute top-3.5 left-3.5 bg-[#17191B]/85 backdrop-blur-md px-3 py-1 rounded-md border border-[#C6A46A]/25">
                      <span className="text-[10px] font-semibold tracking-widest uppercase text-[#C6A46A]">
                        Chef Signature
                      </span>
                    </div>
                    <div className="absolute bottom-3.5 right-3.5 bg-[#17191B]/92 backdrop-blur-md px-3.5 py-1.5 rounded-md border border-[#C6A46A]/30">
                      <span className="text-xl font-semibold tracking-wider text-[#C6A46A] tabular-nums whitespace-nowrap">
                        ₹8,200
                      </span>
                    </div>
                  </div>

                  <div className="lg:col-span-6 p-5 sm:p-7 flex flex-col justify-between gap-4">
                    <div className="flex flex-col gap-3">
                      <div>
                        <span className="text-[10px] font-semibold tracking-[0.18em] uppercase text-[#C6A46A]">
                          Seasonal Special
                        </span>
                        <h2 className="font-serif text-2xl sm:text-3xl mt-1 leading-snug text-[#F2EDE4]">
                          Sliced Hokkaido Scallop{' '}
                          <span className="italic font-light">&amp;</span> Seared
                          Wagyu Beef
                        </h2>
                      </div>

                      <p className="text-xs font-medium text-[#C6A46A]">
                        24K Edible Gold Leaf{' '}
                        <span aria-hidden="true" className="text-[#A9A29A] mx-1">
                          ·
                        </span>
                        <span className="text-[#A9A29A]">Fresh Herbs</span>
                        <span aria-hidden="true" className="text-[#A9A29A] mx-1">
                          ·
                        </span>
                        <span className="text-[#A9A29A]">Citrus Truffle Dressing</span>
                      </p>

                      <p className="text-sm leading-relaxed text-[#A9A29A]">
                        Thinly sliced cold-water scallops paired with lightly seared
                        A5 Japanese beef, finished with sea salt and a citrus
                        truffle glaze.
                      </p>

                      {/* Wine Pairing Callout */}
                      <div className="p-3.5 rounded-xl bg-[#1D1F22] border border-[#C6A46A]/20 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <Wine className="w-5 h-5 text-[#C6A46A] shrink-0" />
                          <div className="flex flex-col min-w-0">
                            <span className="text-[9px] font-semibold tracking-widest uppercase text-[#C6A46A]">
                              Recommended Wine Pairing
                            </span>
                            <span className="text-sm font-medium text-[#F2EDE4] truncate">
                              Krug Grande Cuvée Champagne
                            </span>
                          </div>
                        </div>
                        <span className="text-xs font-medium text-[#A9A29A] whitespace-nowrap tabular-nums shrink-0">
                          + ₹5,600 glass
                        </span>
                      </div>
                    </div>

                    {/* Collapsible Wine & Dietary Notes */}
                    <div className="flex flex-col gap-2">
                      <button
                        type="button"
                        onClick={() => setNotesExpanded((prev) => !prev)}
                        aria-expanded={notesExpanded}
                        className="min-h-[44px] flex items-center justify-between py-2 text-left cursor-pointer"
                      >
                        <span className="text-[11px] font-semibold tracking-widest uppercase text-[#C6A46A]">
                          View Wine &amp; Dietary Notes
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#C6A46A] transition-transform duration-300 ${
                            notesExpanded ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {notesExpanded && (
                          <motion.div
                            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
                            transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: EASE_LUXURY }}
                            className="p-4 rounded-xl bg-[#1D1F22] border border-white/10 flex flex-col gap-2.5 text-xs leading-relaxed text-[#A9A29A]"
                          >
                            <div className="flex items-start gap-2">
                              <Verified className="w-4 h-4 text-[#C6A46A] shrink-0 mt-0.5" />
                              <p>
                                <strong className="text-[#F2EDE4]">Wine Note:</strong>{' '}
                                The crisp, toasted notes of Krug Champagne balance the
                                rich seared beef and bring out the natural sweetness
                                of the scallops.
                              </p>
                            </div>
                            <div className="flex items-start gap-2">
                              <Leaf className="w-4 h-4 text-[#A9A29A] shrink-0 mt-0.5" />
                              <p>
                                <strong className="text-[#F2EDE4]">Dietary:</strong>{' '}
                                Contains shellfish, beef fat, and onions/garlic.
                                Gluten-free. Halal-certified Japanese beef.
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </div>
              </motion.section>
            )}

            {/* Cafe & Evening Bar Grid */}
            {(showBakery || showTwilight) && (
              <div
                className={`grid grid-cols-1 gap-6 ${
                  showBakery && showTwilight ? 'lg:grid-cols-2' : ''
                }`}
              >
                {/* Café & Bakery */}
                {showBakery && (
                  <motion.section
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.48,
                      delay: prefersReducedMotion ? 0 : 0.06,
                      ease: EASE_LUXURY,
                    }}
                    className="flex flex-col gap-4"
                  >
                    <div className="flex items-end justify-between border-b border-[#C6A46A]/15 pb-2.5">
                      <div>
                        <span className="text-[10px] font-semibold tracking-[0.18em] uppercase text-[#C6A46A]">
                          Morning Coffee &amp; Pastries
                        </span>
                        <h2 className="font-serif text-2xl sm:text-[26px] text-[#F2EDE4]">
                          Café <span className="italic font-light">&amp;</span> Bakery
                        </h2>
                      </div>
                      <span className="text-xs text-[#A9A29A] tabular-nums whitespace-nowrap">
                        08:00 – 16:30
                      </span>
                    </div>

                    <div className="group rounded-2xl overflow-hidden bg-[#242629] border border-[#C6A46A]/20 shadow-xl flex flex-col flex-1">
                      <div
                        data-cursor="media"
                        className="relative w-full aspect-[16/10] bg-black/40 overflow-hidden"
                      >
                        <SmartImage
                          src={IMAGES.menuBakery}
                          alt="Dark Chocolate and Hazelnut Sphere dessert with Ethiopian pour-over coffee"
                          className="w-full h-full object-cover luxury-img-hover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#242629] via-transparent to-black/30 pointer-events-none" />
                        <div className="absolute top-3.5 right-3.5 bg-[#17191B]/85 backdrop-blur-md px-3 py-1 rounded-md border border-[#C6A46A]/25">
                          <span className="text-[10px] font-semibold tracking-wider uppercase text-[#C6A46A]">
                            Bakery
                          </span>
                        </div>
                      </div>

                      <div className="p-5 flex flex-col gap-4 flex-1 justify-between">
                        <div className="flex flex-col gap-3.5">
                          <div>
                            <div className="flex items-baseline justify-between gap-3">
                              <h3 className="font-serif text-lg text-[#F2EDE4]">
                                Dark Chocolate &amp; Hazelnut Sphere
                              </h3>
                              <span className="text-sm font-semibold text-[#C6A46A] tabular-nums whitespace-nowrap shrink-0">
                                ₹2,300
                              </span>
                            </div>
                            <p className="text-sm leading-relaxed text-[#A9A29A] mt-1">
                              Rich dark chocolate shell filled with smooth hazelnut
                              mousse, spun caramel, and a salted caramel center.
                            </p>
                          </div>

                          <div className="w-full h-px bg-[#C6A46A]/15" />

                          <div>
                            <div className="flex items-baseline justify-between gap-3">
                              <h3 className="font-serif text-lg text-[#F2EDE4]">
                                Single-Origin Ethiopian Pour-Over Coffee
                              </h3>
                              <span className="text-sm font-semibold text-[#C6A46A] tabular-nums whitespace-nowrap shrink-0">
                                ₹1,800
                              </span>
                            </div>
                            <p className="text-sm leading-relaxed text-[#A9A29A] mt-1">
                              Hand-brewed single-origin coffee with light floral
                              notes of jasmine, sweet peach, and citrus.
                            </p>
                          </div>
                        </div>

                        <div className="p-3.5 rounded-xl bg-[#1D1F22] border border-white/10 flex flex-col gap-1.5">
                          <div className="flex items-center gap-1.5">
                            <Coffee className="w-4 h-4 text-[#C6A46A]" />
                            <span className="text-[10px] font-semibold tracking-wider uppercase text-[#C6A46A]">
                              Kitchen Notes
                            </span>
                          </div>
                          <p className="text-xs leading-relaxed text-[#A9A29A]">
                            All pastries are slow-baked over 48 hours with cultured
                            butter, served alongside single-origin cold-drip coffee
                            brewed for 14 hours.
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.section>
                )}

                {/* Evening Bar & Drinks */}
                {showTwilight && (
                  <motion.section
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.48,
                      delay: prefersReducedMotion ? 0 : 0.14,
                      ease: EASE_LUXURY,
                    }}
                    className="flex flex-col gap-4"
                  >
                    <div className="flex items-end justify-between border-b border-[#C6A46A]/15 pb-2.5">
                      <div>
                        <span className="text-[10px] font-semibold tracking-[0.18em] uppercase text-[#C6A46A]">
                          Rooftop Cocktail Bar
                        </span>
                        <h2 className="font-serif text-2xl sm:text-[26px] text-[#F2EDE4]">
                          Evening Bar <span className="italic font-light">&amp;</span>{' '}
                          Drinks
                        </h2>
                      </div>
                      <span className="text-xs text-[#A9A29A] tabular-nums whitespace-nowrap">
                        17:00 – 02:00
                      </span>
                    </div>

                    <div className="group rounded-2xl overflow-hidden bg-[#242629] border border-[#C6A46A]/20 shadow-xl flex flex-col flex-1">
                      <div
                        data-cursor="media"
                        className="relative w-full aspect-[16/10] bg-black/40 overflow-hidden"
                      >
                        <SmartImage
                          src={IMAGES.menuEveningBar}
                          alt="Smoked Rosemary and Honey Old Fashioned against evening city skyline"
                          className="w-full h-full object-cover luxury-img-hover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#242629] via-transparent to-black/30 pointer-events-none" />
                        <div className="absolute bottom-3.5 left-3.5 bg-[#17191B]/85 backdrop-blur-md px-3 py-1 rounded-md border border-[#C6A46A]/25">
                          <span className="text-[10px] font-semibold tracking-widest uppercase text-[#C6A46A]">
                            Smoked Tableside
                          </span>
                        </div>
                      </div>

                      <div className="p-5 flex flex-col gap-4 flex-1 justify-between">
                        <div className="flex flex-col gap-3.5">
                          <div>
                            <div className="flex items-baseline justify-between gap-3">
                              <h3 className="font-serif text-lg text-[#F2EDE4]">
                                Smoked Rosemary &amp; Honey Old Fashioned
                              </h3>
                              <span className="text-sm font-semibold text-[#C6A46A] tabular-nums whitespace-nowrap shrink-0">
                                ₹3,000
                              </span>
                            </div>
                            <p className="text-sm leading-relaxed text-[#A9A29A] mt-1">
                              Japanese oak-aged whiskey, wild honeycomb, cedar smoke,
                              bitters, and a hand-carved ice sphere.
                            </p>
                          </div>

                          <div className="w-full h-px bg-[#C6A46A]/15" />

                          <div>
                            <div className="flex items-baseline justify-between gap-3">
                              <h3 className="font-serif text-lg text-[#F2EDE4]">
                                Sparkling Peach Bellini
                              </h3>
                              <span className="text-sm font-semibold text-[#C6A46A] tabular-nums whitespace-nowrap shrink-0">
                                ₹2,600
                              </span>
                            </div>
                            <p className="text-sm leading-relaxed text-[#A9A29A] mt-1">
                              Fresh white peach puree, citrus essence, vintage
                              Champagne, and edible gold flakes.
                            </p>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div className="p-3 rounded-xl bg-[#1D1F22] border border-white/10 flex flex-col">
                            <span className="text-[9px] font-semibold tracking-wider uppercase text-[#C6A46A]">
                              Rare Whiskey
                            </span>
                            <span className="text-xs mt-1 font-medium text-[#F2EDE4]">
                              Yamazaki 18-Year
                            </span>
                            <span className="text-xs mt-1 font-semibold text-[#C6A46A] tabular-nums whitespace-nowrap">
                              ₹11,500 / pour
                            </span>
                          </div>
                          <div className="p-3 rounded-xl bg-[#1D1F22] border border-white/10 flex flex-col">
                            <span className="text-[9px] font-semibold tracking-wider uppercase text-[#C6A46A]">
                              Vintage Champagne
                            </span>
                            <span className="text-xs mt-1 font-medium text-[#F2EDE4]">
                              Dom Pérignon 2004
                            </span>
                            <span className="text-xs mt-1 font-semibold text-[#C6A46A] tabular-nums whitespace-nowrap">
                              ₹15,200 / glass
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.section>
                )}
              </div>
            )}

            {/* Degustation Tasting Menus & Caviar Journeys */}
            {(showTastingJourney || showCaviarJourney) && (
              <Reveal delay={0.08} duration={0.75}>
                <section className="flex flex-col gap-4">
                  <div className="flex flex-col border-b border-[#C6A46A]/15 pb-3">
                    <span className="text-[10px] font-semibold tracking-[0.18em] uppercase text-[#C6A46A]">
                      Multi-Course Menus
                    </span>
                    <SplitTextReveal
                      as="h2"
                      className="font-serif text-2xl sm:text-3xl text-[#F2EDE4]"
                      segments={[{ text: 'Tasting Menus' }]}
                    />
                    <p className="text-sm text-[#A9A29A] mt-0.5">
                      Set multi-course meals served in our panoramic glass-front
                      dining room.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {showTastingJourney && (
                      <motion.div
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: prefersReducedMotion ? 0 : 0.45, delay: 0.08, ease: EASE_LUXURY }}
                        className="rounded-2xl p-5 sm:p-6 bg-[#242629] border border-[#C6A46A]/25 shadow-xl flex flex-col justify-between gap-4"
                      >
                        <div className="flex flex-col gap-3">
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <span className="text-[10px] font-semibold tracking-widest uppercase text-[#C6A46A]">
                                7-Course Menu
                              </span>
                              <h3 className="font-serif text-xl sm:text-2xl mt-1 text-[#F2EDE4]">
                                7-Course Skyline Tasting Menu
                              </h3>
                            </div>
                            <div className="text-right shrink-0">
                              <span className="font-serif text-xl font-semibold text-[#C6A46A] tabular-nums whitespace-nowrap">
                                ₹20,000
                              </span>
                              <span className="block text-[10px] font-medium uppercase text-[#A9A29A] whitespace-nowrap">
                                Per Guest
                              </span>
                            </div>
                          </div>

                          <p className="text-xs text-[#A9A29A] leading-relaxed">
                            Welcome Bite · Hokkaido Scallop · A5 Wagyu Beef ·
                            Chocolate Sphere
                          </p>

                          <div className="p-3.5 rounded-xl bg-[#1D1F22] border border-[#C6A46A]/20 flex items-center justify-between gap-3">
                            <div className="flex items-center gap-2">
                              <Wine className="w-4 h-4 text-[#C6A46A]" />
                              <span className="text-xs text-[#A9A29A]">
                                Premium Wine Pairing
                              </span>
                            </div>
                            <span className="text-xs font-semibold text-[#F2EDE4] tabular-nums whitespace-nowrap">
                              +₹13,200
                            </span>
                          </div>
                        </div>

                        <MagneticButton>
                          <button
                            type="button"
                            onClick={() =>
                              onBookWithPreset({
                                seatingId: 'booth',
                                addonIds: ['tasting'],
                              })
                            }
                            className="w-full min-h-[48px] py-3.5 rounded-lg bg-[#C6A46A] hover:bg-[#d8b87f] text-[#17191B] text-xs font-semibold tracking-[0.16em] uppercase flex items-center justify-center gap-2 luxury-shimmer-btn cursor-pointer"
                          >
                            <span>Book Tasting Menu</span>
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </MagneticButton>
                      </motion.div>
                    )}

                    {showCaviarJourney && (
                      <motion.div
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: prefersReducedMotion ? 0 : 0.45, delay: 0.16, ease: EASE_LUXURY }}
                        className="rounded-2xl p-5 sm:p-6 bg-[#242629] border border-[#C6A46A]/20 shadow-xl flex flex-col justify-between gap-4"
                      >
                        <div className="flex flex-col gap-3">
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <span className="text-[10px] font-semibold tracking-widest uppercase text-[#C6A46A]">
                                Private Table
                              </span>
                              <h3 className="font-serif text-xl sm:text-2xl mt-1 text-[#F2EDE4]">
                                Terrace Caviar{' '}
                                <span className="italic font-light">&amp;</span>{' '}
                                Champagne
                              </h3>
                            </div>
                            <div className="text-right shrink-0">
                              <span className="font-serif text-xl font-semibold text-[#C6A46A] tabular-nums whitespace-nowrap">
                                ₹25,500
                              </span>
                              <span className="block text-[10px] font-medium uppercase text-[#A9A29A] whitespace-nowrap">
                                Two Guests
                              </span>
                            </div>
                          </div>

                          <p className="text-sm leading-relaxed text-[#A9A29A]">
                            50g Oscietra Caviar served on ice with warm pancakes
                            prepared tableside and a half-bottle of Champagne.
                          </p>
                        </div>

                        <div className="flex items-center justify-between gap-3 pt-2">
                          <span className="text-xs flex items-center gap-1.5 font-medium text-[#A9A29A]">
                            <Snowflake className="w-4 h-4 text-[#C6A46A]" />
                            Served chilled at -2°C
                          </span>
                          <MagneticButton>
                            <button
                              type="button"
                              onClick={() =>
                                onBookWithPreset({
                                  seatingId: 'terrace',
                                  addonIds: ['champagne', 'caviar'],
                                })
                              }
                              className="min-h-[44px] px-5 py-2.5 rounded-lg bg-[#1D1F22] hover:bg-[#2a2d31] text-[#C6A46A] border border-[#C6A46A]/30 text-[11px] font-semibold tracking-widest uppercase transition-colors cursor-pointer whitespace-nowrap"
                            >
                              Book Terrace
                            </button>
                          </MagneticButton>
                        </div>
                      </motion.div>
                    )}
                  </div>
                </section>
              </Reveal>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Mobile Quick Reserve Banner */}
        <Reveal delay={0.1}>
          <div className="md:hidden p-3 rounded-xl bg-[#242629] border border-[#C6A46A]/25 flex items-center justify-between gap-3">
            <div className="flex flex-col pl-1">
              <span className="text-[10px] font-semibold tracking-widest uppercase text-[#F2EDE4]">
                Open Tonight
              </span>
              <span className="text-xs text-[#A9A29A] tabular-nums">
                17:00 – Late
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onOpenConcierge}
                aria-label="Call Concierge"
                className="w-11 h-11 flex items-center justify-center rounded-lg bg-[#17191B] text-[#C6A46A] border border-[#C6A46A]/20 cursor-pointer"
              >
                <PhoneCall className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('reserve')}
                className="min-h-[44px] px-4 py-2.5 rounded-lg bg-[#C6A46A] text-[#17191B] text-[11px] font-semibold tracking-widest uppercase whitespace-nowrap cursor-pointer"
              >
                Reserve a Table
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

