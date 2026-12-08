type LogoProps = { showText?: boolean; className?: string; light?: boolean };

/** Souqly mark: a shopping bag in a rounded indigo tile. */
export const LogoMark = ({ size = 32, light = false }: { size?: number; light?: boolean }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
    <defs>
      <linearGradient id="souqly-g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#6366F1" />
        <stop offset="1" stopColor="#4338CA" />
      </linearGradient>
    </defs>
    <rect width="32" height="32" rx="9" fill={light ? "#fff" : "url(#souqly-g)"} />
    <path d="M10 12.5h12l-1.1 10.2a2 2 0 0 1-2 1.8h-5.8a2 2 0 0 1-2-1.8L10 12.5Z" fill={light ? "#4F46E5" : "#fff"} />
    <path d="M13 12.5v-1a3 3 0 0 1 6 0v1" fill="none" stroke={light ? "#4F46E5" : "#fff"} strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="16" cy="18" r="1.6" fill={light ? "#fff" : "#4F46E5"} />
  </svg>
);

export default function Logo({ showText = true, className = "", light = false }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark light={light} />
      {showText && (
        <span dir="ltr" className={`font-sans text-[17px] font-bold tracking-tight ${light ? "text-white" : "text-ink"}`}>
          Souqly<span className={light ? "text-brand-200" : "text-brand-600"}>.</span>
        </span>
      )}
    </span>
  );
}
