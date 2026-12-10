import { useMemo, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  buildStarterWeekPlan,
  ExperienceLevel,
  FrequencyOption,
  StudioTrack,
  TimeWindow,
} from '../data/studioData';
import { AnimatedNumber } from './PulseLogo';
import { TrackSwitcher } from './TrackSwitcher';

interface StarterWeekPlannerProps {
  track: StudioTrack;
  onChangeTrack: (track: StudioTrack) => void;
  onLockPlan: (selection: {
    format: string;
    timeWindow: string;
    weeklyTarget: string;
  }) => void;
}

const FREQUENCIES: { value: FrequencyOption; label: string; hint: string }[] = [
  { value: 2, label: '2 Days', hint: 'Ease in' },
  { value: 3, label: '3 Days', hint: 'Sweet spot' },
  { value: 5, label: '5 Days', hint: 'Momentum' },
  { value: 7, label: 'Daily', hint: 'Every day' },
];

const LEVELS: { value: ExperienceLevel; label: string }[] = [
  { value: 'beginner', label: 'Brand New' },
  { value: 'returning', label: 'Returning' },
  { value: 'ready', label: 'Ready to Push' },
];

const WINDOWS: { value: TimeWindow; label: string; slotText: string }[] = [
  { value: 'morning', label: 'Morning', slotText: 'Morning (6:00 – 8:30 AM)' },
  { value: 'midday', label: 'Midday', slotText: 'Midday (12:00 PM)' },
  { value: 'evening', label: 'Evening', slotText: 'Evening (5:30 – 6:45 PM)' },
];

