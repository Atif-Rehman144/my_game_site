import { useCallback, useEffect, useState } from "react";
import { loadText, saveText } from "../lib/storage";
import { STORAGE_KEYS } from "../lib/storageKeys";

type Theme = "light" | "dark";

/**
 * Follows the phone's light/dark setting until the player uses the toggle;
 * after that their choice is remembered. (index.html applies it before the
 * first paint so there's no flash.)
 */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.classList.contains("dark") ? "dark" : "light",
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      if (!loadText(STORAGE_KEYS.theme)) setTheme(mq.matches ? "dark" : "light");
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const toggle = useCallback(() => {
    setTheme((t) => {
      const next = t === "dark" ? "light" : "dark";
      saveText(STORAGE_KEYS.theme, next);
      return next;
    });
  }, []);

  return { theme, toggle };
}
