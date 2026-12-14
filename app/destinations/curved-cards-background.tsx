import Image from "next/image";
import type { CSSProperties } from "react";
import DestinationRingMotion from "../destination-ring-motion";

// Same ring layout as the Home hero: evenly spaced cards (fewer on phones), repeating
// the destination order around the full circle so the 360° loop joins cleanly.
const RING_COUNT = { desktop: 16, tablet: 16, mobile: 12 };

function angleSlots(count: number) {
  const slots = [0];
  for (let n = 1; slots.length < count; n += 1) slots.push(n, -n);
  return slots;
}

const slots = angleSlots(RING_COUNT.desktop).slice(0, RING_COUNT.desktop);

function initialStyle(desktopAngle: number, tabletAngle: number, mobileAngle: number) {
  return {
    "--desktop-angle": `${desktopAngle}deg`,
    "--tablet-angle": `${tabletAngle}deg`,
    "--mobile-angle": `${mobileAngle}deg`,
    "--current-angle": `${desktopAngle}deg`,
    "--card-scale": 1,
    "--card-blur": "0px",
    "--shadow-strength": "24%",
    "--tablet-scale": 1,
    "--tablet-blur": "0px",
    "--tablet-shadow": "24%",
    "--mobile-scale": 1,
    "--mobile-blur": "0px",
    "--mobile-shadow": "24%",
  } as CSSProperties;
}

export default function CurvedCardsBackground({ images }: { images: readonly string[] }) {
  if (!images.length) return null;

  return (
    <div className="curved-cards-background" data-curved-carousel aria-hidden="true">
      <DestinationRingMotion frameClassName="curved-cards-depth" ringClassName="curved-cards-ring" marker="explore">
        {slots.map((slot, index) => {
          const desktopAngle = slot * (360 / RING_COUNT.desktop);
          const tabletAngle = slot * (360 / RING_COUNT.tablet);
          const mobileAngle = slot * (360 / RING_COUNT.mobile);
          const style = initialStyle(desktopAngle, tabletAngle, mobileAngle);
          const image = images[((slot % images.length) + images.length) % images.length];

          return (
            <div
              className="curved-card-position"
              data-curved-card
              data-desktop-angle={desktopAngle}
              data-tablet-angle={tabletAngle}
              data-mobile-angle={mobileAngle}
              data-mobile-hidden={index >= RING_COUNT.mobile ? "true" : undefined}
              key={`${image}-${index}`}
              style={style}
            >
              <div className="curved-card-face" data-curved-face>
                <Image src={image} alt="" fill sizes="(max-width: 680px) 41vw, (max-width: 1024px) 18vw, 11vw" quality={68} />
              </div>
            </div>
          );
        })}
      </DestinationRingMotion>
    </div>
  );
}
