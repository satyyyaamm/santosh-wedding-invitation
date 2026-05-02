"use client";

import { forwardRef, type InputHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  id: string;
};

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, id, className = "", ...props }, ref) => {
    return (
      <div className="flex w-full flex-col gap-2">
        <label
          htmlFor={id}
          className="font-accent text-xs uppercase tracking-[0.28em] text-maroon/75 sm:text-sm"
        >
          {label}
        </label>
        <input
          ref={ref}
          id={id}
          className={`w-full rounded-xl border border-maroon/15 bg-white/90 px-4 py-4 font-display text-lg text-forest shadow-inner outline-none ring-gold/40 transition placeholder:text-forest/35 focus:border-gold/60 focus:ring-2 sm:px-5 sm:py-4 sm:text-xl ${className}`}
          {...props}
        />
      </div>
    );
  }
);

Input.displayName = "Input";
