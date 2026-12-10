import { RefObject, useState } from 'react';
import { ArrowRight, Calendar } from 'lucide-react';
import {
  HERO_ZONES,
  HeroZone,
  STUDIO_IMAGES,
  StudioTrack,
  TRACK_THEMES,
} from '../data/studioData';
import { AnimatedNumber, StudioImage } from './PulseLogo';
import { TrackSwitcher } from './TrackSwitcher';

interface HeroSectionProps {
  track: StudioTrack;
  onChangeTrack: (track: StudioTrack) => void;
  heroMediaRef: RefObject<HTMLDivElement | null>;
  onBookTrial: () => void;
  onBuildPlan: () => void;
}

const FULL_EKG_PATH =
  'M0 48 H115 L130 48 L142 36 L152 54 L166 10 L182 82 L196 42 L208 48 H355 L370 48 L382 34 L392 56 L406 8 L422 84 L436 42 L448 48 H605 L620 48 L632 36 L642 54 L656 12 L672 80 L686 42 L698 48 H855 L870 48 L882 34 L892 56 L906 8 L922 84 L936 42 L948 48 H1105 L1120 48 L1132 36 L1142 54 L1156 10 L1172 82 L1186 42 L1198 48 H1330 L1344 38 L1356 54 L1370 16 L1384 76 L1396 48 H1440';

