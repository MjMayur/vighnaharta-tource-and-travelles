export function LogoMark({ size = 44 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label="Vighnaharta logo">
      <defs>
        <linearGradient id="lg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffd36e" /><stop offset="1" stopColor="#e69a14" /></linearGradient>
      </defs>
      <circle cx="32" cy="32" r="30" fill="url(#lg1)" />
      <circle cx="32" cy="32" r="30" fill="none" stroke="#fff" strokeWidth="2" opacity=".7" />
      <path d="M32 6c2 3 2 6 0 9-2-3-2-6 0-9z" fill="#fff" opacity=".9" />
      <rect x="25" y="14" width="14" height="4" rx="2" fill="#5fa896" />
      <rect x="15" y="18" width="34" height="28" rx="8" fill="#3d3426" />
      <rect x="19" y="22" width="26" height="12" rx="3.5" fill="#fff4dc" />
      <path d="M32 22v12" stroke="#3d3426" strokeWidth="2" />
      <circle cx="23" cy="40" r="3" fill="#ffd36e" /><circle cx="41" cy="40" r="3" fill="#ffd36e" />
      <rect x="28" y="38" width="8" height="3" rx="1.5" fill="#857963" />
      <rect x="18" y="45" width="8" height="6" rx="2.5" fill="#3d3426" /><rect x="38" y="45" width="8" height="6" rx="2.5" fill="#3d3426" />
      <path d="M8 53c14 6 34 6 48-3" stroke="#5fa896" strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export default function Logo({ size = 44 }) {
  return (
    <span className="logoWrap">
      <LogoMark size={size} />
      <span className="logoText"><b>Vighnaharta</b><small>Tours &amp; Travels</small></span>
    </span>
  );
}
