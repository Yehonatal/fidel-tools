"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("fidel-theme");
    if (saved === "light" || saved === "dark") {
      setTheme(saved);
    } else {
      setTheme(document.documentElement.classList.contains("dark") ? "dark" : "light");
    }
    setMounted(true);
  }, []);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    localStorage.setItem("fidel-theme", next);

    const root = document.documentElement;
    root.classList.add("no-transitions");

    if (next === "dark") {
      root.classList.add("dark");
      root.style.backgroundColor = "#080809";
      root.style.color = "#f4f4f5";
    } else {
      root.classList.remove("dark");
      root.style.backgroundColor = "#fafaf9";
      root.style.color = "#111110";
    }

    window.requestAnimationFrame(() => {
      setTimeout(() => {
        root.classList.remove("no-transitions");
      }, 20);
    });
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={mounted && theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
      className="text-[var(--fg-secondary)] hover:text-[var(--fg)] transition-colors duration-200 cursor-pointer p-1 -mr-1"
    >
      {mounted && theme === "light" ? (
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
        </svg>
      ) : (
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2" />
          <path d="M12 20v2" />
          <path d="m4.93 4.93 1.41 1.41" />
          <path d="m17.66 17.66 1.41 1.41" />
          <path d="M2 12h2" />
          <path d="M20 12h2" />
          <path d="m6.34 17.66-1.41 1.41" />
          <path d="m19.07 4.93-1.41 1.41" />
        </svg>
      )}
    </button>
  );
}
