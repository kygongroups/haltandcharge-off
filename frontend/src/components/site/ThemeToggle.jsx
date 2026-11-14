import React from "react";
import { Moon, Sun } from "lucide-react";
import useTheme from "@/hooks/useTheme";
import { trackEvent } from "@/lib/analytics";

// Light / dark switch. Sits on the black navbar, so its own colours are the same in both themes.
export default function ThemeToggle({ className = "" }) {
  const { theme, toggleTheme } = useTheme();
  const next = theme === "dark" ? "light" : "dark";
  const Icon = theme === "dark" ? Sun : Moon;

  return (
    <button
      type="button"
      onClick={() => {
        toggleTheme();
        trackEvent("theme_toggle", { theme: next });
      }}
      className={`inline-flex items-center justify-center w-11 h-11 flex-shrink-0 rounded-lg border border-white/20 text-white/80 transition hover:text-white hover:border-white/35 hover:bg-white/10 ${className}`}
      aria-label={`Switch to ${next} mode`}
      title={`Switch to ${next} mode`}
      data-testid="theme-toggle"
    >
      <Icon className="w-5 h-5" />
    </button>
  );
}
