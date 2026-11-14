"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Lets global DOM-driven motion wait until React has hydrated the active page. */
export default function MotionHydrationSignal() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname) return;
    const hydratedPath = window.location.pathname;
    document.documentElement.dataset.motionHydratedPath = hydratedPath;
    document.dispatchEvent(new CustomEvent("tripviews:page-hydrated", { detail: { pathname: hydratedPath } }));
  }, [pathname]);

  return null;
}
