import type { Metadata, Viewport } from "next";
import type { CSSProperties } from "react";
import "./project.css";
import Gallery from "../../components/Gallery";
import LiveDial from "../../components/LiveDial";
import PointerGlow from "../../components/PointerGlow";
import { Arrow } from "../../components/ProjectCards";
import SiteBar from "../../components/SiteBar";
import SiteFooter from "../../components/SiteFooter";
import { DemoLink, StoreLinks } from "../../components/StoreLinks";
import { PROJECTS, projectImage, projectPage, screenshotImage, type Project } from "../../config/projects";

// One page for each project in app/config/projects.ts.

type Props = { params: { slug: string } };

export const generateStaticParams = () => PROJECTS.map(({ slug }) => ({ slug }));

const find = (slug: string) => PROJECTS.find((project) => project.slug === slug)!;

export function generateMetadata({ params }: Props): Metadata {
  const project = find(params.slug);
  const title = `${project.name} - Gusak Lab`;
  const description = `${project.tagline}. ${project.about[0]}`;
  const images = [{ url: projectImage(project, "share.jpg"), width: 1200, height: 630, alt: project.name }];
  return {
    title,
    description,
    alternates: { canonical: projectPage(project) },
    openGraph: { title, description, images, type: "website", locale: "en_US" },
    twitter: { card: "summary_large_image", images },
  };
}

export const generateViewport = ({ params }: Props): Viewport => ({ themeColor: find(params.slug).sky[0] });

// What stands on the right of the name: phones, a wide picture or a watch
function Art({ project }: { project: Project }) {
  const [first, second, third] = project.screenshots;
  if (project.shape === "phone") {
    return (
      <div className="art-phones">
        {[second, first, third].map(({ file }) => (
          <div key={file} className="phone">
            <img {...screenshotImage(project, file, "240px")} alt="" />
          </div>
        ))}
      </div>
    );
  }
  if (project.shape === "dial") {
    return (
      <div className="watch art-watch" style={{ viewTransitionName: `icon-${project.slug}` }}>
        {project.slug === "amstelveen-mall" ? (
          <LiveDial />
        ) : (
          <img {...screenshotImage(project, first.file, "")} alt="" />
        )}
      </div>
    );
  }
  return (
    <div className="art-wide" style={{ viewTransitionName: `cover-${project.slug}` }}>
      <img {...screenshotImage(project, first.file, "(min-width: 900px) 36rem, 92vw")} alt="" />
    </div>
  );
}

// The width of the wide screenshots on the page: the first one takes the whole row, the others share it in pairs.
const WIDE_FIRST = "(min-width: 1152px) 1088px, 94vw";
const WIDE = "(min-width: 1152px) 530px, (min-width: 768px) 46vw, 94vw";

