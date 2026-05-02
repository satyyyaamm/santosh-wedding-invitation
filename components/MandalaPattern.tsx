export function MandalaPattern({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 800 800"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <circle
        cx="400"
        cy="400"
        r="320"
        className="stroke-gold/15"
        strokeWidth="0.75"
      />
      <circle
        cx="400"
        cy="400"
        r="260"
        className="stroke-maroon/10"
        strokeWidth="0.5"
      />
      <circle
        cx="400"
        cy="400"
        r="200"
        className="stroke-gold/20"
        strokeWidth="0.5"
      />
      <circle
        cx="400"
        cy="400"
        r="140"
        className="stroke-forest/10"
        strokeWidth="0.5"
      />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <line
          key={deg}
          x1="400"
          y1="80"
          x2="400"
          y2="720"
          className="stroke-gold/10"
          strokeWidth="0.4"
          transform={`rotate(${deg} 400 400)`}
        />
      ))}
      {[22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5].map((deg) => (
        <line
          key={`d-${deg}`}
          x1="400"
          y1="120"
          x2="400"
          y2="680"
          className="stroke-maroon/8"
          strokeWidth="0.3"
          transform={`rotate(${deg} 400 400)`}
        />
      ))}
      <path
        d="M400 120c40 60 80 100 140 120-60 20-100 60-140 120-40-60-80-100-140-120 60-20 100-60 140-120z"
        className="fill-gold/5 stroke-gold/15"
        strokeWidth="0.4"
      />
      <path
        d="M400 680c-40-60-80-100-140-120 60-20 100-60 140-120 40 60 80 100 140 120-60 20-100 60-140 120z"
        className="fill-maroon/5 stroke-maroon/12"
        strokeWidth="0.4"
      />
    </svg>
  );
}
