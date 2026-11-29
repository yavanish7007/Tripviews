import Image from "next/image";
import type { CSSProperties } from "react";
import DestinationRingMotion from "../destination-ring-motion";

const desktopAngles = [0, -20, 20, -40, 40, -60, 60, -80, 80, 100, 120, 140, 160, 180, -160, -140, -120, -100];
const tabletAngles = [0, -25, 25, -50, 50, -75, 75, 105, 135, 165, -165, -135, -105];
const mobileAngles = [0, -36, 36, -72, 72, 108, 144, 180, -144, -108];

function depthAt(angle: number) {
  return Math.min(Math.abs(angle) / 80, 1);
}

function initialStyle(desktopAngle: number, tabletAngle: number, mobileAngle: number) {
  const desktopDepth = depthAt(desktopAngle);
  const tabletDepth = depthAt(tabletAngle);
  const mobileDepth = depthAt(mobileAngle);
  return {
    "--desktop-angle": `${desktopAngle}deg`,
    "--tablet-angle": `${tabletAngle}deg`,
    "--mobile-angle": `${mobileAngle}deg`,
    "--current-angle": `${desktopAngle}deg`,
    "--card-scale": (1 - desktopDepth * 0.22).toFixed(3),
    "--card-blur": `${(0.48 * desktopDepth).toFixed(2)}px`,
    "--shadow-strength": `${(42 - desktopDepth * 30).toFixed(1)}%`,
    "--tablet-scale": (1 - tabletDepth * 0.22).toFixed(3),
    "--tablet-blur": `${(0.36 * tabletDepth).toFixed(2)}px`,
    "--tablet-shadow": `${(42 - tabletDepth * 30).toFixed(1)}%`,
    "--mobile-scale": (1 - mobileDepth * 0.22).toFixed(3),
    "--mobile-blur": `${(0.24 * mobileDepth).toFixed(2)}px`,
    "--mobile-shadow": `${(42 - mobileDepth * 30).toFixed(1)}%`,
  } as CSSProperties;
}

export default function CurvedCardsBackground({ images }: { images: readonly string[] }) {
  if (!images.length) return null;

  return (
    <div className="curved-cards-background" data-curved-carousel aria-hidden="true">
      <DestinationRingMotion frameClassName="curved-cards-depth" ringClassName="curved-cards-ring" marker="explore">
        {desktopAngles.map((angle, index) => {
          const tabletAngle = tabletAngles[index % tabletAngles.length];
          const mobileAngle = mobileAngles[index % mobileAngles.length];
          const style = initialStyle(angle, tabletAngle, mobileAngle);
          const image = images[index % images.length];

          return (
            <div
              className="curved-card-position"
              data-curved-card
              data-desktop-angle={angle}
              data-tablet-angle={tabletAngle}
              data-mobile-angle={mobileAngle}
              key={`${image}-${index}`}
              style={style}
            >
              <div className="curved-card-face" data-curved-face>
                <Image src={image} alt="" fill sizes="(max-width: 680px) 36vw, (max-width: 980px) 23vw, 18vw" quality={68} />
              </div>
            </div>
          );
        })}
      </DestinationRingMotion>
    </div>
  );
}
