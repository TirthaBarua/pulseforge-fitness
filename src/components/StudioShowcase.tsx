import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  STUDIO_AMENITIES,
  STUDIO_IMAGES,
  StudioTrack,
  TRACK_STUDIO_FORMATS,
} from '../data/studioData';
import { StudioImage } from './PulseLogo';
import { TrackSwitcher } from './TrackSwitcher';

interface StudioShowcaseProps {
  track: StudioTrack;
  onChangeTrack: (track: StudioTrack) => void;
  onSelectFormat: (formatName: string) => void;
}

const RHYTHM_ITEMS_MEN = [
  '14 Athletes Max',
  'Eleiko Racks',
  'Live Heart-Rate Wall',
  'Assault Runners & Sleds',
  'Beginner-First Coaching',
  'Eucalyptus Lounge',
];

const RHYTHM_ITEMS_WOMEN = [
  '14 Athletes Max',
  'Glute & Core Sculpt',
  'Live Heart-Rate Wall',
  'Low-Impact Ergs',
  'Supportive Coaching',
  'Eucalyptus Lounge',
];

export function StudioShowcase({
  track,
  onChangeTrack,
  onSelectFormat,
}: StudioShowcaseProps) {
  const [activeAmenityId, setActiveAmenityId] = useState(STUDIO_AMENITIES[0].id);
  const activeAmenity =
    STUDIO_AMENITIES.find((a) => a.id === activeAmenityId) || STUDIO_AMENITIES[0];

  const formats = TRACK_STUDIO_FORMATS[track];
  const marqueeItems = track === 'women' ? RHYTHM_ITEMS_WOMEN : RHYTHM_ITEMS_MEN;

  return (
    <section id="studio" className="border-b pf-border-line">
      {/* Subtle Kinetic Ribbon */}
      <div className="border-b pf-border-line py-3 overflow-hidden pf-bg-canvas">
        <div className="pf-marquee-track items-center gap-8 text-xs font-medium pf-text-muted">
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <div key={`${item}-${idx}`} className="flex items-center gap-8 whitespace-nowrap">
              <span>{item}</span>
              <span className="pf-text-accent" aria-hidden="true">·</span>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        {/* Clean Architectural Studio Photo (Zero Blur) + Highlights */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch mb-16">
          <div className="pf-reveal-left lg:col-span-7 relative rounded-2xl overflow-hidden border pf-border-line min-h-[300px] sm:min-h-[380px]">
            <StudioImage
              src={STUDIO_IMAGES.studioLounge}
              alt="Clean architectural view of PulseForge barbell racks, Concept2 rowers, and oak towel recovery bar"
              className="w-full h-full object-cover pf-ken-burns"
              fallbackTitle="PulseForge Studio Floor"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/88 via-[#09090B]/15 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
              <p className="text-xs font-semibold pf-text-accent-bright">{activeAmenity.metric}</p>
              <h3 className="font-display font-bold text-xl sm:text-2xl text-[#FAFAFA] mt-0.5">
                {activeAmenity.title}
              </h3>
              <p className="text-sm text-[#D4D4D8] mt-1">{activeAmenity.summary}</p>
            </div>
          </div>

          <div className="pf-reveal-right lg:col-span-5 flex flex-col justify-between gap-6">
            <div>
              <p className="text-xs font-semibold tracking-wider pf-text-accent mb-2">
                The Studio
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-[2.15rem] leading-[1.12] text-[#FAFAFA]">
                Inviting on Day 1. Electric on Day 100.
              </h2>
            </div>

            <div className="divide-y divide-[var(--pf-border)] border-y pf-border-line">
              {STUDIO_AMENITIES.map((item) => {
                const isSelected = item.id === activeAmenityId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveAmenityId(item.id)}
                    className={`w-full py-3.5 text-left flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                      isSelected ? 'text-[#FAFAFA]' : 'pf-text-muted hover:text-[#FAFAFA]'
                    }`}
                  >
                    <span className="font-display font-semibold text-sm sm:text-base">
                      {item.title}
                    </span>
                    <span
                      className={`font-mono-num text-xs ${
                        isSelected ? 'pf-text-accent' : 'text-[#71717A]'
                      }`}
                    >
                      {item.metric}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 3 Clean Studio Formats */}
        <div className="pf-reveal flex items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold tracking-wider pf-text-accent mb-1.5">
              Weekly Formats
            </p>
            <h3 className="font-display font-bold text-2xl sm:text-[1.8rem] text-[#FAFAFA]">
              Balanced training. Zero burnout.
            </h3>
          </div>

          <TrackSwitcher track={track} onChangeTrack={onChangeTrack} size="sm" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {formats.map((fmt, index) => (
            <div
              key={`${track}-${fmt.id}`}
              data-tilt="true"
              style={{ ['--pf-delay' as string]: `${index * 80}ms` }}
              className="pf-reveal pf-spotlight-card pf-chapter-enter pf-bg-surface border pf-border-line hover:border-white/20 rounded-2xl p-6 flex flex-col justify-between gap-6"
            >
              <div className="relative z-10 space-y-4">
                <div className="flex items-center justify-between text-xs pf-text-muted">
                  <span style={{ color: fmt.accentVar }} className="font-semibold">
                    {fmt.days}
                  </span>
                  <span className="font-mono-num">{fmt.duration}</span>
                </div>

                <h4 className="font-display font-bold text-xl sm:text-2xl text-[#FAFAFA]">
                  {fmt.name}
                </h4>

                <ul className="space-y-2 pt-3 border-t pf-border-line text-xs pf-text-muted">
                  {fmt.exercises.map((exercise) => (
                    <li key={exercise} className="flex items-center gap-2">
                      <span style={{ color: fmt.accentVar }} aria-hidden="true">—</span>
                      <span>{exercise}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onSelectFormat(fmt.name)}
                className="relative z-10 w-full py-3 px-4 rounded-xl pf-bg-elevated hover:bg-[var(--pf-flame)] border pf-border-line hover:border-[var(--pf-flame)] text-[#FAFAFA] font-display font-semibold text-sm transition-colors flex items-center justify-between cursor-pointer min-h-[44px]"
              >
                <span>Try Free</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
