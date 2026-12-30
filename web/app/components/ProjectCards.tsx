import type { CSSProperties } from "react";
import LiveDial from "./LiveDial";
import { DemoLink, StoreLinks } from "./StoreLinks";
import { projectImage, projectPage, screenshotImage, type Project } from "../config/projects";

// The list items of the home page, one kind of card for each kind of project. The name links to the project's page
// and covers the whole card; the light that follows the mouse is .card in app/globals.css.

const glow = (project: Project) => ({ "--glow": project.glow }) as CSSProperties;

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`inline-block h-5 w-5 ${className}`}
    >
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}

function More() {
  return (
    <span aria-hidden="true" className="flex h-8 items-center gap-2 font-bold">
      See more <Arrow className="card-arrow" />
    </span>
  );
}

export function ReleasedCard({ project }: { project: Project }) {
  return (
    <li className="reveal">
      <article
        data-glow
        style={glow(project)}
        className="card md:grid md:grid-cols-[minmax(0,1fr)_18.5rem] lg:grid-cols-[minmax(0,1fr)_25rem]"
      >
        <div className="p-6 sm:p-8 md:py-10 md:pl-10 md:pr-2">
          <div className="flex items-center gap-4 md:gap-5">
            <img
              src={projectImage(project, "icon.webp")}
              alt=""
              width={256}
              height={256}
              className="h-16 w-16 rounded-[24%] ring-1 ring-ink/10 md:h-20 md:w-20"
              style={{ viewTransitionName: `icon-${project.slug}` }}
            />
            <div>
              <p className="text-sm font-bold text-ink-soft">{project.kind}</p>
              <h3 className="font-display text-2xl font-bold leading-tight md:text-3xl">
                <a href={projectPage(project)} className="card-link">
                  {project.name}
                </a>
              </h3>
            </div>
          </div>
          <p className="mt-5 max-w-[56ch] leading-relaxed text-ink-soft md:text-lg md:leading-relaxed">
            {project.description}
          </p>
          {project.demo && (
            <DemoLink
              href={project.demo}
              className="card-above mt-4 inline-block font-bold underline decoration-beak decoration-2 underline-offset-4 hover:decoration-4"
            />
          )}
          <div className="card-buttons mt-7 grid grid-cols-2 items-center gap-3 sm:flex sm:flex-wrap sm:gap-x-4">
            <StoreLinks project={project} />
            <More />
          </div>
        </div>
        <div className="card-phones">
          {project.screenshots.slice(0, 2).map(({ file }) => (
            <div key={file} className="phone">
              <img {...screenshotImage(project, file, "170px")} alt="" loading="lazy" />
            </div>
          ))}
        </div>
      </article>
    </li>
  );
}

export function GameCard({ project }: { project: Project }) {
  const [{ file, alt }] = project.screenshots;
  return (
    <li className="reveal">
      <article data-glow style={glow(project)} className="card card-draft h-full">
        <div className="relative overflow-hidden" style={{ viewTransitionName: `cover-${project.slug}` }}>
          <img
            {...screenshotImage(project, file, "(min-width: 1152px) 530px, (min-width: 1024px) 46vw, 92vw")}
            alt={alt}
            loading="lazy"
            className="card-picture aspect-video h-auto w-full object-cover"
          />
          <div className="card-picture-light" />
        </div>
        <div className="p-6 sm:p-8">
          <h4 className="font-display text-3xl font-bold leading-tight">
            <a href={projectPage(project)} className="card-link">
              {project.name}
            </a>
          </h4>
          <p className="mb-6 mt-3 leading-relaxed md:text-lg md:leading-relaxed">{project.description}</p>
          <More />
        </div>
      </article>
    </li>
  );
}

export function WatchCard({ project }: { project: Project }) {
  const [first, second] = project.screenshots;
  return (
    <li className="reveal">
      <article
        data-glow
        style={glow(project)}
        className="card card-draft h-full items-center gap-x-8 gap-y-3 p-6 sm:grid sm:grid-cols-[11rem_minmax(0,1fr)] sm:p-8 lg:grid-cols-[9rem_minmax(0,1fr)] lg:gap-x-7 xl:grid-cols-[11rem_minmax(0,1fr)]"
      >
        <div className="watch w-40 sm:row-span-2 sm:w-auto" style={{ viewTransitionName: `icon-${project.slug}` }}>
          {project.slug === "amstelveen-mall" ? (
            <LiveDial />
          ) : (
            [first, second].map(({ file }, i) => (
              <img
                key={file}
                {...screenshotImage(project, file, "")}
                alt=""
                loading="lazy"
                className={i ? "watch-second" : undefined}
              />
            ))
          )}
        </div>
        <h4 className="mt-6 whitespace-nowrap font-display text-2xl font-bold leading-tight sm:mt-0 sm:self-end xl:text-[1.7rem]">
          <a href={projectPage(project)} className="card-link">
            {project.name}
          </a>
        </h4>
        <div className="mt-3 sm:mt-0 sm:self-start">
          <p className="leading-relaxed">{project.description}</p>
          <p className="mb-5 mt-3 text-sm font-bold">{project.soon}</p>
          <More />
        </div>
      </article>
    </li>
  );
}
