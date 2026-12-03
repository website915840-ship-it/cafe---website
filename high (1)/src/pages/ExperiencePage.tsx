import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronRight,
  Headphones,
  MapPin,
  Pause,
  PhoneCall,
  Play,
  Shirt,
  Star,
  Thermometer,
  Wallet,
  Wind,
} from 'lucide-react';
import {
  IMAGES,
  PRESS_REVIEWS,
  SIGNATURE_DISHES,
  SIGNATURE_PILLARS,
  TabId,
} from '../data/veloraData';
import { MagneticButton } from '../components/MagneticButton';
import { ParallaxFrame } from '../components/ParallaxFrame';
import { Reveal, SplitTextReveal } from '../components/Reveal';
import { SmartImage } from '../components/SmartImage';
import { SpacesGallery } from '../components/SpacesGallery';
import { TiltFrame } from '../components/TiltFrame';

interface ExperiencePageProps {
  onNavigate: (tab: TabId) => void;
  onOpenVipPass: () => void;
  onOpenConcierge: () => void;
  vipPassActive: boolean;
}

export function ExperiencePage({
  onNavigate,
  onOpenVipPass,
  onOpenConcierge,
  vipPassActive,
}: ExperiencePageProps) {
  const [isPlayingAmbient, setIsPlayingAmbient] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  useEffect(() => {
    return () => {
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
        audioCtxRef.current = null;
      }
    };
  }, []);

  const toggleAmbientAudio = () => {
    if (isPlayingAmbient) {
      if (gainRef.current && audioCtxRef.current) {
        gainRef.current.gain.exponentialRampToValueAtTime(
          0.0001,
          audioCtxRef.current.currentTime + 0.35,
        );
      }
      setTimeout(() => {
        if (audioCtxRef.current) {
          audioCtxRef.current.close().catch(() => {});
          audioCtxRef.current = null;
          gainRef.current = null;
        }
      }, 380);
      setIsPlayingAmbient(false);
      return;
    }

    try {
      const AudioContextClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      const ctx = new AudioContextClass();
      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.001, ctx.currentTime);
      masterGain.gain.exponentialRampToValueAtTime(0.045, ctx.currentTime + 0.8);
      masterGain.connect(ctx.destination);

      // Warm twilight jazz chord (Fmaj9: F3, A3, C4, E4, G4)
      const freqs = [174.61, 220.0, 261.63, 329.63, 392.0];
      freqs.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const oscGain = ctx.createGain();
        const filter = ctx.createBiquadFilter();
        osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(650, ctx.currentTime);
        oscGain.gain.setValueAtTime(0.18 / freqs.length, ctx.currentTime);
        osc.connect(filter);
        filter.connect(oscGain);
        oscGain.connect(masterGain);
        osc.start();
      });

      audioCtxRef.current = ctx;
      gainRef.current = masterGain;
      setIsPlayingAmbient(true);
    } catch {
      setIsPlayingAmbient((prev) => !prev);
    }
  };

  return (
    <div className="flex flex-col w-full bg-[#17191B] text-[#F2EDE4]">
      {/* 1. Cinematic Hero Section */}
      <section className="bg-[#101112] border-b border-[#C6A46A]/15">
        <div className="max-w-6xl mx-auto lg:px-6 lg:py-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 lg:gap-10 lg:items-stretch">
            {/* Hero Image Layer with 1200ms slow zoom & subtle desktop parallax */}
            <div className="lg:col-span-7 lg:order-2">
              <TiltFrame maxDeg={1.6} className="w-full h-full">
                <div
                  data-cursor="media"
                  className="group relative aspect-[4/5] sm:aspect-[16/10] lg:aspect-auto lg:min-h-[540px] lg:h-full lg:rounded-2xl overflow-hidden bg-[#101112]"
                >
                  <ParallaxFrame speed={0.07} className="w-full h-full">
                    <SmartImage
                      src={IMAGES.heroTerrace}
                      alt="High-angle twilight rooftop bar and terrace overlooking illuminated skyline and harbour"
                      priority
                      className="w-full h-full object-cover object-center hero-bg-zoom luxury-img-hover"
                    />
                  </ParallaxFrame>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#101112] via-[#101112]/35 to-transparent lg:via-transparent pointer-events-none" />
                  <div className="absolute inset-0 bg-gradient-to-b from-[#101112]/70 via-transparent to-transparent pointer-events-none" />

                  {/* Overlaid Sunset & Michelin Metadata */}
                  <Reveal
                    immediate
                    delay={0.2}
                    y={10}
                    duration={0.7}
                    className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2"
                  >
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#101112]/80 backdrop-blur-md border border-[#C6A46A]/25 text-[11px] text-[#F2EDE4]">
                      <span className="font-medium tracking-wider uppercase tabular-nums">
                        Sunset 19:14
                      </span>
                      <span aria-hidden="true" className="text-[#A9A29A]">
                        ·
                      </span>
                      <span className="text-[#CAC6BD]">Level 52 Terrace</span>
                    </div>
                    <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#242629]/85 backdrop-blur-md border border-[#C6A46A]/30 text-[11px] font-semibold tracking-wider uppercase text-[#C6A46A]">
                      <Award className="w-3.5 h-3.5" />
                      <span>Michelin 2024</span>
                    </div>
                  </Reveal>
                </div>
              </TiltFrame>
            </div>

            {/* Editorial Intro Copy with SplitText & Staggered CTAs (~1200ms) */}
            <div className="relative lg:col-span-5 lg:order-1 px-5 sm:px-6 lg:px-0 -mt-14 lg:mt-0 pb-8 lg:pb-0 flex flex-col justify-center gap-4">
              <Reveal immediate delay={0.05} y={10} duration={0.65}>
                <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#C6A46A]">
                  Coffee House &amp; Evening Dining
                </span>
              </Reveal>

              <SplitTextReveal
                as="h1"
                immediate
                baseDelay={0.12}
                className="font-serif text-[40px] sm:text-5xl lg:text-[54px] leading-[1.12] tracking-[-0.015em] font-normal text-[#F2EDE4]"
                segments={[
                  { text: 'Elevated senses' },
                  { text: 'above', italic: true, className: 'text-[#C6A46A]' },
                  { text: 'the clouds.' },
                ]}
              />

              <Reveal immediate delay={0.32} y={14} duration={0.75}>
                <p className="text-[15px] leading-relaxed text-[#A9A29A] max-w-md">
                  Level 52 Penthouse · Freshly roasted coffee in the morning,
                  wood-fired dining and sunset drinks as evening falls over the
                  city.
                </p>
              </Reveal>

              <Reveal immediate delay={0.44} y={14} duration={0.75}>
                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <MagneticButton className="shrink-0">
                    <button
                      type="button"
                      onClick={() => onNavigate('reserve')}
                      className="w-full sm:w-auto min-h-[48px] px-5 py-3.5 rounded-lg bg-[#C6A46A] hover:bg-[#d8b87f] text-[#17191B] text-xs font-semibold tracking-[0.16em] uppercase whitespace-nowrap flex items-center justify-center gap-2 shadow-xl shadow-black/50 luxury-shimmer-btn cursor-pointer"
                    >
                      <span>Reserve an Evening</span>
                      <ArrowRight className="w-4 h-4 shrink-0" />
                    </button>
                  </MagneticButton>
                  <button
                    type="button"
                    onClick={() => onNavigate('menu')}
                    className="min-h-[48px] px-5 py-3.5 rounded-lg bg-[#242629] hover:bg-[#2c2f33] text-[#C6A46A] border border-[#C6A46A]/25 text-xs font-semibold tracking-[0.16em] uppercase whitespace-nowrap flex items-center justify-center transition-colors cursor-pointer"
                  >
                    Explore the Menu
                  </button>
                </div>
              </Reveal>

              {/* Open-Air Terrace Weather Bar */}
              <Reveal immediate delay={0.55} y={12} duration={0.65}>
                <div className="mt-2 p-4 rounded-xl bg-[#242629] border border-[#C6A46A]/20 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[#17191B] text-[#C6A46A] flex items-center justify-center shrink-0">
                      <Wind className="w-4 h-4" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#F2EDE4]">
                        Open-Air Terrace
                      </span>
                      <span className="text-xs text-[#A9A29A] tabular-nums">
                        22°C · Clear Sky · Light Breeze
                      </span>
                    </div>
                  </div>
                  <span className="text-[11px] font-semibold tracking-wider uppercase text-[#C6A46A] shrink-0">
                    Open 360°
                  </span>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Brand Philosophy & Storytelling */}
      <section className="max-w-6xl w-full mx-auto px-5 sm:px-6 py-10 flex flex-col gap-6">
        <Reveal>
          <div className="flex items-center justify-between border-b border-[#C6A46A]/15 pb-3">
            <h2 className="font-sans text-[11px] font-semibold tracking-[0.18em] uppercase text-[#C6A46A]">
              Our Story
            </h2>
            <span className="font-serif text-lg tracking-[0.2em] text-[#A9A29A]">
              MMXXIV
            </span>
          </div>
        </Reveal>

        {/* Editorial Quote Card */}
        <Reveal delay={0.08}>
          <TiltFrame maxDeg={1.4}>
            <div className="p-6 sm:p-8 rounded-2xl bg-[#242629] border border-[#C6A46A]/20 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <p
                className="font-serif text-2xl sm:text-3xl font-light leading-snug text-[#F2EDE4] max-w-2xl"
                style={{ textWrap: 'balance' }}
              >
                “We offer a peaceful escape between the busy city below and the
                quiet sky above.”
              </p>
              <div className="flex items-center gap-3 shrink-0">
                <div className="w-11 h-11 rounded-full bg-[#17191B] text-[#C6A46A] border border-[#C6A46A]/35 flex items-center justify-center font-serif text-lg">
                  L
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-[#F2EDE4]">
                    Chef Laurent Vance &amp; Sōma Jin
                  </span>
                  <span className="text-[11px] tracking-wider uppercase text-[#A9A29A]">
                    Head Chef &amp; Beverage Director
                  </span>
                </div>
              </div>
            </div>
          </TiltFrame>
        </Reveal>

        {/* 3 Signature Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {SIGNATURE_PILLARS.map((pillar, index) => (
            <Reveal
              key={pillar.index}
              delay={index * 0.09}
              className="flex"
            >
              <div className="w-full p-5 rounded-xl bg-[#242629] border border-[#C6A46A]/15 hover:border-[#C6A46A]/35 transition-colors duration-300 flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold tracking-wider uppercase text-[#C6A46A]">
                    {pillar.index}. {pillar.period}
                  </span>
                  <span className="text-[#C6A46A] tabular-nums shrink-0">
                    {pillar.hours}
                  </span>
                </div>
                <h3 className="font-serif text-xl text-[#F2EDE4]">
                  {pillar.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#A9A29A]">
                  {pillar.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 2B. Terrace & Dining Spaces Gallery */}
      <SpacesGallery onNavigate={onNavigate} />

      {/* 3. Signature Dishes Showcase */}
      <section className="w-full bg-[#101112] border-y border-[#C6A46A]/15 py-10">
        <div className="max-w-6xl mx-auto flex flex-col gap-6">
          <Reveal>
            <div className="px-5 sm:px-6 flex items-end justify-between gap-4">
              <div className="flex flex-col gap-1">
                <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#C6A46A]">
                  Chef&apos;s Picks
                </span>
                <SplitTextReveal
                  as="h2"
                  className="font-serif text-3xl text-[#F2EDE4]"
                  segments={[{ text: 'Signature Dishes' }]}
                />
              </div>
              <button
                type="button"
                onClick={() => onNavigate('menu')}
                className="min-h-[44px] px-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#C6A46A] hover:underline flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Full Menu</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </Reveal>

          <div className="flex md:grid md:grid-cols-3 overflow-x-auto md:overflow-visible gap-4 px-5 sm:px-6 no-scrollbar pb-2 snap-x snap-mandatory">
            {SIGNATURE_DISHES.map((dish, index) => (
              <Reveal
                key={dish.id}
                delay={index * 0.09}
                className="flex-none w-[82vw] max-w-[320px] md:w-auto md:max-w-none snap-center flex"
              >
                <button
                  type="button"
                  onClick={() => onNavigate('menu')}
                  data-cursor="media"
                  className="group w-full text-left rounded-2xl overflow-hidden bg-[#242629] border border-[#C6A46A]/20 hover:border-[#C6A46A]/45 transition-colors duration-300 flex flex-col shadow-lg cursor-pointer"
                >
                  <div className="relative w-full aspect-[4/3] overflow-hidden">
                    <SmartImage
                      src={dish.image}
                      alt={dish.alt}
                      className="w-full h-full object-cover luxury-img-hover"
                    />
                    <div className="absolute top-3 right-3 px-2.5 py-1 rounded bg-[#17191B]/85 backdrop-blur-md border border-[#C6A46A]/30">
                      <span className="text-[10px] font-semibold tracking-wider uppercase text-[#C6A46A]">
                        {dish.badge}
                      </span>
                    </div>
                  </div>
                  <div className="p-5 flex flex-col gap-2 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-serif text-xl text-[#F2EDE4]">
                        {dish.title}
                      </h3>
                      <span className="text-sm font-semibold text-[#C6A46A] tabular-nums shrink-0">
                        {dish.price}
                      </span>
                    </div>
                    <p className="text-sm leading-snug text-[#A9A29A] flex-1">
                      {dish.description}
                    </p>
                    <span className="pt-2 text-xs text-[#CAC6BD]">
                      {dish.meta}
                    </span>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Music & House Rules */}
      <section className="max-w-6xl w-full mx-auto px-5 sm:px-6 py-10 flex flex-col gap-5">
        <Reveal>
          <div className="flex flex-col gap-1">
            <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#C6A46A]">
              The Rooftop Vibe
            </span>
            <SplitTextReveal
              as="h2"
              className="font-serif text-3xl text-[#F2EDE4]"
              segments={[{ text: 'Music & House Rules' }]}
            />
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Live Acoustic Stream Player */}
          <Reveal delay={0.06} className="lg:col-span-6 flex">
            <div className="w-full p-5 sm:p-6 rounded-2xl bg-[#242629] border border-[#C6A46A]/20 flex flex-col justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="relative w-12 h-12 rounded-xl bg-[#17191B] border border-[#C6A46A]/30 text-[#C6A46A] flex items-center justify-center shrink-0">
                  <Headphones className="w-5 h-5" />
                  {isPlayingAmbient && (
                    <span className="absolute -top-1 -right-1 flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C6A46A] opacity-75" />
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-[#C6A46A]" />
                    </span>
                  )}
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-semibold tracking-[0.18em] uppercase text-[#C6A46A]">
                    {isPlayingAmbient
                      ? 'Playing Live Preview'
                      : 'Live Acoustic Stream'}
                  </span>
                  <h3 className="font-serif text-xl text-[#F2EDE4]">
                    Deep Twilight Vinyl &amp; Jazz
                  </h3>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-[#A9A29A]">
                Live music curated by DJ Laurent from 20:00 every evening, tuned
                specifically for our open-air 52nd-floor terrace.
              </p>

              <div className="flex items-center justify-between p-3 rounded-xl bg-[#17191B]/80 border border-[#C6A46A]/15 gap-3">
                <div className="flex items-center gap-2 min-w-0">
                  <Headphones className="w-4 h-4 text-[#C6A46A] shrink-0" />
                  <span className="text-xs text-[#F2EDE4] truncate">
                    {isPlayingAmbient
                      ? 'Penthouse Sessions · Warm Fmaj9 Ambient'
                      : 'Listen to Penthouse Sessions'}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={toggleAmbientAudio}
                  className={`min-h-[40px] px-4 py-2 rounded-lg text-[11px] font-semibold tracking-wider uppercase flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isPlayingAmbient
                      ? 'bg-[#242629] text-[#C6A46A] border border-[#C6A46A]/35'
                      : 'bg-[#C6A46A] text-[#17191B] hover:bg-[#d8b87f]'
                  }`}
                >
                  {isPlayingAmbient ? (
                    <>
                      <Pause className="w-3.5 h-3.5" />
                      <span>Pause Ambient</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5" />
                      <span>Play Sample</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </Reveal>

          {/* House Etiquette Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Reveal delay={0.12} className="flex">
              <div className="w-full p-5 rounded-2xl bg-[#242629] border border-[#C6A46A]/15 flex flex-col gap-2.5">
                <Shirt className="w-5 h-5 text-[#C6A46A]" />
                <h3 className="text-xs font-semibold tracking-[0.16em] uppercase text-[#F2EDE4]">
                  Dress Code
                </h3>
                <p className="text-sm leading-relaxed text-[#A9A29A]">
                  Smart casual. Neat attire is appreciated, and a light jacket
                  is recommended after sunset.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.18} className="flex">
              <div className="w-full p-5 rounded-2xl bg-[#242629] border border-[#C6A46A]/15 flex flex-col gap-2.5">
                <Thermometer className="w-5 h-5 text-[#C6A46A]" />
                <h3 className="text-xs font-semibold tracking-[0.16em] uppercase text-[#F2EDE4]">
                  Climate Control
                </h3>
                <p className="text-sm leading-relaxed text-[#A9A29A]">
                  Heated floors and adjustable glass windshields keep the
                  terrace comfortable all year round.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. Guest Accolades & Press */}
      <section className="w-full bg-[#101112] border-y border-[#C6A46A]/15 py-10">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 flex flex-col gap-6">
          <Reveal>
            <div className="flex flex-col gap-1 text-center items-center">
              <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#C6A46A]">
                In the News
              </span>
              <SplitTextReveal
                as="h2"
                className="font-serif text-3xl text-[#F2EDE4]"
                segments={[{ text: 'What Critics Say' }]}
              />
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {PRESS_REVIEWS.map((review, index) => (
              <Reveal key={review.source} delay={index * 0.09} className="flex">
                <div className="w-full p-6 rounded-2xl bg-[#242629] border border-[#C6A46A]/15 flex flex-col justify-between gap-4">
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center gap-1 text-[#C6A46A]">
                      {Array.from({ length: review.stars }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="w-4 h-4 fill-[#C6A46A] text-[#C6A46A]"
                        />
                      ))}
                    </div>
                    <p className="font-serif text-xl leading-snug text-[#F2EDE4]">
                      {review.quote}
                    </p>
                  </div>
                  <span
                    className={`text-[11px] font-semibold tracking-widest uppercase ${
                      review.highlight ? 'text-[#C6A46A]' : 'text-[#A9A29A]'
                    }`}
                  >
                    — {review.source}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Location, Hours & Direct Concierge */}
      <section className="max-w-6xl w-full mx-auto px-5 sm:px-6 py-10 flex flex-col gap-6">
        <Reveal>
          <div className="flex flex-col gap-1">
            <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#C6A46A]">
              Plan Your Arrival
            </span>
            <SplitTextReveal
              as="h2"
              className="font-serif text-3xl text-[#F2EDE4]"
              segments={[{ text: 'Level 52 Penthouse' }]}
            />
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Location Map Visual */}
          <Reveal delay={0.05} className="lg:col-span-6 flex">
            <div
              data-cursor="media"
              className="group w-full relative h-52 lg:h-auto lg:min-h-[240px] rounded-2xl overflow-hidden border border-[#C6A46A]/20"
            >
              <ParallaxFrame speed={0.05} className="w-full h-full">
                <SmartImage
                  src={IMAGES.locationMap}
                  alt="Financial District Sky Tower Tower One rooftop arrival map"
                  className="w-full h-full object-cover luxury-img-hover"
                />
              </ParallaxFrame>
              <div className="absolute inset-0 bg-gradient-to-t from-[#101112] via-[#101112]/35 to-transparent pointer-events-none" />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <MapPin className="w-4 h-4 text-[#C6A46A] shrink-0" />
                  <span className="text-[11px] font-semibold tracking-wider uppercase text-[#F2EDE4] truncate">
                    Financial District · Sky Tower Tower One
                  </span>
                </div>
                <span className="px-2.5 py-1 rounded bg-[#242629]/90 text-[10px] font-semibold tracking-wider uppercase text-[#F2EDE4] shrink-0">
                  Valet Available
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-6 flex flex-col gap-4">
            {/* Operational Hours */}
            <div className="p-5 rounded-2xl bg-[#242629] border border-[#C6A46A]/20 flex flex-col gap-4">
              <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#C6A46A]/15">
                <div className="flex flex-col">
                  <span className="font-serif text-lg text-[#F2EDE4]">
                    Morning Coffee &amp; Brunch
                  </span>
                  <span className="text-xs text-[#A9A29A]">
                    Lounge Seating &amp; Garden Terrace
                  </span>
                </div>
                <span className="text-xs font-semibold tracking-wider text-[#C6A46A] tabular-nums shrink-0">
                  08:00 – 16:00
                </span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <div className="flex flex-col">
                  <span className="font-serif text-lg text-[#F2EDE4]">
                    Twilight Lounge &amp; Dinner
                  </span>
                  <span className="text-xs text-[#A9A29A]">
                    360° Open-Air Terrace &amp; Dinner
                  </span>
                </div>
                <span className="text-xs font-semibold tracking-wider text-[#C6A46A] tabular-nums shrink-0">
                  17:30 – 01:00
                </span>
              </div>
            </div>

            {/* Concierge Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={onOpenConcierge}
                className="w-full min-h-[56px] py-3.5 px-4 rounded-xl bg-[#242629] hover:bg-[#2c2f33] border border-[#C6A46A]/20 flex items-center justify-between gap-3 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3 text-left">
                  <PhoneCall className="w-5 h-5 text-[#C6A46A] shrink-0" />
                  <div className="flex flex-col">
                    <span className="text-[11px] font-semibold tracking-widest uppercase text-[#F2EDE4]">
                      Call Front Desk
                    </span>
                    <span className="text-xs text-[#A9A29A]">
                      Direct VIP Booking
                    </span>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-[#C6A46A] shrink-0" />
              </button>

              <button
                type="button"
                onClick={onOpenVipPass}
                className="w-full min-h-[56px] py-3.5 px-4 rounded-xl bg-[#242629] hover:bg-[#2c2f33] border border-[#C6A46A]/20 flex items-center justify-between gap-3 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3 text-left">
                  <Wallet className="w-5 h-5 text-[#C6A46A] shrink-0" />
                  <div className="flex flex-col">
                    <span className="text-[11px] font-semibold tracking-widest uppercase text-[#F2EDE4]">
                      {vipPassActive
                        ? 'Level 52 Pass Active'
                        : 'Add VIP Pass to Wallet'}
                    </span>
                    <span className="text-xs text-[#A9A29A]">
                      Priority Lift 04 Access
                    </span>
                  </div>
                </div>
                <CheckCircle2
                  className={`w-4 h-4 shrink-0 ${
                    vipPassActive ? 'text-[#C6A46A]' : 'text-[#A9A29A]'
                  }`}
                />
              </button>
            </div>
          </Reveal>
        </div>

        {/* Mobile Quick Reserve Banner */}
        <Reveal>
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
      </section>

      {/* 7. Subtle Portfolio Project Note (Homepage Only, Above Footer) */}
      <section
        aria-labelledby="about-project-heading"
        className="max-w-6xl w-full mx-auto px-5 sm:px-6 pb-10"
      >
        <Reveal y={16} duration={0.8}>
          <div className="pt-8 border-t border-[#C6A46A]/15">
            <div className="p-5 sm:p-6 rounded-2xl bg-[#242629]/65 border border-[#C6A46A]/15 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-start md:items-center">
              <div className="md:col-span-4 flex flex-col gap-1">
                <span className="text-[10px] font-semibold tracking-[0.18em] uppercase text-[#C6A46A]">
                  Portfolio Showcase
                </span>
                <h2
                  id="about-project-heading"
                  className="font-serif text-xl sm:text-2xl font-normal text-[#F2EDE4]"
                >
                  About This Project
                </h2>
              </div>
              <p className="md:col-span-8 text-xs sm:text-sm leading-relaxed text-[#A9A29A]">
                VELORA Café &amp; Bistro is a fictional luxury hospitality concept
                created as a website design and development portfolio project.
                Designed to showcase premium visual storytelling, refined
                typography, immersive animations, interactive menu sections, and
                a reservation interface.
              </p>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
