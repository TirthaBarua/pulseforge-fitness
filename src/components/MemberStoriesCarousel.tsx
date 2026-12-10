import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play, X } from 'lucide-react';
import { MEMBER_STORY_CARDS, MemberStoryCard } from '../data/studioData';
import { StudioImage } from './PulseLogo';

interface MemberStoriesCarouselProps {
  onBookFromStory: (storyName: string) => void;
}

export function MemberStoriesCarousel({ onBookFromStory }: MemberStoriesCarouselProps) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const [activeStory, setActiveStory] = useState<MemberStoryCard | null>(null);
  const [isPlayingStory, setIsPlayingStory] = useState(true);
  const [storyProgress, setStoryProgress] = useState(0);

  useEffect(() => {
    if (!activeStory) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveStory(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeStory]);

  useEffect(() => {
    if (!activeStory || !isPlayingStory) return;
    const interval = window.setInterval(() => {
      setStoryProgress((prev) => (prev >= 100 ? 0 : prev + 1.5));
    }, 150);
    return () => window.clearInterval(interval);
  }, [activeStory, isPlayingStory]);

  const scrollCarousel = (direction: 'left' | 'right') => {
    const el = scrollerRef.current;
    if (!el) return;
    const distance = Math.max(280, el.clientWidth * 0.65);
    el.scrollBy({
      left: direction === 'left' ? -distance : distance,
      behavior: 'smooth',
    });
  };

  const openStory = (story: MemberStoryCard) => {
    setActiveStory(story);
    setStoryProgress(0);
    setIsPlayingStory(true);
  };

  return (
    <section id="stories" className="py-16 sm:py-24 pf-bg-canvas border-b pf-border-line overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="pf-reveal text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.5rem] leading-[1.1] text-[#FAFAFA]">
            Real people. Real habits{' '}
            <span className="text-brand-gradient">at PulseForge.</span>
          </h2>
          <p className="text-sm sm:text-base pf-text-muted mt-2.5">
            Hear from a few of them.
          </p>
        </div>

        <div className="relative">
          <button
            type="button"
            aria-label="Scroll stories left"
            onClick={() => scrollCarousel('left')}
            className="hidden md:flex items-center justify-center w-11 h-11 rounded-full bg-black/75 hover:bg-[var(--pf-flame)] border border-white/20 text-white transition-colors absolute left-2 top-[41%] -translate-y-1/2 z-20 backdrop-blur-md cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            aria-label="Scroll stories right"
            onClick={() => scrollCarousel('right')}
            className="hidden md:flex items-center justify-center w-11 h-11 rounded-full bg-black/75 hover:bg-[var(--pf-flame)] border border-white/20 text-white transition-colors absolute right-2 top-[41%] -translate-y-1/2 z-20 backdrop-blur-md cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <div
            ref={scrollerRef}
            className="pf-no-scrollbar flex gap-4 sm:gap-5 overflow-x-auto snap-x snap-mandatory pb-2 px-1 lg:grid lg:grid-cols-5 lg:overflow-visible"
          >
            {MEMBER_STORY_CARDS.map((person, index) => (
              <article
                key={person.id}
                style={{ ['--pf-delay' as string]: `${index * 65}ms` }}
                className="pf-reveal shrink-0 w-[250px] sm:w-[265px] lg:w-auto snap-start group flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => openStory(person)}
                  aria-label={`Hear ${person.name}'s story`}
                  className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden pf-bg-surface border pf-border-line group-hover:border-white/30 transition-all text-left cursor-pointer"
                >
                  <StudioImage
                    src={person.portrait}
                    alt={`${person.name}, age ${person.age}`}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                    fallbackTitle={person.name}
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/92 via-black/30 to-transparent" />

                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex items-end justify-between gap-3">
                    <div className="min-w-0">
                      <span
                        className="block font-display text-2xl leading-none text-white/70 mb-1"
                        aria-hidden="true"
                      >
                        &ldquo;
                      </span>
                      <p className="font-display font-bold text-sm sm:text-[15px] leading-snug text-white">
                        {person.shortQuote}
                      </p>
                    </div>

                    <span
                      className="shrink-0 w-10 h-10 rounded-full bg-white/15 group-hover:bg-[var(--pf-flame)] border border-white/25 flex items-center justify-center transition-all duration-200 group-hover:scale-105 backdrop-blur-sm"
                      aria-hidden="true"
                    >
                      <Play className="w-4 h-4 text-white fill-white ml-0.5" />
                    </span>
                  </div>
                </button>

                {/* Clean Below-Card Info: Name, Profession, Age & Service Time */}
                <div className="pt-3 px-0.5 space-y-0.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display font-bold text-[15px] text-[#FAFAFA] truncate">
                      {person.name}
                    </h3>
                    <span className="font-mono-num text-xs pf-text-muted shrink-0">
                      Age {person.age}
                    </span>
                  </div>
                  <p className="text-xs font-medium text-[#D4D4D8] truncate">
                    {person.profession}
                  </p>
                  <p className="font-mono-num text-[11px] pf-text-accent-bright">
                    {person.serviceTime}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Story Experience Modal */}
      {activeStory && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeStory.name} story`}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setActiveStory(null)}
        >
          <div
            className="pf-chapter-enter w-full max-w-2xl pf-bg-surface border pf-border-line rounded-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="md:col-span-5 relative min-h-[260px] md:min-h-[390px] bg-black">
              <StudioImage
                src={activeStory.portrait}
                alt={activeStory.name}
                className="w-full h-full object-cover object-top"
                fallbackTitle={activeStory.name}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/30" />

              <div className="absolute inset-x-0 bottom-0 p-4 space-y-2.5">
                <div className="flex items-center justify-between text-xs text-white/90">
                  <button
                    type="button"
                    onClick={() => setIsPlayingStory((p) => !p)}
                    className="inline-flex items-center gap-1.5 font-semibold cursor-pointer hover:text-white"
                  >
                    {isPlayingStory ? (
                      <Pause className="w-3.5 h-3.5 pf-text-accent-bright" />
                    ) : (
                      <Play className="w-3.5 h-3.5 pf-text-accent-bright" />
                    )}
                    <span>{isPlayingStory ? 'Playing' : 'Paused'}</span>
                  </button>
                  <span className="font-mono-num text-[11px] text-white/75">
                    {activeStory.storyDuration}
                  </span>
                </div>
                <div className="h-1 w-full bg-white/20 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-brand-gradient transition-all duration-150"
                    style={{ width: `${storyProgress}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="md:col-span-7 p-6 sm:p-7 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display font-bold text-xl text-[#FAFAFA]">
                      {activeStory.name}
                    </h3>
                    <p className="text-xs pf-text-muted mt-0.5">
                      {activeStory.profession} · Age {activeStory.age} ·{' '}
                      <span className="font-mono-num pf-text-accent-bright">{activeStory.serviceTime}</span>
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-label="Close story"
                    onClick={() => setActiveStory(null)}
                    className="w-9 h-9 rounded-lg pf-bg-elevated border pf-border-line flex items-center justify-center pf-text-muted hover:text-[#FAFAFA] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <blockquote className="text-sm sm:text-[15px] text-[#FAFAFA] leading-relaxed">
                  &ldquo;{activeStory.fullStory}&rdquo;
                </blockquote>

                <div className="space-y-2 pt-3 border-t pf-border-line text-xs">
                  <div>
                    <span className="pf-text-muted">Before: </span>
                    <span className="text-[#E4E4E7]">{activeStory.beforeState}</span>
                  </div>
                  <div>
                    <span className="pf-text-muted">Now: </span>
                    <span className="pf-text-accent-bright font-semibold">{activeStory.todayOutcome}</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  const personName = activeStory.name;
                  setActiveStory(null);
                  onBookFromStory(`Inspired by ${personName}`);
                }}
                className="pf-btn-primary w-full py-3.5 text-sm min-h-[44px]"
              >
                <span>Book Free Trial Session</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
