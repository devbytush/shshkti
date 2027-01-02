import { useId } from 'react';

/**
 * Custom Shshkti brand mark: a precision-balanced lotus-flame emblem cradled
 * by golden wings and crowned by a rising Haldi sun (bindu), symbolizing
 * strength, clarity, and empowerment.
 */
export default function ShshktiLogo({ size = 38, showWordmark = true, light = false }) {
  const uid = useId().replace(/:/g, '');
  const crestId = `sh-crest-${uid}`;
  const glowId = `sh-glow-${uid}`;
  const goldId = `sh-gold-${uid}`;
  const roseId = `sh-rose-${uid}`;
  const pearlId = `sh-pearl-${uid}`;

  return (
    <span className="sh-logo-wrap inline-flex items-center gap-2.5 select-none">
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="sh-logo-svg shrink-0"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={crestId} x1="4" y1="2" x2="44" y2="46" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#851E50" />
            <stop offset="55%" stopColor="#521032" />
            <stop offset="100%" stopColor="#2F071C" />
          </linearGradient>
          <radialGradient id={glowId} cx="24" cy="18" r="18" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFD166" stopOpacity="0.34" />
            <stop offset="60%" stopColor="#D63F7D" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#3B0A24" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={goldId} x1="24" y1="8" x2="24" y2="39" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFE08A" />
            <stop offset="55%" stopColor="#F2B84B" />
            <stop offset="100%" stopColor="#D99000" />
          </linearGradient>
          <linearGradient id={roseId} x1="24" y1="18" x2="24" y2="38" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F05A97" />
            <stop offset="100%" stopColor="#B02A63" />
          </linearGradient>
          <linearGradient id={pearlId} x1="24" y1="15" x2="24" y2="36" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#FAD6E4" />
          </linearGradient>
        </defs>

        {/* Deep berry-plum crest */}
        <rect x="2" y="2" width="44" height="44" rx="13.5" fill={`url(#${crestId})`} />
        <rect x="2" y="2" width="44" height="44" rx="13.5" fill={`url(#${glowId})`} />
        <rect
          x="2.75"
          y="2.75"
          width="42.5"
          height="42.5"
          rx="12.75"
          stroke="#FFD166"
          strokeOpacity="0.38"
          strokeWidth="1.25"
        />

        {/* Delicate rising-sun crown arcs */}
        <path
          d="M15 21.5C16.2 15.6 19.8 11.8 24 11.8C28.2 11.8 31.8 15.6 33 21.5"
          stroke="#FFD166"
          strokeOpacity="0.22"
          strokeWidth="1.1"
          strokeLinecap="round"
        />

        {/* Rising Haldi bindu / sun */}
        <circle className="sh-logo-sun" cx="24" cy="11.6" r="3.1" fill={`url(#${goldId})`} />

        {/* Outer golden cradling wings */}
        <path
          className="sh-logo-wing-l"
          d="M22.2 37.8C14.2 37.5 8.8 32.8 8.3 25.4C12.9 26.2 17.6 30.2 22.2 37.8Z"
          fill={`url(#${goldId})`}
        />
        <path
          className="sh-logo-wing-r"
          d="M25.8 37.8C33.8 37.5 39.2 32.8 39.7 25.4C35.1 26.2 30.4 30.2 25.8 37.8Z"
          fill={`url(#${goldId})`}
        />

        {/* Inner rose lotus petals */}
        <path
          className="sh-logo-petal-l"
          d="M22.8 36C16.3 33.4 13.4 26.2 15.3 18.8C19.5 21.8 21.9 28.4 22.8 36Z"
          fill={`url(#${roseId})`}
        />
        <path
          className="sh-logo-petal-r"
          d="M25.2 36C31.7 33.4 34.6 26.2 32.7 18.8C28.5 21.8 26.1 28.4 25.2 36Z"
          fill={`url(#${roseId})`}
        />

        {/* Center luminous flame-petal */}
        <path
          className="sh-logo-petal-c"
          d="M24 35.4C19.2 29.8 19.6 21.4 24 16.4C28.4 21.4 28.8 29.8 24 35.4Z"
          fill={`url(#${pearlId})`}
        />

        {/* Subtle golden base anchor */}
        <path
          d="M17.5 39.3C21.2 40.5 26.8 40.5 30.5 39.3"
          stroke="#FFD166"
          strokeOpacity="0.85"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>

      {showWordmark && (
        <span
          className={`font-display font-extrabold text-[19px] sm:text-[22px] tracking-[-0.03em] leading-none inline-flex items-baseline ${
            light ? 'text-white' : 'text-[var(--plum9)]'
          }`}
        >
          Shshkti
          <span
            className="inline-block w-[5px] h-[5px] rounded-full bg-[var(--gold)] ml-[2px] mb-[1px]"
            aria-hidden="true"
          />
        </span>
      )}
    </span>
  );
}
