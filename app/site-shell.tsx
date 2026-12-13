"use client";

import { usePathname } from "next/navigation";
import ScrollMotion from "./scroll-motion";
import { SiteFooter, SiteHeader } from "./site-chrome";
import ThemeToggle from "./theme-toggle";

export default function SiteShell({
  children,
  isAuthenticated = false,
}: {
  children: React.ReactNode;
  isAuthenticated?: boolean;
}) {
  const pathname = usePathname();
  const activePage =
    pathname === "/"
      ? "home"
      : pathname?.startsWith("/destinations") || pathname?.startsWith("/places")
        ? "explore"
        : pathname?.startsWith("/trips")
          ? "trips"
          : pathname?.startsWith("/contribute")
            ? "contribute"
            : pathname?.startsWith("/account") || pathname?.startsWith("/dashboard")
              ? "account"
            : null;

  return (
    <div className="site-frame">
      <ScrollMotion />
      <SiteHeader activePage={activePage} isAuthenticated={isAuthenticated} />
      <ThemeToggle />
      {children}
      {pathname === "/" ? null : <SiteFooter />}
    </div>
  );
}
