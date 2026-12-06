"use client";

import { useSyncExternalStore } from "react";

type Theme = "system" | "light" | "dark";

const order: Theme[] = ["system", "light", "dark"];

type Labels = {
  label: string;
  switchTo: string;
} & Record<Theme, string>;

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

export function ThemeToggle({ labels }: { labels: Labels }) {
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
      aria-label={`${labels.label}: ${labels[theme]}. ${labels.switchTo} ${labels[next]}.`}
      className="border-control text-label hover:bg-muted rounded-sm border px-3 py-1.5 font-mono"
    >
      {labels[theme]}
    </button>
  );
}
