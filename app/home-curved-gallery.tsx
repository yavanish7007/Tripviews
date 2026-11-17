"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { DESTINATIONS } from "./destinations/destination-data";

// Keep the curve tunable in one place; the direction changes angle and depth together.
const HOME_GALLERY = {
  curveDirection: "inward" as "inward" | "outward",
  radius: { desktop: 1240, tablet: 650, mobile: 320 },
  perspective: 1400,
  minimumRingCount: { desktop: 16, tablet: 12, mobile: 8 },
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
      aria-hidden="true"
      style={{ "--gallery-drift-duration": `${HOME_GALLERY.driftSeconds}s` } as CSSProperties}
    >
      <div className="home-gallery-ring" data-home-gallery-ring>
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
              style={{
                "--initial-angle": `${desktopAngle}deg`,
                "--card-blur": "0px",
              } as CSSProperties}
            >
              <span className="home-gallery-face" data-home-gallery-face>
                <Image src={place.image} alt="" fill sizes="(max-width: 680px) 36vw, (max-width: 1024px) 22vw, 16vw" quality={72} preload={isCenter} loading={index < 12 ? "eager" : "lazy"} />
                <span className="home-gallery-index">{String(placeIndex + 1).padStart(2, "0")} / {String(DESTINATIONS.length).padStart(2, "0")}</span>
                <span className="home-gallery-caption">
                  <strong>{place.name}</strong>
                  <span>{place.descriptor}</span>
                  <span className="home-gallery-arrow" aria-hidden="true">↗</span>
                </span>
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
