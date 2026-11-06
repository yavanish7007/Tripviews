"use client";

import { useEffect, useState } from "react";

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

  useEffect(() => {
    const root = document.documentElement;
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const applySystemTheme = () => {
      let savedTheme: string | null = null;
      try {
        savedTheme = localStorage.getItem("tripviews-theme");
      } catch {
        // System preference remains available when browser storage is blocked.
      }
      if (isTheme(savedTheme)) return;
      const systemTheme = media.matches ? "dark" : "light";
      root.dataset.theme = systemTheme;
      root.dataset.themeSource = "system";
      syncThemeColor(systemTheme);
      setTheme(systemTheme);
    };
    const handleStorage = (event: StorageEvent) => {
      if (event.key !== "tripviews-theme") return;
      if (isTheme(event.newValue)) {
        root.dataset.theme = event.newValue;
        root.dataset.themeSource = "user";
        syncThemeColor(event.newValue);
        setTheme(event.newValue);
      } else {
        applySystemTheme();
      }
    };

    setTheme(root.dataset.theme === "dark" ? "dark" : "light");
    syncThemeColor(root.dataset.theme === "dark" ? "dark" : "light");
    media.addEventListener("change", applySystemTheme);
    window.addEventListener("storage", handleStorage);
    return () => {
      media.removeEventListener("change", applySystemTheme);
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
    if (
      transitionDocument.startViewTransition &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      transitionDocument.startViewTransition(apply);
    } else {
      apply();
    }
  };

  return (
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
}
