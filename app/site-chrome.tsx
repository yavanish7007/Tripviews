"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

type SiteHeaderProps = {
  activePage: "home" | "explore" | "trips" | "contribute" | null;
};

export function SiteHeader({ activePage }: SiteHeaderProps) {
  const router = useRouter();
  const [isNavDocked, setIsNavDocked] = useState(false);

  useEffect(() => {
    router.prefetch("/");
    router.prefetch("/destinations");

    const updateDockedState = () => {
      const shouldDock = window.scrollY > 96;
      setIsNavDocked((current) => current === shouldDock ? current : shouldDock);
    };

    updateDockedState();
    window.addEventListener("scroll", updateDockedState, { passive: true });
    return () => window.removeEventListener("scroll", updateDockedState);
  }, [router]);

  return (
    <>
    <div className={`site-header-spacer${isNavDocked ? " site-header-spacer-active" : ""}`} aria-hidden="true" />
    <header className={`site-header${isNavDocked ? " site-header-nav-docked" : ""}`}>
      <a className="brand" href="/" aria-label="TripViews home">
        <span className="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 36 36" fill="none">
            <path d="M5 26.5 14.1 12l5.1 7.1 3.5-4.7L31 26.5H5Z" />
            <path d="m11.1 26.5 6.6-10.1 6.9 10.1" />
            <circle cx="26.8" cy="9.2" r="2.2" />
          </svg>
        </span>
        <span className="brand-word">trip<span>views</span></span>
      </a>

      <div className="main-nav-slot">
        <nav className={`main-nav${isNavDocked ? " main-nav-stuck" : ""}`} aria-label="Main navigation">
          <Link href="/" aria-current={activePage === "home" ? "page" : undefined}>Home</Link>
          <Link href="/destinations" aria-current={activePage === "explore" ? "page" : undefined}>Explore</Link>
          <Link href="/trips" aria-current={activePage === "trips" ? "page" : undefined}>My Trips</Link>
          <Link href="/contribute" aria-current={activePage === "contribute" ? "page" : undefined}>Contribute</Link>
        </nav>
      </div>

      <a className="account-link" href="/account">
        <span>Sign in</span>
        <span className="account-arrow" aria-hidden="true">↗</span>
      </a>
    </header>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer" data-scroll-reveal="row">
      <a className="brand footer-brand" href="/" aria-label="TripViews home">
        <span className="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 36 36" fill="none">
            <path d="M5 26.5 14.1 12l5.1 7.1 3.5-4.7L31 26.5H5Z" />
            <path d="m11.1 26.5 6.6-10.1 6.9 10.1" />
            <circle cx="26.8" cy="9.2" r="2.2" />
          </svg>
        </span>
        <span className="brand-word">trip<span>views</span></span>
      </a>
      <p>Find your next view from here.</p>
      <nav aria-label="Footer navigation">
        <a href="/about">About</a><a href="/contact">Contact</a><a href="/privacy">Privacy</a><a href="/terms">Terms</a>
      </nav>
      <span className="footer-note">Made for the way there.</span>
    </footer>
  );
}
