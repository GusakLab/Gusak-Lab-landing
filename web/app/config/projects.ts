import { BOMB_PUZZLE_LINKS, PUZZLE_SCROLL_PRIVACY, RADARNEBO_LINKS, STORE_LINKS } from "./store-links";

// Every project of the studio, in the order it is shown. The home page lists them all, and each one has its own page
// at /projects/<slug>/. To add a project, add an entry here and its pictures in public/images/projects/<slug>/:
//   icon.webp                 256 x 256; round with see-through corners for a watch face
//   share.jpg                 1200 x 630, the preview when somebody shares the link
//   <file>.webp               every screenshot: phone 720 x 1560, wide 1600 x 900, dial 480 x 480
//   <file>-s.webp             the same screenshot at half the size; not needed for a dial

export type Screenshot = {
  file: string;
  caption: string;
  alt: string;
};

export type Project = {
  slug: string; // lower case: Netlify sends /Projects/... to /projects/...
  name: string;
  kind: "App" | "Game" | "Watch face";
  released: boolean;
  tagline: string;
  description: string; // on the home page
  about: string[]; // on the project's own page, one string for each paragraph
  features: Array<{ title: string; text: string }>;
  facts: Array<{ label: string; value: string }>;
  notice?: string; // something the visitor must not miss
  shape: "phone" | "wide" | "dial"; // of the screenshots
  screenshots: Screenshot[]; // the first one or two are also on the home page
  glow: string; // red, green and blue: the light that follows the mouse
  sky: [string, string]; // the gradient at the top of the project's page
  googlePlay?: string;
  appStore?: string;
  soon?: string; // shown in place of a store button that is still missing
  demo?: string;
  privacyPolicy?: string;
  analyticsName?: string; // item_name in Google Analytics
};

