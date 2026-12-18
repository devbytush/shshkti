/**
 * Custom Shshkti emblem: a blooming Gulabi lotus cradling a rising Haldi sun,
 * symbolizing strength, enlightenment, and growth.
 */
export default function ShshktiLogo({ size = 38, showWordmark = true, light = false }) {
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
          <linearGradient id="sh-crest-bg" x1="6" y1="4" x2="42" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#7A1B49" />
            <stop offset="100%" stopColor="#3B0A24" />
          </linearGradient>
          <linearGradient id="sh-sun-grad" x1="24" y1="10" x2="24" y2="24" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFD166" />
            <stop offset="100%" stopColor="#E8A100" />
          </linearGradient>
        </defs>

        {/* Rounded crest */}
        <rect x="2" y="2" width="44" height="44" rx="16" fill="url(#sh-crest-bg)" />
        <rect x="2.75" y="2.75" width="42.5" height="42.5" rx="15.25" stroke="#E8A100" strokeOpacity="0.35" strokeWidth="1.5" />

        {/* Rising Haldi sun */}
        <circle className="sh-logo-sun" cx="24" cy="17.5" r="5.5" fill="url(#sh-sun-grad)" />

        {/* Left & Right outer lotus petals */}
        <path
          className="sh-logo-petal-l"
          d="M23 36C14.5 34.5 10 27 11.5 19.5C16.5 21.5 20.5 27.5 23 36Z"
          fill="#D63F7D"
        />
        <path
          className="sh-logo-petal-r"
          d="M25 36C33.5 34.5 38 27 36.5 19.5C31.5 21.5 27.5 27.5 25 36Z"
          fill="#D63F7D"
        />

        {/* Center rising lotus petal */}
        <path
          className="sh-logo-petal-c"
          d="M24 36.5C19 30 19.5 22 24 18C28.5 22 29 30 24 36.5Z"
          fill="#FCE4EC"
        />

        {/* Golden base cradle */}
        <path
          d="M15 37.5C18.5 39.2 29.5 39.2 33 37.5"
          stroke="#E8A100"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>

      {showWordmark && (
        <span
          className={`font-display font-extrabold text-[19px] sm:text-[22px] tracking-tight leading-none ${
            light ? 'text-white' : 'text-[var(--plum9)]'
          }`}
        >
          Shshkti
        </span>
      )}
    </span>
  );
}
