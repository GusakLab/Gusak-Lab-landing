import Hero from "./components/Hero";
import PointerGlow from "./components/PointerGlow";
import { GameCard, ReleasedCard, WatchCard } from "./components/ProjectCards";
import SiteFooter from "./components/SiteFooter";
import { IN_PROGRESS, RELEASED } from "./config/projects";

const GAMES = IN_PROGRESS.filter((project) => project.kind === "Game");
const WATCH_FACES = IN_PROGRESS.filter((project) => project.kind === "Watch face");

export default function Home() {
  return (
    <div className="overflow-x-clip">
      <Hero />
      <main>
        <section id="released" className="sheet sheet-end bg-page text-ink">
          <div className="page-width pt-20">
            <h2 className="font-display text-4xl font-bold md:text-5xl">Released</h2>
            <p className="mt-3 text-lg text-ink-soft">Out now, and free to download.</p>
            <PointerGlow className="mt-10 grid gap-6 md:gap-8">
              {RELEASED.map((project) => (
                <ReleasedCard key={project.slug} project={project} />
              ))}
            </PointerGlow>
          </div>
        </section>

        <section id="in-progress" className="sheet sheet-end blueprint">
          <div className="page-width pt-16 md:pt-20">
            <h2 className="font-display text-4xl font-bold md:text-5xl">In progress</h2>
            <p className="mt-3 text-lg text-white/90">Two games and two watch faces are on the workbench.</p>

            <h3 className="mt-12 font-display text-2xl font-bold">Games</h3>
            <PointerGlow className="mt-5 grid gap-6 lg:grid-cols-2 lg:gap-8">
              {GAMES.map((project) => (
                <GameCard key={project.slug} project={project} />
              ))}
            </PointerGlow>

            <h3 className="mt-14 font-display text-2xl font-bold">Watch faces for Wear OS</h3>
            <PointerGlow className="mt-5 grid gap-6 lg:grid-cols-2 lg:gap-8">
              {WATCH_FACES.map((project) => (
                <WatchCard key={project.slug} project={project} />
              ))}
            </PointerGlow>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
