import { useSyncExternalStore } from "react";

// Light is the default (the client's brief). Dark applies only once a visitor picks it, and the choice is remembered.
// The same key and class are used by the inline script in public/index.html, which applies the theme before first paint.
export const THEME_KEY = "hc-theme";

const listeners = new Set();
const root = () => document.documentElement;

const getTheme = () => (root().classList.contains("dark") ? "dark" : "light");

export function setTheme(theme) {
  root().classList.toggle("dark", theme === "dark");
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Storage can be blocked (private mode): the theme still applies for this visit.
  }
  listeners.forEach((fn) => fn());
}

function subscribe(fn) {
  listeners.add(fn);
  // Keep other open tabs in step.
  const onStorage = (e) => {
    if (e.key !== THEME_KEY) return;
    root().classList.toggle("dark", e.newValue === "dark");
    fn();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(fn);
    window.removeEventListener("storage", onStorage);
  };
}

export default function useTheme() {
  const theme = useSyncExternalStore(subscribe, getTheme, () => "light");
  return { theme, setTheme, toggleTheme: () => setTheme(theme === "dark" ? "light" : "dark") };
}
