import { useEffect, useRef, useState } from 'react';
import { animateCounter } from '../animations.js';

export function PulseHexLogo({
  className = 'w-9 h-9',
  gradientId = 'pf-logo-grad',
  animated = false,
}: {
  className?: string;
  gradientId?: string;
  animated?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} ${animated ? 'pf-logo-live' : ''}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradientId} x1="15" y1="15" x2="105" y2="105" gradientUnits="userSpaceOnUse">
          <stop offset="0%" style={{ stopColor: 'var(--pf-flame-bright)' }} />
          <stop offset="55%" style={{ stopColor: 'var(--pf-crimson)' }} />
          <stop offset="100%" style={{ stopColor: 'var(--pf-violet-deep)' }} />
        </linearGradient>
      </defs>
      <path
        d="M53.5 11.5C57.5 9.2 62.5 9.2 66.5 11.5L100.5 31.1C104.5 33.4 107 37.7 107 42.3V77.7C107 82.3 104.5 86.6 100.5 88.9L66.5 108.5C62.5 110.8 57.5 110.8 53.5 108.5L19.5 88.9C15.5 86.6 13 82.3 13 77.7V42.3C13 37.7 15.5 33.4 19.5 31.1L53.5 11.5Z"
        stroke={`url(#${gradientId})`}
        strokeWidth="8.5"
        strokeLinejoin="round"
      />
      <rect className="pf-logo-bar pf-logo-bar-3" x="23" y="54" width="4.5" height="12" rx="2.25" fill={`url(#${gradientId})`} />
      <rect className="pf-logo-bar pf-logo-bar-2" x="29.5" y="48" width="5.5" height="24" rx="2.75" fill={`url(#${gradientId})`} />
      <rect className="pf-logo-bar pf-logo-bar-1" x="37" y="42" width="7.5" height="36" rx="3.75" fill={`url(#${gradientId})`} />
      <rect className="pf-logo-bar pf-logo-bar-1" x="75.5" y="42" width="7.5" height="36" rx="3.75" fill={`url(#${gradientId})`} />
      <rect className="pf-logo-bar pf-logo-bar-2" x="85" y="48" width="5.5" height="24" rx="2.75" fill={`url(#${gradientId})`} />
      <rect className="pf-logo-bar pf-logo-bar-3" x="92.5" y="54" width="4.5" height="12" rx="2.25" fill={`url(#${gradientId})`} />
      <path
        d="M44.5 60H51.5L58.5 38L65 78L70 60H75.5"
        stroke={`url(#${gradientId})`}
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="pf-logo-line"
      />
      {animated && (
        <path
          d="M44.5 60H51.5L58.5 38L65 78L70 60H75.5"
          stroke="#FFFFFF"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={100}
          className="pf-logo-shine"
        />
      )}
    </svg>
  );
}

export function AnimatedNumber({
  value,
  duration = 520,
  prefix = '',
  suffix = '',
  className = '',
}: {
  value: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}) {
  const [displayValue, setDisplayValue] = useState<number>(value);
  const previousRef = useRef<number>(value);

  useEffect(() => {
    const startVal = previousRef.current;
    previousRef.current = value;
    const cancel = animateCounter(startVal, value, duration, (next: number) => {
      setDisplayValue(next);
    });
    return cancel;
  }, [value, duration]);

  return (
    <span className={`font-mono-num ${className}`}>
      {prefix}
      {displayValue.toLocaleString()}
      {suffix}
    </span>
  );
}

export function StudioImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'PulseForge Studio',
}: {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#18181F] via-[#121216] to-[#09090B] text-center p-6 ${className}`}
        role="img"
        aria-label={alt}
      >
        <PulseHexLogo className="w-12 h-12 mb-3 opacity-80" gradientId="pf-fallback-grad" />
        <span className="font-display text-sm font-semibold text-[#A1A1AA]">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
