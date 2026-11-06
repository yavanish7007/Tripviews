"use client";

import { useEffect } from "react";

export default function ScrollMotion() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    let observer: IntersectionObserver | null = null;
    let mutationObserver: MutationObserver | null = null;
    let activated = false;
    let frame = 0;
    const parallaxTargets = new Set<HTMLElement>();

    const updateParallax = () => {
      frame = 0;
      const viewportHeight = window.innerHeight || 1;

      parallaxTargets.forEach((element) => {
        if (!element.isConnected) {
          parallaxTargets.delete(element);
          return;
        }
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

    const observeAddedNode = (node: Node) => {
      if (!(node instanceof HTMLElement)) return;
      if (node.matches("[data-scroll-reveal]")) observer?.observe(node);
      if (node.matches("[data-scroll-parallax]")) parallaxTargets.add(node);
      node.querySelectorAll<HTMLElement>("[data-scroll-reveal]").forEach((element) => observer?.observe(element));
      node.querySelectorAll<HTMLElement>("[data-scroll-parallax]").forEach((element) => parallaxTargets.add(element));
    };

    const activateMotion = () => {
      if (activated || reducedMotion.matches) return;
      activated = true;

      if ("IntersectionObserver" in window) {
        const revealTargets = Array.from(document.querySelectorAll<HTMLElement>("[data-scroll-reveal]"));
        observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              entry.target.classList.toggle("is-visible", entry.isIntersecting);
            });
          },
          { threshold: 0.14, rootMargin: "0px 0px -7% 0px" },
        );
        revealTargets.forEach((element) => {
          const bounds = element.getBoundingClientRect();
          const visible = bounds.bottom > 0 && bounds.top < window.innerHeight;
          element.classList.toggle("is-visible", visible);
          observer?.observe(element);
        });
        document.documentElement.classList.add("scroll-motion-ready");

        mutationObserver = new MutationObserver((records) => {
          records.forEach((record) => record.addedNodes.forEach(observeAddedNode));
        });
        mutationObserver.observe(document.body, { childList: true, subtree: true });
      }

      document.querySelectorAll<HTMLElement>("[data-scroll-parallax]").forEach((element) => parallaxTargets.add(element));
      requestParallaxUpdate();
      window.addEventListener("resize", requestParallaxUpdate, { passive: true });
    };

    window.addEventListener("scroll", activateMotion, { passive: true, once: true });

    return () => {
      observer?.disconnect();
      mutationObserver?.disconnect();
      window.removeEventListener("scroll", activateMotion);
      window.removeEventListener("resize", requestParallaxUpdate);
      if (frame) window.cancelAnimationFrame(frame);
      document.documentElement.classList.remove("scroll-motion-ready");
    };
  }, []);

  return null;
}
