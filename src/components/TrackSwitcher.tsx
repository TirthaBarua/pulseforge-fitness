import { StudioTrack } from '../data/studioData';

interface TrackSwitcherProps {
  track: StudioTrack;
  onChangeTrack: (track: StudioTrack) => void;
  size?: 'md' | 'sm';
}

/**
 * Minimalist sculpted athletic male human body silhouette.
 */
function MaleBodyIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Head */}
      <circle cx="16" cy="5.5" r="2.75" fill="currentColor" />
      {/* Broad Athletic Shoulders, Tapered Torso & Stance */}
      <path
        d="M11.2 10.1C11.9 9.5 13.4 9.2 16 9.2C18.6 9.2 20.1 9.5 20.8 10.1C22.1 11.2 22.8 13.5 23 16.5C23.08 17.35 22.4 18 21.55 18C20.82 18 20.22 17.45 20.12 16.72L19.65 13.5L19.1 18.6L20.15 27.6C20.25 28.45 19.58 29.2 18.72 29.2C17.98 29.2 17.36 28.65 17.26 27.92L16.35 20.8H15.65L14.74 27.92C14.64 28.65 14.02 29.2 13.28 29.2C12.42 29.2 11.75 28.45 11.85 27.6L12.9 18.6L12.35 13.5L11.88 16.72C11.78 17.45 11.18 18 10.45 18C9.6 18 8.92 17.35 9 16.5C9.2 13.5 9.9 11.2 11.2 10.1Z"
        fill="currentColor"
      />
    </svg>
  );
}

/**
 * Minimalist sculpted athletic female human body silhouette.
 */
function FemaleBodyIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Head */}
      <circle cx="16" cy="5.5" r="2.7" fill="currentColor" />
      {/* Sculpted Athletic Female Silhouette: Poised Shoulders, Waist Taper & Balanced Stance */}
      <path
        d="M12.3 10.2C13 9.55 14.2 9.25 16 9.25C17.8 9.25 19 9.55 19.7 10.2C20.8 11.25 21.75 13.4 22.25 16.25C22.4 17.08 21.76 17.85 20.92 17.85C20.24 17.85 19.66 17.36 19.52 16.68L18.85 13.55L18.2 16.2C18.02 16.92 18.22 17.68 18.72 18.35C19.52 19.42 20.02 20.62 20.1 21.55C20.14 22 19.78 22.35 19.33 22.35H18.45L19.05 27.72C19.14 28.52 18.5 29.2 17.7 29.2C16.98 29.2 16.38 28.66 16.32 27.95L16 22.35L15.68 27.95C15.62 28.66 15.02 29.2 14.3 29.2C13.5 29.2 12.86 28.52 12.95 27.72L13.55 22.35H12.67C12.22 22.35 11.86 22 11.9 21.55C11.98 20.62 12.48 19.42 13.28 18.35C13.78 17.68 13.98 16.92 13.8 16.2L13.15 13.55L12.48 16.68C12.34 17.36 11.76 17.85 11.08 17.85C10.24 17.85 9.6 17.08 9.75 16.25C10.25 13.4 11.2 11.25 12.3 10.2Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function TrackSwitcher({
  track,
  onChangeTrack,
  size = 'md',
}: TrackSwitcherProps) {
  const isSmall = size === 'sm';
  const btnSize = isSmall ? 'w-11 h-10' : 'w-14 h-12';
  const iconSize = isSmall ? 'w-5 h-5' : 'w-6 h-6';

  return (
    <div
      role="group"
      aria-label="Select studio training theme"
      className="relative inline-grid grid-cols-2 p-1 rounded-xl pf-bg-surface/95 border pf-border-line backdrop-blur-md shadow-lg"
    >
      {/* Smooth Sliding Active Highlight */}
      <span
        aria-hidden="true"
        className="absolute top-1 bottom-1 left-1 rounded-lg transition-transform duration-300 ease-out pointer-events-none"
        style={{
          width: 'calc(50% - 4px)',
          transform: track === 'women' ? 'translateX(100%)' : 'translateX(0%)',
          background:
            track === 'women'
              ? 'linear-gradient(135deg, #F43F5E 0%, #D946EF 100%)'
              : 'linear-gradient(135deg, #FF5500 0%, #E11D48 100%)',
          boxShadow:
            track === 'women'
              ? '0 6px 18px -4px rgba(244, 63, 94, 0.55)'
              : '0 6px 18px -4px rgba(255, 85, 0, 0.55)',
        }}
      />

      <button
        type="button"
        aria-label="Men's studio theme and plan"
        title="Men's studio theme and plan"
        aria-pressed={track === 'men'}
        onClick={() => onChangeTrack('men')}
        className={`relative z-10 ${btnSize} rounded-lg flex items-center justify-center transition-all duration-200 cursor-pointer ${
          track === 'men'
            ? 'text-white scale-105'
            : 'pf-text-muted hover:text-[#FAFAFA]'
        }`}
      >
        <MaleBodyIcon className={iconSize} />
      </button>

      <button
        type="button"
        aria-label="Women's studio theme and plan"
        title="Women's studio theme and plan"
        aria-pressed={track === 'women'}
        onClick={() => onChangeTrack('women')}
        className={`relative z-10 ${btnSize} rounded-lg flex items-center justify-center transition-all duration-200 cursor-pointer ${
          track === 'women'
            ? 'text-white scale-105'
            : 'pf-text-muted hover:text-[#FAFAFA]'
        }`}
      >
        <FemaleBodyIcon className={iconSize} />
      </button>
    </div>
  );
}
