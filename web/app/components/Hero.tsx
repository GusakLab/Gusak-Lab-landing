import Image from "next/image";
import type { CSSProperties } from "react";
import "./hero.css";
import HeroStage from "./HeroStage";
import ThemeToggle from "./ThemeToggle";
import { IN_PROGRESS, RELEASED, projectImage, projectPage, type Project } from "../config/projects";

// The top of the home page: the goose in front of the sun, or of the moon in the dark theme, with the studio's
// projects around it. The released ones share the solid orbit, the ones in progress the dashed one.
// All sizes of the scene are in --u, 1/100 of the goose's height (hero.css).

// "start" is where the first icon begins: with these two numbers no icon touches another one or hides behind the goose.
const ORBITS = [
  { projects: RELEASED, dashed: false, width: 60, height: 15, tilt: -17, halfTurn: 24, start: 0.9, backward: false },
  { projects: IN_PROGRESS, dashed: true, width: 55, height: 17, tilt: 21, halfTurn: 30, start: 0.55, backward: true },
];

type Orbit = (typeof ORBITS)[number];

function Ring({ orbit, side }: { orbit: Orbit; side: "front" | "back" }) {
  const { width, height, tilt, dashed } = orbit;
  return (
    <path
      d={`M${-width} 0A${width} ${height} 0 0 ${side === "front" ? 0 : 1} ${width} 0`}
      transform={`rotate(${tilt})`}
      className={dashed ? "ring ring-dashed" : "ring"}
      pathLength={dashed ? undefined : 1}
    />
  );
}

function Rings({ side }: { side: "front" | "back" }) {
  return (
    <svg viewBox="-65 -65 130 130" fill="none" aria-hidden="true" className={`rings rings-${side}`}>
      {ORBITS.map((orbit) => (
        <Ring key={orbit.tilt} orbit={orbit} side={side} />
      ))}
    </svg>
  );
}

function Planet({ project, orbit, index }: { project: Project; orbit: Orbit; index: number }) {
  const { width, height, halfTurn, backward, projects, start } = orbit;
  const turn = (orbit.tilt * Math.PI) / 180;
  const place = (start + index / projects.length) % 1; // 0 and 0.5 are the two ends, the first half is in front
  const round = (n: number) => Number(n.toFixed(3));
  const style = {
    // the long and the short half axis of the tilted orbit
    "--ax": round(width * Math.cos(turn)),
    "--ay": round(width * Math.sin(turn)),
    "--bx": round(-height * Math.sin(turn)),
    "--by": round(height * Math.cos(turn)),
    // the place on the orbit when nothing moves
    "--along": round(Math.cos(place * 2 * Math.PI) * (backward ? 1 : -1)),
    "--across": round(Math.sin(place * 2 * Math.PI)),
    "--half-turn": `${halfTurn}s`,
    "--delay": `${round(-place * 2 * halfTurn)}s`,
    "--pop": `${round(0.9 + index * 0.12 + (backward ? 0.3 : 0))}s`,
  } as CSSProperties;
  return (
    <span className={`planet ${backward ? "planet-backward" : ""}`} data-side={place < 0.5 ? "front" : "back"} style={style}>
      <span className="planet-depth">
        <a href={projectPage(project)} tabIndex={-1} className={project.kind === "Watch face" ? "rounded-full" : "rounded-[24%]"}>
          <img src={projectImage(project, "icon.webp")} alt="" width={256} height={256} />
          <span className="planet-name">{project.name}</span>
        </a>
      </span>
    </span>
  );
}

// Always the same stars: a small random number generator with a fixed start.
const STARS = (() => {
  let seed = 11;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  return Array.from({ length: 110 }, () => ({
    x: Math.round(random() * 1600),
    y: Math.round(random() ** 1.3 * 800),
    r: Number((0.7 + random() ** 4 * 1.7).toFixed(1)),
  }));
})();

function Stars() {
  return (
    <svg viewBox="0 0 1600 800" preserveAspectRatio="xMidYMin slice" fill="#fff" className="stars">
      {[0, 1, 2].map((group) => (
        <g key={group} className="twinkle" style={{ animationDelay: `${group * -1.7}s` }}>
          {STARS.filter((_, i) => i % 3 === group).map(({ x, y, r }) => (
            <circle key={`${x} ${y}`} cx={x} cy={y} r={r} />
          ))}
        </g>
      ))}
    </svg>
  );
}

export default function Hero() {
  return (
    <HeroStage className="hero text-white">
      <div className="sky" aria-hidden="true">
        <div className="sky-night" />
        <Stars />
        <div className="drift drift-1" />
        <div className="drift drift-2" />
        <div className="sky-light" />
      </div>

      <div className="page-width hero-grid">
        <ThemeToggle className="absolute right-5 top-4 z-[6] sm:right-8 lg:top-8" />

        <div className="hero-text">
          <h1 className="hero-title font-display font-extrabold uppercase">
            <span className="rise">
              <span>Gusak</span>
            </span>{" "}
            <span className="rise">
              <span className="hero-lab">Lab</span>
            </span>
          </h1>
          <p className="hero-lead arrive">
            An independent studio making apps, games and watch faces. Simplicity, quality and a bit of goose character.
          </p>
          <nav aria-label="Projects" className="arrive mt-7 flex flex-wrap gap-3 lg:mt-9">
            <a href="#released" className="hero-link bg-beak text-[#13233A] hover:bg-[#FFBE5C]">
              Released <span className="bg-[#13233A]/15">{RELEASED.length}</span>
            </a>
            <a href="#in-progress" className="hero-link bg-white/10 ring-1 ring-inset ring-white/30 hover:bg-white/20">
              In progress <span className="bg-[#0B1730]/40">{IN_PROGRESS.length}</span>
            </a>
          </nav>
          <p className="arrive mt-6 lg:mt-8">
            Gusak (<span lang="uk">гусак</span>) is Ukrainian for gander.
          </p>
        </div>

        <div className="scene">
          <div className="sun" />
          <div className="moon" />
          <Rings side="back" />
          <div className="goose">
            <Image
              src="/images/goose.webp"
              alt="The Gusak Lab mascot: a white 3D-printed goose with a wrench in its beak"
              fill
              priority
            />
          </div>
          <Rings side="front" />
          {/* The same links as in the lists below, so the keyboard and screen readers can skip them. */}
          <div className="planets" aria-hidden="true">
            {ORBITS.map((orbit) =>
              orbit.projects.map((project, i) => (
                <Planet key={project.slug} project={project} orbit={orbit} index={i} />
              ))
            )}
          </div>
        </div>
      </div>
    </HeroStage>
  );
}
