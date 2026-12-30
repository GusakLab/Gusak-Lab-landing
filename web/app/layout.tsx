import type { Metadata, Viewport } from "next";
import { Manrope, Poppins } from "next/font/google";
import "./globals.css";
import GoogleAnalytics from "./components/GoogleAnalytics";

// Poppins is the lettering of the studio's name on Google Play. It has no Cyrillic: use it for Latin headings only.
const display = Poppins({ subsets: ["latin"], weight: ["700", "800"], variable: "--font-display" });
const text = Manrope({ subsets: ["latin", "cyrillic"], variable: "--font-text" });

const TITLE = "Gusak Lab - Apps, Games and Watch Faces";
const DESCRIPTION =
  "An independent studio making apps, games and watch faces: RadarNebo, The Puzzle Scroll and Bomb Puzzle, with LightKeeper, Muur, Patience and Amstelveen-mall in progress.";

export const metadata: Metadata = {
  metadataBase: new URL("https://gusaklab.com"),
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["apps", "games", "mobile games", "watch faces", "iOS", "Android", "Wear OS", "Gusak Lab"],
  authors: [{ name: "Gusak Lab" }],
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image" },
};

// The bar of a phone's browser continues the sky.
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#132A4D" },
    { media: "(prefers-color-scheme: dark)", color: "#050A14" },
  ],
};

// Sets the theme before the page is drawn, so that it never flashes in the other one: the visitor's choice, kept by
// ThemeToggle, or else the device's setting. Runs again when either changes, also in another tab, and when the
// browser brings the page back from its memory ("pageshow").
const THEME_SCRIPT = `(function () {
  var device = matchMedia("(prefers-color-scheme: dark)");
  function apply() {
    var theme;
    try { theme = localStorage.getItem("theme"); } catch (e) {}
    if (theme !== "light" && theme !== "dark") theme = device.matches ? "dark" : "light";
    document.documentElement.dataset.theme = theme;
  }
  apply();
  addEventListener("storage", apply);
  addEventListener("pageshow", apply);
  device.addEventListener("change", apply);
})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <GoogleAnalytics />
        {children}
      </body>
    </html>
  );
}
