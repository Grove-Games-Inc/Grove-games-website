"use client";

import { useEffect, useRef, useState } from "react";

type CursorMode = "default" | "interactive" | "label" | "hidden";

/**
 * Custom desktop reticle cursor with instant precision center diamond,
 * spring-damped outer tracking ring, and contextual Play/View/Read states.
 * Automatically disables on coarse touch pointers, reduced motion, and form inputs.
 */
export function StudioCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");
  const [label, setLabel] = useState("");
  const [pressed, setPressed] = useState(false);

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  const pos = useRef({ mx: -100, my: -100, rx: -100, ry: -100 });
  const activeRef = useRef(false);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const fineMq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateAvailability = () => {
      const ok = fineMq.matches && !motionMq.matches;
      setEnabled(ok);
      if (!ok) {
        document.documentElement.classList.remove("has-custom-cursor");
        setVisible(false);
      }
    };

    updateAvailability();
    fineMq.addEventListener("change", updateAvailability);
    motionMq.addEventListener("change", updateAvailability);

    return () => {
      fineMq.removeEventListener("change", updateAvailability);
      motionMq.removeEventListener("change", updateAvailability);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const tick = () => {
      const p = pos.current;
      p.rx += (p.mx - p.rx) * 0.24;
      p.ry += (p.my - p.ry) * 0.24;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${p.mx}px, ${p.my}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${p.rx}px, ${p.ry}px, 0)`;
      }

      const settled =
        Math.abs(p.mx - p.rx) < 0.15 && Math.abs(p.my - p.ry) < 0.15;

      if (!settled && activeRef.current) {
        rafRef.current = window.requestAnimationFrame(tick);
      } else {
        if (ringRef.current) {
          ringRef.current.style.transform = `translate3d(${p.mx}px, ${p.my}px, 0)`;
        }
        p.rx = p.mx;
        p.ry = p.my;
        rafRef.current = null;
      }
    };

    const scheduleTick = () => {
      if (rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(tick);
      }
    };

    const detectTarget = (target: EventTarget | null) => {
      if (!(target instanceof Element)) {
        setMode("default");
        setLabel("");
        return;
      }

      if (target.closest("input, textarea, select, [contenteditable='true']")) {
        setMode("hidden");
        setLabel("");
        return;
      }

      const labeledEl = target.closest("[data-cursor]");
      if (labeledEl) {
        const text = labeledEl.getAttribute("data-cursor")?.trim() ?? "";
        if (text) {
          setMode("label");
          setLabel(text);
          return;
        }
      }

      if (
        target.closest(
          "a, button, [role='button'], [role='tab'], summary, label",
        )
      ) {
        setMode("interactive");
        setLabel("");
        return;
      }

      setMode("default");
      setLabel("");
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" && event.pointerType !== "pen") {
        return;
      }

      if (!activeRef.current) {
        activeRef.current = true;
        pos.current.mx = event.clientX;
        pos.current.my = event.clientY;
        pos.current.rx = event.clientX;
        pos.current.ry = event.clientY;
        document.documentElement.classList.add("has-custom-cursor");
        setVisible(true);
      } else {
        pos.current.mx = event.clientX;
        pos.current.my = event.clientY;
      }

      detectTarget(event.target);
      scheduleTick();
    };

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;
      setPressed(true);
    };

    const onPointerUp = () => {
      setPressed(false);
    };

    const onPointerLeave = () => {
      activeRef.current = false;
      setVisible(false);
      document.documentElement.classList.remove("has-custom-cursor");
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);
    window.addEventListener("blur", onPointerLeave);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      document.removeEventListener("mouseleave", onPointerLeave);
      window.removeEventListener("blur", onPointerLeave);
      document.documentElement.classList.remove("has-custom-cursor");
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, [enabled]);

  if (!enabled) return null;

  const isVisible = visible && mode !== "hidden";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[120] transition-opacity duration-200 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* Trailing architectural outer frame */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 will-change-transform"
      >
        <div
          className={`relative flex items-center justify-center rounded-full transition-[width,height,border-color,background-color,transform] duration-200 ease-out ${
            mode === "label"
              ? "h-14 w-14 border border-[#FFB547] bg-[#061B22]/90"
              : mode === "interactive"
                ? "h-6 w-6 border border-[#FFB547] bg-[#FFB547]/10"
                : "h-8 w-8 border border-[#F2ECE1]/35 bg-transparent"
          } ${pressed ? "scale-90" : "scale-100"}`}
        >
          {mode === "label" && label && (
            <span className="text-[11px] font-semibold tracking-wide text-[#FFB547]">
              {label}
            </span>
          )}
        </div>
      </div>

      {/* Zero-lag center diamond reticle */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 will-change-transform"
      >
        <div
          className={`h-2 w-2 rotate-45 transition-[transform,opacity,background-color] duration-150 ${
            mode === "label"
              ? "scale-0 opacity-0"
              : mode === "interactive"
                ? "scale-100 bg-[#FFB547]"
                : "scale-100 bg-[#F2ECE1]"
          } ${pressed ? "scale-75" : ""}`}
        />
      </div>
    </div>
  );
}
