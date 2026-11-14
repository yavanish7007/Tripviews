"use client";

import Image from "next/image";
import { useEffect } from "react";
import type { CSSProperties } from "react";
import { DESTINATIONS } from "./destinations/destination-data";

// Keep the curve tunable in one place; the direction changes angle and depth together.
const HOME_GALLERY = {
  curveDirection: "inward" as "inward" | "outward",
  radius: { desktop: 930, tablet: 490, mobile: 255 },
  perspective: 1400,
  minimumRingCount: { desktop: 32, tablet: 28, mobile: 12 },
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

function angleSlots(count: number) {
  const slots = [0];
  for (let n = 1; slots.length < count; n += 1) slots.push(n, -n);
  return slots.slice(0, count);
}

const slots = angleSlots(ringCounts.desktop);

export default function HomeCurvedGallery() {
  const sign = HOME_GALLERY.curveDirection === "inward" ? 1 : -1;
  useEffect(() => {
    const stage = document.querySelector<HTMLElement>("[data-home-gallery]");
    if (!stage) return;
    const updateAccess = () => {
      const mobile = window.matchMedia("(max-width: 680px)").matches;
      const key = mobile ? "mobileAngle"
        : window.matchMedia("(max-width: 1024px)").matches ? "tabletAngle" : "desktopAngle";
      stage.querySelectorAll<HTMLAnchorElement>("[data-home-gallery-card]").forEach((card) => {
        const angle = Math.abs(Number(card.dataset[key] || 0));
        const accessible = angle <= 88;
        card.tabIndex = accessible ? 0 : -1;
        if (accessible) card.removeAttribute("aria-hidden");
        else card.setAttribute("aria-hidden", "true");
      });
    };
    updateAccess();
    window.addEventListener("resize", updateAccess, { passive: true });
    return () => window.removeEventListener("resize", updateAccess);
  }, []);
  return (
    <div
      className="home-gallery-stage"
      data-home-gallery
      data-curve-direction={HOME_GALLERY.curveDirection}
      data-radius={HOME_GALLERY.radius.desktop}
      data-perspective={HOME_GALLERY.perspective}
      data-drift-seconds={HOME_GALLERY.driftSeconds}
      data-desktop-count={ringCounts.desktop}
      data-tablet-count={ringCounts.tablet}
      data-mobile-count={ringCounts.mobile}
      aria-label="Featured mountain destinations"
      style={{ "--gallery-radius": `${HOME_GALLERY.radius.desktop}px`, "--gallery-perspective": `${HOME_GALLERY.perspective}px` } as CSSProperties}
    >
      <div className="home-gallery-ring" data-home-gallery-ring style={{ "--gallery-group-depth": `${sign * HOME_GALLERY.radius.desktop * 0.8}px` } as CSSProperties}>
        {slots.map((slot, index) => {
          // Repeat the same destination order around the full ring so its 360° loop joins cleanly.
          const placeIndex = ((slot % DESTINATIONS.length) + DESTINATIONS.length) % DESTINATIONS.length;
          const place = DESTINATIONS[placeIndex];
          const desktopAngle = slot * (360 / ringCounts.desktop) * sign;
          const tabletAngle = slot * (360 / ringCounts.tablet) * sign;
          const mobileAngle = slot * (360 / ringCounts.mobile) * sign;
          const isCenter = index === 0;
          return (
            <a
              className="home-gallery-card"
              data-home-gallery-card
              data-desktop-angle={desktopAngle}
              data-tablet-angle={tabletAngle}
              data-mobile-angle={mobileAngle}
              data-tablet-hidden={index >= ringCounts.tablet ? "true" : undefined}
              data-mobile-hidden={index >= ringCounts.mobile ? "true" : undefined}
              data-home-center={isCenter ? "true" : undefined}
              href={`/destinations/${place.slug}`}
              aria-label={`${place.name}: ${place.descriptor}`}
              aria-hidden={Math.abs(desktopAngle) > 88}
              tabIndex={Math.abs(desktopAngle) <= 88 ? 0 : -1}
              key={`${place.slug}-${index}`}
              style={{
                "--initial-angle": `${desktopAngle}deg`,
                "--initial-depth": `${-sign * HOME_GALLERY.radius.desktop}px`,
                "--card-scale": (1 - Math.min(Math.abs(desktopAngle) / 88, 1) * 0.2).toFixed(3),
                "--depth-shadow": `${(16 + Math.min(Math.abs(desktopAngle) / 88, 1) * 20).toFixed(1)}%`,
                "--card-blur": "0px",
              } as CSSProperties}
            >
              <span className="home-gallery-face" data-home-gallery-face>
                <Image src={place.image} alt="" fill sizes="(max-width: 680px) 34vw, (max-width: 1024px) 22vw, 16vw" quality={72} preload={isCenter} />
                <span className="home-gallery-index">{String(placeIndex + 1).padStart(2, "0")} / {String(DESTINATIONS.length).padStart(2, "0")}</span>
                <span className="home-gallery-caption">
                  <strong>{place.name}</strong>
                  <span>{place.descriptor}</span>
                  <span className="home-gallery-arrow" aria-hidden="true">↗</span>
                </span>
              </span>
            </a>
          );
        })}
      </div>
    </div>
  );
}
