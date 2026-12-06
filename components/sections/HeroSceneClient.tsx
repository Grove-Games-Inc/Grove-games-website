"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export function HeroSceneClient() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || reducedMotion) return;

    const onVisibility = () => {
      if (document.hidden) {
        video.pause();
      } else {
        video.play().catch(() => {});
      }
    };

    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [reducedMotion]);

  return (
    <div className="relative aspect-video w-full overflow-hidden md:absolute md:inset-0 md:aspect-auto md:h-full">
      {reducedMotion ? (
        <Image
          src="/images/scenes/home-master.webp"
          alt="Pixel-art Indian valley with historic fort, Hanuman statue and saffron flag, railway viaduct train, riverside ghats, agricultural fields, and Grove Games studio treehouse"
          fill
          priority
          sizes="100vw"
          className="pixelated object-cover object-center"
        />
      ) : (
        <video
          ref={videoRef}
          src="/videos/hero-loop.mp4?v=1080p"
          poster="/images/scenes/home-master.webp"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          className="h-full w-full object-cover object-center contrast-[1.04] saturate-[1.04]"
        />
      )}

      {/* Subtle anti-banding film grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.03] bg-studio-grain"
      />

      {/* Top scrim for whisper-clean floating nav legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#041419]/75 via-[#041419]/25 to-transparent"
      />

      {/* Cinematic lower-third scrim leaving the sky, train viaduct & treehouse untouched */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-[#061B22] via-[#061B22]/75 to-transparent md:h-[46%]"
      />
    </div>
  );
}
