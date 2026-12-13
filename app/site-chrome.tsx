"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { createPortal } from "react-dom";

type SiteHeaderProps = {
  activePage: "home" | "explore" | "trips" | "contribute" | "account" | null;
  isAuthenticated?: boolean;
};

export function SiteHeader({ activePage, isAuthenticated = false }: SiteHeaderProps) {
  const [isNavDocked, setIsNavDocked] = useState(false);
  const [isTouchLayout, setIsTouchLayout] = useState(false);
  const [isScrollSqueezed, setIsScrollSqueezed] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [portalReady, setPortalReady] = useState(false);
  const scrollFrame = useRef<number | null>(null);
  const scrollSettleTimer = useRef<number | null>(null);

  useEffect(() => {
    setPortalReady(true);
    const touchLayoutQuery = window.matchMedia("(max-width: 1023px)");
    const updateTouchLayout = () => {
      setIsTouchLayout(touchLayoutQuery.matches || navigator.maxTouchPoints > 0);
    };
    updateTouchLayout();
    touchLayoutQuery.addEventListener("change", updateTouchLayout);
    let wasDocked = false;
    let wasSqueezed = false;
    let showedBackToTop = false;
    let isScrollActive = false;

    const updateDockedState = () => {
      const scrollY = window.scrollY;
      const shouldDock = scrollY > 96 && window.innerWidth > 680;
      const shouldSqueeze = isScrollActive && scrollY > 24;
      const shouldShowBackToTop = scrollY > 320;
      if (wasDocked !== shouldDock) { wasDocked = shouldDock; setIsNavDocked(shouldDock); }
      if (wasSqueezed !== shouldSqueeze) { wasSqueezed = shouldSqueeze; setIsScrollSqueezed(shouldSqueeze); }
      if (showedBackToTop !== shouldShowBackToTop) { showedBackToTop = shouldShowBackToTop; setShowBackToTop(shouldShowBackToTop); }
    };
    const handleScroll = () => {
      if (!isScrollActive) {
        isScrollActive = true;
        setIsScrollSqueezed(window.scrollY > 24);
      }
      if (scrollSettleTimer.current !== null) window.clearTimeout(scrollSettleTimer.current);
      scrollSettleTimer.current = window.setTimeout(() => {
        isScrollActive = false;
        scrollSettleTimer.current = null;
        wasSqueezed = false;
        setIsScrollSqueezed(false);
      }, 180);
      if (scrollFrame.current !== null) return;
      scrollFrame.current = window.requestAnimationFrame(() => {
        scrollFrame.current = null;
        updateDockedState();
      });
    };

    updateDockedState();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", updateDockedState, { passive: true });
    return () => {
      touchLayoutQuery.removeEventListener("change", updateTouchLayout);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", updateDockedState);
      if (scrollFrame.current !== null) window.cancelAnimationFrame(scrollFrame.current);
      if (scrollSettleTimer.current !== null) window.clearTimeout(scrollSettleTimer.current);
    };
  }, []);

  const header = (
    <header className={`site-header${activePage === "home" ? " site-header-home" : ""}${isNavDocked ? " site-header-nav-docked" : ""}${isNavDocked && isTouchLayout ? " site-header-touch-docked" : ""}`}>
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
          <Link
            className={`main-nav-account${isAuthenticated ? " main-nav-account-profile" : " main-nav-account-sign-in"}`}
            href={isAuthenticated ? "/dashboard" : "/account"}
            aria-label={isAuthenticated ? "My account" : "Sign in"}
            title={isAuthenticated ? "My account" : "Sign in"}
            aria-current={activePage === "account" ? "page" : undefined}
          >
            {isAuthenticated ? (
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="12" cy="8" r="3.4" />
                <path d="M5.5 19c.7-3.1 3.1-4.8 6.5-4.8s5.8 1.7 6.5 4.8" />
              </svg>
            ) : <span>Sign in</span>}
          </Link>
        </nav>
      </div>
    </header>
  );

  return (
    <>
    <div className={`site-header-spacer${isNavDocked ? " site-header-spacer-active" : ""}`} aria-hidden="true" />
    {isNavDocked && portalReady ? createPortal(header, document.body) : header}
    {portalReady && createPortal(
      <nav className={`mobile-bottom-nav${isScrollSqueezed ? " is-scroll-squeezed" : ""}`} aria-label="Mobile navigation">
        <Link href="/" aria-label="Home" aria-current={activePage === "home" ? "page" : undefined}>
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z" /></svg><span className="sr-only">Home</span>
        </Link>
        <Link href="/destinations" aria-label="Explore" aria-current={activePage === "explore" ? "page" : undefined}>
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.2 4.2"/></svg><span className="sr-only">Explore</span>
        </Link>
        <Link href="/trips" aria-label="My Trips" aria-current={activePage === "trips" ? "page" : undefined}>
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="4" y="5" width="16" height="15" rx="2"/><path d="M8 3v4m8-4v4M4 10h16m-9 4h5"/></svg><span className="sr-only">My Trips</span>
        </Link>
        <Link href="/contribute" aria-label="Contribute" aria-current={activePage === "contribute" ? "page" : undefined}>
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 20V4m-6 6 6-6 6 6"/><path d="M5 20h14"/></svg><span className="sr-only">Contribute</span>
        </Link>
        <Link href={isAuthenticated ? "/dashboard" : "/account"} aria-label={isAuthenticated ? "My account" : "Sign in"} aria-current={activePage === "account" ? "page" : undefined}>
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="8" r="3.4"/><path d="M5.5 19c.7-3.1 3.1-4.8 6.5-4.8s5.8 1.7 6.5 4.8"/></svg><span className="sr-only">{isAuthenticated ? "My account" : "Sign in"}</span>
        </Link>
      </nav>,
      document.body,
    )}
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
    <footer className="site-footer site-footer-studio" data-scroll-reveal="row">
      <div className="site-footer-main">
        <div className="site-footer-brand-block">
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
          <span className="footer-note">Made for the way there.</span>
        </div>
        <nav aria-label="Discover links">
          <h2>Discover</h2>
          <a href="/destinations">Explore places</a>
          <a href="/destinations/kasar">Kasar guide</a>
          <a href="/destinations/jibhi">Jibhi guide</a>
        </nav>
        <nav aria-label="Plan links">
          <h2>Plan</h2>
          <a href="/trips">My Trips</a>
          <a href="/trips/new">Create a trip</a>
          <a href="/contribute">Contribute a local tip</a>
        </nav>
        <div className="site-footer-socials" aria-label="TripViews social profiles">
          <h2>Find us elsewhere</h2>
          <p>Our social pages are coming soon.</p>
          <div className="site-footer-social-list">
            <span aria-label="Instagram profile coming soon"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.7" cy="6.5" r=".8"/></svg>Instagram</span>
            <span aria-label="Facebook profile coming soon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 21v-8h3l.5-3H14V8c0-.9.4-1.5 1.6-1.5H18V3.8c-.8-.1-1.7-.3-2.8-.3-2.9 0-4.8 1.7-4.8 4.9V10H7.5v3h2.9v8"/></svg>Facebook</span>
            <span aria-label="YouTube profile coming soon"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5.5" width="18" height="13" rx="4"/><path d="m10 9 5 3-5 3z"/></svg>YouTube</span>
          </div>
        </div>
        <nav aria-label="TripViews information">
          <h2>More</h2>
          <a href="/about">About</a>
          <a href="/contact">Contact</a>
          <a href="/privacy">Privacy</a>
          <a href="/terms">Terms</a>
        </nav>
      </div>
      <div className="site-footer-bottom">
        <small>© 2026 TripViews · Preview content is illustrative.</small>
        <small>Thoughtful guides for the way there.</small>
      </div>
    </footer>
  );
}