export function HeroSection({
  track,
  onChangeTrack,
  heroMediaRef,
  onBookTrial,
  onBuildPlan,
}: HeroSectionProps) {
  const [selectedZone, setSelectedZone] = useState<HeroZone>(HERO_ZONES[1]);
  const theme = TRACK_THEMES[track];
  const fullWaveDuration =
    selectedZone.id === 'sprint' ? '2.4s' : selectedZone.id === 'ignite' ? '3.3s' : '4.4s';

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b pf-border-line min-h-[calc(100vh-72px)] flex flex-col justify-between"
    >
      {/* Full-Bleed Atmospheric Studio Photography with Parallax Layer */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div ref={heroMediaRef} className="w-full h-full scale-[1.06] will-change-transform">
          <StudioImage
            src={STUDIO_IMAGES.hero}
            alt="Everyday athlete lacing up sneakers inside PulseForge dark-obsidian fitness studio"
            className="w-full h-full object-cover object-center"
            fallbackTitle="PulseForge Studio Floor"
          />
        </div>
        <div
          className="absolute inset-0 transition-colors duration-500"
          style={{
            background:
              track === 'women'
                ? 'linear-gradient(90deg, rgba(11,9,14,0.96) 0%, rgba(16,11,22,0.8) 54%, rgba(11,9,14,0.42) 100%)'
                : 'linear-gradient(90deg, rgba(9,9,11,0.95) 0%, rgba(9,9,11,0.78) 54%, rgba(9,9,11,0.4) 100%)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--pf-bg)] via-transparent to-black/55" />
        <div className="pf-ambient-orb absolute -top-24 right-[10%] w-[440px] h-[440px] rounded-full bg-brand-gradient blur-[130px]" />
      </div>

      {/* Main Hero Area: Copy Left, Human-Body Theme Switcher on the Right */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-10 sm:pt-16 lg:pt-20 pb-6">
        <div className="pf-hero-rise flex justify-end mb-6 sm:mb-8">
          <TrackSwitcher track={track} onChangeTrack={onChangeTrack} size="md" />
        </div>

        <div className="max-w-3xl space-y-5">
          <p className="pf-hero-rise text-xs sm:text-sm font-medium pf-text-muted tracking-wide">
            {theme.heroKicker}
          </p>

          <h1
            key={track}
            className="pf-chapter-enter font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-[#FAFAFA]"
          >
            {theme.heroHeadlineLead}{' '}
            <span className="text-brand-gradient">{theme.heroHeadlineAccent}</span>
          </h1>

          <p className="pf-hero-rise pf-hero-delay-2 text-[#D4D4D8] text-base sm:text-lg max-w-lg leading-relaxed">
            {theme.heroSubtitle}
          </p>

          <div className="pf-hero-rise pf-hero-delay-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
            <button
              type="button"
              onClick={onBookTrial}
              className="pf-btn-primary px-7 py-3.5 text-base min-h-[48px]"
            >
              <span>Book Free Trial Session</span>
              <ArrowRight className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={onBuildPlan}
              className="px-6 py-3.5 rounded-[10px] pf-bg-surface/85 hover:bg-[var(--pf-surface-elevated)] border pf-border-line text-[#FAFAFA] font-display font-semibold text-sm sm:text-base transition-colors inline-flex items-center justify-center gap-2 min-h-[48px] whitespace-nowrap cursor-pointer"
            >
              <Calendar className="w-4 h-4 pf-text-accent" />
              <span>Build My Week</span>
            </button>
          </div>
        </div>
      </div>

      {/* Edge-to-Edge Full-Width Live Heart-Rate EKG Visualizer */}
      <div className="relative z-10 w-full mt-4">
        <div className="relative w-full h-20 sm:h-24 overflow-hidden pointer-events-none select-none">
          <svg
            viewBox="0 0 1440 96"
            preserveAspectRatio="none"
            className="w-full h-full"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="pf-full-ekg-grad" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
                <stop offset="0%" style={{ stopColor: 'var(--pf-flame-bright)' }} />
                <stop offset="50%" style={{ stopColor: 'var(--pf-crimson)' }} />
                <stop offset="100%" style={{ stopColor: 'var(--pf-violet)' }} />
              </linearGradient>
              <filter id="pf-ekg-glow" x="-10%" y="-40%" width="120%" height="180%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Subtle Edge-to-Edge Baseline Track */}
            <path
              d={FULL_EKG_PATH}
              fill="none"
              stroke="var(--pf-border)"
              strokeOpacity="0.65"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Soft Luminous Glow Under-Wave */}
            <path
              key={`glow-${selectedZone.id}`}
              d={FULL_EKG_PATH}
              fill="none"
              stroke="url(#pf-full-ekg-grad)"
              strokeOpacity="0.45"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
              filter="url(#pf-ekg-glow)"
              className="pf-ekg-full-path"
              style={{ ['--pf-ekg-speed' as string]: fullWaveDuration }}
            />

            {/* Crisp High-Energy Active Pulse Wave Sweeping Side-to-Side */}
            <path
              key={`line-${selectedZone.id}`}
              d={FULL_EKG_PATH}
              fill="none"
              stroke="url(#pf-full-ekg-grad)"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="pf-ekg-full-path"
              style={{ ['--pf-ekg-speed' as string]: fullWaveDuration }}
            />

            {/* Leading Luminous Pulse Spark Traveling Left-to-Right */}
            <circle r="4.5" fill="#FAFAFA" filter="url(#pf-ekg-glow)">
              <animateMotion
                key={`dot-${selectedZone.id}`}
                dur={fullWaveDuration}
                repeatCount="indefinite"
                path={FULL_EKG_PATH}
              />
            </circle>
          </svg>
        </div>

        {/* Clean Telemetry & Effort Zone Controls Strip */}
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pb-7 pt-2">
          <div className="pf-hero-rise pf-hero-delay-4 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            {/* BPM + Active Focus */}
            <div className="flex items-center gap-5">
              <div className="flex items-baseline gap-2">
                <AnimatedNumber
                  value={selectedZone.bpm}
                  className="text-2xl sm:text-3xl font-bold text-[#FAFAFA]"
                />
                <span className="text-xs font-semibold pf-text-accent-bright">
                  BPM · {selectedZone.pct}%
                </span>
              </div>
              <div className="h-5 w-px bg-[var(--pf-border)] hidden sm:block" aria-hidden="true" />
              <span className="text-xs sm:text-sm pf-text-muted truncate">
                {track === 'women' ? selectedZone.focusWomen : selectedZone.focusMen}
              </span>
            </div>

            {/* Effort Zone Selector + Compact Proof */}
            <div className="flex flex-wrap items-center gap-5">
              <div className="flex items-center gap-1 p-1 rounded-lg pf-bg-surface/90 border pf-border-line">
                {HERO_ZONES.map((zone) => {
                  const active = zone.id === selectedZone.id;
                  return (
                    <button
                      key={zone.id}
                      type="button"
                      onClick={() => setSelectedZone(zone)}
                      className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                        active
                          ? 'pf-bg-accent text-white shadow-sm'
                          : 'pf-text-muted hover:text-[#FAFAFA]'
                      }`}
                    >
                      {zone.label.split(' · ')[1]}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-5 text-xs">
                <div>
                  <span className="font-mono-num text-sm font-semibold text-[#FAFAFA]">
                    +<AnimatedNumber value={selectedZone.afterburn} />
                  </span>{' '}
                  <span className="pf-text-muted">kcal</span>
                </div>
                <div className="h-4 w-px bg-[var(--pf-border)]" aria-hidden="true" />
                <div>
                  <span className="font-mono-num text-sm font-semibold text-[#FAFAFA]">
                    4.9<span className="pf-text-accent">/5</span>
                  </span>{' '}
                  <span className="pf-text-muted">340+ reviews</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
