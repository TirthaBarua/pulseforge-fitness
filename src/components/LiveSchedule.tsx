import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ScheduleSlot, StudioTrack, WEEKLY_SCHEDULE } from '../data/studioData';

interface LiveScheduleProps {
  track: StudioTrack;
  onHoldStation: (slot: ScheduleSlot, formatName: string) => void;
}

const DAY_TABS: { id: 'mwf' | 'tuthu' | 'weekend'; label: string }[] = [
  { id: 'mwf', label: 'Mon · Wed · Fri' },
  { id: 'tuthu', label: 'Tue · Thu' },
  { id: 'weekend', label: 'Sat · Sun' },
];

export function LiveSchedule({ track, onHoldStation }: LiveScheduleProps) {
  const [dayGroup, setDayGroup] = useState<'mwf' | 'tuthu' | 'weekend'>('mwf');

  const slots = WEEKLY_SCHEDULE.filter((slot) => slot.dayGroup === dayGroup);

  return (
    <section id="schedule" className="py-20 sm:py-28 pf-bg-surface border-b pf-border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="pf-reveal flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold tracking-wider pf-text-accent mb-2">
              {track === 'men' ? "Men's Track Timetable" : "Women's Track Timetable"}
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-[2.2rem] leading-[1.12] text-[#FAFAFA]">
              Pick a time. Hold your station.
            </h2>
          </div>

          {/* Interactive Day Segmented Control */}
          <div className="flex items-center gap-1 p-1 rounded-xl pf-bg-canvas border pf-border-line w-fit">
            {DAY_TABS.map((tab) => {
              const active = dayGroup === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setDayGroup(tab.id)}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all whitespace-nowrap cursor-pointer min-h-[38px] ${
                    active
                      ? 'pf-bg-accent text-white'
                      : 'pf-text-muted hover:text-[#FAFAFA]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Tabular Schedule List */}
        <div className="pf-reveal pf-bg-canvas border pf-border-line rounded-2xl divide-y divide-[var(--pf-border)] overflow-hidden">
          {slots.map((slot) => {
            const remaining = slot.capacity - slot.filled;
            const fillRatio = slot.filled / slot.capacity;
            const formatName = track === 'women' ? slot.formatWomen : slot.formatMen;

            return (
              <div
                key={slot.id}
                className="p-5 sm:px-7 sm:py-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-[var(--pf-surface)] transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-8 min-w-0">
                  <span className="font-mono-num font-semibold text-base sm:text-lg pf-text-accent-bright w-24 shrink-0">
                    {slot.time}
                  </span>
                  <div className="min-w-0">
                    <div className="font-display font-bold text-base sm:text-lg text-[#FAFAFA] truncate">
                      {formatName}
                    </div>
                    <div className="text-xs pf-text-muted mt-0.5">
                      Coach {slot.coach}
                    </div>
                  </div>
                </div>

                {/* Live 14-Station Capacity Indicator + Action */}
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 shrink-0">
                  <div className="w-40">
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="pf-text-muted font-mono-num">
                        {slot.filled}/{slot.capacity} filled
                      </span>
                      <span className="text-[#FAFAFA] font-semibold">
                        {remaining} open
                      </span>
                    </div>
                    <div className="h-1.5 w-full pf-bg-elevated rounded-full overflow-hidden">
                      <div
                        className="h-full bg-brand-gradient pf-bar-fill rounded-full"
                        style={{ transform: `scaleX(${fillRatio})` }}
                      />
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onHoldStation(slot, formatName)}
                    className="px-4 py-2.5 rounded-lg pf-bg-elevated hover:bg-[var(--pf-flame)] border pf-border-line hover:border-[var(--pf-flame)] text-[#FAFAFA] font-display font-semibold text-xs sm:text-sm transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer min-h-[40px]"
                  >
                    <span>Book Free Trial Session</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
