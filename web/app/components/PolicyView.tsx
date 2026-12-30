import SiteBar from "./SiteBar";

// One privacy policy page: title, date, a link to the other languages, and the sections.
// Used by every game's policy (app/[locale]/…/privacy-policy/page.tsx).

export type PolicySection = {
  title: string;
  body: string[];
};

export type Policy = {
  pageTitle: string;
  lastUpdatedLabel: string;
  lastUpdatedValue: string;
  sections: PolicySection[];
};

// Plain https:// links in the text become clickable.
function Paragraph({ text }: { text: string }) {
  const parts = text.split(/(https:\/\/\S+)/);
  return (
    <p>
      {parts.map((part, i) =>
        part.startsWith("https://") ? (
          <a key={i} href={part} className="text-ink underline underline-offset-4 hover:decoration-beak break-all" rel="noopener noreferrer">
            {part}
          </a>
        ) : (
          part
        )
      )}
    </p>
  );
}

export default function PolicyView({
  policy,
  languages,
}: {
  policy: Policy;
  languages?: Array<{ label: string; href: string }>;
}) {
  return (
    <div className="min-h-screen bg-page text-ink">
      <header className="bg-navy text-white">
        <SiteBar className="mx-auto max-w-3xl px-5" />
      </header>
      <main className="max-w-3xl mx-auto px-5 pt-12 pb-20">
        {languages && languages.length > 0 && (
          <nav className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
            {languages.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-ink-soft underline decoration-ink-soft/40 underline-offset-4 hover:text-ink"
              >
                {l.label}
              </a>
            ))}
          </nav>
        )}
        <h1 className="text-[clamp(1.5rem,7.5vw,2.25rem)] leading-tight font-bold mt-4 mb-3">{policy.pageTitle}</h1>
        <p className="text-ink-soft mb-10">
          {policy.lastUpdatedLabel} {policy.lastUpdatedValue}
        </p>

        <div className="space-y-10">
          {policy.sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-xl md:text-2xl font-bold mb-3">{section.title}</h2>
              <div className="space-y-3 text-ink-soft leading-relaxed">
                {section.body.map((p, idx) => (
                  <Paragraph key={idx} text={p} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}
