"use client";

import { useEffect } from "react";

export default function ScrollMotion() {
  useEffect(() => {
    const revealTargets = Array.from(
      document.querySelectorAll<HTMLElement>("[data-scroll-reveal]"),
    );
    const parallaxTargets = Array.from(
      document.querySelectorAll<HTMLElement>("[data-scroll-parallax]"),
    );
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (reducedMotion.matches || !("IntersectionObserver" in window)) {
      revealTargets.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    document.documentElement.classList.add("scroll-motion-ready");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle("is-visible", entry.isIntersecting);
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -7% 0px" },
    );

    revealTargets.forEach((element) => observer.observe(element));
    const mutationObserver = new MutationObserver((records) => {
      records.forEach((record) => {
        record.addedNodes.forEach((node) => {
          if (!(node instanceof HTMLElement)) return;
          if (node.matches("[data-scroll-reveal]")) observer.observe(node);
          node.querySelectorAll<HTMLElement>("[data-scroll-reveal]").forEach((element) => observer.observe(element));
        });
      });
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    let frame = 0;
    const updateParallax = () => {
      frame = 0;
      const viewportHeight = window.innerHeight || 1;

      parallaxTargets.forEach((element) => {
        const bounds = element.getBoundingClientRect();
        if (bounds.bottom < 0 || bounds.top > viewportHeight) return;
        const centerOffset = (bounds.top + bounds.height / 2 - viewportHeight / 2) / viewportHeight;
        const offset = Math.max(-10, Math.min(10, centerOffset * -18));
        element.style.setProperty("--scroll-parallax", `${offset.toFixed(2)}px`);
      });
    };

    const requestParallaxUpdate = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(updateParallax);
    };

    requestParallaxUpdate();
    window.addEventListener("scroll", requestParallaxUpdate, { passive: true });
    window.addEventListener("resize", requestParallaxUpdate, { passive: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
      window.removeEventListener("scroll", requestParallaxUpdate);
      window.removeEventListener("resize", requestParallaxUpdate);
      if (frame) window.cancelAnimationFrame(frame);
      document.documentElement.classList.remove("scroll-motion-ready");
    };
  }, []);

  return null;
}
