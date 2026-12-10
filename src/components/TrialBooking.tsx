import { FormEvent, useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, RotateCcw } from 'lucide-react';
import {
  SavedTrialPass,
  StudioTrack,
  TRACK_STUDIO_FORMATS,
} from '../data/studioData';
import { PulseHexLogo } from './PulseLogo';

interface BookingPrefill {
  format: string;
  timeWindow: string;
  weeklyTarget: string;
  selectedPlanSummary: string;
  interestLabel: string;
}

interface TrialBookingProps {
  track: StudioTrack;
  prefill: BookingPrefill;
  savedPass: SavedTrialPass | null;
  onSavePass: (pass: SavedTrialPass) => void;
  onClearPass: () => void;
}

export function TrialBooking({
  track,
  prefill,
  savedPass,
  onSavePass,
  onClearPass,
}: TrialBookingProps) {
  const trackFormats = TRACK_STUDIO_FORMATS[track];
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [format, setFormat] = useState(prefill.format || trackFormats[0].name);
  const [timeWindow, setTimeWindow] = useState(prefill.timeWindow);
  const [weeklyTarget, setWeeklyTarget] = useState(prefill.weeklyTarget);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    setFormat(prefill.format || trackFormats[0].name);
    setTimeWindow(prefill.timeWindow);
    setWeeklyTarget(prefill.weeklyTarget);
  }, [prefill, trackFormats]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();

    if (trimmedName.length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (trimmedPhone.replace(/\D/g, '').length < 7) {
      setErrorMsg('Please enter a valid mobile number for your check-in pass.');
      return;
    }

    setErrorMsg('');
    const passId = `PF-${Math.floor(1000 + Math.random() * 9000)}`;
    const stationNumber = Math.floor(1 + Math.random() * 14);

    onSavePass({
      passId,
      name: trimmedName,
      email: trimmedEmail,
      phone: trimmedPhone,
      track,
      format,
      timeWindow,
      weeklyTarget,
      selectedPlanSummary: prefill.selectedPlanSummary || 'Free Trial Only ($0)',
      stationNumber,
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    });
  };

  return (
    <section id="booking" className="py-20 sm:py-28 pf-bg-surface relative overflow-hidden">
      <div className="pf-ambient-orb absolute -bottom-32 -right-24 w-[420px] h-[420px] rounded-full bg-brand-gradient blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Side: Concise Value Promise */}
          <div className="pf-reveal-left lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-semibold tracking-wider pf-text-accent mb-2">
                Free Trial
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl leading-[1.1] text-[#FAFAFA]">
                Show up once. Feel the shift.
              </h2>
              <p className="text-sm sm:text-[15px] pf-text-muted mt-3 leading-relaxed">
                Bring sneakers and water. We handle the rest.
              </p>
            </div>

            <div className="space-y-3 pt-4 border-t pf-border-line text-sm text-[#D4D4D8]">
              <div className="flex items-center justify-between py-1">
                <span className="pf-text-muted">Studio</span>
                <span>740 Foundry District Blvd</span>
              </div>
              <div className="flex items-center justify-between py-1">
                <span className="pf-text-muted">Hours</span>
                <span className="font-mono-num text-xs">Mon–Fri 5:30a–8p · Sat–Sun 7:30a–1p</span>
              </div>
              <div className="flex items-center justify-between py-1">
                <span className="pf-text-muted">Today</span>
                <span className="font-mono-num font-semibold pf-text-accent-bright">$0 · No Card</span>
              </div>
            </div>
          </div>

          {/* Right Side: Fast Form OR Interactive Digital Studio Pass */}
          <div className="pf-reveal-right lg:col-span-7">
            {savedPass ? (
              <div
                data-tilt="true"
                className="pf-spotlight-card pf-chapter-enter pf-bg-canvas border pf-border-accent rounded-2xl p-6 sm:p-9 space-y-7"
              >
                <div className="relative z-10 flex items-center justify-between border-b pf-border-line pb-5">
                  <div className="flex items-center gap-3">
                    <PulseHexLogo className="w-9 h-9" gradientId="pf-pass-logo" />
                    <div>
                      <div className="text-xs pf-text-accent-bright font-semibold">
                        Confirmed Free Trial Pass · {savedPass.track === 'men' ? "Men's" : "Women's"} Track
                      </div>
                      <h3 className="font-display font-bold text-xl text-[#FAFAFA]">
                        {savedPass.name}
                      </h3>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[11px] pf-text-muted">Pass ID</div>
                    <div className="font-mono-num font-semibold text-sm text-[#FAFAFA]">
                      {savedPass.passId}
                    </div>
                  </div>
                </div>

                <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm">
                  <div>
                    <div className="text-xs pf-text-muted">First Class</div>
                    <div className="font-display font-semibold text-base text-[#FAFAFA] mt-0.5">
                      {savedPass.format}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs pf-text-muted">Time Window</div>
                    <div className="font-medium text-[#FAFAFA] mt-0.5">{savedPass.timeWindow}</div>
                  </div>
                  <div>
                    <div className="text-xs pf-text-muted">Weekly Goal</div>
                    <div className="font-medium text-[#FAFAFA] mt-0.5">
                      {savedPass.weeklyTarget}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs pf-text-muted">Locked Rate / Station</div>
                    <div className="font-mono-num font-semibold pf-text-accent-bright mt-0.5">
                      Rack #{savedPass.stationNumber} · {savedPass.selectedPlanSummary}
                    </div>
                  </div>
                </div>

                <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-5 border-t pf-border-line">
                  <div className="flex items-center gap-2 text-xs text-[#D4D4D8]">
                    <CheckCircle2 className="w-4 h-4 pf-text-accent shrink-0" />
                    <span>Arrive 10 minutes early for heart-rate band pairing.</span>
                  </div>
                  <button
                    type="button"
                    onClick={onClearPass}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg pf-bg-surface border pf-border-line text-xs font-semibold pf-text-muted hover:text-[#FAFAFA] transition-colors whitespace-nowrap cursor-pointer min-h-[40px]"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Update Booking</span>
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="pf-bg-canvas border pf-border-line rounded-2xl p-6 sm:p-9 space-y-5"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b pf-border-line">
                  <div>
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-[#FAFAFA]">
                      Claim Your Free Trial Pass
                    </h3>
                    <p className="text-xs pf-text-muted mt-0.5">
                      Instant station reservation · 30 seconds
                    </p>
                  </div>
                  {prefill.interestLabel && (
                    <span className="text-xs font-semibold pf-text-accent-bright">
                      {prefill.interestLabel}
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="pf-name" className="block text-xs font-medium pf-text-muted mb-1.5">
                      Full Name
                    </label>
                    <input
                      id="pf-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Rivera"
                      className="w-full px-3.5 py-3 rounded-lg pf-bg-surface border pf-border-line text-sm text-[#FAFAFA] placeholder:text-[#52525B] focus:border-[var(--pf-flame)] focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="pf-phone" className="block text-xs font-medium pf-text-muted mb-1.5">
                      Mobile Number
                    </label>
                    <input
                      id="pf-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(555) 019-2834"
                      className="w-full px-3.5 py-3 rounded-lg pf-bg-surface border pf-border-line text-sm text-[#FAFAFA] placeholder:text-[#52525B] focus:border-[var(--pf-flame)] focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="pf-email" className="block text-xs font-medium pf-text-muted mb-1.5">
                    Email Address
                  </label>
                  <input
                    id="pf-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@example.com"
                    className="w-full px-3.5 py-3 rounded-lg pf-bg-surface border pf-border-line text-sm text-[#FAFAFA] placeholder:text-[#52525B] focus:border-[var(--pf-flame)] focus:outline-none transition-colors"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="pf-format" className="block text-xs font-medium pf-text-muted mb-1.5">
                      First Class Format ({track === 'men' ? "Men's" : "Women's"})
                    </label>
                    <select
                      id="pf-format"
                      value={format}
                      onChange={(e) => setFormat(e.target.value)}
                      className="w-full px-3.5 py-3 rounded-lg pf-bg-surface border pf-border-line text-sm text-[#FAFAFA] focus:border-[var(--pf-flame)] focus:outline-none transition-colors"
                    >
                      {trackFormats.map((fmt) => (
                        <option key={fmt.id} value={fmt.name}>
                          {fmt.name} ({fmt.days})
                        </option>
                      ))}
                      <option value="Coach Recommendation">Not Sure — Coach Pick</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="pf-window" className="block text-xs font-medium pf-text-muted mb-1.5">
                      Preferred Time Window
                    </label>
                    <select
                      id="pf-window"
                      value={timeWindow}
                      onChange={(e) => setTimeWindow(e.target.value)}
                      className="w-full px-3.5 py-3 rounded-lg pf-bg-surface border pf-border-line text-sm text-[#FAFAFA] focus:border-[var(--pf-flame)] focus:outline-none transition-colors"
                    >
                      <option value="Morning (6:00 AM – 8:30 AM)">Morning (6:00 AM – 8:30 AM)</option>
                      <option value="Midday Express (12:00 PM)">Midday Express (12:00 PM)</option>
                      <option value="Evening (5:30 PM – 6:45 PM)">Evening (5:30 PM – 6:45 PM)</option>
                      <option value="Weekend Morning (8:30 AM – 11:30 AM)">Weekend Morning (8:30 AM – 11:30 AM)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="pf-goal" className="block text-xs font-medium pf-text-muted mb-1.5">
                    Weekly Rhythm Target
                  </label>
                  <input
                    id="pf-goal"
                    type="text"
                    value={weeklyTarget}
                    onChange={(e) => setWeeklyTarget(e.target.value)}
                    className="w-full px-3.5 py-3 rounded-lg pf-bg-surface border pf-border-line text-sm text-[#FAFAFA] focus:border-[var(--pf-flame)] focus:outline-none transition-colors"
                  />
                </div>

                {errorMsg && (
                  <p role="alert" className="text-xs font-medium text-[#FB7185]">
                    {errorMsg}
                  </p>
                )}

                <button type="submit" className="pf-btn-primary w-full py-4 text-base min-h-[48px]">
                  <span>Book Free Trial Session</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
