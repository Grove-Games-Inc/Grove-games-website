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
          className="h-full w-full object-cover object-center contrast-[1.03]"
        />
      )}

      {/* Subtle anti-banding micro-texture to mask sky compression on large displays */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.025] [background-image:radial-gradient(rgba(245,230,207,0.9)_0.5px,transparent_0.5px)] [background-size:3px_3px]"
      />

      {/* Narrowly targeted local readability scrim behind left hero text & clouds */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden bg-[radial-gradient(ellipse_38%_42%_at_21%_36%,rgba(4,20,25,0.62)_0%,rgba(4,20,25,0.28)_55%,transparent_80%)] md:block"
      />

      {/* Smooth bottom transition into Games section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#061B22] to-transparent"
      />
    </div>
  );
}