export function StarterWeekPlanner({
  track,
  onChangeTrack,
  onLockPlan,
}: StarterWeekPlannerProps) {
  const [frequency, setFrequency] = useState<FrequencyOption>(3);
  const [level, setLevel] = useState<ExperienceLevel>('beginner');
  const [timeWindow, setTimeWindow] = useState<TimeWindow>('evening');

  const plan = useMemo(
    () => buildStarterWeekPlan(frequency, level, track),
    [frequency, level, track]
  );
  const selectedWindowObj = WINDOWS.find((w) => w.value === timeWindow) || WINDOWS[2];

  const handleLock = () => {
    onLockPlan({
      format: plan.defaultFirstFormat,
      timeWindow: selectedWindowObj.slotText,
      weeklyTarget: `${frequency === 7 ? 'Daily Mix' : `${frequency} Days / Week`} · ${
        LEVELS.find((l) => l.value === level)?.label
      }`,
    });
  };

  return (
    <section id="planner" className="py-16 sm:py-24 pf-bg-surface border-b pf-border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="pf-reveal flex items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold tracking-wider pf-text-accent mb-2">
              Starter Week Planner
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-[2.2rem] leading-[1.12] text-[#FAFAFA]">
              Build your first week.
            </h2>
          </div>

          <TrackSwitcher track={track} onChangeTrack={onChangeTrack} size="sm" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          {/* Left Controls */}
          <div className="pf-reveal-left lg:col-span-5 pf-bg-canvas border pf-border-line rounded-2xl p-6 flex flex-col justify-between gap-6">
            <div className="space-y-6">
              <div>
                <div className="text-xs font-semibold text-[#FAFAFA] mb-2.5">
                  01. Days per week
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {FREQUENCIES.map((item) => {
                    const active = frequency === item.value;
                    return (
                      <button
                        key={item.value}
                        type="button"
                        onClick={() => setFrequency(item.value)}
                        className={`px-3.5 py-3 rounded-xl border text-left transition-all cursor-pointer ${
                          active
                            ? 'pf-bg-elevated pf-border-accent text-[#FAFAFA]'
                            : 'pf-bg-surface pf-border-line pf-text-muted hover:text-[#FAFAFA]'
                        }`}
                      >
                        <div className="font-display font-bold text-sm text-[#FAFAFA]">{item.label}</div>
                        <div className={`text-xs mt-0.5 ${active ? 'pf-text-accent-bright' : 'text-[#71717A]'}`}>
                          {item.hint}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="text-xs font-semibold text-[#FAFAFA] mb-2.5">
                  02. Starting level
                </div>
                <div className="flex flex-wrap gap-2">
                  {LEVELS.map((item) => {
                    const active = level === item.value;
                    return (
                      <button
                        key={item.value}
                        type="button"
                        onClick={() => setLevel(item.value)}
                        className={`px-3.5 py-2.5 rounded-lg text-xs font-semibold border transition-all whitespace-nowrap cursor-pointer ${
                          active
                            ? 'pf-bg-accent pf-border-accent text-white'
                            : 'pf-bg-surface pf-border-line pf-text-muted hover:text-[#FAFAFA]'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="text-xs font-semibold text-[#FAFAFA] mb-2.5">
                  03. Time of day
                </div>
                <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl pf-bg-surface border pf-border-line">
                  {WINDOWS.map((item) => {
                    const active = timeWindow === item.value;
                    return (
                      <button
                        key={item.value}
                        type="button"
                        onClick={() => setTimeWindow(item.value)}
                        className={`py-2.5 px-2 rounded-lg text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                          active
                            ? 'pf-bg-elevated text-[#FAFAFA] shadow-sm'
                            : 'pf-text-muted hover:text-[#FAFAFA]'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="pt-5 border-t pf-border-line">
              <p className="text-xs pf-text-muted leading-relaxed">{plan.coachNote}</p>
            </div>
          </div>

          {/* Right Visual 7-Day Studio Strip */}
          <div className="pf-reveal-right lg:col-span-7 pf-bg-canvas border pf-border-line rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-7">
            <div>
              <div className="flex items-center justify-between gap-2 pb-5 border-b pf-border-line">
                <h3 className="font-display font-bold text-lg sm:text-xl text-[#FAFAFA]">
                  {plan.summaryTitle}
                </h3>
                <span className="text-xs pf-text-muted font-mono-num">
                  {selectedWindowObj.slotText}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-7 gap-2 my-6">
                {plan.days.map((d) => {
                  let barColor = 'var(--pf-border)';
                  if (d.category === 'primary') barColor = 'var(--pf-flame)';
                  else if (d.category === 'secondary') barColor = 'var(--pf-crimson)';
                  else if (d.category === 'hybrid') barColor = 'var(--pf-violet)';
                  else if (d.category === 'recovery' && d.active) barColor = '#52525B';

                  return (
                    <div
                      key={`${track}-${d.day}`}
                      className={`rounded-xl p-3 border transition-all duration-300 flex flex-col justify-between min-h-[126px] ${
                        d.active
                          ? 'pf-bg-surface border-white/15'
                          : 'pf-bg-canvas pf-border-line opacity-60'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono-num text-xs font-semibold text-[#FAFAFA]">
                          {d.short}
                        </span>
                        {d.active && <Check className="w-3.5 h-3.5 pf-text-accent" />}
                      </div>

                      <div className="my-2 space-y-0.5">
                        <div className="font-display font-semibold text-xs leading-snug text-[#FAFAFA]">
                          {d.session}
                        </div>
                        <div className="text-[11px] pf-text-muted leading-snug">
                          {d.exercises}
                        </div>
                      </div>

                      <div
                        className="h-1 w-full rounded-full transition-colors duration-300"
                        style={{ backgroundColor: barColor }}
                      />
                    </div>
                  );
                })}
              </div>

              <div className="grid grid-cols-3 gap-4 pt-5 border-t pf-border-line">
                <div>
                  <div className="text-xs pf-text-muted">30-Day Sessions</div>
                  <div className="text-2xl font-bold text-[#FAFAFA] mt-0.5">
                    <AnimatedNumber value={plan.monthlySessions} />
                  </div>
                </div>
                <div>
                  <div className="text-xs pf-text-muted">Active Time</div>
                  <div className="text-2xl font-bold text-[#FAFAFA] mt-0.5">
                    <AnimatedNumber value={plan.monthlyMinutes} suffix="m" />
                  </div>
                </div>
                <div>
                  <div className="text-xs pf-text-muted">Est. Burn</div>
                  <div className="text-2xl font-bold pf-text-accent-bright mt-0.5">
                    <AnimatedNumber value={plan.projectedKcal} />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 pt-5 border-t pf-border-line">
              <span className="text-xs pf-text-muted">First session free</span>
              <button
                type="button"
                onClick={handleLock}
                className="pf-btn-primary px-6 py-3 text-sm min-h-[44px]"
              >
                <span>Lock Into Free Trial</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
