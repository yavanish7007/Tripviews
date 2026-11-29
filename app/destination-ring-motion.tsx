import type { ReactNode } from "react";

type DestinationRingMotionProps = {
  frameClassName: string;
  ringClassName: string;
  marker: "home" | "explore";
  children: ReactNode;
};

/** Shared fixed-position frame and centered rotating ring used by both hero galleries. */
export default function DestinationRingMotion({
  frameClassName,
  ringClassName,
  marker,
  children,
}: DestinationRingMotionProps) {
  return (
    <div className={`destination-ring-position ${frameClassName}`} data-destination-ring-position>
      <div
        className={`destination-ring-motion ${ringClassName}`}
        data-destination-ring-motion
        data-home-gallery-ring={marker === "home" ? "" : undefined}
        data-curved-ring={marker === "explore" ? "" : undefined}
      >
        {children}
      </div>
    </div>
  );
}
