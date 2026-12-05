"use client";

import Image from "next/image";
import { useCallback, type PointerEvent } from "react";

export function WorldStage() {
  const resetTilt = useCallback((element: HTMLDivElement) => {
    element.style.setProperty("--pointer-x", "0deg");
    element.style.setProperty("--pointer-y", "0deg");
  }, []);

  const handlePointerMove = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      if (event.pointerType !== "mouse") return;
      const bounds = event.currentTarget.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      event.currentTarget.style.setProperty("--pointer-x", `${x * 5}deg`);
      event.currentTarget.style.setProperty("--pointer-y", `${y * -4}deg`);
    },
    [],
  );

  const handlePointerLeave = useCallback(
    (event: PointerEvent<HTMLDivElement>) => resetTilt(event.currentTarget),
    [resetTilt],
  );

  return (
    <div
      id="our-world"
      className="world-stage"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className="world-stage__halo" aria-hidden="true" />
      <div className="world-stage__orbit world-stage__orbit--one" aria-hidden="true" />
      <div className="world-stage__orbit world-stage__orbit--two" aria-hidden="true" />

      <div className="world-stage__card">
        <div className="world-stage__image-wrap">
          <Image
            src="/images/hero-world.webp"
            alt="A miniature Indian world growing from the roots of an ancient banyan tree, with a windmill workshop, courtyard, cricket pitch, and festival stall"
            fill
            priority
            fetchPriority="high"
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 60vw, 780px"
            className="world-stage__image select-none"
          />
          <div className="world-stage__image-vignette" aria-hidden="true" />
          <div className="world-stage__topline" aria-hidden="true">
            <span>GROVE WORLDS</span>
            <span>NO. 01 — JUGAAD</span>
          </div>
          <div className="world-stage__bottomline" aria-hidden="true">
            <span className="world-stage__status"><i /> WORLD IN DEVELOPMENT</span>
            <span>MADE TO BE PLAYED</span>
          </div>
        </div>
      </div>

      <div className="world-stage__note world-stage__note--top" aria-hidden="true">
        <span className="world-stage__note-mark">01</span>
        <span>ROOTED IN EVERYDAY INDIA</span>
      </div>
      <div className="world-stage__note world-stage__note--bottom" aria-hidden="true">
        <span className="world-stage__note-mark">42</span>
        <span>HANDCRAFTED CHALLENGES</span>
      </div>
      <span className="world-stage__caption" aria-hidden="true">A WORLD GROWING FROM THE GROUND</span>
    </div>
  );
}
