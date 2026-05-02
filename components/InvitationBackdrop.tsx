"use client";

/**
 * Full-viewport ornamental layer — pattern, frame, and slow motion (decorative only).
 */
export function InvitationBackdrop() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden
    >
      <div className="absolute inset-[-6%] motion-safe:animate-drift-1">
        <svg
          className="h-full w-full text-gold/30"
          viewBox="0 0 1200 900"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="inv-gold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgb(212 175 55 / 0.4)" />
              <stop offset="45%" stopColor="rgb(212 175 55 / 0.1)" />
              <stop offset="100%" stopColor="rgb(122 30 44 / 0.15)" />
            </linearGradient>
            <pattern
              id="inv-mehendi"
              width="26"
              height="26"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="3" cy="3" r="1" fill="rgb(212 175 55 / 0.16)" />
              <circle cx="16" cy="14" r="0.75" fill="rgb(122 30 44 / 0.11)" />
            </pattern>
          </defs>
          <rect width="1200" height="900" fill="url(#inv-mehendi)" opacity="0.9" />
          <rect
            x="40"
            y="36"
            width="1120"
            height="828"
            rx="6"
            stroke="url(#inv-gold)"
            strokeWidth="0.85"
            opacity="0.55"
          />
          <path
            d="M40 220c88-48 168-128 236-184M40 175c64-28 108-80 148-132M76 40c52 36 128 56 208 60"
            stroke="currentColor"
            strokeWidth="0.6"
            strokeLinecap="round"
            opacity="0.5"
          />
          <path
            transform="translate(1200 0) scale(-1 1)"
            d="M40 220c88-48 168-128 236-184M40 175c64-28 108-80 148-132M76 40c52 36 128 56 208 60"
            stroke="currentColor"
            strokeWidth="0.6"
            strokeLinecap="round"
            opacity="0.5"
          />
          <path
            transform="translate(0 900) scale(1 -1)"
            d="M40 220c88-48 168-128 236-184M40 175c64-28 108-80 148-132M76 40c52 36 128 56 208 60"
            stroke="currentColor"
            strokeWidth="0.55"
            strokeLinecap="round"
            opacity="0.4"
          />
          <path
            transform="translate(1200 900) scale(-1 -1)"
            d="M40 220c88-48 168-128 236-184M40 175c64-28 108-80 148-132M76 40c52 36 128 56 208 60"
            stroke="currentColor"
            strokeWidth="0.55"
            strokeLinecap="round"
            opacity="0.4"
          />
          <path
            d="M600 64c-128 44-212 152-212 282s84 238 212 282 212-152 212-282S728 108 600 64z"
            stroke="rgb(122 30 44 / 0.14)"
            strokeWidth="0.55"
          />
          <path
            d="M600 118c-92 34-156 114-156 228s64 194 156 228 156-114 156-228S692 152 600 118z"
            stroke="currentColor"
            strokeWidth="0.45"
            opacity="0.38"
          />
        </svg>
      </div>

      <div className="absolute left-1/2 top-[40%] h-[min(135vw,880px)] w-[min(135vw,880px)] -translate-x-1/2 -translate-y-1/2 motion-safe:animate-drift-2">
        <div className="absolute inset-[10%] rounded-full border border-maroon/10 motion-safe:animate-spin-slower" />
        <div className="absolute inset-[20%] rounded-full border border-dashed border-gold/15 motion-safe:animate-spin-slower-reverse" />
        <div className="absolute inset-[30%] rounded-full border border-maroon/5" />
      </div>
    </div>
  );
}
