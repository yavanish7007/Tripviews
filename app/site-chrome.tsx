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
  const [isTouchLayout, setIsTouchLayout] = useState(false);
  const [isScrollSqueezed, setIsScrollSqueezed] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [portalReady, setPortalReady] = useState(false);
  const scrollFrame = useRef<number | null>(null);
  const scrollSettleTimer = useRef<number | null>(null);

  useEffect(() => {
    setPortalReady(true);
    router.prefetch("/");
    router.prefetch("/destinations");
    if (activePage === "home") {
      setIsNavDocked(false);
      setIsScrollSqueezed(false);
      setShowBackToTop(false);
      return;
    }

    const touchLayoutQuery = window.matchMedia("(max-width: 1023px)");
    const updateTouchLayout = () => {
      setIsTouchLayout(touchLayoutQuery.matches || navigator.maxTouchPoints > 0);
    };
    updateTouchLayout();
    touchLayoutQuery.addEventListener("change", updateTouchLayout);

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
      touchLayoutQuery.removeEventListener("change", updateTouchLayout);
      window.removeEventListener("scroll", handleScroll);
      if (scrollFrame.current !== null) window.cancelAnimationFrame(scrollFrame.current);
      if (scrollSettleTimer.current !== null) window.clearTimeout(scrollSettleTimer.current);
    };
  }, [router, activePage]);

  const header = (
    <header className={`site-header${isNavDocked ? " site-header-nav-docked" : ""}${isNavDocked && isTouchLayout ? " site-header-touch-docked" : ""}`}>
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
          {activePage !== "home" && <Link className="main-nav-account" href="/account" aria-label="Sign in" title="Sign in">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="12" cy="8" r="3.4" />
              <path d="M5.5 19c.7-3.1 3.1-4.8 6.5-4.8s5.8 1.7 6.5 4.8" />
            </svg>
          </Link>}
        </nav>
      </div>
      {activePage === "home" && <div className="site-header-utils"><div id="home-theme-toggle-slot" /><Link className="home-sign-in" href="/account">Sign in</Link></div>}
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
