"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

type Theme = "light" | "dark";

function syncThemeColor(theme: Theme) {
  const color = theme === "dark" ? "#090a0c" : "#f3f5f0";
  document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((meta) => {
    meta.content = color;
  });
}

function isTheme(value: string | null): value is Theme {
  return value === "light" || value === "dark";
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("light");
  const [portalReady, setPortalReady] = useState(false);

  useEffect(() => {
    setPortalReady(true);
    const root = document.documentElement;
    const applyDefaultTheme = () => {
      let savedTheme: string | null = null;
      try {
        savedTheme = localStorage.getItem("tripviews-theme");
      } catch {
        // Dark remains the default when browser storage is blocked.
      }
      if (isTheme(savedTheme)) return;
      root.dataset.theme = "dark";
      root.dataset.themeSource = "default";
      syncThemeColor("dark");
      setTheme("dark");
    };
    const handleStorage = (event: StorageEvent) => {
      if (event.key !== "tripviews-theme") return;
      if (isTheme(event.newValue)) {
        root.dataset.theme = event.newValue;
        root.dataset.themeSource = "user";
        syncThemeColor(event.newValue);
        setTheme(event.newValue);
      } else {
        applyDefaultTheme();
      }
    };

    setTheme(root.dataset.theme === "dark" ? "dark" : "light");
    syncThemeColor(root.dataset.theme === "dark" ? "dark" : "light");
    window.addEventListener("storage", handleStorage);
    return () => {
      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  const toggleTheme = () => {
    const root = document.documentElement;
    const nextTheme: Theme = root.dataset.theme === "dark" ? "light" : "dark";
    const apply = () => {
      root.dataset.theme = nextTheme;
      root.dataset.themeSource = "user";
      syncThemeColor(nextTheme);
      try {
        localStorage.setItem("tripviews-theme", nextTheme);
      } catch {
        // The choice still applies for this visit if storage is unavailable.
      }
      setTheme(nextTheme);
    };

    const transitionDocument = document as Document & {
      startViewTransition?: (callback: () => void) => unknown;
    };
    if (transitionDocument.startViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      try {
        transitionDocument.startViewTransition(apply);
        return;
      } catch {
        // Apply immediately if a browser exposes but cannot start view transitions.
      }
    }
    apply();
  };

  const button = (
    <button
      className="theme-toggle"
      type="button"
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      aria-pressed={theme === "dark"}
      title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      onClick={toggleTheme}
    >
      <svg className="theme-toggle-icon theme-toggle-moon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M20.1 15.4A8.2 8.2 0 0 1 8.6 3.9 8.5 8.5 0 1 0 20.1 15.4Z" />
        <path d="M16.8 3.2v3.6M15 5h3.6" />
      </svg>
      <svg className="theme-toggle-icon theme-toggle-sun" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
      </svg>
      <span className="sr-only">Switch color theme</span>
    </button>
  );

  return portalReady ? createPortal(button, document.body) : null;
}