export default function ProjectPage({ params }: Props) {
  const project = find(params.slug);
  // The wide picture beside the name is not repeated below.
  const pictures = project.shape === "wide" ? project.screenshots.slice(1) : project.screenshots;
  const next = PROJECTS[(PROJECTS.indexOf(project) + 1) % PROJECTS.length];
  const colors = {
    "--glow": project.glow,
    "--from": project.sky[0],
    "--to": project.sky[1],
  } as CSSProperties;

  return (
    <div className="overflow-x-clip" style={colors}>
      <PointerGlow as="div">
        <header data-glow className="project-top">
          {project.shape === "wide" && (
            <div className="project-backdrop" aria-hidden="true">
              <img src={projectImage(project, `${project.screenshots[0].file}-s.webp`)} alt="" />
            </div>
          )}
          <div className="project-light" aria-hidden="true" />
          <div className="page-width relative">
            <SiteBar className="pt-2" />
            <div className="project-intro">
              <div className="project-name">
                {project.shape === "phone" && (
                  <img
                    src={projectImage(project, "icon.webp")}
                    alt=""
                    width={256}
                    height={256}
                    className="mb-6 h-20 w-20 rounded-[24%] ring-1 ring-white/20 lg:h-24 lg:w-24"
                    style={{ viewTransitionName: `icon-${project.slug}` }}
                  />
                )}
                <p className="font-bold text-white/85">
                  {project.kind} · {project.released ? "Released" : "In progress"}
                </p>
                {/* A name without spaces stays on one line, also when it has a hyphen. */}
                <h1
                  className={`mt-2 font-display text-[clamp(1.75rem,9.4vw,3.25rem)] font-extrabold leading-[1.05] lg:text-[clamp(2.75rem,4.4vw,3.75rem)] ${project.name.includes(" ") ? "text-balance" : "whitespace-nowrap"}`}
                >
                  {project.name}
                </h1>
                <p className="mt-4 text-balance text-xl leading-snug text-white/90 lg:text-2xl">{project.tagline}</p>
                <div className="mt-8 grid grid-cols-2 items-center gap-3 empty:hidden sm:flex sm:flex-wrap sm:gap-4">
                  <StoreLinks project={project} look="dark" />
                </div>
                {project.demo && (
                  <DemoLink
                    href={project.demo}
                    className="mt-5 inline-block font-bold underline decoration-beak decoration-2 underline-offset-4 hover:decoration-4"
                  />
                )}
              </div>
              <Art project={project} />
            </div>
          </div>
        </header>
      </PointerGlow>

      <main className="sheet sheet-end bg-page text-ink">
        <div className="page-width pt-16 md:pt-20">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
            <section>
              <h2 className="font-display text-3xl font-bold md:text-4xl">About</h2>
              <div className="mt-5 max-w-[62ch] space-y-4 text-lg leading-relaxed text-ink-soft">
                {project.about.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>
              {project.notice && (
                <p className="mt-8 max-w-[62ch] rounded-2xl border-2 border-beak bg-beak/10 p-5 leading-relaxed">
                  {project.notice}
                </p>
              )}
            </section>
            <dl className="self-start rounded-[1.75rem] bg-card px-7 py-3 ring-1 ring-ink/10">
              {project.facts.map(({ label, value }) => (
                <div key={label} className="border-b border-ink/10 py-4 last:border-0">
                  <dt className="text-sm text-ink-soft">{label}</dt>
                  <dd className="mt-0.5 font-bold">{value}</dd>
                </div>
              ))}
              {project.privacyPolicy && (
                <div className="py-4">
                  <dt className="text-sm text-ink-soft">Privacy</dt>
                  <dd className="mt-0.5 font-bold">
                    <a href={project.privacyPolicy} className="underline decoration-beak decoration-2 underline-offset-4">
                      Privacy policy
                    </a>
                  </dd>
                </div>
              )}
            </dl>
          </div>

          <section className="mt-20 md:mt-24">
            <h2 className="font-display text-3xl font-bold md:text-4xl">Screenshots</h2>
            <Gallery
              shape={project.shape}
              pictures={pictures.map(({ file, caption, alt }, i) => ({
                ...screenshotImage(project, file, project.shape === "phone" ? "240px" : i ? WIDE : WIDE_FIRST),
                caption,
                alt,
              }))}
            />
          </section>

          <section className="mt-20 md:mt-24">
            <h2 className="font-display text-3xl font-bold md:text-4xl">Features</h2>
            <PointerGlow className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 sm:max-lg:[&>:last-child:nth-child(odd)]:col-span-2">
              {project.features.map(({ title, text }) => (
                <li key={title} className="reveal">
                  <div data-glow className="card h-full p-7">
                    <h3 className="text-lg font-bold">{title}</h3>
                    <p className="mt-2 leading-relaxed text-ink-soft">{text}</p>
                  </div>
                </li>
              ))}
            </PointerGlow>
          </section>

          <nav aria-label="More projects" className="mt-20 md:mt-24">
            <PointerGlow as="div">
              <div
                data-glow
                className="card flex items-center gap-5 p-6 sm:gap-7 sm:p-8"
                style={{ "--glow": next.glow } as CSSProperties}
              >
                <img
                  src={projectImage(next, "icon.webp")}
                  alt=""
                  width={256}
                  height={256}
                  loading="lazy"
                  className={`h-16 w-16 sm:h-20 sm:w-20 ${next.shape === "dial" ? "rounded-full" : "rounded-[24%]"}`}
                  style={{ viewTransitionName: `icon-${next.slug}` }}
                />
                <p className="min-w-0 flex-1">
                  <span className="text-ink-soft">Next project</span>
                  <a href={projectPage(next)} className="card-link block font-display text-2xl font-bold leading-tight sm:text-3xl">
                    {next.name}
                  </a>
                </p>
                <Arrow className="card-arrow h-7 w-7 shrink-0" />
              </div>
            </PointerGlow>
            <p className="mt-6">
              <a href="/#released" className="font-bold underline decoration-beak decoration-2 underline-offset-4 hover:decoration-4">
                All projects
              </a>
            </p>
          </nav>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
