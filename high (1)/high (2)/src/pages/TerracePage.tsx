import { FormEvent, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  Building,
  Check,
  ClipboardCheck,
  PhoneCall,
  Sun,
  Wine,
} from 'lucide-react';
import {
  EVENT_PACKAGES,
  EVENT_TYPES,
  PRIVATE_SPACES,
  TabId,
} from '../data/veloraData';
import { SmartImage } from '../components/SmartImage';
import { Reveal, SplitTextReveal } from '../components/Reveal';
import { TiltFrame } from '../components/TiltFrame';
import { MagneticButton } from '../components/MagneticButton';

interface TerracePageProps {
  onNavigate: (tab: TabId) => void;
  onOpenConcierge: () => void;
}

const EASE_LUXURY: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function TerracePage({ onNavigate, onOpenConcierge }: TerracePageProps) {
  const [selectedSpaceId, setSelectedSpaceId] = useState<string>('obsidian-room');
  const [selectedOccasion, setSelectedOccasion] = useState<string>('Business Dinner');
  const [selectedPackages, setSelectedPackages] = useState<string[]>(['tasting-7']);

  const [eventDate, setEventDate] = useState('');
  const [guestCount, setGuestCount] = useState('');
  const [hostName, setHostName] = useState('');
  const [hostContact, setHostContact] = useState('');
  const [bespokeNotes, setBespokeNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const prefersReducedMotion = useReducedMotion();

  const selectedSpace =
    PRIVATE_SPACES.find((s) => s.id === selectedSpaceId) ?? PRIVATE_SPACES[0];

  const togglePackage = (id: string) => {
    setSelectedPackages((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const perGuestEstimate = EVENT_PACKAGES.reduce((sum, pkg) => {
    return selectedPackages.includes(pkg.id) ? sum + pkg.price : sum;
  }, 0);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setEventDate('');
    setGuestCount('');
    setHostName('');
    setHostContact('');
    setBespokeNotes('');
  };

  return (
    <div className="w-full bg-[#17191B] text-[#F2EDE4]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 pt-7 pb-10 flex flex-col gap-10">
        {/* 1. Editorial Hero Header */}
        <section className="flex flex-col gap-3 max-w-2xl">
          <Reveal immediate y={10} duration={0.65}>
            <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#C6A46A]">
              Private Parties &amp; Events · Level 52
            </span>
          </Reveal>

          <SplitTextReveal
            as="h1"
            immediate
            baseDelay={0.08}
            className="font-serif text-[38px] sm:text-5xl leading-tight font-normal text-[#F2EDE4]"
            segments={[
              { text: 'Private Dining &' },
              {
                text: 'Exclusive Events',
                italic: true,
                className: 'font-normal text-[#C6A46A]',
              },
            ]}
          />

          <Reveal immediate delay={0.18} y={12} duration={0.75}>
            <p className="text-sm sm:text-base leading-relaxed text-[#CAC6BD]">
              Book private rooms, open-air terrace spaces, or the entire rooftop
              for parties, business dinners, and weddings with breathtaking city
              views.
            </p>
          </Reveal>
        </section>

        {/* 2. 01 / Private Spaces & Capacity */}
        <section className="flex flex-col gap-5">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold tracking-widest text-[#C6A46A]">
                01
              </span>
              <SplitTextReveal
                as="h2"
                className="font-serif text-2xl tracking-wide text-[#F2EDE4]"
                segments={[{ text: 'Private Spaces & Capacity' }]}
              />
            </div>
            <span className="text-xs text-[#A9A29A] hidden sm:inline">
              Select a space to include in your inquiry
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {PRIVATE_SPACES.map((space, idx) => {
              const isSelected = selectedSpaceId === space.id;
              return (
                <Reveal key={space.id} delay={0.06 * idx} duration={0.75} className="flex">
                  <TiltFrame maxDeg={2} className="w-full flex">
                    <motion.button
                      type="button"
                      whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
                      onClick={() => setSelectedSpaceId(space.id)}
                      aria-pressed={isSelected}
                      className={`group w-full text-left rounded-xl overflow-hidden bg-[#242629] flex flex-col transition-all duration-300 cursor-pointer shadow-xl ${
                        isSelected
                          ? 'border border-[#C6A46A] shadow-[0_12px_32px_-8px_rgba(198,164,106,0.25)]'
                          : 'border border-[#C6A46A]/20 hover:border-[#C6A46A]/45'
                      }`}
                    >
                      <div
                        data-cursor="media"
                        className="relative w-full h-56 overflow-hidden"
                      >
                        <SmartImage
                          src={space.image}
                          alt={space.alt ?? space.title}
                          priority={idx === 0}
                          className="w-full h-full object-cover luxury-img-hover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#242629] via-transparent to-transparent pointer-events-none" />
                        <div className="absolute top-3.5 left-3.5 bg-[#0e0f11]/90 backdrop-blur-md px-3 py-1 rounded-md border border-[#C6A46A]/35">
                          <span className="text-[10px] font-semibold tracking-[0.14em] uppercase text-[#C6A46A]">
                            {space.capacity}
                          </span>
                        </div>
                        <AnimatePresence>
                          {isSelected && (
                            <motion.div
                              initial={prefersReducedMotion ? { opacity: 1 } : { scale: 0.7, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              exit={{ scale: 0.7, opacity: 0 }}
                              transition={{ duration: 0.25, ease: EASE_LUXURY }}
                              className="absolute top-3.5 right-3.5 w-7 h-7 rounded-full bg-[#C6A46A] text-[#17191B] flex items-center justify-center shadow-md"
                            >
                              <Check className="w-4 h-4 stroke-[2.5]" />
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                      <div className="p-5 flex flex-col gap-2 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="font-serif text-xl text-[#F2EDE4]">
                            {space.title}
                          </h3>
                          {space.id === 'obsidian-room' && (
                            <Wine className="w-5 h-5 text-[#C6A46A] shrink-0" />
                          )}
                          {space.id === 'terrace-pavilion' && (
                            <Sun className="w-5 h-5 text-[#C6A46A] shrink-0" />
                          )}
                          {space.id === 'penthouse-buyout' && (
                            <Building className="w-5 h-5 text-[#C6A46A] shrink-0" />
                          )}
                        </div>
                        <p className="text-sm leading-relaxed text-[#A9A29A]">
                          {space.description}
                        </p>
                      </div>
                    </motion.button>
                  </TiltFrame>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* Split Configuration + Inquiry Form on Desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 flex flex-col gap-8">
            {/* 3. 02 / Type of Event */}
            <Reveal delay={0.05} duration={0.8}>
              <section className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-semibold tracking-widest text-[#C6A46A]">
                    02
                  </span>
                  <SplitTextReveal
                    as="h2"
                    className="font-serif text-2xl tracking-wide text-[#F2EDE4]"
                    segments={[{ text: 'Type of Event' }]}
                  />
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {EVENT_TYPES.map((occasion) => {
                    const isActive = selectedOccasion === occasion;
                    return (
                      <motion.button
                        key={occasion}
                        type="button"
                        whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                        onClick={() => setSelectedOccasion(occasion)}
                        aria-pressed={isActive}
                        className={`min-h-[42px] px-4 py-2 rounded-lg text-xs font-medium tracking-wide transition-all duration-300 cursor-pointer ${
                          isActive
                            ? 'bg-[#C6A46A] text-[#17191B] shadow-[0_4px_16px_rgba(198,164,106,0.28)]'
                            : 'bg-[#242629] text-[#A9A29A] border border-[#C6A46A]/20 hover:text-[#F2EDE4] hover:border-[#C6A46A]/45'
                        }`}
                      >
                        {occasion}
                      </motion.button>
                    );
                  })}
                </div>
              </section>
            </Reveal>

            {/* 4. 03 / Food & Drinks Packages */}
            <Reveal delay={0.1} duration={0.8}>
              <section className="flex flex-col gap-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-semibold tracking-widest text-[#C6A46A]">
                      03
                    </span>
                    <SplitTextReveal
                      as="h2"
                      className="font-serif text-2xl tracking-wide text-[#F2EDE4]"
                      segments={[{ text: 'Food & Drinks Packages' }]}
                    />
                  </div>
                  <span className="text-xs text-[#A9A29A] whitespace-nowrap">
                    Select packages
                  </span>
                </div>

                <div className="flex flex-col gap-3">
                  {EVENT_PACKAGES.map((pkg) => {
                    const isSelected = selectedPackages.includes(pkg.id);
                    return (
                      <motion.button
                        key={pkg.id}
                        type="button"
                        whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
                        onClick={() => togglePackage(pkg.id)}
                        aria-pressed={isSelected}
                        className={`w-full text-left p-4 rounded-xl flex items-center justify-between gap-4 transition-all duration-300 cursor-pointer ${
                          isSelected
                            ? 'bg-[#242629] border border-[#C6A46A] shadow-[0_8px_24px_-4px_rgba(198,164,106,0.16)]'
                            : 'bg-[#242629] border border-[#C6A46A]/15 hover:border-[#C6A46A]/35'
                        }`}
                      >
                        <div className="flex flex-col gap-1 min-w-0">
                          <span className="font-serif text-lg text-[#F2EDE4] truncate">
                            {pkg.title}
                          </span>
                          <span className="text-xs sm:text-sm text-[#A9A29A]">
                            {pkg.description}
                          </span>
                        </div>
                        <div className="flex flex-col items-end shrink-0">
                          <span
                            className={`text-sm font-semibold tracking-wider tabular-nums whitespace-nowrap transition-colors duration-300 ${
                              isSelected ? 'text-[#C6A46A]' : 'text-[#F2EDE4]'
                            }`}
                          >
                            {pkg.priceLabel}
                          </span>
                          <span className="text-xs text-[#A9A29A] whitespace-nowrap">
                            /guest
                          </span>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>

                <AnimatePresence initial={false}>
                  {perGuestEstimate > 0 && (
                    <motion.div
                      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
                      transition={{ duration: 0.3, ease: EASE_LUXURY }}
                      className="p-3.5 rounded-xl bg-[#1D1F22] border border-[#C6A46A]/20 flex items-center justify-between text-xs"
                    >
                      <span className="text-[#CAC6BD]">
                        Selected Culinary &amp; Cellar Estimate
                      </span>
                      <span className="text-[#C6A46A] font-semibold tabular-nums whitespace-nowrap">
                        ₹{perGuestEstimate.toLocaleString('en-IN')} / guest
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </section>
            </Reveal>
          </div>

          {/* 5. 04 / Book or Inquire */}
          <Reveal delay={0.12} duration={0.8} className="lg:col-span-6">
            <section className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold tracking-widest text-[#C6A46A]">
                  04
                </span>
                <SplitTextReveal
                  as="h2"
                  className="font-serif text-2xl tracking-wide text-[#F2EDE4]"
                  segments={[{ text: 'Book or Inquire' }]}
                />
              </div>

              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="inquiry-preview"
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
                    transition={{ duration: prefersReducedMotion ? 0 : 0.3, ease: EASE_LUXURY }}
                    className="bg-[#242629] border border-[#C6A46A]/30 rounded-2xl p-6 sm:p-8 shadow-xl flex flex-col items-center text-center gap-4"
                  >
                    <div className="w-12 h-12 rounded-full bg-[#C6A46A]/20 flex items-center justify-center text-[#C6A46A]">
                      <ClipboardCheck className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#C6A46A]">
                      Event Inquiry · Frontend Preview
                    </span>
                    <h3 className="font-serif text-2xl text-[#F2EDE4]">
                      Event Brief Prepared
                    </h3>
                    <p className="text-sm text-[#CAC6BD] leading-relaxed max-w-md">
                      Prepared for <strong className="text-[#F2EDE4]">{hostName}</strong> for{' '}
                      <strong className="text-[#C6A46A]">{selectedSpace.title}</strong> ({selectedOccasion}).
                      Submitting proposals requires connecting a live events CRM or email backend.
                    </p>
                    <div className="w-full p-4 rounded-xl bg-[#1D1F22] border border-[#C6A46A]/15 text-xs text-left flex flex-col gap-1.5">
                      <div className="flex justify-between gap-2">
                        <span className="text-[#A9A29A]">Preferred Date</span>
                        <span className="text-[#F2EDE4] text-right">{eventDate}</span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="text-[#A9A29A]">Estimated Guests</span>
                        <span className="text-[#F2EDE4] tabular-nums text-right">
                          {guestCount} guests
                        </span>
                      </div>
                      {perGuestEstimate > 0 && (
                        <div className="flex justify-between gap-2">
                          <span className="text-[#A9A29A]">Selected Packages</span>
                          <span className="text-[#C6A46A] tabular-nums text-right whitespace-nowrap">
                            ₹{perGuestEstimate.toLocaleString('en-IN')} / guest
                          </span>
                        </div>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="mt-2 min-h-[44px] px-6 py-2.5 rounded-lg bg-[#1D1F22] border border-[#C6A46A]/30 text-[#C6A46A] text-xs font-semibold tracking-widest uppercase hover:bg-[#2a2d31] transition-colors cursor-pointer"
                    >
                      Prepare Another Inquiry
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="inquiry-form"
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
                    transition={{ duration: prefersReducedMotion ? 0 : 0.3, ease: EASE_LUXURY }}
                    onSubmit={handleSubmit}
                    className="bg-[#242629] border border-[#C6A46A]/25 rounded-2xl p-5 sm:p-6 shadow-xl flex flex-col gap-4"
                  >
                    <div className="p-3 rounded-lg bg-[#1D1F22] border border-[#C6A46A]/15 flex items-center justify-between gap-2 text-xs">
                      <span className="text-[#A9A29A] shrink-0">Inquiring for</span>
                      <span className="text-[#C6A46A] font-medium text-right">
                        {selectedSpace.title} · {selectedOccasion}
                      </span>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="event-date"
                        className="text-[11px] font-semibold tracking-wider uppercase text-[#CAC6BD]"
                      >
                        Preferred Date &amp; Time
                      </label>
                      <input
                        id="event-date"
                        type="text"
                        required
                        value={eventDate}
                        onChange={(e) => setEventDate(e.target.value)}
                        placeholder="e.g., October 24, 7:30 PM"
                        className="w-full rounded-lg bg-[#1a1c1e] border border-[#C6A46A]/35 px-4 py-3 text-sm text-[#f2ede4] placeholder:text-[#d0c5af]/75 focus:outline-none focus:border-[#C6A46A] transition-colors duration-300"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="guest-count"
                        className="text-[11px] font-semibold tracking-wider uppercase text-[#CAC6BD]"
                      >
                        Estimated Number of Guests
                      </label>
                      <input
                        id="guest-count"
                        type="number"
                        min={8}
                        max={120}
                        required
                        value={guestCount}
                        onChange={(e) => setGuestCount(e.target.value)}
                        placeholder="12 – 120 guests"
                        className="w-full rounded-lg bg-[#1a1c1e] border border-[#C6A46A]/35 px-4 py-3 text-sm text-[#f2ede4] placeholder:text-[#d0c5af]/75 focus:outline-none focus:border-[#C6A46A] transition-colors duration-300"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="host-name"
                        className="text-[11px] font-semibold tracking-wider uppercase text-[#CAC6BD]"
                      >
                        Full Name &amp; Company
                      </label>
                      <input
                        id="host-name"
                        type="text"
                        required
                        value={hostName}
                        onChange={(e) => setHostName(e.target.value)}
                        placeholder="Elena Vance · Vance Capital"
                        className="w-full rounded-lg bg-[#1a1c1e] border border-[#C6A46A]/35 px-4 py-3 text-sm text-[#f2ede4] placeholder:text-[#d0c5af]/75 focus:outline-none focus:border-[#C6A46A] transition-colors duration-300"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="host-contact"
                        className="text-[11px] font-semibold tracking-wider uppercase text-[#CAC6BD]"
                      >
                        Email &amp; Phone Number
                      </label>
                      <input
                        id="host-contact"
                        type="text"
                        required
                        value={hostContact}
                        onChange={(e) => setHostContact(e.target.value)}
                        placeholder="elena@vancecapital.com · +91 98200 12345"
                        className="w-full rounded-lg bg-[#1a1c1e] border border-[#C6A46A]/35 px-4 py-3 text-sm text-[#f2ede4] placeholder:text-[#d0c5af]/75 focus:outline-none focus:border-[#C6A46A] transition-colors duration-300"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="bespoke-notes"
                        className="text-[11px] font-semibold tracking-wider uppercase text-[#CAC6BD]"
                      >
                        Special Requests
                      </label>
                      <textarea
                        id="bespoke-notes"
                        rows={3}
                        value={bespokeNotes}
                        onChange={(e) => setBespokeNotes(e.target.value)}
                        placeholder="Sound system, flower setup, live music, or dietary needs..."
                        className="w-full rounded-lg bg-[#1a1c1e] border border-[#C6A46A]/35 px-4 py-3 text-sm text-[#f2ede4] placeholder:text-[#d0c5af]/75 focus:outline-none focus:border-[#C6A46A] transition-colors duration-300 resize-none"
                      />
                    </div>

                    <MagneticButton>
                      <button
                        type="submit"
                        className="w-full min-h-[48px] mt-1 py-3.5 px-6 rounded-lg bg-[#C6A46A] hover:bg-[#d8b87f] text-[#17191B] text-xs font-semibold tracking-[0.18em] uppercase flex items-center justify-center gap-2 shadow-[0_8px_24px_-4px_rgba(198,164,106,0.35)] luxury-shimmer-btn cursor-pointer"
                      >
                        <span>Review Event Inquiry</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </MagneticButton>

                    <p className="text-xs text-center leading-relaxed text-[#A9A29A]">
                      Interactive event brief preview · Connect concierge CRM to
                      dispatch bespoke proposals.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </section>
          </Reveal>
        </div>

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

