import storeLinksJson from "../../public/config/store-links.json";

// The Puzzle Scroll. The browser demo reads the same JSON file.
export const STORE_LINKS = storeLinksJson as {
  googlePlay: string;
  appStore: string;
};
export const PUZZLE_SCROLL_PRIVACY = "/en-US/puzzle-scroll/privacy-policy/";

// Bomb Puzzle. "" shows "Coming soon to the App Store" instead of a button: the game's page there answers 404
// until Apple releases it. Then put "https://apps.apple.com/app/id6839747968" here (the Apple ID is the same as
// APP_STORE_ID in public/bp/index.html).
export const BOMB_PUZZLE_LINKS = {
  googlePlay: "https://play.google.com/store/apps/details?id=com.gusaklab.bombpuzzle",
  appStore: "",
  privacyPolicy: "/en-US/bomb-puzzle/privacy-policy/",
};

// RadarNebo. The privacy policy is the document that both stores link to.
export const RADARNEBO_LINKS = {
  googlePlay: "https://play.google.com/store/apps/details?id=com.gusak.lab.radarnebo.missioncontrol",
  appStore: "https://apps.apple.com/app/id6830287755",
  privacyPolicy:
    "https://docs.google.com/document/d/1S-4t0lohj6npOxOttlyyhss9AvBZOsHAUabfGgW5WKE/edit?usp=sharing",
};

// Everything the studio has published, on each store.
export const DEVELOPER_PAGES = {
  googlePlay: "https://play.google.com/store/apps/dev?id=8027044357784982180",
  appStore: "https://apps.apple.com/developer/id1883805813",
};
