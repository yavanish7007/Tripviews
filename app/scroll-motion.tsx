"use client";

import { useEffect } from "react";

type RevealMotionTarget = {
  element: HTMLElement;
  kind: string;
  lastState: string;
};

function getUntransformedLayoutBox(element: HTMLElement) {
  let top = 0;
  let current: HTMLElement | null = element;
  while (current) {
    top += current.offsetTop;
    current = current.offsetParent instanceof HTMLElement ? current.offsetParent : null;
  }
  top -= window.scrollY;
  const height = element.offsetHeight;
  return { top, bottom: top + height, height };
}

function installHomeScrollDepth(
  hero: HTMLElement,
  gallery: HTMLElement,
  ring: HTMLElement,
  updateGallery: () => void,
) {
  const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-home-depth-section]"));
  const destinationSection = sections.find((section) => section.id === "destinations");
  const revealCards = destinationSection?.querySelectorAll<HTMLElement>(".destination-card");
  const clamp = (value: number, min = 0, max = 1) => Math.max(min, Math.min(max, value));
  const phone = window.matchMedia("(max-width: 680px)");
  const tablet = window.matchMedia("(min-width: 681px) and (max-width: 1024px)");
  let frame = 0;
  let initialized = false;
  let anchoredId = window.location.hash.slice(1);
  let disposed = false;
  let focusedSection: HTMLElement | null = null;

  // offsetTop/offsetHeight stay in layout space while the animation transforms
  // the elements. Measuring transformed client rects here fed motion back into
  // its own progress and could make the depth effect hesitate or barely move.
  const setSection = (section: HTMLElement, value: number) => {
    const factor = phone.matches ? 0.5 : tablet.matches ? 0.55 : 1;
    section.style.setProperty("--home-depth-opacity", (0.18 + value * 0.82).toFixed(3));
    const y = ((1 - value) * 40 * factor).toFixed(2);
    const z = ((value - 1) * (phone.matches ? 40 : tablet.matches ? 44 : 80)).toFixed(2);
    const angle = ((1 - value) * (phone.matches ? 6 : tablet.matches ? 6.6 : 12)).toFixed(2);
    section.style.setProperty("--home-depth-transform", `perspective(1400px) translate3d(0, ${y}px, ${z}px) rotateX(${angle}deg)`);
  };

  const measure = () => {
    frame = 0;
    const viewport = window.innerHeight || 1;
    const heroBounds = hero.getBoundingClientRect();
    const heroTarget = clamp(-heroBounds.top / Math.max(heroBounds.height, 1));
    const currentHero = Number(gallery.style.getPropertyValue("--hero-progress"));
    const nextHero = heroTarget;
    const heroChanged = !initialized || Math.abs(heroTarget - currentHero) > 0.001;

    // Read every layout box before writing styles. Interleaving these reads and
    // writes forced desktop layout recalculation once per section/card on scroll.
    const sectionTargets = sections.map((section) => {
      const bounds = getUntransformedLayoutBox(section);
      const target = section === focusedSection || (section.id && anchoredId === section.id)
        ? 1
        : Math.min(
          clamp((viewport * 0.9 - bounds.top) / (viewport * 0.65)),
          clamp((bounds.bottom + viewport * 0.5) / (viewport * 0.5)),
        );
      return { section, target };
    });
    const cardTargets = revealCards ? Array.from(revealCards, (card) => ({ card, bounds: getUntransformedLayoutBox(card) })) : [];

    hero.style.setProperty("--home-copy-y", `${(-10 * nextHero).toFixed(2)}px`);
    gallery.style.setProperty("--hero-progress", nextHero.toFixed(4));
    ring.style.setProperty("--gallery-scroll-z", `${(-48 * nextHero).toFixed(2)}px`);
    ring.style.setProperty("--gallery-scroll-y", `${(-24 * nextHero).toFixed(2)}px`);
    ring.style.setProperty("--gallery-scroll-scale", (1 - nextHero * 0.055).toFixed(4));

    sectionTargets.forEach(({ section, target }) => setSection(section, target));
    const destinationProgress = sectionTargets.find(({ section }) => section === destinationSection)?.target ?? 1;

    cardTargets.forEach(({ card, bounds }, index) => {
      const staggerProgress = clamp((destinationProgress - index * 0.045) / 0.55);
      const onScreen = bounds.bottom > -viewport * 0.25 && bounds.top < viewport * 1.25;
      const tiltLimit = phone.matches ? 0 : tablet.matches ? 3 : 6;
      const distance = (bounds.top + bounds.height / 2 - viewport / 2) / (viewport / 2);
      const tilt = onScreen ? clamp(distance * tiltLimit, -tiltLimit, tiltLimit) : 0;
      card.style.setProperty("--home-card-opacity", (0.18 + staggerProgress * 0.82).toFixed(3));
      card.style.setProperty("--home-card-y", `${((1 - staggerProgress) * 24).toFixed(2)}px`);
      card.style.setProperty("--home-card-tilt", `${tilt.toFixed(2)}deg`);
    });

    if (!initialized) {
      initialized = true;
      document.documentElement.classList.add("home-depth-ready");
    }
    if (heroChanged) updateGallery();
  };

  const schedule = () => {
    if (!disposed && !document.hidden && !frame) frame = window.requestAnimationFrame(measure);
  };
  const onHashChange = () => { anchoredId = window.location.hash.slice(1); schedule(); };
  const onFocusIn = (event: FocusEvent) => {
    focusedSection = event.target instanceof Element ? event.target.closest<HTMLElement>("[data-home-depth-section]") : null;
    schedule();
  };
  const onFocusOut = (event: FocusEvent) => {
    if (focusedSection && (!(event.relatedTarget instanceof Node) || !focusedSection.contains(event.relatedTarget))) {
      focusedSection = null;
      schedule();
    }
  };
  const onPageHydrated = (event: Event) => {
    const detail = (event as CustomEvent<{ pathname?: string }>).detail;
    if (detail?.pathname !== "/") cleanup();
  };
  const onVisibilityChange = () => { if (!document.hidden) schedule(); };
  const cleanup = () => {
    if (disposed) return;
    disposed = true;
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
    window.removeEventListener("hashchange", onHashChange);
    document.removeEventListener("focusin", onFocusIn);
    document.removeEventListener("focusout", onFocusOut);
    document.removeEventListener("tripviews:page-hydrated", onPageHydrated);
    document.removeEventListener("visibilitychange", onVisibilityChange);
    if (frame) window.cancelAnimationFrame(frame);
    document.documentElement.classList.remove("home-depth-ready");
    gallery.style.removeProperty("--hero-progress");
    ["--gallery-scroll-z", "--gallery-scroll-y", "--gallery-scroll-scale"].forEach((name) => ring.style.removeProperty(name));
    sections.forEach((section) => ["--home-depth-opacity", "--home-depth-transform"].forEach((name) => section.style.removeProperty(name)));
    revealCards?.forEach((card) => ["--home-card-opacity", "--home-card-y", "--home-card-tilt"].forEach((name) => card.style.removeProperty(name)));
    hero.style.removeProperty("--home-copy-y");
  };
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule, { passive: true });
  window.addEventListener("hashchange", onHashChange);
  document.addEventListener("focusin", onFocusIn);
  document.addEventListener("focusout", onFocusOut);
  document.addEventListener("tripviews:page-hydrated", onPageHydrated);
  document.addEventListener("visibilitychange", onVisibilityChange);
  schedule();

  return cleanup;
}

