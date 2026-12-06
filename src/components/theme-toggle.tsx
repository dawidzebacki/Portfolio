"use client";

import { useSyncExternalStore } from "react";

type Theme = "system" | "light" | "dark";

const order: Theme[] = ["system", "light", "dark"];

function subscribe(callback: () => void) {
  window.addEventListener("themechange", callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener("themechange", callback);
    window.removeEventListener("storage", callback);
  };
}

function getSnapshot(): Theme {
  try {
    const stored = localStorage.getItem("theme");
    return stored === "light" || stored === "dark" ? stored : "system";
  } catch {
    return "system";
  }
}

function getServerSnapshot(): Theme {
  return "system";
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const next = order[(order.indexOf(theme) + 1) % order.length];

  function cycle() {
    try {
      if (next === "system") localStorage.removeItem("theme");
      else localStorage.setItem("theme", next);
    } catch {}
    window.dispatchEvent(new Event("themechange"));
  }

  return (
    <button
      type="button"
      onClick={cycle}
      aria-label={`Theme: ${theme}. Switch to ${next}.`}
      className="border-border hover:bg-muted rounded-md border px-3 py-1.5 text-sm capitalize"
    >
      {theme}
    </button>
  );
}
