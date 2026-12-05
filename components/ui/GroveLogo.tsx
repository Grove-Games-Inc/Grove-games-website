import React from "react";

interface GroveEmblemProps {
  className?: string;
  monochrome?: boolean;
}

/**
 * Custom geometric Grove Games sprout emblem (two angled botanical leaves
 * emerging from a central stem), matching the official brand reference.
 */
export function GroveEmblem({
  className = "h-7 w-7",
  monochrome = false,
}: GroveEmblemProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Left leaf */}
      <path
        d="M17.2 21.5C12.2 20.8 7.5 16.8 6.5 10.5C11.8 10.2 16.4 13.4 17.5 18.8"
        fill={monochrome ? "currentColor" : "#FFB547"}
        fillOpacity={monochrome ? 0.9 : 0.95}
      />
      {/* Right leaf */}
      <path
        d="M18.8 18.5C20.2 12.2 24.8 8.2 30.5 8.5C29.4 15.2 24.6 19.6 18.8 20.6"
        fill={monochrome ? "currentColor" : "#D99A39"}
      />
      {/* Central stem */}
      <path
        d="M18 16.5V30"
        stroke={monochrome ? "currentColor" : "#FFB547"}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* Subtle root ground arc */}
      <path
        d="M13 29.8C15.5 28.8 20.5 28.8 23 29.8"
        stroke={monochrome ? "currentColor" : "#FFB547"}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeOpacity="0.7"
      />
    </svg>
  );
}

interface GroveLogoProps {
  variant?: "stacked" | "horizontal";
  monochrome?: boolean;
  className?: string;
}

export function GroveLogo({
  variant = "stacked",
  monochrome = false,
  className = "",
}: GroveLogoProps) {
  if (variant === "horizontal") {
    return (
      <span className={`inline-flex items-center gap-2.5 ${className}`}>
        <GroveEmblem className="h-7 w-7 shrink-0" monochrome={monochrome} />
        <span className="font-display text-sm font-extrabold tracking-[0.2em] text-ivory-white uppercase">
          GROVE GAMES
        </span>
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <GroveEmblem className="h-8 w-8 shrink-0" monochrome={monochrome} />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1rem] font-extrabold tracking-[0.14em] text-ivory-white sm:text-[1.125rem]">
          GROVE
        </span>
        <span className="mt-0.5 font-display text-[0.6875rem] font-medium tracking-[0.28em] text-ivory-white/85 sm:text-[0.75rem]">
          GAMES
        </span>
      </span>
    </span>
  );
}
