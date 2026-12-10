import { useEffect, useRef, useState } from 'react';
import {
  initScrollChoreography,
  initScrollReveal,
  initSpotlightCards,
} from './animations.js';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { VisualJourney } from './components/VisualJourney';
import { StarterWeekPlanner } from './components/StarterWeekPlanner';
import { StudioShowcase } from './components/StudioShowcase';
import { LiveSchedule } from './components/LiveSchedule';
import { MemberStoriesCarousel } from './components/MemberStoriesCarousel';
import { PricingAndProof } from './components/PricingAndProof';
import { BeginnerFaq } from './components/BeginnerFaq';
import { TrialBooking } from './components/TrialBooking';
import { Footer } from './components/Footer';
import { AboutStudio } from './components/AboutStudio';
import { CtaBand } from './components/CtaBand';
import { Page, SECTION_PAGE } from './data/pages';
import {
  BillingCycle,
  SavedTrialPass,
  ScheduleSlot,
  StudioTrack,
  TRACK_STUDIO_FORMATS,
} from './data/studioData';

const PASS_STORAGE_KEY = 'pulseforge_trial_pass_v2';
const TRACK_STORAGE_KEY = 'pulseforge_studio_track_v1';

const readPage = (): Page => {
  const h = window.location.hash.replace('#/', '') as Page;
  return ['home', 'programs', 'pricing', 'about', 'book'].includes(h) ? h : 'home';
};

