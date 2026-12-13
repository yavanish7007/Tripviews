"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

export default function HomeScrollRig() {
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis: Lenis | undefined;
    let tick: ((time: number) => void) | undefined;
    const start = () => {
      if (lenis || preference.matches) return;
      gsap.registerPlugin(ScrollTrigger);
      lenis = new Lenis({ autoRaf: false, smoothWheel: true });
      lenis.on("scroll", ScrollTrigger.update);
      tick = (time: number) => lenis?.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    };
    const stop = () => {
      if (!lenis || !tick) return;
      lenis.off("scroll", ScrollTrigger.update);
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();
      lenis = undefined;
      tick = undefined;
    };
    const onMotionChange = () => preference.matches ? stop() : start();
    start();
    preference.addEventListener("change", onMotionChange);

    return () => {
      preference.removeEventListener("change", onMotionChange);
      stop();
    };
  }, []);

  return null;
}
