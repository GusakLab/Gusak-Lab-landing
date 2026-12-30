import { PROJECTS, RELEASED, projectPage } from "../config/projects";
import { DEVELOPER_PAGES } from "../config/store-links";

const LINK = "underline decoration-white/30 underline-offset-4 transition-colors hover:text-white hover:decoration-beak";

function Column({ title, links }: { title: string; links: Array<{ label: string; href: string }> }) {
  return (
    <div>
      <h2 className="font-bold">{title}</h2>
      <ul className="mt-3 space-y-2 text-feather">
        {links.map(({ label, href }) => (
          <li key={href}>
            <a href={href} className={LINK}>
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function SiteFooter() {
  return (
    <footer className="sheet bg-footer text-white">
      <div className="page-width pb-12 md:pb-16">
        <div className="grid gap-x-6 gap-y-10 pt-14 sm:grid-cols-[auto_auto_auto] sm:justify-between md:pt-20">
          <div className="space-y-10">
            <Column
              title="Write to us"
              links={[{ label: "contacts@gusaklab.com", href: "mailto:contacts@gusaklab.com" }]}
            />
            <Column
              title="All our apps"
              links={[
                { label: "Gusak Lab on Google Play", href: DEVELOPER_PAGES.googlePlay },
                { label: "Gusak Lab on the App Store", href: DEVELOPER_PAGES.appStore },
              ]}
            />
          </div>
          <Column title="Projects" links={PROJECTS.map((p) => ({ label: p.name, href: projectPage(p) }))} />
          <Column
            title="Privacy policies"
            links={RELEASED.map((p) => ({ label: p.name, href: p.privacyPolicy ?? "" }))}
          />
        </div>
        <p className="mt-14 text-feather">© {new Date().getFullYear()} Gusak Lab. All rights reserved.</p>
      </div>
    </footer>
  );
}
