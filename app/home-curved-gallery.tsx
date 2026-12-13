"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { DESTINATIONS } from "./destinations/destination-data";
import DestinationRingMotion from "./destination-ring-motion";

// Keep the curve tunable in one place; the direction changes angle and depth together.
const HOME_GALLERY = {
  curveDirection: "outward" as "inward" | "outward",
  radius: { desktop: 760, tablet: 520, mobile: 360 },
  perspective: 1400,
  minimumRingCount: { desktop: 16, tablet: 16, mobile: 8 },
  driftSeconds: 78,
};

function ringCountAtLeast(minimum: number) {
  return Math.ceil(minimum / DESTINATIONS.length) * DESTINATIONS.length;
}

const ringCounts = {
  desktop: ringCountAtLeast(HOME_GALLERY.minimumRingCount.desktop),
  tablet: ringCountAtLeast(HOME_GALLERY.minimumRingCount.tablet),
  mobile: ringCountAtLeast(HOME_GALLERY.minimumRingCount.mobile),
};

const homeGalleryImages: Record<string, string> = {
  kasar: "/images/home-optimized/kasar.jpg",
  munsyari: "/images/home-optimized/munsyari.jpg",
  jibhi: "/images/home-optimized/jibhi.jpg",
  sojha: "/images/home-optimized/sojha.jpg",
};

function angleSlots(count: number) {
  const slots = [0];
  for (let n = 1; slots.length < count; n += 1) slots.push(n, -n);
  return slots.slice(0, count);
}

const slots = angleSlots(ringCounts.desktop);

export default function HomeCurvedGallery() {
  const stageRef = useRef<HTMLDivElement>(null);
  const sign = HOME_GALLERY.curveDirection === "inward" ? 1 : -1;

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let isVisible = false;
    const updateMotion = () => {
      stage.classList.toggle("is-drifting", isVisible && !document.hidden && !motionPreference.matches);
    };
    const observer = typeof IntersectionObserver === "undefined"
      ? undefined
      : new IntersectionObserver(([entry]) => {
        isVisible = Boolean(entry?.isIntersecting);
        updateMotion();
      }, { threshold: 0.01 });

    if (observer) observer.observe(stage);
    else {
      isVisible = true;
      updateMotion();
    }
    const onVisibilityChange = () => updateMotion();
    const onMotionPreferenceChange = () => updateMotion();
    document.addEventListener("visibilitychange", onVisibilityChange);
    motionPreference.addEventListener("change", onMotionPreferenceChange);

    return () => {
      observer?.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      motionPreference.removeEventListener("change", onMotionPreferenceChange);
      stage.classList.remove("is-drifting", "is-drift-paused", "is-scroll-active");
    };
  }, []);

  return (
    <div
      className="home-gallery-stage"
      ref={stageRef}
      data-home-gallery
      data-curve-direction={HOME_GALLERY.curveDirection}
      data-radius={HOME_GALLERY.radius.desktop}
      data-perspective={HOME_GALLERY.perspective}
      data-drift-seconds={HOME_GALLERY.driftSeconds}
      data-desktop-count={ringCounts.desktop}
      data-tablet-count={ringCounts.tablet}
      data-mobile-count={ringCounts.mobile}
      aria-hidden="true"
    >
      <DestinationRingMotion frameClassName="home-gallery-depth" ringClassName="home-gallery-ring" marker="home">
        {slots.map((slot, index) => {
          // Repeat the same destination order around the full ring so its 360° loop joins cleanly.
          const placeIndex = ((slot % DESTINATIONS.length) + DESTINATIONS.length) % DESTINATIONS.length;
          const place = DESTINATIONS[placeIndex];
          const desktopAngle = slot * (360 / ringCounts.desktop) * sign;
          const tabletAngle = slot * (360 / ringCounts.tablet) * sign;
          const mobileAngle = slot * (360 / ringCounts.mobile) * sign;
          const isCenter = index === 0;
          return (
            <div
              className="home-gallery-card"
              data-home-gallery-card
              data-desktop-angle={desktopAngle}
              data-tablet-angle={tabletAngle}
              data-mobile-angle={mobileAngle}
              data-tablet-hidden={index >= ringCounts.tablet ? "true" : undefined}
              data-mobile-hidden={index >= ringCounts.mobile ? "true" : undefined}
              data-home-center={isCenter ? "true" : undefined}
              key={`${place.slug}-${index}`}
            >
              <span className="home-gallery-face" data-home-gallery-face>
                <Image src={homeGalleryImages[place.slug] ?? place.image} alt="" width={1200} height={1600} sizes="(max-width: 680px) 36vw, (max-width: 1024px) 22vw, 16vw" quality={75} preload={isCenter} loading={index < 4 ? "eager" : "lazy"} />
              </span>
            </div>
          );
        })}
      </DestinationRingMotion>
    </div>
  );
}
