const BrandLogo = ({ size = 28, showWordmark = true, showEdition = true }) => (
  <span className="inline-flex items-center gap-2.5 select-none">
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="vp-path-grad" x1="6" y1="20" x2="22" y2="8" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A78BFA" />
          <stop offset="55%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#34D399" />
        </linearGradient>
      </defs>
      <rect x="0.75" y="0.75" width="26.5" height="26.5" rx="6.5" fill="#0B1120" stroke="#334155" strokeWidth="1.25" />
      <path
        d="M7 20L13.5 13.5L21 8"
        stroke="url(#vp-path-grad)"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="7" cy="20" r="2.2" fill="#0B1120" stroke="#A78BFA" strokeWidth="1.6" />
      <circle cx="13.5" cy="13.5" r="2.2" fill="#0B1120" stroke="#38BDF8" strokeWidth="1.6" />
      <circle cx="21" cy="8" r="2.4" fill="#34D399" />
    </svg>

    {showWordmark && (
      <span className="inline-flex items-center gap-1.5 font-space-grotesk tracking-tight leading-none">
        <span className="text-[15px] sm:text-[17px] text-white font-bold">
          Vector<span className="text-slate-300 font-medium">Path</span>
        </span>
        {showEdition && (
          <span className="hidden sm:inline-block text-[10px] font-mono font-medium px-1.5 py-0.5 rounded bg-white/[0.05] text-slate-400 border border-white/10">
            2027
          </span>
        )}
      </span>
    )}
  </span>
);

export default BrandLogo;