export const PROJECTS: Project[] = [
  {
    slug: "radarnebo",
    name: "RadarNebo",
    kind: "App",
    released: true,
    tagline: "A live map of aerial threats over Ukraine",
    description:
      "A live map of aerial threats over Ukraine: drones and missiles with their tracks and forecasts, and the alert level of every oblast. No account, no ads. It is not an official warning system, so always follow official alerts.",
    about: [
      "RadarNebo shows air raid alerts and tracked aerial threats over Ukraine on one map, so you can see at a glance what is happening and how close it is to the places you care about.",
      "It brings several public sources together. Positions and forecasts are estimates: they can be late, incomplete or wrong.",
    ],
    features: [
      {
        title: "Every threat on the map",
        text: "Drones, cruise missiles and ballistic missiles each have their own icon, with the track behind them and a forecast ahead.",
      },
      { title: "Alerts by oblast", text: "Every oblast takes the color of its alert level." },
      {
        title: "Places you care about",
        text: "Save your home, family or work, choose a radius, and see when a threat comes inside it.",
      },
      { title: "Cinematic mode", text: "A clean, full-screen view of the map." },
      { title: "Filters", text: "Show only the kinds of threat and the period you need." },
      {
        title: "Your kind of map",
        text: "Streets, satellite or a plain background, light or dark, in eight color schemes.",
      },
    ],
    facts: [
      { label: "Runs on", value: "Android, iPhone and iPad (iOS 18.2 or later)" },
      { label: "Price", value: "Free, without ads" },
      { label: "Account", value: "Not needed" },
      { label: "Your location", value: "Never asked for" },
    ],
    notice:
      "RadarNebo is an independent app, not an official warning system, and is not connected to any government. It sends no push notifications. Always follow official air raid alerts and the instructions of the authorities.",
    shape: "phone",
    screenshots: [
      {
        file: "map",
        caption: "The whole country on one map",
        alt: "A dark map of Ukraine, every oblast colored by its alert level",
      },
      {
        file: "light",
        caption: "The same map in the light theme",
        alt: "The map of Ukraine in light colors",
      },
      {
        file: "places",
        caption: "Favorite places",
        alt: "The list of favorite places: Kyiv is saved and marked as clear",
      },
      {
        file: "cinematic",
        caption: "Cinematic mode",
        alt: "The map fills the whole screen, with a short status in the corner",
      },
      {
        file: "settings",
        caption: "Themes, color schemes and map backgrounds",
        alt: "The settings: light or dark theme, eight color schemes and three map backgrounds",
      },
    ],
    glow: "120 196 84",
    sky: ["#0C1B12", "#2C5E2A"],
    ...RADARNEBO_LINKS,
    analyticsName: "RadarNebo",
  },
  {
    slug: "puzzle-scroll",
    name: "The Puzzle Scroll",
    kind: "Game",
    released: true,
    tagline: "Block puzzles, played two ways",
    description:
      "Block puzzles, played two ways. Clear lines on a 9×9 grid and chase a high score, or fill more than 80 shaped boards across five themed worlds.",
    about: [
      "Drag blocks onto a 9×9 grid, clear rows, columns and squares, and see how long you last. Or follow the story and fill boards shaped like forks, flowers and question marks, until not a single cell is empty.",
      "Easy to learn, and kind to you when you are stuck: power cards can turn, flip or split a piece.",
    ],
    features: [
      {
        title: "Infinite mode",
        text: "Rows, columns and 3×3 squares disappear when they are full. The best scores meet on a global leaderboard.",
      },
      {
        title: "Story mode",
        text: "More than 80 boards in five worlds: Geometry, Botanical Garden, Deep Sea, Celestial and Ancient Ruins.",
      },
      { title: "Power cards", text: "Rotate, mirror, split, delete or shuffle the pieces when nothing fits." },
      { title: "Daily rewards", text: "Spin the wheel every day for free cards and XP boosts." },
      { title: "Share your wins", text: "Send a solved puzzle to a friend as a video, a picture or text." },
      { title: "Plays offline", text: "No internet needed." },
    ],
    facts: [
      { label: "Runs on", value: "Android, iPhone and iPad (iOS 17.6 or later)" },
      { label: "Price", value: "Free, with ads and optional purchases" },
      { label: "Try it first", value: "There is a demo for the browser" },
    ],
    shape: "phone",
    screenshots: [
      {
        file: "story-blue",
        caption: "Story mode: fill the whole shape",
        alt: "A board shaped like a fork, more than half of it filled with pale blocks",
      },
      {
        file: "infinite",
        caption: "Infinite mode on a 9×9 grid",
        alt: "A grid of nine by nine cells, the score is 179 and three pieces wait below",
      },
      {
        file: "story-green",
        caption: "Power cards wait above the board",
        alt: "A green board shaped like a question mark, with a row of power cards above it",
      },
      {
        file: "stages",
        caption: "Twenty boards in the Botanical Garden",
        alt: "The stages of the story: eight of the twenty boards in the Botanical Garden are solved",
      },
      {
        file: "complete",
        caption: "A finished board, ready to share",
        alt: "Puzzle complete: the fork is finished and earns 136 XP",
      },
      {
        file: "leaderboard",
        caption: "The global leaderboard",
        alt: "Places 13 to 20 of the leaderboard, with the player in place 14",
      },
    ],
    glow: "92 140 255",
    sky: ["#14122A", "#35338A"],
    ...STORE_LINKS,
    demo: "/playable/",
    privacyPolicy: PUZZLE_SCROLL_PRIVACY,
    analyticsName: "Elder Puzzle Scroll", // the game's first name, kept so that its statistics stay in one line
  },
  {
    slug: "bomb-puzzle",
    name: "Bomb Puzzle: Ashlands",
    kind: "Game",
    released: true,
    tagline: "Bombs, timing and careful steps",
    description:
      "A turn-based puzzle about bombs, timing and careful steps. Plan each blast, get out of the fire and earn three stars in 50 levels. Nothing moves until you do.",
    about: [
      "Swipe to take a step, tap to place a bomb, hold to wait. The number on a bomb is how many steps you have before it blows, and nothing moves until you do. So there is always time to think, and nobody else to blame.",
      "Five lands, ten levels in each, and every land brings a new trick. A solver has checked every level, so there is always a way through.",
    ],
    features: [
      {
        title: "Fire in a cross",
        text: "A blast runs in four directions and stops at walls. A crate in the right place can save you.",
      },
      { title: "Three stars", text: "Finish within the step limit and take all of them." },
      { title: "Undo without limits", text: "Take back as many steps as you like." },
      { title: "Hints and skips", text: "A hint shows the next right step. A skip opens the next level." },
      { title: "One hand, no internet", text: "Made for a phone held upright, and it plays offline." },
      { title: "Winter outfit", text: "From December 1 to January 14: snowmen, presents and a fir tree." },
    ],
    facts: [
      { label: "Runs on", value: "Android. iPhone comes next" },
      { label: "Price", value: "Free. You see an ad only when you choose to watch one" },
      { label: "Languages", value: "English and Ukrainian" },
    ],
    shape: "phone",
    screenshots: [
      {
        file: "plan",
        caption: "See the fire before it comes",
        alt: "A bomb with one step left. A red cross shows where its fire will go",
      },
      {
        file: "winter",
        caption: "The winter outfit",
        alt: "The game in winter: snow on the walls, presents in place of bricks, a snowman and a fir tree",
      },
      {
        file: "keys",
        caption: "Break the bricks, find the key",
        alt: "Bricks burn in a row beside the hero. A key and a closed gate wait on the right",
      },
      {
        file: "hint",
        caption: "A hint shows the next right step",
        alt: "An arrow tells the hero to step up",
      },
      {
        file: "map",
        caption: "50 levels in five lands",
        alt: "The journey map: levels in rows of five, with the stars earned in each",
      },
      {
        file: "intro",
        caption: "Every land opens with a small lesson",
        alt: "The first land, Ashlands: place a bomb, step out of its cross of fire and defeat every monster",
      },
    ],
    glow: "255 122 48",
    sky: ["#1D0E08", "#9A3E14"],
    ...BOMB_PUZZLE_LINKS,
    soon: BOMB_PUZZLE_LINKS.appStore ? undefined : "Coming soon to the App Store",
    analyticsName: "Bomb Puzzle",
  },
  {
    slug: "lightkeeper",
    name: "LightKeeper",
    kind: "Game",
    released: false,
    tagline: "Twenty nights, one light",
    description:
      "Twenty nights, one light. A co-op survival game in pixel art for one to four keepers, on computers and Android phones. Build, trade and explore by day, then hold the lighthouse when the dark comes for it.",
    about: [
      "A lighthouse stands alone in the dark, and one to four keepers look after it. By day you build, trade and explore. By night the creatures come, and you hold the light until morning.",
      "They are fast in the dark and weak near a flame, so a lamp in the right place is worth as much as a sword.",
    ],
    features: [
      {
        title: "Twenty nights",
        text: "About forty minutes in all, with a boss every fifth night. After the last one, the sun stays.",
      },
      {
        title: "One screen that splits",
        text: "Stay together and share the view. Walk apart, and every group gets its own part of the screen.",
      },
      {
        title: "Together, near or far",
        text: "On one screen, over the same Wi-Fi, or online with a short code. Bots take the empty places.",
      },
      { title: "Build your yard", text: "15 constructions, from a wooden fence to the bell tower." },
      { title: "Find your way to fight", text: "12 weapons with five levels each, and 16 skills." },
      {
        title: "A chart of 49 islands",
        text: "Light them between battles to open weapons, armor, constructions and skills. A lost battle counts, too.",
      },
    ],
    facts: [
      { label: "Status", value: "In development" },
      { label: "Will run on", value: "Computers, and phones and tablets with Android 10 or later" },
      { label: "Players", value: "One to four" },
      { label: "Controls", value: "Keyboard and mouse, gamepads or touch" },
      { label: "Difficulty", value: "Story, Keeper, Darkness and Nightmare" },
    ],
    shape: "wide",
    screenshots: [
      {
        file: "cover",
        caption: "Four keepers and the light they guard",
        alt: "Four keepers in front of a lighthouse at night, its beam cutting through the dark",
      },
      {
        file: "night",
        caption: "The dark comes from every side",
        alt: "A crowd of creatures attacks the yard, and four keepers fight in the light of the beam",
      },
      {
        file: "build",
        caption: "By day you build",
        alt: "The yard by day: a stone wall with a gate is finished, a bell tower is being placed",
      },
      {
        file: "boss",
        caption: "The Warlord, one of four bosses",
        alt: "The keepers surround a huge horned warrior under the beam of the lighthouse",
      },
      {
        file: "split",
        caption: "Walk apart, and the screen splits",
        alt: "Four keepers in four different places, each in a quarter of the screen",
      },
      {
        file: "campfire",
        caption: "Choosing weapons and armor at the fire",
        alt: "Four keepers around a campfire, each with a name, a cloak, a weapon and a piece of armor",
      },
      {
        file: "lighthouse",
        caption: "The chart of islands to open",
        alt: "A sea chart with rows of islands: weapons, armor, lighthouse, constructions and skills",
      },
      {
        file: "phone",
        caption: "The same game with touch controls",
        alt: "The game on a phone, with round touch controls at the edges of the screen",
      },
    ],
    glow: "255 190 84",
    sky: ["#120D1C", "#6A3A16"],
    privacyPolicy: "/lightkeeper-privacy.html",
  },
  {
    slug: "muur",
    name: "Muur",
    kind: "Game",
    released: false,
    tagline: "You are the god this valley forgot",
    description:
      "The stones are waking, and you are the god this valley forgot. Help its people until they believe in you again, build up their village, and hold the wall when the giants come down from the hills at night.",
    about: [
      "Muur is Dutch for wall. The people of a deep forest valley need one, because the stones have begun to wake, and at night the giants walk.",
      "You are the god this valley forgot. You can only see and act through people who believe in you. So help them, one trouble at a time, and your powers will grow back with their faith.",
    ],
    features: [
      {
        title: "Wind, water and fire",
        text: "Push the clouds, call the rain, raise a tornado. Your powers come back one shrine at a time.",
      },
      { title: "Slip into a body", text: "Leave the sky and walk the valley as one of its people." },
      {
        title: "A village that lives by itself",
        text: "Woodcutters, miners, hunters and smiths go about their work, put up what you plan and mend what breaks.",
      },
      { title: "Something to stand behind", text: "Fences, palisades and stone walls, then ballistas and trebuchets." },
      {
        title: "Giants that fear the dawn",
        text: "A golem caught by the morning light turns to stone: a quarry for the day, and a threat again at nightfall.",
      },
      { title: "One story", text: "It begins with a hunt on a sunny morning. It does not stay sunny." },
    ],
    facts: [
      { label: "Status", value: "In development" },
      { label: "Genre", value: "God game, with a story to follow and a village to defend" },
      { label: "Will run on", value: "To be announced" },
    ],
    shape: "wide",
    screenshots: [
      {
        file: "giant",
        caption: "The stones are waking",
        alt: "A stone giant as tall as a mountain stands over a lone hunter at sunrise",
      },
      {
        file: "morning",
        caption: "Something walks in the fog",
        alt: "A hunter in a foggy forest, between the legs of a giant that is much taller than the trees",
      },
      {
        file: "raid",
        caption: "The warning of a night raid",
        alt: "The village at dusk. A message says: Night raid! 2 brutes are marching on the settlement",
      },
      {
        file: "body",
        caption: "Inside the hunter's body",
        alt: "The hunter shines with a green and white light on a forest path at night",
      },
      {
        file: "tornado",
        caption: "Carried by the wind",
        alt: "A storm carries the hunter high above the hills",
      },
      {
        file: "fireside",
        caption: "The hunter tells what he saw",
        alt: "By the fire the hunter says: It lifted me over the trees and set me down without a scratch. It listens to us. I think it wants to help",
      },
    ],
    glow: "176 150 255",
    sky: ["#1D1A3C", "#8A5A3A"],
  },
  {
    slug: "patience",
    name: "Patience",
    kind: "Watch face",
    released: false,
    tagline: "A watch face built like an instrument",
    description:
      "A watch face with the look of a machined instrument: a large main dial, two gear wheels that carry the time of two more cities, and a small dial that follows the sun.",
    about: [
      "Patience is an analog watch face for Wear OS with the look of a machined instrument. Two gear wheels turn with the time of two other cities, and a small dial follows the sun from sunrise to sunset.",
      "The metal arms catch the light when you move your wrist.",
    ],
    features: [
      { title: "Two more cities", text: "Choose them from a list of 52, or take UTC. Summer time is included." },
      { title: "From sunrise to sunset", text: "A pointer shows how much of the day or the night has passed." },
      { title: "All at a glance", text: "Weather and temperature, battery, steps and the date." },
      { title: "Dark or light", text: "Choose the color of the metal in the settings." },
      { title: "Always on", text: "Thin, dim hands and both cities, drawn to spare the battery." },
      { title: "Nothing in return", text: "No ads, no account, no permissions, and no data is collected." },
    ],
    facts: [
      { label: "Status", value: "Finished, on its way to Google Play" },
      { label: "Will run on", value: "Watches with Wear OS 5 or later" },
    ],
    shape: "dial",
    screenshots: [
      { file: "dark", caption: "Dark, in the morning", alt: "The dark dial at nine minutes past ten: 21 degrees and sun, 81 percent battery, 6310 steps" },
      { file: "light", caption: "Light, in the morning", alt: "The light dial at nine minutes past ten" },
      { file: "dark-evening", caption: "Dark, in the evening", alt: "The dark dial in the evening, with a moon in place of the sun" },
      { file: "light-evening", caption: "Light, in the evening", alt: "The light dial in the evening" },
      { file: "always-on", caption: "The always-on display", alt: "Thin gray hands and marks on black, with the time in New York and Kyiv" },
    ],
    glow: "86 168 240",
    sky: ["#14181F", "#2F5F93"],
    soon: "Coming soon to Google Play",
    privacyPolicy: "https://docs.google.com/document/d/1kJpTLeE9Os4ZXNBXDHNJYVZshUQHZC8-QFKHirKs_eo/view",
  },
  {
    slug: "amstelveen-mall",
    name: "Amstelveen-mall",
    kind: "Watch face",
    released: false,
    tagline: "The second hand stays still. The numbers turn",
    description:
      "A street clock for your wrist, with one twist: the red second hand always points up, and the ring of numbers turns back under it, one mark every second.",
    about: [
      "Amstelveen-mall looks like a street clock, with one twist: the second hand never moves. The dial turns instead.",
      "Read the hour and minute hands by their direction, not by the number below them: up is 12, right is 3, down is 6, left is 9. Once a minute, for a moment, every number is back in its usual place.",
    ],
    features: [
      { title: "Seconds without a moving hand", text: "The mark under the red hand counts them: 3 means 15 seconds, 6 means 30, 9 means 45." },
      { title: "Still when it rests", text: "The always-on display keeps 12 at the top, with thin gray numbers and two hands." },
      { title: "Nothing to set up", text: "No settings, no ads, no account, no permissions, and no data is collected." },
    ],
    facts: [
      { label: "Status", value: "Finished, on its way to Google Play" },
      { label: "Will run on", value: "Watches with Wear OS 4 or later" },
      { label: "The coordinates", value: "Part of the dial. The watch face never reads your location" },
    ],
    shape: "dial",
    screenshots: [
      { file: "second-00", caption: "0 seconds", alt: "The dial at nine minutes past ten and 0 seconds: 12 is at the top" },
      { file: "second-15", caption: "15 seconds", alt: "The same time, 15 seconds later: 3 is at the top, the hands have not moved" },
      { file: "second-30", caption: "30 seconds", alt: "30 seconds: 6 is at the top" },
      { file: "second-45", caption: "45 seconds", alt: "45 seconds: 9 is at the top" },
      { file: "always-on", caption: "The always-on display", alt: "Thin gray numbers and two hands on black, 12 at the top" },
    ],
    glow: "92 214 158",
    sky: ["#0B2A20", "#1F6B4C"],
    soon: "Coming soon to Google Play",
    privacyPolicy: "https://docs.google.com/document/d/1hspyXFoZQb4-rJa78Dblt2FxFYhDE3MartEpE9382oc/view",
  },
];

export const RELEASED = PROJECTS.filter((p) => p.released);
export const IN_PROGRESS = PROJECTS.filter((p) => !p.released);

export const projectPage = (project: Project) => `/projects/${project.slug}/`;
export const projectImage = (project: Project, file: string) => `/images/projects/${project.slug}/${file}`;

// Width and height of a screenshot in full size.
export const SHOT_SIZE = { phone: [720, 1560], wide: [1600, 900], dial: [480, 480] } as const;

// The attributes of an <img> with a screenshot. "sizes" is its width on the page; a dial comes in one size only.
export function screenshotImage(project: Project, file: string, sizes: string) {
  const [width, height] = SHOT_SIZE[project.shape];
  const src = projectImage(project, `${file}.webp`);
  if (project.shape === "dial") return { src, width, height };
  const small = projectImage(project, `${file}-s.webp`);
  return { src, srcSet: `${small} ${width / 2}w, ${src} ${width}w`, sizes, width, height };
}
