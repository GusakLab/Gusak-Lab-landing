import type { Config } from "tailwindcss";

// The colors that differ between the light and the dark theme have their values in app/globals.css.
const themed = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  darkMode: ["selector", '[data-theme="dark"]'],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // The same in both themes, taken from the goose: the background of its picture, its feathers and its beak.
        navy: "#26466E",
        feather: "#C8D5E6", // secondary text on navy
        beak: "#FFAA29",
        // Different in each theme.
        top: themed("top"),
        page: themed("page"),
        card: themed("card"),
        footer: themed("footer"),
        ink: { DEFAULT: themed("ink"), soft: themed("ink-soft") }, // text on page and on cards
        button: { DEFAULT: themed("button"), hover: themed("button-hover") },
      },
      fontFamily: {
        sans: ["var(--font-text)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
