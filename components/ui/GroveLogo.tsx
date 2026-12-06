import React from "react";
import Image from "next/image";

interface GroveEmblemProps {
  className?: string;
  monochrome?: boolean;
}

/**
 * High-resolution faceted low-poly tree emblem representing Grove Games
 * (extracted cleanly from the custom brand crest).
 */
export function GroveEmblem({
  className = "h-10 w-10",
  monochrome = false,
}: GroveEmblemProps) {
  return (
    <Image
      src="/icons/grove-tree-logo.png"
      alt=""
      aria-hidden="true"
      width={1024}
      height={1024}
      priority
      className={`object-contain select-none ${
        monochrome ? "brightness-0 invert opacity-90" : ""
      } ${className}`}
    />
  );
}

interface GroveLogoProps {
  variant?: "stacked" | "badge" | "horizontal";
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
        <GroveEmblem className="h-8 w-8 shrink-0" monochrome={monochrome} />
        <span className="font-display text-sm font-extrabold tracking-[0.2em] text-[#F5E6CF] uppercase">
          GROVE GAMES
        </span>
      </span>
    );
  }

  if (variant === "badge") {
    return (
      <span className={`inline-flex flex-col items-center text-center ${className}`}>
        <GroveEmblem
          className="h-14 w-14 shrink-0 sm:h-16 sm:w-16"
          monochrome={monochrome}
        />
        <span className="mt-1.5 flex flex-col leading-[0.92] text-[#F5E6CF]">
          <span className="font-display text-[1.1875rem] font-extrabold tracking-[0.12em]">
            GROVE
          </span>
          <span className="font-display text-[1.125rem] font-extrabold tracking-[0.11em]">
            GAMES
          </span>
        </span>
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-2.5 sm:gap-3 ${className}`}>
      <GroveEmblem
        className="h-10 w-10 shrink-0 sm:h-11 sm:w-11"
        monochrome={monochrome}
      />
      <span className="flex flex-col leading-[0.94] text-[#F5E6CF]">
        <span className="font-display text-[1rem] font-extrabold tracking-[0.12em] sm:text-[1.125rem]">
          GROVE
        </span>
        <span className="font-display text-[0.9375rem] font-extrabold tracking-[0.11em] text-[#F5E6CF]/95 sm:text-[1.0625rem]">
          GAMES
        </span>
      </span>
    </span>
  );
}
