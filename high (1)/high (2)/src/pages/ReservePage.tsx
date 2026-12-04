import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Calendar,
  Check,
  ClipboardCheck,
  Flame,
  Lock,
  Moon,
  Shield,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Sun,
  Sunrise,
  Utensils,
  Wine,
} from 'lucide-react';
import {
  OCCASION_TAGS,
  PARTY_SIZES,
  RESERVATION_ADDONS,
  RESERVATION_DATES,
  SEATING_OPTIONS,
  TIME_SLOT_GROUPS,
} from '../data/veloraData';
import { SmartImage } from '../components/SmartImage';
import { Reveal, SplitTextReveal } from '../components/Reveal';
import { MagneticButton } from '../components/MagneticButton';

interface ReservePageProps {
  preset?: {
    seatingId?: 'terrace' | 'booth' | 'counter';
    addonIds?: string[];
  } | null;
  onClearPreset?: () => void;
  onOpenVipPass: () => void;
}

const EASE_LUXURY: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ReservePage({
  preset,
  onClearPreset,
  onOpenVipPass,
}: ReservePageProps) {
  const [selectedSeating, setSelectedSeating] = useState<'terrace' | 'booth' | 'counter'>('terrace');
  const [selectedPartyId, setSelectedPartyId] = useState<string>('2');
  const [selectedDateId, setSelectedDateId] = useState<string>('2024-11-14');
  const [selectedTime, setSelectedTime] = useState<string>('19:30');
  const [selectedAddons, setSelectedAddons] = useState<string[]>(['champagne']);
  const [selectedOccasions, setSelectedOccasions] = useState<string[]>(['Anniversary']);
  const [notes, setNotes] = useState<string>('');
  const [guestName, setGuestName] = useState<string>('');
  const [guestEmail, setGuestEmail] = useState<string>('');
  const [previewSubmitted, setPreviewSubmitted] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [selectionPulse, setSelectionPulse] = useState<string>('Updated');

  const notesRef = useRef<HTMLTextAreaElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (preset) {
      if (preset.seatingId) setSelectedSeating(preset.seatingId);
      if (preset.addonIds) setSelectedAddons(preset.addonIds);
      setPreviewSubmitted(false);
      onClearPreset?.();
    }
  }, [preset, onClearPreset]);

  const activeSeating =
    SEATING_OPTIONS.find((s) => s.id === selectedSeating) ?? SEATING_OPTIONS[0];
  const activeParty =
    PARTY_SIZES.find((p) => p.id === selectedPartyId) ?? PARTY_SIZES[1];
  const activeDate =
    RESERVATION_DATES.find((d) => d.id === selectedDateId) ??
    RESERVATION_DATES[0];

  const baseDeposit = 8000;
  const addonsTotal = RESERVATION_ADDONS.reduce((sum, addon) => {
    if (!selectedAddons.includes(addon.id)) return sum;
    return sum + (addon.perGuest ? addon.price * activeParty.value : addon.price);
  }, 0);
  const totalDeposit = baseDeposit + addonsTotal;

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
    setSelectionPulse(`addon-${id}-${Date.now()}`);
  };

  const toggleOccasion = (tag: string) => {
    setSelectedOccasions((prev) =>
      prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag],
    );
    setSelectionPulse(`occasion-${tag}-${Date.now()}`);
  };

  const handleCustomRequest = () => {
    notesRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => {
      notesRef.current?.focus();
    }, 250);
  };

  const handleReviewBooking = () => {
    const trimmedName = guestName.trim();
    const trimmedEmail = guestEmail.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!trimmedName || !trimmedEmail) {
      setFormError('Please enter your name and email to prepare your reservation summary.');
      return;
    }
    if (!emailPattern.test(trimmedEmail)) {
      setFormError('Please enter a valid email address (e.g. name@domain.com).');
      return;
    }

    setFormError(null);
    setPreviewSubmitted(true);
  };

  const formatINR = (amount: number) => `₹${amount.toLocaleString('en-IN')}`;

  return (
    <div className="w-full bg-[#17191B] text-[#F2EDE4]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 pt-7 pb-10">
        {/* Top Editorial Header */}
        <header className="flex flex-col gap-2 mb-8">
          <Reveal immediate y={10} duration={0.65}>
            <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#C6A46A]">
              Personal Concierge · Table Reservation
            </span>
          </Reveal>

          <SplitTextReveal
            as="h1"
            immediate
            baseDelay={0.08}
            className="font-serif text-3xl sm:text-5xl font-normal leading-tight text-[#F2EDE4]"
            segments={[
              { text: 'Book Your Evening' },
              {
                text: 'Above the Clouds',
                italic: true,
                className: 'font-light text-[#C6A46A]',
              },
            ]}
          />

          <Reveal immediate delay={0.18} y={12} duration={0.75}>
            <p className="text-sm sm:text-base text-[#CAC6BD] mt-1 max-w-xl leading-relaxed">
              Curated terrace seating, private obsidian dining salons, and
              culinary omakase counters across Level 52 Penthouse.
            </p>
          </Reveal>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Configuration Column */}
          <div className="lg:col-span-8 flex flex-col gap-9">
            {/* 01 Seating & Ambiance */}
            <Reveal delay={0.04} duration={0.8}>
              <section className="flex flex-col gap-3">
                <div className="flex items-center justify-between pb-1">
                  <div className="flex items-center gap-2.5">
                    <span className="font-serif text-base text-[#C6A46A]">01</span>
                    <h2 className="font-sans text-xs font-semibold tracking-widest uppercase text-[#CAC6BD]">
                      Seating &amp; Ambiance
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={handleCustomRequest}
                    className="min-h-[36px] text-xs font-medium text-[#C6A46A] hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5" />
                    <span>Custom Request</span>
                  </button>
                </div>

                <div className="flex flex-col gap-3">
                  {SEATING_OPTIONS.map((option) => {
                    const isSelected = selectedSeating === option.id;
                    return (
                      <motion.button
                        key={option.id}
                        type="button"
                        whileTap={prefersReducedMotion ? undefined : { scale: 0.992 }}
                        onClick={() => {
                          setSelectedSeating(option.id);
                          setSelectionPulse(`seating-${option.id}-${Date.now()}`);
                        }}
                        aria-pressed={isSelected}
                        className={`group w-full text-left relative overflow-hidden rounded-xl transition-all duration-300 cursor-pointer ${
                          isSelected
                            ? 'bg-[#242629] border border-[#C6A46A] shadow-[0_12px_32px_-8px_rgba(0,0,0,0.7)]'
                            : 'bg-[#1D1F22] border border-[#C6A46A]/20 opacity-85 hover:opacity-100 hover:border-[#C6A46A]/45'
                        }`}
                      >
                        {option.image ? (
                          <>
                            <div
                              data-cursor="media"
                              className="relative w-full h-44 sm:h-48 overflow-hidden"
                            >
                              <SmartImage
                                src={option.image}
                                alt={option.alt ?? option.title}
                                priority={option.id === 'terrace'}
                                className="w-full h-full object-cover luxury-img-hover"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-[#242629] via-[#242629]/45 to-transparent pointer-events-none" />
                              {option.badge && (
                                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#101112]/90 backdrop-blur-md border border-[#C6A46A]/25">
                                  <span className="text-[10px] font-semibold tracking-wider uppercase text-[#C6A46A]">
                                    {option.badge}
                                  </span>
                                </div>
                              )}
                              <AnimatePresence>
                                {isSelected && (
                                  <motion.div
                                    initial={prefersReducedMotion ? { opacity: 1 } : { scale: 0.7, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    exit={{ scale: 0.7, opacity: 0 }}
                                    transition={{ duration: 0.25, ease: EASE_LUXURY }}
                                    className="absolute top-3 right-3 w-7 h-7 rounded-full bg-[#C6A46A] flex items-center justify-center text-[#17191B] shadow-md"
                                  >
                                    <Check className="w-4 h-4 stroke-[2.5]" />
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>
                            <div className="p-4 flex flex-col gap-1.5 -mt-3 relative z-10">
                              <div className="flex items-baseline justify-between gap-2">
                                <h3 className="font-serif text-xl text-[#F2EDE4]">
                                  {option.title}
                                </h3>
                                <span
                                  className={`text-[11px] font-semibold tracking-widest uppercase shrink-0 transition-colors duration-300 ${
                                    isSelected
                                      ? 'text-[#C6A46A]'
                                      : 'text-[#A9A29A]'
                                  }`}
                                >
                                  {option.zone}
                                </span>
                              </div>
                              <p className="text-sm text-[#A9A29A] leading-relaxed">
                                {option.description}
                              </p>
                              {option.highlights && (
                                <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-[#CAC6BD]">
                                  <span className="flex items-center gap-1.5">
                                    <Sunrise className="w-3.5 h-3.5 text-[#C6A46A]" />
                                    {option.highlights[0]}
                                  </span>
                                  <span className="flex items-center gap-1.5">
                                    <Wine className="w-3.5 h-3.5 text-[#C6A46A]" />
                                    {option.highlights[1]}
                                  </span>
                                </div>
                              )}
                            </div>
                          </>
                        ) : (
                          <div className="p-4 flex items-center justify-between gap-3">
                            <div className="flex flex-col gap-1 min-w-0">
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="text-[10px] font-semibold tracking-widest uppercase text-[#C6A46A]">
                                  {option.badge}
                                </span>
                                <span className="text-[#A9A29A]" aria-hidden="true">
                                  ·
                                </span>
                                <h3 className="font-serif text-lg text-[#F2EDE4]">
                                  {option.title}
                                </h3>
                              </div>
                              <p className="text-sm text-[#A9A29A]">
                                {option.description}
                              </p>
                            </div>
                            <div
                              className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-colors duration-300 ${
                                isSelected
                                  ? 'bg-[#C6A46A] text-[#17191B]'
                                  : 'bg-[#242629] text-[#C6A46A]'
                              }`}
                            >
                              {isSelected ? (
                                <Check className="w-5 h-5" />
                              ) : (
                                <Flame className="w-5 h-5" />
                              )}
                            </div>
                          </div>
                        )}
                      </motion.button>
                    );
                  })}
                </div>
              </section>
            </Reveal>

            {/* 02 Party Size */}
            <Reveal delay={0.08} duration={0.8}>
              <section className="flex flex-col gap-3">
                <div className="flex items-center justify-between pb-1">
                  <div className="flex items-center gap-2.5">
                    <span className="font-serif text-base text-[#C6A46A]">02</span>
                    <h2 className="font-sans text-xs font-semibold tracking-widest uppercase text-[#CAC6BD]">
                      Party Size
                    </h2>
                  </div>
                  <span className="text-xs text-[#A9A29A]">
                    Min. 1 · Max 8 for Terrace
                  </span>
                </div>

                <div className="grid grid-cols-4 gap-2.5">
                  {PARTY_SIZES.map((party) => {
                    const isSelected = selectedPartyId === party.id;
                    return (
                      <motion.button
                        key={party.id}
                        type="button"
                        whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                        onClick={() => {
                          setSelectedPartyId(party.id);
                          setSelectionPulse(`party-${party.id}-${Date.now()}`);
                        }}
                        aria-pressed={isSelected}
                        className={`min-h-[68px] py-3 px-2 rounded-xl text-center flex flex-col items-center justify-center transition-all duration-300 cursor-pointer ${
                          isSelected
                            ? 'bg-[#2c2e33] border border-[#C6A46A] shadow-[0_0_16px_rgba(198,164,106,0.2)]'
                            : 'bg-[#242629] border border-[#C6A46A]/15 hover:border-[#C6A46A]/40'
                        }`}
                      >
                        <span
                          className={`font-serif text-2xl tabular-nums transition-colors duration-300 ${
                            isSelected ? 'text-[#C6A46A]' : 'text-[#F2EDE4]'
                          }`}
                        >
                          {party.label}
                        </span>
                        <span
                          className={`text-[10px] font-semibold tracking-wider uppercase mt-0.5 transition-colors duration-300 ${
                            isSelected ? 'text-[#C6A46A]' : 'text-[#A9A29A]'
                          }`}
                        >
                          {party.caption}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>
              </section>
            </Reveal>

            {/* 03 Reservation Date */}
            <Reveal delay={0.1} duration={0.8}>
              <section className="flex flex-col gap-3">
                <div className="flex items-center justify-between pb-1">
                  <div className="flex items-center gap-2.5">
                    <span className="font-serif text-base text-[#C6A46A]">03</span>
                    <h2 className="font-sans text-xs font-semibold tracking-widest uppercase text-[#CAC6BD]">
                      Reservation Date
                    </h2>
                  </div>
                  <span className="text-xs font-medium text-[#C6A46A] flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Nov 2024</span>
                  </span>
                </div>

                <div className="flex gap-2.5 overflow-x-auto pb-2 -mx-5 px-5 sm:mx-0 sm:px-0 no-scrollbar">
                  {RESERVATION_DATES.map((date) => {
                    const isSelected = selectedDateId === date.id;
                    return (
                      <motion.button
                        key={date.id}
                        type="button"
                        whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                        onClick={() => {
                          setSelectedDateId(date.id);
                          setSelectionPulse(`date-${date.id}-${Date.now()}`);
                        }}
                        aria-pressed={isSelected}
                        className={`shrink-0 w-28 sm:flex-1 py-3.5 px-2 rounded-xl text-center flex flex-col items-center gap-1 transition-all duration-300 cursor-pointer ${
                          isSelected
                            ? 'bg-[#2c2e33] border border-[#C6A46A] shadow-lg'
                            : 'bg-[#1D1F22] border border-[#C6A46A]/15 opacity-85 hover:opacity-100 hover:border-[#C6A46A]/40'
                        }`}
                      >
                        <span
                          className={`text-[10px] font-semibold tracking-widest uppercase transition-colors duration-300 ${
                            isSelected ? 'text-[#C6A46A]' : 'text-[#A9A29A]'
                          }`}
                        >
                          {date.tag}
                        </span>
                        <span className="font-serif text-2xl leading-tight text-[#F2EDE4] tabular-nums">
                          {date.day}
                        </span>
                        <span className="text-[11px] text-[#A9A29A]">
                          {date.sub}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>
              </section>
            </Reveal>

            {/* 04 Time & Dining Slot */}
            <Reveal delay={0.12} duration={0.8}>
              <section className="flex flex-col gap-3">
                <div className="flex items-center justify-between pb-1">
                  <div className="flex items-center gap-2.5">
                    <span className="font-serif text-base text-[#C6A46A]">04</span>
                    <h2 className="font-sans text-xs font-semibold tracking-widest uppercase text-[#CAC6BD]">
                      Time &amp; Dining Slot
                    </h2>
                  </div>
                  <span className="text-[10px] font-semibold tracking-widest uppercase text-[#C6A46A] flex items-center gap-1 tabular-nums">
                    <Sun className="w-3.5 h-3.5" />
                    <span>Sunset at 18:04</span>
                  </span>
                </div>

                <div className="flex flex-col gap-3">
                  {TIME_SLOT_GROUPS.map((group) => (
                    <div
                      key={group.id}
                      className="p-4 rounded-xl bg-[#1D1F22] border border-[#C6A46A]/15 flex flex-col gap-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          {group.id === 'dusk' && (
                            <Sunrise className="w-4 h-4 text-[#C6A46A]" />
                          )}
                          {group.id === 'dinner' && (
                            <Moon className="w-4 h-4 text-[#C6A46A]" />
                          )}
                          {group.id === 'lounge' && (
                            <Wine className="w-4 h-4 text-[#C6A46A]" />
                          )}
                          <span className="font-serif text-base text-[#F2EDE4]">
                            {group.title}
                          </span>
                        </div>
                        <span
                          className={`text-[10px] font-semibold tracking-wider uppercase ${
                            group.tagAccent ? 'text-[#C6A46A]' : 'text-[#A9A29A]'
                          }`}
                        >
                          {group.tag}
                        </span>
                      </div>

                      <div
                        className={`grid gap-2 ${
                          group.slots.length === 2 ? 'grid-cols-2' : 'grid-cols-3'
                        }`}
                      >
                        {group.slots.map((slot) => {
                          const isFull = slot.status === 'full';
                          const isSelected = selectedTime === slot.time;
                          return (
                            <motion.button
                              key={slot.time}
                              type="button"
                              disabled={isFull}
                              whileTap={
                                isFull || prefersReducedMotion
                                  ? undefined
                                  : { scale: 0.96 }
                              }
                              onClick={() => {
                                setSelectedTime(slot.time);
                                setSelectionPulse(`time-${slot.time}-${Date.now()}`);
                              }}
                              aria-pressed={isSelected}
                              className={`min-h-[52px] py-2 px-3 rounded-lg text-center flex flex-col items-center justify-center transition-all duration-300 ${
                                isFull
                                  ? 'bg-[#101112]/60 opacity-45 cursor-not-allowed'
                                  : isSelected
                                  ? 'bg-[#C6A46A] text-[#17191B] shadow-md cursor-pointer'
                                  : 'bg-[#242629] hover:bg-[#2c2f33] text-[#F2EDE4] border border-[#C6A46A]/15 hover:border-[#C6A46A]/45 cursor-pointer'
                              }`}
                            >
                              <span
                                className={`text-sm font-semibold tabular-nums ${
                                  isFull ? 'line-through text-[#A9A29A]' : ''
                                }`}
                              >
                                {slot.time}
                              </span>
                              <span
                                className={`text-[10px] uppercase tracking-wider mt-0.5 ${
                                  isSelected
                                    ? 'text-[#17191B] font-semibold'
                                    : slot.status === 'limited'
                                    ? 'text-[#ffb4ab]'
                                    : 'text-[#A9A29A]'
                                }`}
                              >
                                {isSelected ? 'Selected' : slot.note}
                              </span>
                            </motion.button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </Reveal>

            {/* 05 Curated Add-ons */}
            <Reveal delay={0.14} duration={0.8}>
              <section className="flex flex-col gap-3">
                <div className="flex items-center justify-between pb-1">
                  <div className="flex items-center gap-2.5">
                    <span className="font-serif text-base text-[#C6A46A]">05</span>
                    <h2 className="font-sans text-xs font-semibold tracking-widest uppercase text-[#CAC6BD]">
                      Curated Add-ons
                    </h2>
                  </div>
                  <span className="text-xs text-[#A9A29A]">Pre-set for table</span>
                </div>

                <div className="flex flex-col gap-2.5">
                  {RESERVATION_ADDONS.map((addon) => {
                    const checked = selectedAddons.includes(addon.id);
                    return (
                      <label
                        key={addon.id}
                        className={`flex items-center justify-between p-4 rounded-xl cursor-pointer transition-all duration-300 ${
                          checked
                            ? 'bg-[#242629] border border-[#C6A46A]/50 shadow-[0_6px_20px_-6px_rgba(198,164,106,0.2)]'
                            : 'bg-[#1D1F22] border border-[#C6A46A]/15 hover:bg-[#242629]'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0 pr-3">
                          <div
                            className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-colors duration-300 ${
                              checked
                                ? 'bg-[#C6A46A]/20 text-[#C6A46A]'
                                : 'bg-[#17191B] text-[#C6A46A]'
                            }`}
                          >
                            {addon.id === 'champagne' && (
                              <Wine className="w-5 h-5" />
                            )}
                            {addon.id === 'caviar' && (
                              <Utensils className="w-5 h-5" />
                            )}
                            {addon.id === 'tasting' && (
                              <Sparkles className="w-5 h-5" />
                            )}
                          </div>
                          <div className="flex flex-col min-w-0">
                            <span className="text-sm font-medium text-[#F2EDE4]">
                              {addon.title}
                            </span>
                            <span className="text-xs text-[#A9A29A]">
                              {addon.subtitle}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 shrink-0">
                          <span className="text-xs font-semibold text-[#C6A46A] tabular-nums whitespace-nowrap">
                            {addon.priceLabel}
                          </span>
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleAddon(addon.id)}
                            className="w-5 h-5 rounded accent-[#C6A46A] cursor-pointer"
                          />
                        </div>
                      </label>
                    );
                  })}
                </div>
              </section>
            </Reveal>

            {/* 06 Special Occasion & Guest Details */}
            <Reveal delay={0.16} duration={0.8}>
              <section className="flex flex-col gap-3">
                <div className="flex items-center justify-between pb-1">
                  <div className="flex items-center gap-2.5">
                    <span className="font-serif text-base text-[#C6A46A]">06</span>
                    <h2 className="font-sans text-xs font-semibold tracking-widest uppercase text-[#CAC6BD]">
                      Special Occasion &amp; Guest Details
                    </h2>
                  </div>
                  <span className="text-xs text-[#A9A29A]">
                    Best Available Allocation
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {OCCASION_TAGS.map((tag) => {
                    const active = selectedOccasions.includes(tag);
                    return (
                      <motion.button
                        key={tag}
                        type="button"
                        whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                        onClick={() => toggleOccasion(tag)}
                        aria-pressed={active}
                        className={`min-h-[40px] px-4 py-2 rounded-lg text-[11px] font-semibold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                          active
                            ? 'bg-[#C6A46A] text-[#17191B] shadow-[0_4px_14px_rgba(198,164,106,0.25)]'
                            : 'bg-[#242629] text-[#A9A29A] border border-[#C6A46A]/15 hover:text-[#F2EDE4] hover:border-[#C6A46A]/40'
                        }`}
                      >
                        {tag}
                      </motion.button>
                    );
                  })}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-1">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="reserve-name"
                      className="text-[11px] font-semibold tracking-wider uppercase text-[#CAC6BD]"
                    >
                      Guest Name
                    </label>
                    <input
                      id="reserve-name"
                      type="text"
                      value={guestName}
                      onChange={(e) => {
                        setGuestName(e.target.value);
                        if (formError) setFormError(null);
                      }}
                      placeholder="Elena Vance"
                      className="w-full rounded-lg bg-[#1D1F22] border border-[#C6A46A]/25 px-3.5 py-3 text-sm text-[#F2EDE4] placeholder:text-[#A9A29A]/70 focus:outline-none focus:border-[#C6A46A] transition-colors duration-300"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="reserve-email"
                      className="text-[11px] font-semibold tracking-wider uppercase text-[#CAC6BD]"
                    >
                      Confirmation Email
                    </label>
                    <input
                      id="reserve-email"
                      type="email"
                      value={guestEmail}
                      onChange={(e) => {
                        setGuestEmail(e.target.value);
                        if (formError) setFormError(null);
                      }}
                      placeholder="elena@vancecapital.com"
                      className="w-full rounded-lg bg-[#1D1F22] border border-[#C6A46A]/25 px-3.5 py-3 text-sm text-[#F2EDE4] placeholder:text-[#A9A29A]/70 focus:outline-none focus:border-[#C6A46A] transition-colors duration-300"
                    />
                  </div>
                </div>

                <textarea
                  ref={notesRef}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={3}
                  placeholder="Dietary requirements, champagne preferences, or celebratory notes..."
                  className="w-full rounded-xl bg-[#1D1F22] border border-[#C6A46A]/25 p-3.5 text-sm text-[#F2EDE4] placeholder:text-[#A9A29A]/75 focus:outline-none focus:border-[#C6A46A] transition-colors duration-300 resize-none"
                />
              </section>
            </Reveal>

            {/* Transparent Policy & Etiquette Note */}
            <Reveal delay={0.18} duration={0.8}>
              <section className="p-5 rounded-xl bg-[#101112] border border-[#C6A46A]/15 flex flex-col gap-2.5">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#C6A46A]" />
                  <span className="text-[10px] font-semibold tracking-widest uppercase text-[#F2EDE4]">
                    Penthouse Etiquette &amp; House Rules
                  </span>
                </div>
                <ul className="text-xs sm:text-sm text-[#CAC6BD] leading-relaxed flex flex-col gap-1.5">
                  <li>
                    <strong className="text-[#F2EDE4] font-medium">
                      Dress Code:
                    </strong>{' '}
                    Smart elegant attire (collared shirts, jackets recommended; no
                    athletic attire or casual slides).
                  </li>
                  <li>
                    <strong className="text-[#F2EDE4] font-medium">Arrival:</strong>{' '}
                    Private valet at Tower One Porte-Cochère; express lift 04
                    non-stop to Penthouse Level 52.
                  </li>
                  <li>
                    <strong className="text-[#F2EDE4] font-medium">
                      Cancellation:
                    </strong>{' '}
                    Full deposit refund available up to 48 hours prior to
                    reservation time.
                  </li>
                </ul>
              </section>
            </Reveal>
          </div>

          {/* Right Sticky Booking Summary Card */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24">
            <Reveal immediate delay={0.2} duration={0.75}>
              <div className="p-5 sm:p-6 rounded-2xl bg-[#242629] border border-[#C6A46A]/30 shadow-2xl flex flex-col gap-4">
                <AnimatePresence mode="wait">
                  {previewSubmitted ? (
                    <motion.div
                      key="summary-preview"
                      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
                      transition={{ duration: prefersReducedMotion ? 0 : 0.3, ease: EASE_LUXURY }}
                      className="flex flex-col items-center text-center gap-3 py-2"
                    >
                      <div className="w-12 h-12 rounded-full bg-[#C6A46A]/20 flex items-center justify-center text-[#C6A46A]">
                        <ClipboardCheck className="w-6 h-6" />
                      </div>
                      <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#C6A46A]">
                        Reservation Request · Frontend Preview
                      </span>
                      <h3 className="font-serif text-2xl text-[#F2EDE4]">
                        Booking Summary Prepared
                      </h3>
                      <p className="text-xs text-[#A9A29A] leading-relaxed">
                        Prepared for <span className="text-[#F2EDE4]">{guestName}</span> (
                        <span className="text-[#F2EDE4]">{guestEmail}</span>). Live table
                        availability and email confirmation require connecting a
                        reservation backend.
                      </p>

                      <div className="w-full p-4 rounded-xl bg-[#1D1F22] border border-[#C6A46A]/20 text-left text-xs flex flex-col gap-2">
                        <div className="flex justify-between gap-2">
                          <span className="text-[#A9A29A]">Seating</span>
                          <span className="text-[#F2EDE4] font-medium text-right">
                            {activeSeating.shortLabel}
                          </span>
                        </div>
                        <div className="flex justify-between gap-2">
                          <span className="text-[#A9A29A]">Date &amp; Time</span>
                          <span className="text-[#F2EDE4] font-medium tabular-nums text-right">
                            {activeDate.full} · {selectedTime}
                          </span>
                        </div>
                        <div className="flex justify-between gap-2">
                          <span className="text-[#A9A29A]">Guests</span>
                          <span className="text-[#F2EDE4] font-medium tabular-nums text-right">
                            {activeParty.label} ({activeParty.caption})
                          </span>
                        </div>
                        {selectedOccasions.length > 0 && (
                          <div className="flex justify-between gap-2">
                            <span className="text-[#A9A29A]">Occasion</span>
                            <span className="text-[#F2EDE4] font-medium text-right">
                              {selectedOccasions.join(', ')}
                            </span>
                          </div>
                        )}
                        <div className="flex justify-between pt-2 border-t border-[#C6A46A]/15">
                          <span className="text-[#A9A29A]">Estimated Deposit</span>
                          <span className="text-[#C6A46A] font-semibold tabular-nums">
                            {formatINR(totalDeposit)}
                          </span>
                        </div>
                      </div>

                      <MagneticButton className="w-full">
                        <button
                          type="button"
                          onClick={onOpenVipPass}
                          className="w-full min-h-[44px] py-3 px-4 rounded-lg bg-[#C6A46A] hover:bg-[#d8b87f] text-[#17191B] text-xs font-semibold tracking-widest uppercase cursor-pointer transition-colors"
                        >
                          Open Express Lift VIP Pass
                        </button>
                      </MagneticButton>
                      <button
                        type="button"
                        onClick={() => setPreviewSubmitted(false)}
                        className="w-full min-h-[40px] py-2 text-xs text-[#CAC6BD] hover:text-[#F2EDE4] cursor-pointer transition-colors"
                      >
                        Modify Selection
                      </button>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="booking-config"
                      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
                      transition={{ duration: prefersReducedMotion ? 0 : 0.3, ease: EASE_LUXURY }}
                      className="flex flex-col gap-4"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex flex-col">
                          <span className="text-[10px] font-semibold tracking-wider uppercase text-[#A9A29A]">
                            Your Booking Summary
                          </span>
                          <motion.span
                            key={selectionPulse}
                            initial={prefersReducedMotion ? false : { opacity: 0.7 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.3 }}
                            className="text-sm font-medium text-[#F2EDE4] mt-0.5"
                          >
                            {activeSeating.shortLabel} · {activeParty.label}{' '}
                            {activeParty.value === 1 ? 'Guest' : 'Guests'} ·{' '}
                            <span className="tabular-nums">{selectedTime}</span>
                          </motion.span>
                          <span className="text-xs text-[#A9A29A] mt-0.5">
                            {activeDate.full}
                            {selectedOccasions.length > 0
                              ? ` · ${selectedOccasions.join(', ')}`
                              : ''}
                          </span>
                        </div>
                        <div className="flex flex-col items-end shrink-0">
                          <span className="text-[10px] font-semibold tracking-wider uppercase text-[#C6A46A]">
                            Deposit
                          </span>
                          <motion.span
                            key={totalDeposit}
                            initial={prefersReducedMotion ? false : { scale: 1.06, opacity: 0.85 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.3, ease: EASE_LUXURY }}
                            className="font-serif text-2xl text-[#C6A46A] leading-tight font-semibold tabular-nums whitespace-nowrap"
                          >
                            {formatINR(totalDeposit)}
                          </motion.span>
                        </div>
                      </div>

                      {/* Itemized Breakdown */}
                      <div className="p-3.5 rounded-xl bg-[#1D1F22] border border-[#C6A46A]/15 flex flex-col gap-1.5 text-xs">
                        <div className="flex justify-between text-[#CAC6BD]">
                          <span>Table Reservation Deposit</span>
                          <span className="tabular-nums whitespace-nowrap">
                            {formatINR(baseDeposit)}
                          </span>
                        </div>
                        <AnimatePresence initial={false}>
                          {RESERVATION_ADDONS.filter((a) =>
                            selectedAddons.includes(a.id),
                          ).map((addon) => (
                            <motion.div
                              key={addon.id}
                              initial={prefersReducedMotion ? false : { opacity: 0, y: -4 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                              transition={{ duration: 0.25, ease: EASE_LUXURY }}
                              className="flex justify-between text-[#A9A29A]"
                            >
                              <span className="truncate pr-2">{addon.title}</span>
                              <span className="tabular-nums shrink-0 text-[#F2EDE4] whitespace-nowrap">
                                {formatINR(
                                  addon.perGuest
                                    ? addon.price * activeParty.value
                                    : addon.price,
                                )}
                              </span>
                            </motion.div>
                          ))}
                        </AnimatePresence>
                      </div>

                      <AnimatePresence>
                        {formError && (
                          <motion.p
                            role="alert"
                            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
                            transition={{ duration: 0.25 }}
                            className="text-xs text-[#ffb4ab] bg-[#93000a]/30 border border-[#ffb4ab]/30 rounded-lg px-3 py-2"
                          >
                            {formError}
                          </motion.p>
                        )}
                      </AnimatePresence>

                      <MagneticButton>
                        <button
                          type="button"
                          onClick={handleReviewBooking}
                          className="w-full min-h-[48px] py-3.5 px-4 rounded-lg bg-[#C6A46A] hover:bg-[#d8b87f] text-[#17191B] text-xs font-bold tracking-[0.18em] uppercase flex items-center justify-center gap-2 shadow-[0_8px_24px_rgba(198,164,106,0.28)] luxury-shimmer-btn cursor-pointer"
                        >
                          <Lock className="w-4 h-4" />
                          <span>Review Reservation Request</span>
                        </button>
                      </MagneticButton>

                      <div className="flex items-center justify-center gap-2 text-[#A9A29A] text-[11px] text-center">
                        <Shield className="w-3.5 h-3.5 text-[#C6A46A] shrink-0" />
                        <span>
                          Interactive frontend reservation preview · No charge processed
                        </span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          </aside>
        </div>
      </div>
    </div>
  );
}

