"use client";

/**
 * Maroon calligraphic-style heart — brush stroke outline + small flourish (no fill).
 */
export function DesignerHeart({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex translate-y-[0.05em] align-middle text-maroon ${className}`}
      aria-hidden
    >
      <svg
        viewBox="0 0 48 44"
        className="h-[0.82em] w-[0.82em] min-h-[22px] min-w-[22px] sm:min-h-[30px] sm:min-w-[30px] md:min-h-[34px] md:min-w-[34px]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M24 40.5c-13.5-12-19-18.5-18-25.5.8-5.5 6-7.5 11.5-5.5 2.5 1 4.5 3 5.5 5.5.3.5.7.5 1 0 1-2.5 3-5 5.5-5.5 5.5-2.5 10.7-.5 11.5 5 1 7-4.5 13.5-18 25.5z"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.35}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M22 38.5q3.5 3 9 2t7.5-4.5"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.28}
          strokeLinecap="round"
          strokeOpacity={0.92}
        />
      </svg>
    </span>
  );
}
