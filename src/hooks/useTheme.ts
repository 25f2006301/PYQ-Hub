import { useEffect, useRef, useState, type MouseEvent } from "react";
import { flushSync } from "react-dom";

export type ThemeMode = "light" | "dark";

const STORAGE_KEY = "pyq-hub-theme";

type DocumentWithViewTransition = Document & {
  startViewTransition?: (updateCallback: () => void) => {
    ready: Promise<void>;
    finished: Promise<void>;
  };
};

function getInitialTheme(): ThemeMode {
  if (typeof window === "undefined") return "light";
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "light" || stored === "dark") {
      return stored;
    }
  } catch {
    // Ignore storage access errors in restricted iframes
  }
  return "light";
}

function applyThemeClass(nextTheme: ThemeMode) {
  const root = document.documentElement;
  if (nextTheme === "dark") {
    root.classList.add("dark");
  } else {
    root.classList.remove("dark");
  }
}

export function useTheme() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const isTransitioningRef = useRef(false);

  useEffect(() => {
    applyThemeClass(theme);
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Ignore storage write errors
    }
  }, [theme]);

  const toggleTheme = (event?: MouseEvent<HTMLElement>) => {
    if (isTransitioningRef.current) return;

    const nextTheme: ThemeMode = theme === "light" ? "dark" : "light";
    const doc = document as DocumentWithViewTransition;
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (!doc.startViewTransition || prefersReducedMotion) {
      const root = document.documentElement;
      root.classList.add("theme-transitioning");
      setTheme(nextTheme);
      window.setTimeout(() => {
        root.classList.remove("theme-transitioning");
      }, 520);
      return;
    }

    // Opposite-corner origins:
    // Light -> Dark starts from top-right (the theme button)
    // Dark -> Light starts from the opposite bottom-left corner
    const rect = event?.currentTarget?.getBoundingClientRect();
    const x =
      nextTheme === "dark"
        ? rect
          ? rect.left + rect.width / 2
          : window.innerWidth - 36
        : 0;
    const y =
      nextTheme === "dark"
        ? rect
          ? rect.top + rect.height / 2
          : 32
        : window.innerHeight;

    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const root = document.documentElement;
    isTransitioningRef.current = true;
    // Pause per-element CSS transitions so the new snapshot captures cleanly with zero GPU contention
    root.classList.add("vt-active");

    const transition = doc.startViewTransition(() => {
      flushSync(() => {
        setTheme(nextTheme);
      });
      applyThemeClass(nextTheme);
    });

    transition.ready
      .then(() => {
        root.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 780,
            easing: "cubic-bezier(0.65, 0, 0.35, 1)",
            pseudoElement: "::view-transition-new(root)",
          }
        );
      })
      .catch(() => {
        // Ignore interrupted transitions
      });

    transition.finished.finally(() => {
      root.classList.remove("vt-active");
      isTransitioningRef.current = false;
    });
  };

  return { theme, setTheme, toggleTheme };
}
