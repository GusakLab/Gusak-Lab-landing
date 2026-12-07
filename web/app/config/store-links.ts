import storeLinksJson from "../../public/config/store-links.json";

export const STORE_LINKS = storeLinksJson as {
  googlePlay: string;
  appStore: string;
};

// Bomb Puzzle. Apple ID 6839747968, the same as APP_STORE_ID in public/bp/index.html; "" hides the App Store button.
export const BOMB_PUZZLE_LINKS = {
  googlePlay: "https://play.google.com/store/apps/details?id=com.gusaklab.bombpuzzle",
  appStore: "https://apps.apple.com/app/id6839747968",
  privacyPolicy: "/en-US/bomb-puzzle/privacy-policy/",
};
