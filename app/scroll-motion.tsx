"use client";

import { useEffect } from "react";

export default function ScrollMotion() {
  useEffect(() => {
    let cleanupMotion: (() => void) | undefined;
    let setupVersion = 0;
    let disposed = false;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const startMotion = async () => {
      cleanupMotion?.();
      cleanupMotion = undefined;
      const version = ++setupVersion;
      document.documentElement.classList.remove("scroll-motion-ready");
      if (disposed || reducedMotion.matches) return;

      const [{ default: Lenis }, { gsap }, { ScrollTrigger }] = await Promise.all([
        import("lenis"),
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (disposed || version !== setupVersion || reducedMotion.matches) return;

      gsap.registerPlugin(ScrollTrigger);
      gsap.defaults({ ease: "power3.out" });
      const lenis = new Lenis({ smoothWheel: true, syncTouch: false, autoRaf: false });
      const tickLenis = (time: number) => lenis.raf(time * 1000);
      const updateScrollTrigger = () => ScrollTrigger.update();
      lenis.on("scroll", updateScrollTrigger);
      gsap.ticker.add(tickLenis);
      gsap.ticker.lagSmoothing(0);

      const context = gsap.context(() => {}, document.body);
      const animated = new WeakSet<HTMLElement>();
      const pendingAddedNodes = new Set<Node>();
      const parallaxTargets = new Set<HTMLElement>();
      let observer: MutationObserver | undefined;
      let motionInitialized = false;
      let activationRequested = false;
      let activationTimer = 0;
      let mutationTimer = 0;
      let refreshFrame = 0;

      const addReveal = (element: HTMLElement) => {
        if (animated.has(element)) return;
        animated.add(element);
        const kind = element.dataset.scrollReveal;
        const from = kind === "depth"
          ? { autoAlpha: 0, y: 44, rotateX: 2.5, scale: 0.975, transformPerspective: 1000 }
          : kind === "row"
            ? { autoAlpha: 0, y: 28, rotateX: 1.5, scale: 0.985, transformPerspective: 1000 }
            : kind === "card"
              ? { autoAlpha: 0, y: 32, scale: 0.975 }
              : { autoAlpha: 0, y: 36, scale: 0.98 };
        context.add(() => {
          gsap.fromTo(element, from, {
            autoAlpha: 1,
            y: 0,
            rotateX: 0,
            scale: 1,
            duration: 0.85,
            ease: "power3.out",
            clearProps: "transform,transformPerspective",
            scrollTrigger: {
              trigger: element,
              start: "top 88%",
              end: "bottom 12%",
              toggleActions: "play none none reverse",
              invalidateOnRefresh: true,
            },
          });
        });
      };

      const addWithin = (node: Node) => {
        if (!(node instanceof HTMLElement) || !node.isConnected) return;
        if (window.location.pathname === "/dashboard" && document.documentElement.dataset.dashboardHydrated !== "true") {
          pendingAddedNodes.add(node);
          return;
        }
        if (node.matches("[data-scroll-reveal]")) addReveal(node);
        node.querySelectorAll<HTMLElement>("[data-scroll-reveal]").forEach(addReveal);
        if (node.matches("[data-scroll-parallax]")) parallaxTargets.add(node);
        node.querySelectorAll<HTMLElement>("[data-scroll-parallax]").forEach((element) => parallaxTargets.add(element));
        if (refreshFrame) window.cancelAnimationFrame(refreshFrame);
        refreshFrame = window.requestAnimationFrame(() => {
          refreshFrame = 0;
          ScrollTrigger.refresh();
        });
      };

      const activateScrollEffects = () => {
        activationTimer = 0;
        if (motionInitialized || reducedMotion.matches) return;
        if (window.location.pathname === "/dashboard" && document.documentElement.dataset.dashboardHydrated !== "true") {
          activationRequested = true;
          return;
        }
        activationRequested = false;
        motionInitialized = true;
        document.documentElement.classList.add("scroll-motion-ready");
        document.querySelectorAll<HTMLElement>("[data-scroll-reveal]").forEach(addReveal);
        document.querySelectorAll<HTMLElement>("[data-scroll-parallax]").forEach((element) => parallaxTargets.add(element));
        observer = new MutationObserver((records) => {
          records.forEach((record) => {
            record.addedNodes.forEach((node) => pendingAddedNodes.add(node));
          });
          if (pendingAddedNodes.size) {
            if (mutationTimer) window.clearTimeout(mutationTimer);
            mutationTimer = window.setTimeout(() => {
              if (window.location.pathname === "/dashboard" && document.documentElement.dataset.dashboardHydrated !== "true") {
                mutationTimer = 0;
                return;
              }
              pendingAddedNodes.forEach(addWithin);
              pendingAddedNodes.clear();
              mutationTimer = 0;
            }, 300);
          }
        });
        observer.observe(document.body, { childList: true, subtree: true });
        ScrollTrigger.refresh();
      };
      const onDashboardHydrated = () => {
        if (window.location.pathname !== "/dashboard") return;
        if (!motionInitialized && activationRequested) {
          activationTimer = window.setTimeout(activateScrollEffects, 0);
          return;
        }
        if (motionInitialized && pendingAddedNodes.size) {
          pendingAddedNodes.forEach(addWithin);
          pendingAddedNodes.clear();
        }
      };
      document.addEventListener("tripviews:dashboard-hydrated", onDashboardHydrated);
      const onFirstScroll = () => {
        window.removeEventListener("scroll", onFirstScroll);
        activationTimer = window.setTimeout(activateScrollEffects, 260);
      };
      window.addEventListener("scroll", onFirstScroll, { passive: true, once: true });
      if (window.scrollY > 0) activationTimer = window.setTimeout(activateScrollEffects, 260);

      let parallaxFrame = 0;
      const updateParallax = () => {
        parallaxFrame = 0;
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
          const intensity = element.dataset.scrollParallax === "deep" ? 4.2 : 1;
          element.style.setProperty("--scroll-parallax", `${(offset * intensity).toFixed(2)}px`);
        });
      };
      const requestParallaxUpdate = () => {
        if (parallaxFrame) return;
        parallaxFrame = window.requestAnimationFrame(updateParallax);
      };
      lenis.on("scroll", requestParallaxUpdate);
      const onResize = () => {
        requestParallaxUpdate();
        ScrollTrigger.refresh();
      };
      window.addEventListener("resize", onResize, { passive: true });
      window.addEventListener("load", onResize, { once: true });

      cleanupMotion = () => {
        if (version === setupVersion) setupVersion += 1;
        observer?.disconnect();
        document.removeEventListener("tripviews:dashboard-hydrated", onDashboardHydrated);
        window.removeEventListener("scroll", onFirstScroll);
        window.removeEventListener("resize", onResize);
        window.removeEventListener("load", onResize);
        if (activationTimer) window.clearTimeout(activationTimer);
        if (refreshFrame) window.cancelAnimationFrame(refreshFrame);
        if (mutationTimer) window.clearTimeout(mutationTimer);
        pendingAddedNodes.clear();
        if (parallaxFrame) window.cancelAnimationFrame(parallaxFrame);
        lenis.off("scroll", updateScrollTrigger);
        lenis.off("scroll", requestParallaxUpdate);
        gsap.ticker.remove(tickLenis);
        context.revert();
        ScrollTrigger.refresh();
        lenis.destroy();
        document.documentElement.classList.remove("scroll-motion-ready");
        parallaxTargets.forEach((element) => element.style.removeProperty("--scroll-parallax"));
      };
    };

    void startMotion();
    const onPreferenceChange = () => void startMotion();
    reducedMotion.addEventListener("change", onPreferenceChange);
    return () => {
      disposed = true;
      setupVersion += 1;
      reducedMotion.removeEventListener("change", onPreferenceChange);
      cleanupMotion?.();
    };
  }, []);

  return null;
}
