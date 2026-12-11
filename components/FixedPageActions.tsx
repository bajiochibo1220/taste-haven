"use client";

import { ArrowUp, Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

type Theme = "dark" | "light";

export default function FixedPageActions() {
  const [theme, setTheme] = useState<Theme>("dark");
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem("tastehaven-theme");
    const initial: Theme =
      saved === "light" || saved === "dark"
        ? saved
        : window.matchMedia("(prefers-color-scheme: light)").matches
          ? "light"
          : "dark";
    setTheme(initial);
    document.documentElement.dataset.theme = initial;

    const update = () => setShowBackToTop(window.scrollY > 320);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  function selectTheme(nextTheme: Theme) {
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem("tastehaven-theme", nextTheme);
  }

  return (
    <div className="fixed-page-actions" aria-label="Page display controls">
      <div className="theme-selector" role="group" aria-label="Theme">
        <button
          type="button"
          className={theme === "light" ? "active" : ""}
          onClick={() => selectTheme("light")}
          aria-label="Use light mode"
          aria-pressed={theme === "light"}
          title="Light mode"
        >
          <Sun size={16} />
        </button>
        <button
          type="button"
          className={theme === "dark" ? "active" : ""}
          onClick={() => selectTheme("dark")}
          aria-label="Use dark mode"
          aria-pressed={theme === "dark"}
          title="Dark mode"
        >
          <Moon size={16} />
        </button>
      </div>
      {showBackToTop && (
        <button
          type="button"
          className="back-to-top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          title="Back to top"
        >
          <ArrowUp size={18} />
        </button>
      )}
    </div>
  );
}