export default function ScrollMotion() {
  useEffect(() => {
    let cleanupMotion: (() => void) | undefined;
    let setupVersion = 0;
    let disposed = false;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let pageHydrated = document.documentElement.dataset.motionHydratedPath === window.location.pathname;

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
      const touchInput = window.matchMedia("(pointer: coarse)").matches;
      // Keep native wheel scrolling on desktop; Lenis' wheel interpolation was adding noticeable input lag.
      const lenis = touchInput ? new Lenis({ lerp: 0.2, smoothWheel: true, syncTouch: false, autoRaf: false }) : null;
      const tickLenis = (time: number) => {
        if (lenis) lenis.raf(time * 1000);
      };
      const updateScrollTrigger = () => ScrollTrigger.update();
      if (lenis) {
        lenis.on("scroll", updateScrollTrigger);
        gsap.ticker.add(tickLenis);
        gsap.ticker.lagSmoothing(0);
      }

      const context = gsap.context(() => {}, document.body);
      const animated = new WeakSet<HTMLElement>();
      const revealTargets = new Map<HTMLElement, RevealMotionTarget>();
      const homeHeadingsAnimated = new WeakSet<HTMLElement>();
      const homeStoriesAnimated = new WeakSet<HTMLElement>();
      const homeGalleriesAnimated = new WeakSet<HTMLElement>();
      const exploreCarouselsAnimated = new WeakSet<HTMLElement>();
      const exploreIntroRevealsAnimated = new WeakSet<HTMLElement>();
      const pageEffectCleanups: Array<() => void> = [];
      const pendingAddedNodes = new Set<Node>();
      const parallaxTargets = new Set<HTMLElement>();
      let observer: MutationObserver | undefined;
      let motionInitialized = false;
      let activationRequested = false;
      let activationTimer = 0;
      let mutationFrame = 0;
      let refreshFrame = 0;
      let revealFrame = 0;

      const updateRevealTargets = () => {
        revealFrame = 0;
        const viewport = window.innerHeight || 1;
        const phone = window.matchMedia("(max-width: 680px)").matches;
        const tablet = window.matchMedia("(min-width: 681px) and (max-width: 1024px)").matches || (touchInput && window.innerWidth > 680);
        const snapshots: Array<{ target: RevealMotionTarget; top: number }> = [];

        // Read untransformed layout coordinates for all targets before writing any styles.
        revealTargets.forEach((target) => {
          if (!target.element.isConnected) {
            revealTargets.delete(target.element);
            return;
          }
          snapshots.push({ target, top: getUntransformedLayoutBox(target.element).top });
        });

        snapshots.forEach(({ target, top }) => {
          const { kind, element } = target;
          const depth = kind === "depth";
          const row = kind === "row";
          const progress = Math.max(0, Math.min(1, (viewport * 0.92 - top) / (viewport * 0.34)));
          const y = phone ? (depth ? 34 : row ? 22 : 27) : tablet ? (depth ? 48 : row ? 30 : 35) : (depth ? 50 : row ? 30 : 36);
          const z = phone ? (depth ? -24 : -14) : tablet ? (depth ? -42 : -25) : (depth ? -42 : -24);
          const angle = phone ? (depth ? 2.4 : 1.2) : tablet ? (depth ? 4 : 2) : (depth ? 3.8 : kind === "card" ? 2.2 : 1.8);
          const scale = phone ? (depth ? 0.985 : 0.99) : tablet ? (depth ? 0.965 : row ? 0.985 : 0.975) : (depth ? 0.98 : row ? 0.99 : 0.985);
          const state = [
            progress.toFixed(3),
            ((1 - progress) * y).toFixed(1),
            ((progress - 1) * z).toFixed(1),
            ((1 - progress) * angle).toFixed(2),
            (scale + (1 - scale) * progress).toFixed(3),
          ].join("|");
          if (state === target.lastState) return;
          target.lastState = state;
          const [opacity, translateY, translateZ, rotate, scaleValue] = state.split("|");
          element.style.setProperty("--reveal-opacity", opacity);
          element.style.setProperty("--reveal-y", `${translateY}px`);
          element.style.setProperty("--reveal-z", `${translateZ}px`);
          element.style.setProperty("--reveal-angle", `${rotate}deg`);
          element.style.setProperty("--reveal-scale", scaleValue);
        });
      };
      const scheduleRevealUpdate = () => {
        if (!revealFrame) revealFrame = window.requestAnimationFrame(updateRevealTargets);
      };
      window.addEventListener("scroll", scheduleRevealUpdate, { passive: true });
      window.addEventListener("resize", scheduleRevealUpdate, { passive: true });

      const addReveal = (element: HTMLElement) => {
        // Home sections use one shared, replayable CSS-variable motion driver below.
        if (window.location.pathname === "/" && element.closest("[data-home-depth-section]")) return;
        if (animated.has(element)) return;
        animated.add(element);
        const kind = element.dataset.scrollReveal || "depth";
        const side = kind === "card" && element.parentElement
          ? (Array.prototype.indexOf.call(element.parentElement.children, element) % 2 === 0 ? -1 : 1)
          : 1;
        const axis = kind === "card" ? `0 ${side} 0` : "1 0 0";
        element.style.setProperty("--reveal-axis", axis);
        revealTargets.set(element, { element, kind, lastState: "" });
        scheduleRevealUpdate();
      };

      const addUnmarkedPagePanels = () => {
        document.querySelectorAll<HTMLElement>("main").forEach((main) => {
          const visit = (parent: HTMLElement, directMainChild = false) => {
            Array.from(parent.children).forEach((child) => {
              if (!(child instanceof HTMLElement) || child.dataset.scrollReveal) return;
              const semanticPanel = child.matches("section, article, header");
              const hasMarkedDescendant = Boolean(child.querySelector("[data-scroll-reveal]"));
              if (directMainChild && window.location.pathname !== "/") {
                child.dataset.scrollReveal = semanticPanel ? "depth" : "row";
                addReveal(child);
                visit(child);
                return;
              }
              if (semanticPanel && !hasMarkedDescendant) {
                child.dataset.scrollReveal = semanticPanel ? "depth" : "row";
                addReveal(child);
                return;
              }
              visit(child);
            });
          };
          visit(main, true);
        });
      };

      const addHomeEditorialMotion = () => {
        if (window.location.pathname !== "/") return;
        const story = document.querySelector<HTMLElement>("[data-home-story]");
        const gallery = story?.querySelector<HTMLElement>("[data-home-gallery]");
        const ring = gallery?.querySelector<HTMLElement>("[data-home-gallery-ring]");
        const compactMotion = touchInput || window.matchMedia("(max-width: 760px)").matches;

        context.add(() => {
          document.querySelectorAll<HTMLElement>("[data-home-letter-reveal]").forEach((heading) => {
            if (homeHeadingsAnimated.has(heading)) return;
            const letters = heading.querySelectorAll<HTMLElement>(".home-motion-letter");
            if (!letters.length) return;
            homeHeadingsAnimated.add(heading);
            gsap.fromTo(letters, {
              autoAlpha: 0,
              yPercent: 62,
              rotateX: 7,
              transformOrigin: "50% 100%",
            }, {
              autoAlpha: 1,
              yPercent: 0,
              rotateX: 0,
              duration: 0.72,
              stagger: 0.018,
              ease: "power3.out",
              scrollTrigger: {
                trigger: heading,
                start: "top 82%",
                toggleActions: "play none none reverse",
                invalidateOnRefresh: true,
              },
            });
          });

          if (story && !homeStoriesAnimated.has(story)) {
            homeStoriesAnimated.add(story);
            if (gallery && ring && !homeGalleriesAnimated.has(gallery)) {
              homeGalleriesAnimated.add(gallery);
              const cards = Array.from(gallery.querySelectorAll<HTMLElement>("[data-home-gallery-card]"));
              const faces = cards.map((card) => card.querySelector<HTMLElement>("[data-home-gallery-face]")).filter((face): face is HTMLElement => Boolean(face));
              const driftSeconds = Number(gallery.dataset.driftSeconds || 78);
              const angleDataKey = () => window.matchMedia("(max-width: 680px)").matches ? "mobileAngle"
                : window.matchMedia("(max-width: 1024px)").matches ? "tabletAngle" : "desktopAngle";
              const angles = () => {
                const key = angleDataKey();
                return cards.map((card) => Number(card.dataset[key] || 0));
              };
              const normalizeAngle = (angle: number) => ((angle + 180) % 360 + 360) % 360 - 180;
              const drift = { rotation: 0 };
              let visible = false;
              let entered = false;
              let driftTween: gsap.core.Tween | undefined;
              const updateCardAccess = () => {
                const visibleAngles = angles();
                const scrollProgress = Number(gallery.style.getPropertyValue("--hero-progress")) || 0;
                cards.forEach((card, index) => {
                  const facingAngle = normalizeAngle(visibleAngles[index] * (1 - scrollProgress * 0.18) + drift.rotation);
                  const facingViewer = Math.abs(facingAngle) <= 88;
                  card.classList.toggle("is-front-facing", facingViewer);
                });
              };
              const updateCards = () => {
                const visibleAngles = angles();
                const scrollProgress = Number(gallery.style.getPropertyValue("--hero-progress")) || 0;
                cards.forEach((card, index) => {
                  const angle = normalizeAngle(visibleAngles[index] * (1 - scrollProgress * 0.18));
                  const edge = Math.min(Math.abs(angle) / 88, 1);
                  card.style.setProperty("--current-angle", `${angle}deg`);
                  card.style.setProperty("--card-scale", (1 - edge * 0.2).toFixed(3));
                });
                ring.style.setProperty("--gallery-drift", `${drift.rotation}deg`);
                updateCardAccess();
              };
              const updateDriftPosition = () => {
                ring.style.setProperty("--gallery-drift", `${drift.rotation}deg`);
                updateCardAccess();
              };
              const updateDrift = () => {
                const active = entered && visible && !document.hidden;
                gallery.classList.toggle("is-drifting", active);
                driftTween?.paused(!active);
              };
              const visibilityChange = () => updateDrift();
              const observer = typeof IntersectionObserver === "undefined" ? undefined : new IntersectionObserver((entries) => {
                visible = Boolean(entries[0]?.isIntersecting);
                updateDrift();
              }, { threshold: 0.01 });
              observer?.observe(gallery);
              visible = !observer;
              document.addEventListener("visibilitychange", visibilityChange);
              const onResize = () => updateCards();
              window.addEventListener("resize", onResize, { passive: true });

              let pointerX = gsap.quickTo(ring, "--gallery-tilt-x", { duration: 0.72, ease: "power3.out" });
              let pointerY = gsap.quickTo(ring, "--gallery-tilt-y", { duration: 0.72, ease: "power3.out" });
              const desktopPointer = window.matchMedia("(min-width: 1025px) and (pointer: fine)").matches && !touchInput;
              const pointerMove = (event: PointerEvent) => {
                const bounds = gallery.getBoundingClientRect();
                const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
                const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
                pointerX(-y * 2.5);
                pointerY(x * 2.5);
              };
              const pointerLeave = () => { pointerX(0); pointerY(0); };
              if (desktopPointer) {
                gallery.addEventListener("pointermove", pointerMove, { passive: true });
                gallery.addEventListener("pointerleave", pointerLeave, { passive: true });
              }

              updateCards();
              pageEffectCleanups.push(installHomeScrollDepth(story, gallery, ring, updateCards));
              let cardEntrance: gsap.core.Tween | undefined;
              const intro = story?.querySelectorAll<HTMLElement>(".hero-eyebrow, #hero-title, .hero-description, .search-form, .hero-footnote");
              const startCardEntrance = () => {
                cardEntrance = gsap.fromTo(faces, {
                  opacity: 0,
                  y: compactMotion ? 25 : 40,
                  scale: 0.88,
                }, {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  duration: 0.72,
                  stagger: (index) => index < 9 ? index * 0.055 : 0.42 + (index - 9) * 0.004,
                  ease: "power3.out",
                  clearProps: "opacity,transform",
                  onComplete: () => {
                    entered = true;
                    driftTween = gsap.to(drift, {
                      rotation: 360,
                      duration: driftSeconds,
                      repeat: -1,
                      ease: "none",
                      paused: true,
                      onUpdate: updateDriftPosition,
                    });
                    updateDrift();
                  },
                });
              };
              const introEntrance = intro?.length ? gsap.fromTo(intro, { opacity: 0, y: 14 }, {
                opacity: 1,
                y: 0,
                duration: 0.42,
                stagger: 0.05,
                ease: "power3.out",
                clearProps: "opacity,transform",
                onComplete: startCardEntrance,
              }) : undefined;
              if (!introEntrance) startCardEntrance();

              pageEffectCleanups.push(() => {
                observer?.disconnect();
                document.removeEventListener("visibilitychange", visibilityChange);
                window.removeEventListener("resize", onResize);
                if (desktopPointer) {
                  gallery.removeEventListener("pointermove", pointerMove);
                  gallery.removeEventListener("pointerleave", pointerLeave);
                }
                introEntrance?.kill();
                cardEntrance?.kill();
                driftTween?.kill();
                gallery.classList.remove("is-drifting");
                ring.style.removeProperty("--gallery-tilt-x");
                ring.style.removeProperty("--gallery-tilt-y");
                ring.style.removeProperty("--gallery-drift");
                cards.forEach((card) => {
                  card.style.removeProperty("--current-angle");
                  card.style.removeProperty("--current-depth");
                  card.style.removeProperty("--card-scale");
                  card.style.removeProperty("visibility");
                  card.classList.remove("is-front-facing");
                });
                gsap.set(faces, { clearProps: "opacity,transform,filter" });
              });
            }
          }
        });
      };

      const addExploreEditorialMotion = () => {
        if (window.location.pathname !== "/destinations") return;
        const intro = document.querySelector<HTMLElement>("[data-explore-intro]");
        const carousel = document.querySelector<HTMLElement>("[data-curved-carousel]");
        const ring = carousel?.querySelector<HTMLElement>("[data-curved-ring]");
        if (!intro && !carousel) return;

        const compactMotion = touchInput || window.matchMedia("(max-width: 760px)").matches;

        context.add(() => {
          if (carousel && ring && !exploreCarouselsAnimated.has(carousel)) {
            exploreCarouselsAnimated.add(carousel);
            const faces = Array.from(carousel.querySelectorAll<HTMLElement>("[data-curved-face]"))
            const cards = Array.from(carousel.querySelectorAll<HTMLElement>("[data-curved-card]"));
            let inView = false;
            let entranceComplete = false;
            let driftTween: gsap.core.Tween | undefined;
            const drift = { rotation: 0 };
            const angleAttribute = () => window.matchMedia("(max-width: 680px)").matches ? "mobileAngle"
              : window.matchMedia("(max-width: 980px)").matches ? "tabletAngle" : "desktopAngle";
            const updateCardDepth = (rotation: number) => {
              const attribute = angleAttribute();
              const blurMaximum = compactMotion ? 0.24 : 0.48;
              cards.forEach((card) => {
                const baseAngle = Number(card.dataset[attribute] ?? 0);
                const angle = ((baseAngle + rotation + 180) % 360 + 360) % 360 - 180;
                const edge = Math.min(Math.abs(angle) / 80, 1);
                card.style.setProperty("--current-angle", `${angle}deg`);
                card.style.setProperty("--card-scale", (1 - edge * 0.22).toFixed(3));
                card.style.setProperty("--card-blur", `${(blurMaximum * edge).toFixed(2)}px`);
                card.style.setProperty("--shadow-strength", `${(42 - edge * 30).toFixed(1)}%`);
              });
            };
            const updateDrift = () => {
              driftTween?.paused(!entranceComplete || !inView || document.hidden);
            };
            const onVisibilityChange = () => updateDrift();
            document.addEventListener("visibilitychange", onVisibilityChange);
            const carouselObserver = typeof IntersectionObserver === "undefined" ? undefined : new IntersectionObserver((entries) => {
              inView = Boolean(entries[0]?.isIntersecting);
              updateDrift();
            }, { threshold: 0.01 });
            if (carouselObserver) carouselObserver.observe(carousel);
            else inView = true;
            pageEffectCleanups.push(() => {
              carouselObserver?.disconnect();
              document.removeEventListener("visibilitychange", onVisibilityChange);
              window.removeEventListener("resize", updateResponsiveCards);
              driftTween?.kill();
              ring.classList.remove("is-entered");
              updateCardDepth(0);
            });
            updateDrift();

            const updateResponsiveCards = () => updateCardDepth(drift.rotation);
            window.addEventListener("resize", updateResponsiveCards, { passive: true });
            updateResponsiveCards();

            gsap.fromTo(faces, {
              opacity: 0,
              y: compactMotion ? 30 : 40,
              scale: 0.84,
            }, {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.25,
              stagger: 0.05,
              delay: 0.06,
              ease: "power3.out",
              clearProps: "transform",
              onComplete: () => {
                entranceComplete = true;
                ring.classList.add("is-entered");
                driftTween = gsap.to(drift, {
                  rotation: 360,
                  duration: 78,
                  ease: "none",
                  repeat: -1,
                  paused: true,
                  onUpdate: () => updateCardDepth(drift.rotation),
                });
                updateDrift();
              },
            });
          }

          if (intro && !exploreIntroRevealsAnimated.has(intro)) {
            exploreIntroRevealsAnimated.add(intro);
            const introContent = Array.from(intro.children);
            gsap.fromTo(introContent, { autoAlpha: 0, y: 26 }, {
              autoAlpha: 1,
              y: 0,
              duration: compactMotion ? 0.72 : 0.9,
              stagger: compactMotion ? 0.08 : 0.13,
              ease: "power3.out",
              delay: compactMotion ? 0.2 : 0.32,
              clearProps: "transform",
            });
          }
        });
      };

      const addWithin = (node: Node) => {
        if (!(node instanceof HTMLElement) || !node.isConnected) return;
        pageHydrated = document.documentElement.dataset.motionHydratedPath === window.location.pathname;
        if (!pageHydrated) {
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
        pageHydrated = document.documentElement.dataset.motionHydratedPath === window.location.pathname;
        if (!pageHydrated) {
          activationRequested = true;
          return;
        }
        activationRequested = false;
        motionInitialized = true;
        document.querySelectorAll<HTMLElement>("[data-scroll-reveal]").forEach(addReveal);
        addUnmarkedPagePanels();
        addHomeEditorialMotion();
        addExploreEditorialMotion();
        document.querySelectorAll<HTMLElement>("[data-scroll-parallax]").forEach((element) => parallaxTargets.add(element));
        document.documentElement.classList.add("scroll-motion-ready");
        observer = new MutationObserver((records) => {
          records.forEach((record) => {
            record.addedNodes.forEach((node) => pendingAddedNodes.add(node));
          });
          if (pendingAddedNodes.size) {
            if (mutationFrame) window.cancelAnimationFrame(mutationFrame);
            mutationFrame = window.requestAnimationFrame(() => {
              mutationFrame = 0;
              pageHydrated = document.documentElement.dataset.motionHydratedPath === window.location.pathname;
              if (!pageHydrated) {
                return;
              }
              pendingAddedNodes.forEach(addWithin);
              pendingAddedNodes.clear();
              addUnmarkedPagePanels();
              addHomeEditorialMotion();
              addExploreEditorialMotion();
            });
          }
        });
        observer.observe(document.body, { childList: true, subtree: true });
        ScrollTrigger.refresh();
      };
      const onPageHydrated = (event: Event) => {
        const detail = (event as CustomEvent<{ pathname?: string }>).detail;
        if (detail?.pathname !== window.location.pathname) return;
        pageHydrated = true;
        if (!motionInitialized && activationRequested) {
          activationTimer = window.setTimeout(activateScrollEffects, 0);
          return;
        }
        if (motionInitialized && pendingAddedNodes.size) {
          pendingAddedNodes.forEach(addWithin);
          pendingAddedNodes.clear();
          addUnmarkedPagePanels();
          addHomeEditorialMotion();
          addExploreEditorialMotion();
        }
      };
      document.addEventListener("tripviews:page-hydrated", onPageHydrated);
      activateScrollEffects();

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
          const intensity = element.dataset.scrollParallax === "deep" ? (touchInput ? 4.2 : 2.5) : (touchInput ? 1 : 0.65);
          element.style.setProperty("--scroll-parallax", `${(offset * intensity).toFixed(2)}px`);
        });
      };
      const requestParallaxUpdate = () => {
        if (parallaxFrame) return;
        parallaxFrame = window.requestAnimationFrame(updateParallax);
      };
      if (lenis) lenis.on("scroll", requestParallaxUpdate);
      else window.addEventListener("scroll", requestParallaxUpdate, { passive: true });
      const onResize = () => {
        requestParallaxUpdate();
        ScrollTrigger.refresh();
      };
      window.addEventListener("resize", onResize, { passive: true });
      window.addEventListener("load", onResize, { once: true });

      cleanupMotion = () => {
        if (version === setupVersion) setupVersion += 1;
        observer?.disconnect();
        document.removeEventListener("tripviews:page-hydrated", onPageHydrated);
        window.removeEventListener("resize", onResize);
        window.removeEventListener("load", onResize);
        window.removeEventListener("scroll", scheduleRevealUpdate);
        window.removeEventListener("resize", scheduleRevealUpdate);
        if (activationTimer) window.clearTimeout(activationTimer);
        if (refreshFrame) window.cancelAnimationFrame(refreshFrame);
        if (mutationFrame) window.cancelAnimationFrame(mutationFrame);
        pendingAddedNodes.clear();
        pageEffectCleanups.splice(0).forEach((cleanup) => cleanup());
        if (parallaxFrame) window.cancelAnimationFrame(parallaxFrame);
        if (revealFrame) window.cancelAnimationFrame(revealFrame);
        revealTargets.clear();
        if (lenis) {
          lenis.off("scroll", updateScrollTrigger);
          lenis.off("scroll", requestParallaxUpdate);
          gsap.ticker.remove(tickLenis);
          lenis.destroy();
        } else {
          window.removeEventListener("scroll", requestParallaxUpdate);
        }
        context.revert();
        ScrollTrigger.refresh();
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
