"use client";

// The button at the top right that switches between the light and the dark theme. The theme is the data-theme
// attribute of <html>, set by THEME_SCRIPT in app/layout.tsx; the colors are in app/globals.css.
// The server does not know the visitor's theme, so both icons are in the page and CSS shows one of them.

function switchTheme() {
  const root = document.documentElement;
  const theme = root.dataset.theme === "dark" ? "light" : "dark";
  const apply = () => {
    root.dataset.theme = theme;
  };

  try {
    localStorage.setItem("theme", theme);
  } catch {
    // The browser blocks storage: the choice lasts until the page is closed.
  }

  // Fade from one theme to the other where the browser can.
  if (document.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.startViewTransition(apply);
  } else {
    apply();
  }
}

const ICON = {
  viewBox: "0 0 24 24",
  fill: "currentColor",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  className: "h-5 w-5",
} as const;

export default function ThemeToggle({ className = "" }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={switchTheme}
      className={`theme-toggle grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 ${className}`}
    >
      <span className="dark:hidden">
        <svg {...ICON}>
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
        </svg>
        <span className="sr-only">Switch to the dark theme</span>
      </span>
      <span className="hidden dark:block">
        <svg {...ICON}>
          <circle cx="12" cy="12" r="4.5" />
          <path d="M12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4" />
        </svg>
        <span className="sr-only">Switch to the light theme</span>
      </span>
    </button>
  );
}
