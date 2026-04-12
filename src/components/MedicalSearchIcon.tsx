export function MedicalSearchIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bg-gradient" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0080FF" />
          <stop offset="1" stopColor="#0044B0" />
        </linearGradient>
        <linearGradient id="silver-gradient" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFFFFF" />
          <stop offset="0.5" stopColor="#E2E8F0" />
          <stop offset="1" stopColor="#CBD5E1" />
        </linearGradient>
        <linearGradient id="glass-gradient" x1="30" y1="30" x2="70" y2="70" gradientUnits="userSpaceOnUse">
          <stop stopColor="#38BDF8" stopOpacity="0.8" />
          <stop offset="1" stopColor="#0284C7" stopOpacity="0.9" />
        </linearGradient>
        <filter id="drop-shadow" x="-10%" y="-10%" width="130%" height="130%">
          <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#000000" floodOpacity="0.3" />
        </filter>
        <filter id="inner-shadow">
          <feOffset dx="0" dy="2"/>
          <feGaussianBlur stdDeviation="2" result="offset-blur"/>
          <feComposite operator="out" in="SourceGraphic" in2="offset-blur" result="inverse"/>
          <feFlood floodColor="black" floodOpacity="0.4" result="color"/>
          <feComposite operator="in" in="color" in2="inverse" result="shadow"/>
          <feComposite operator="over" in="shadow" in2="SourceGraphic"/>
        </filter>
        <mask id="cross-mask">
          <rect width="100" height="100" fill="white" />
          <circle cx="50" cy="50" r="24" fill="black" />
        </mask>
      </defs>

      {/* Background */}
      <rect width="100" height="100" rx="24" fill="url(#bg-gradient)" />
      
      {/* Outer Border */}
      <rect x="4" y="4" width="92" height="92" rx="20" stroke="url(#silver-gradient)" strokeWidth="4" filter="url(#drop-shadow)" />
      <rect x="6" y="6" width="88" height="88" rx="18" stroke="#FFFFFF" strokeWidth="1" opacity="0.5" />

      {/* Cross pieces */}
      <g filter="url(#drop-shadow)">
        <path d="M36 20 h28 v60 h-28 z M20 36 h60 v28 h-60 z" fill="url(#silver-gradient)" mask="url(#cross-mask)" />
      </g>
      
      {/* Magnifying Glass Handle */}
      <path d="M62 62 L76 76" stroke="url(#silver-gradient)" strokeWidth="8" strokeLinecap="round" filter="url(#drop-shadow)" />
      
      {/* Magnifying Glass Outer Ring */}
      <circle cx="50" cy="50" r="18" stroke="url(#silver-gradient)" strokeWidth="4" filter="url(#drop-shadow)" />
      
      {/* Magnifying Glass Inner Glass */}
      <circle cx="50" cy="50" r="16" fill="url(#glass-gradient)" filter="url(#inner-shadow)" />
      
      {/* Glass Reflection */}
      <path d="M41 43 A 10 10 0 0 1 55 39" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.9" />
    </svg>
  );
}
