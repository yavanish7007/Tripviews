"use client";

import { useEffect } from "react";

/** Home-only desktop scroll motion; the server-rendered layout stays settled. */
export default function HomeScrollMotion() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = window.matchMedia("(min-width: 1025px)");
    let disposed = false;
    let teardown: (() => void) | undefined;

    const setup = async () => {
      teardown?.();
      teardown = undefined;
      if (disposed || reducedMotion.matches || !desktop.matches) return;

      const [{ gsap }, { ScrollTrigger }, { default: Lenis }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
        import("lenis"),
      ]);
      if (disposed || reducedMotion.matches || !desktop.matches) return;

      gsap.registerPlugin(ScrollTrigger);
      const lenis = new Lenis({ autoRaf: false, respectReducedMotion: true, lerp: 0.18 });
      const updateScrollTrigger = () => ScrollTrigger.update();
      const tickLenis = (time: number) => lenis.raf(time * 1000);
      lenis.on("scroll", updateScrollTrigger);
      gsap.ticker.lagSmoothing(0);
      gsap.ticker.add(tickLenis);

      const hero = document.querySelector<HTMLElement>("[data-home-story]");
      const gallery = hero?.querySelector<HTMLElement>("[data-home-gallery]");
      const strip = document.querySelector<HTMLElement>(".hs-strip");
      const stripCards = strip ? Array.from(strip.querySelectorAll<HTMLElement>(".hs-strip-note, .hs-strip-photo")) : [];
      const heroCopy = hero?.querySelector<HTMLElement>(".hero-copy");
      const revealTargets = Array.from(document.querySelectorAll<HTMLElement>(
        ".hs-guide-card, .hs-planning-card, .hs-step",
      ));
      const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
      const cleanupPointerHandlers: Array<() => void> = [];
      let revealObserver: IntersectionObserver | undefined;

      if (revealTargets.length && typeof IntersectionObserver !== "undefined") {
        revealObserver = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-revealed");
            revealObserver?.unobserve(entry.target);
          });
        }, { threshold: 0.12, rootMargin: "0px 0px -7% 0px" });
        revealTargets.forEach((target) => revealObserver?.observe(target));
      } else {
        revealTargets.forEach((target) => target.classList.add("is-revealed"));
      }
      if (revealTargets.length) document.documentElement.classList.add("home-motion-ready");

      if (finePointer.matches) {
        document.querySelectorAll<HTMLElement>(".hs-guide-card").forEach((card) => {
          const specular = card.querySelector<HTMLElement>(".hs-guide-specular");
          let bounds: DOMRect | undefined;
          const onPointerEnter = (event: PointerEvent) => {
            if (event.pointerType !== "mouse") return;
            bounds = card.getBoundingClientRect();
            card.classList.add("is-card-pointer-active");
          };
          const onPointerMove = (event: PointerEvent) => {
            if (event.pointerType !== "mouse" || !bounds) return;
            const x = event.clientX - bounds.left;
            const y = event.clientY - bounds.top;
            const tiltY = ((x / Math.max(bounds.width, 1)) - 0.5) * 5;
            const tiltX = (0.5 - (y / Math.max(bounds.height, 1))) * 3;
            card.style.setProperty("--home-card-tilt-x", `${tiltX.toFixed(2)}deg`);
            card.style.setProperty("--home-card-tilt-y", `${tiltY.toFixed(2)}deg`);
            specular?.style.setProperty("--home-specular-x", `${(x - bounds.width / 2).toFixed(1)}px`);
            specular?.style.setProperty("--home-specular-y", `${(y - bounds.height / 2).toFixed(1)}px`);
          };
          const onPointerLeave = () => {
            bounds = undefined;
            card.classList.remove("is-card-pointer-active");
            card.style.removeProperty("--home-card-tilt-x");
            card.style.removeProperty("--home-card-tilt-y");
            specular?.style.removeProperty("--home-specular-x");
            specular?.style.removeProperty("--home-specular-y");
          };
          card.addEventListener("pointerenter", onPointerEnter, { passive: true });
          card.addEventListener("pointermove", onPointerMove, { passive: true });
          card.addEventListener("pointerleave", onPointerLeave, { passive: true });
          cleanupPointerHandlers.push(() => {
            card.removeEventListener("pointerenter", onPointerEnter);
            card.removeEventListener("pointermove", onPointerMove);
            card.removeEventListener("pointerleave", onPointerLeave);
            onPointerLeave();
          });
        });
      }

      const context = gsap.context(() => {
        if (hero && heroCopy) {
          const heroMotion = gsap.timeline({
            scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true },
          });
          heroMotion.fromTo(heroCopy, { y: 0, opacity: 1 }, { y: -12, opacity: 0.7, ease: "none" }, 0);
          if (gallery) heroMotion.fromTo(gallery, { y: 0 }, { y: -42, ease: "none" }, 0);
        }

        if (strip && stripCards.length) {
          const angles = [-14, -7, 0, 7, 14];
          const depths = [0, 22, 34, 22, 0];
          const galleryMotion = gsap.timeline({
            scrollTrigger: {
              trigger: strip,
              start: () => `top ${strip.getBoundingClientRect().top}px`,
              end: "top 35%",
              scrub: true,
            },
          });
          stripCards.forEach((card, index) => {
            galleryMotion.fromTo(card, { rotationY: 0, z: 0 }, {
              rotationY: angles[index] ?? 0,
              z: depths[index] ?? 0,
              transformOrigin: "50% 50%",
              ease: "none",
            }, 0);
          });
        }

        const film = document.querySelector<HTMLElement>(".hs-film");
        const filmPhoto = film?.querySelector<HTMLImageElement>(".hs-film-photo img");
        const filmCopy = film?.querySelector<HTMLElement>(".hs-film-copy");
        if (film && filmPhoto && filmCopy) {
          const filmMotion = gsap.timeline({
            scrollTrigger: { trigger: film, start: "top 82%", end: "top 38%", scrub: true },
          });
          filmMotion.fromTo(filmPhoto, { x: -28, z: -16, scale: 1.04, opacity: 0.88 }, {
            x: 0, z: 0, scale: 1, opacity: 1, ease: "none",
          }, 0);
          filmMotion.fromTo(filmCopy, { y: 18, opacity: 0 }, { y: 0, opacity: 1, ease: "none" }, 0);
        }
      });

      teardown = () => {
        context.revert();
        revealObserver?.disconnect();
        revealTargets.forEach((target) => target.classList.remove("is-revealed"));
        document.documentElement.classList.remove("home-motion-ready");
        cleanupPointerHandlers.splice(0).forEach((cleanup) => cleanup());
        lenis.off("scroll", updateScrollTrigger);
        gsap.ticker.remove(tickLenis);
        lenis.destroy();
        gsap.ticker.lagSmoothing(500, 33);
      };
      // ScrollTrigger measures each configured scene when it is created. Avoid
      // a second synchronous page-wide measurement here; it can block the
      // first frame after the lazy motion imports resolve.
    };

    const refreshSetup = () => void setup();
    void setup();
    reducedMotion.addEventListener("change", refreshSetup);
    desktop.addEventListener("change", refreshSetup);
    return () => {
      disposed = true;
      reducedMotion.removeEventListener("change", refreshSetup);
      desktop.removeEventListener("change", refreshSetup);
      teardown?.();
    };
  }, []);

  return null;
}
