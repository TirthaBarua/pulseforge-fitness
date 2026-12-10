import { useEffect, useState } from 'react';
import { ArrowRight, Pause, Play } from 'lucide-react';
import { STORY_CHAPTERS } from '../data/studioData';
import { AnimatedNumber, StudioImage } from './PulseLogo';

interface VisualJourneyProps {
  onStartDayOne: () => void;
}

export function VisualJourney({ onStartDayOne }: VisualJourneyProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % STORY_CHAPTERS.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [isAutoPlaying]);

  const chapter = STORY_CHAPTERS[activeIndex];

  return (
    <section id="story" className="py-20 sm:py-28 border-b pf-border-line relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Auto-Play Toggle */}
        <div className="pf-reveal flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-wider pf-text-accent mb-2">
              The 30-Day Habit Shift
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-[2.25rem] leading-[1.12] text-[#FAFAFA]">
              How “not doing anything” turns into showing up every week.
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsAutoPlaying((prev) => !prev)}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg pf-bg-surface border pf-border-line text-xs font-semibold text-[#FAFAFA] hover:border-[var(--pf-flame)] transition-colors whitespace-nowrap cursor-pointer min-h-[40px]"
            >
              {isAutoPlaying ? <Pause className="w-3.5 h-3.5 pf-text-accent" /> : <Play className="w-3.5 h-3.5 pf-text-accent" />}
              <span>{isAutoPlaying ? 'Pause Story' : 'Play Story'}</span>
            </button>
          </div>
        </div>

        {/* Interactive Chapter Stepper */}
        <div className="pf-reveal grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 mb-10" role="tablist" aria-label="Transformation chapters">
          {STORY_CHAPTERS.map((item, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={item.id}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => {
                  setActiveIndex(index);
                  setIsAutoPlaying(false);
                }}
                className={`text-left p-4 rounded-xl border transition-all cursor-pointer relative overflow-hidden ${
                  isActive
                    ? 'pf-bg-elevated pf-border-accent text-[#FAFAFA]'
                    : 'pf-bg-surface pf-border-line pf-text-muted hover:text-[#FAFAFA]'
                }`}
              >
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className={`font-mono-num font-semibold ${isActive ? 'pf-text-accent' : 'text-[#71717A]'}`}>
                    {item.step}
                  </span>
                  <span className="truncate ml-2">{item.timeframe.split(' · ')[0]}</span>
                </div>
                <div className="font-display font-semibold text-sm sm:text-base text-[#FAFAFA] truncate">
                  {item.timeframe.split(' · ')[1]}
                </div>
                {/* Progress hairline */}
                <div className="mt-3 h-0.5 w-full bg-[var(--pf-border)] overflow-hidden rounded-full">
                  <div
                    className="h-full bg-brand-gradient pf-bar-fill"
                    style={{ transform: `scaleX(${index < activeIndex ? 1 : isActive ? 1 : 0})` }}
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Main 2-Column Visual Story Frame */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left: Cinematic Story Photograph */}
          <div className="lg:col-span-7 relative rounded-2xl overflow-hidden pf-bg-surface border pf-border-line min-h-[320px] sm:min-h-[420px]">
            {STORY_CHAPTERS.map((item, idx) => (
              <div
                key={item.id}
                className={`absolute inset-0 transition-opacity duration-700 ${
                  idx === activeIndex ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                }`}
              >
                <StudioImage
                  src={item.image}
                  alt={item.imageAlt}
                  className={`w-full h-full object-cover pf-ken-burns ${item.imageCropClass || ''}`}
                  fallbackTitle={item.title}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/92 via-[#09090B]/25 to-transparent" />
              </div>
            ))}

            {/* Bottom Image Story Thought Overlay */}
            <div className="absolute inset-x-0 bottom-0 z-20 p-6 sm:p-8">
              <div key={chapter.id} className="pf-chapter-enter space-y-2 max-w-lg">
                <p className="text-xs font-medium pf-text-accent-bright">{chapter.timeframe}</p>
                <p className="font-display font-bold text-xl sm:text-2xl text-[#FAFAFA] leading-snug">
                  {chapter.thought}
                </p>
              </div>
            </div>
          </div>

          {/* Right: Minimal Narrative & Animated Momentum Readout */}
          <div className="lg:col-span-5 flex flex-col justify-between pf-bg-surface border pf-border-line rounded-2xl p-6 sm:p-8">
            <div key={chapter.id} className="pf-chapter-enter space-y-5">
              <div>
                <h3 className="font-display font-bold text-2xl sm:text-[1.65rem] leading-tight text-[#FAFAFA]">
                  {chapter.title}
                </h3>
                <p className="text-sm sm:text-[15px] pf-text-muted mt-3 leading-relaxed">
                  {chapter.caption}
                </p>
              </div>

              {/* Animated Visual Momentum Shift Bars */}
              <div className="space-y-4 pt-4 border-t pf-border-line">
                <div>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="pf-text-muted">Daily Energy &amp; Drive</span>
                    <AnimatedNumber value={chapter.energyScore} suffix="%" className="text-[#FAFAFA] font-semibold" />
                  </div>
                  <div className="h-1.5 pf-bg-elevated rounded-full overflow-hidden">
                    <div
                      className="h-full bg-brand-gradient pf-bar-fill rounded-full"
                      style={{ transform: `scaleX(${chapter.energyScore / 100})` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="pf-text-muted">Weekly Active Minutes</span>
                    <AnimatedNumber value={chapter.weeklyMinutes} suffix=" min" className="text-[#FAFAFA] font-semibold" />
                  </div>
                  <div className="h-1.5 pf-bg-elevated rounded-full overflow-hidden">
                    <div
                      className="h-full pf-bg-accent pf-bar-fill rounded-full"
                      style={{ transform: `scaleX(${Math.min(1, chapter.weeklyMinutes / 250)})` }}
                    />
                  </div>
                </div>
              </div>

              {/* Crisp 2-Stat Summary Row */}
              <div className="grid grid-cols-2 gap-4 pt-4 border-t pf-border-line">
                <div>
                  <div className="text-xs pf-text-muted">Habit Streak</div>
                  <div className="text-2xl font-bold text-[#FAFAFA] mt-0.5">
                    <AnimatedNumber value={chapter.streakDays} suffix="d" />
                  </div>
                </div>
                <div>
                  <div className="text-xs pf-text-muted">Resting Heart Rate</div>
                  <div className="text-2xl font-bold text-[#FAFAFA] mt-0.5">
                    <AnimatedNumber value={chapter.restingBpm} suffix=" bpm" />
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t pf-border-line">
              <button
                type="button"
                onClick={onStartDayOne}
                className="pf-btn-primary w-full py-3.5 text-sm min-h-[44px]"
              >
                <span>Book Free Trial Session</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
