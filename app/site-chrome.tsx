"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createPortal } from "react-dom";

type SiteHeaderProps = {
  activePage: "home" | "explore" | "trips" | "contribute" | null;
};

export function SiteHeader({ activePage }: SiteHeaderProps) {
  const router = useRouter();
  const [isNavDocked, setIsNavDocked] = useState(false);
  const [isScrollSqueezed, setIsScrollSqueezed] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [portalReady, setPortalReady] = useState(false);
  const scrollFrame = useRef<number | null>(null);
  const scrollSettleTimer = useRef<number | null>(null);

  useEffect(() => {
    setPortalReady(true);
    router.prefetch("/");
    router.prefetch("/destinations");

    const updateDockedState = () => {
      const scrollY = window.scrollY;
      setIsNavDocked((current) => {
        const shouldDock = scrollY > (current ? 16 : 96);
        return current === shouldDock ? current : shouldDock;
      });
      setShowBackToTop((current) => current === (scrollY > 320) ? current : scrollY > 320);
    };
    const handleScroll = () => {
      if (scrollFrame.current !== null) return;
      scrollFrame.current = window.requestAnimationFrame(() => {
        scrollFrame.current = null;
        updateDockedState();
        if (window.scrollY <= 24) {
          if (scrollSettleTimer.current !== null) window.clearTimeout(scrollSettleTimer.current);
          scrollSettleTimer.current = null;
          setIsScrollSqueezed(false);
          return;
        }
        setIsScrollSqueezed(true);
        if (scrollSettleTimer.current !== null) window.clearTimeout(scrollSettleTimer.current);
        scrollSettleTimer.current = window.setTimeout(() => {
          setIsScrollSqueezed(false);
          scrollSettleTimer.current = null;
        }, 160);
      });
    };

    updateDockedState();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (scrollFrame.current !== null) window.cancelAnimationFrame(scrollFrame.current);
      if (scrollSettleTimer.current !== null) window.clearTimeout(scrollSettleTimer.current);
    };
  }, [router]);

  const header = (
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
        <nav className={`main-nav${isNavDocked ? " main-nav-stuck" : ""}${isScrollSqueezed ? " is-scroll-squeezed" : ""}`} aria-label="Main navigation">
          <Link href="/" aria-current={activePage === "home" ? "page" : undefined}>Home</Link>
          <Link href="/destinations" aria-current={activePage === "explore" ? "page" : undefined}>Explore</Link>
          <Link href="/trips" aria-current={activePage === "trips" ? "page" : undefined}>My Trips</Link>
          <Link href="/contribute" aria-current={activePage === "contribute" ? "page" : undefined}>Contribute</Link>
          <Link className="main-nav-account" href="/account" aria-label="Sign in" title="Sign in">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="12" cy="8" r="3.4" />
              <path d="M5.5 19c.7-3.1 3.1-4.8 6.5-4.8s5.8 1.7 6.5 4.8" />
            </svg>
          </Link>
        </nav>
      </div>
    </header>
  );

  return (
    <>
    <div className={`site-header-spacer${isNavDocked ? " site-header-spacer-active" : ""}`} aria-hidden="true" />
    {isNavDocked && portalReady ? createPortal(header, document.body) : header}
    <button
      className={`back-to-top${showBackToTop ? " back-to-top-visible" : ""}`}
      type="button"
      aria-label="Back to top"
      aria-hidden={!showBackToTop}
      tabIndex={showBackToTop ? 0 : -1}
      onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}
    >
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="m6 14 6-6 6 6M12 8v11" />
      </svg>
    </button>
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
