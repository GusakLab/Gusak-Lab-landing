import storeLinksJson from "../../public/config/store-links.json";

export const STORE_LINKS = storeLinksJson as {
  googlePlay: string;
  appStore: string;
};

// Bomb Puzzle. appStore stays "" until the game is in the App Store (then: https://apps.apple.com/app/id<Apple ID>,
// and the same ID in public/bp/index.html).
export const BOMB_PUZZLE_LINKS = {
  googlePlay: "https://play.google.com/store/apps/details?id=com.gusaklab.bombpuzzle",
  appStore: "",
  privacyPolicy: "/en-US/bomb-puzzle/privacy-policy/",
};
