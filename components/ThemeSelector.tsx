"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

type Theme = "dark" | "light";

export default function ThemeSelector() {
  const [theme, setTheme] = useState<Theme>("dark");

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
  }, []);

  function selectTheme(nextTheme: Theme) {
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem("tastehaven-theme", nextTheme);
  }

  return (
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
  );
}
