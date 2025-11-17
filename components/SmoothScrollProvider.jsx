// components/SmoothScrollProvider.jsx
"use client";

import { useEffect, useRef } from "react";
import Lenis from "@studio-freight/lenis";

/**
 * Lenis provider that runs on client only.
 * Uses requestAnimationFrame loop for 120FPS compatibility on high refresh rate devices.
 * Skips initialization for prefers-reduced-motion and touch devices (mobile) to avoid jank.
 */
export default function SmoothScrollProvider({ children }) {
  const lenisRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    // optional: skip on touch devices for performance; set to false to enable everywhere
    const isTouch = "ontouchstart" in window || navigator.maxTouchPoints > 0;
    if (isTouch) return; // small sites often avoid lenis on mobile

    const lenis = new Lenis({
      duration: 1.0,
      easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      smooth: true,
      // lerp is lighter weight
      lerp: 0.08,
    });
    lenisRef.current = lenis;

    // RAF loop — Lenis uses RAF internally; we call once and let it schedule
    let rafId;
    const onRaf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(onRaf);
    };
    rafId = requestAnimationFrame(onRaf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  return children;
}