export default function App() {
  const [page, setPage] = useState<Page>(readPage);
  const pendingScroll = useRef<string | null>(null);

  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const heroMediaRef = useRef<HTMLDivElement | null>(null);

  const [track, setTrack] = useState<StudioTrack>(() => {
    try {
      const saved = window.localStorage.getItem(TRACK_STORAGE_KEY);
      return saved === 'women' ? 'women' : 'men';
    } catch {
      return 'men';
    }
  });

  const [savedPass, setSavedPass] = useState<SavedTrialPass | null>(() => {
    try {
      const raw = window.localStorage.getItem(PASS_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SavedTrialPass) : null;
    } catch {
      return null;
    }
  });

  const [bookingPrefill, setBookingPrefill] = useState({
    format: TRACK_STUDIO_FORMATS[track][0].name,
    timeWindow: 'Evening (5:30 PM – 6:45 PM)',
    weeklyTarget: `${track === 'men' ? "Men's" : "Women's"} · 3 Days / Week · Brand New`,
    selectedPlanSummary: 'Free Trial ($0)',
    interestLabel: '',
  });

  // Sync studio theme attribute on root <html> for full CSS variable cascade
  useEffect(() => {
    document.documentElement.setAttribute('data-studio-theme', track);
    try {
      window.localStorage.setItem(TRACK_STORAGE_KEY, track);
    } catch {
      // Ignore storage errors
    }
  }, [track]);

  // Mount JS animation engine (scroll reveals, progress bar, parallax, spotlight cards)
  useEffect(() => {
    const stopReveal = initScrollReveal(document);
    const stopScroll = initScrollChoreography(
      progressBarRef.current,
      heroMediaRef.current
    );
    const stopSpotlight = initSpotlightCards(document);

    return () => {
      stopReveal();
      stopScroll();
      stopSpotlight();
    };
  }, [savedPass, track, page]);

  useEffect(() => {
    const onHash = () => setPage(readPage());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    const id = pendingScroll.current;
    pendingScroll.current = null;
    const target = id ? document.getElementById(id) : null;
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    else window.scrollTo({ top: 0 });
  }, [page]);

  const navigate = (next: Page) => {
    window.location.hash = `#/${next}`;
    setPage(next);
  };

  const handleChangeTrack = (nextTrack: StudioTrack) => {
    setTrack(nextTrack);
    setBookingPrefill((prev) => ({
      ...prev,
      format: TRACK_STUDIO_FORMATS[nextTrack][0].name,
      weeklyTarget: `${nextTrack === 'men' ? "Men's" : "Women's"} · 3 Days / Week · Brand New`,
    }));
  };

  const jumpToSection = (sectionId: string) => {
    const nextPage = SECTION_PAGE[sectionId] ?? 'home';
    if (nextPage !== page) {
      pendingScroll.current = sectionId;
      navigate(nextPage);
      return;
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSavePass = (pass: SavedTrialPass) => {
    setSavedPass(pass);
    try {
      window.localStorage.setItem(PASS_STORAGE_KEY, JSON.stringify(pass));
    } catch {
      // Ignore storage quota errors
    }
  };

  const handleClearPass = () => {
    setSavedPass(null);
    try {
      window.localStorage.removeItem(PASS_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const handleLockStarterPlan = (selection: {
    format: string;
    timeWindow: string;
    weeklyTarget: string;
  }) => {
    setBookingPrefill((prev) => ({
      ...prev,
      format: selection.format,
      timeWindow: selection.timeWindow,
      weeklyTarget: selection.weeklyTarget,
      interestLabel: selection.weeklyTarget,
    }));
    if (savedPass) handleClearPass();
    jumpToSection('booking');
  };

  const handleSelectFormat = (formatName: string) => {
    setBookingPrefill((prev) => ({
      ...prev,
      format: formatName,
      interestLabel: formatName,
    }));
    if (savedPass) handleClearPass();
    jumpToSection('booking');
  };

  const handleHoldStation = (slot: ScheduleSlot, formatName: string) => {
    const windowLabel =
      slot.dayGroup === 'weekend'
        ? 'Weekend Morning (8:30 AM – 11:30 AM)'
        : slot.time.includes('12:00')
        ? 'Midday Express (12:00 PM)'
        : slot.time.includes('AM')
        ? 'Morning (6:00 AM – 8:30 AM)'
        : 'Evening (5:30 PM – 6:45 PM)';

    setBookingPrefill((prev) => ({
      ...prev,
      format: formatName,
      timeWindow: windowLabel,
      interestLabel: `${formatName} · ${slot.time}`,
    }));
    if (savedPass) handleClearPass();
    jumpToSection('booking');
  };

  const handleCheckoutPlan = (summary: {
    tierName: string;
    billingCycle: BillingCycle;
    monthlyEffective: number;
    yearlySavings: number;
  }) => {
    const cycleLabel =
      summary.billingCycle === 'yearly'
        ? `Yearly $${summary.monthlyEffective}/mo (Save $${summary.yearlySavings}/yr)`
        : `Monthly $${summary.monthlyEffective}/mo`;

    setBookingPrefill((prev) => ({
      ...prev,
      selectedPlanSummary: `${summary.tierName} · ${cycleLabel}`,
      interestLabel: `${summary.tierName} · ${cycleLabel}`,
    }));
    if (savedPass) handleClearPass();
    jumpToSection('booking');
  };

  const handleBookFromStory = (label: string) => {
    setBookingPrefill((prev) => ({
      ...prev,
      interestLabel: label,
    }));
    if (savedPass) handleClearPass();
    jumpToSection('booking');
  };

  return (
    <div
      data-studio-theme={track}
      className="min-h-screen flex flex-col pf-bg-canvas text-[#FAFAFA] transition-colors duration-300"
    >
      {/* Reading Scroll Progress Hairline */}
      <div ref={progressBarRef} className="pf-scroll-progress" aria-hidden="true" />

      <Navbar hasSavedPass={Boolean(savedPass)} onJumpToSection={jumpToSection} page={page} onNavigate={navigate} />

      <main className="flex-grow">
        {page === 'home' && (
          <>
        <HeroSection
          track={track}
          onChangeTrack={handleChangeTrack}
          heroMediaRef={heroMediaRef}
          onBookTrial={() => jumpToSection('booking')}
          onBuildPlan={() => jumpToSection('planner')}
        />
        <VisualJourney onStartDayOne={() => jumpToSection('booking')} />
        <BeginnerFaq />
            <CtaBand onBook={() => jumpToSection('booking')} />
          </>
        )}

        {page === 'programs' && (
          <>
        <StudioShowcase
          track={track}
          onChangeTrack={handleChangeTrack}
          onSelectFormat={handleSelectFormat}
        />
        <LiveSchedule track={track} onHoldStation={handleHoldStation} />
        <StarterWeekPlanner
          track={track}
          onChangeTrack={handleChangeTrack}
          onLockPlan={handleLockStarterPlan}
        />
            <CtaBand onBook={() => jumpToSection('booking')} />
          </>
        )}

        {page === 'pricing' && (
          <>
        <PricingAndProof track={track} onCheckoutPlan={handleCheckoutPlan} />
        <BeginnerFaq />
          </>
        )}

        {page === 'about' && (
          <>
            <AboutStudio />
        <MemberStoriesCarousel onBookFromStory={handleBookFromStory} />
            <CtaBand onBook={() => jumpToSection('booking')} />
          </>
        )}

        {page === 'book' && (
        <TrialBooking
          track={track}
          prefill={bookingPrefill}
          savedPass={savedPass}
          onSavePass={handleSavePass}
          onClearPass={handleClearPass}
        />
        )}
      </main>

      {page !== 'book' && (
        <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 p-3 pf-bg-canvas/95 backdrop-blur border-t pf-border-line">
          <button type="button" onClick={() => jumpToSection('booking')} className="pf-btn-primary w-full py-3 text-sm min-h-[48px]">
            <span>Book Free Trial Session</span>
          </button>
        </div>
      )}

      <Footer onNavigate={navigate} />
    </div>
  );
}
