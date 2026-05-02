import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  /** Full-bleed layer behind content (e.g. video); stays under the inner column. */
  backdrop?: ReactNode;
};

export function Section({
  id,
  children,
  className = "",
  innerClassName = "",
  backdrop,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`relative scroll-mt-24 px-5 py-20 sm:px-8 sm:py-24 md:py-28 ${backdrop ? "overflow-hidden" : ""} ${className}`}
    >
      {backdrop ? (
        <div className="pointer-events-none absolute inset-0 z-0">
          {backdrop}
        </div>
      ) : null}
      <div
        className={`relative z-10 mx-auto w-full max-w-6xl ${innerClassName}`}
      >
        {children}
      </div>
    </section>
  );
}
