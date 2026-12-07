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
          <a key={i} href={part} className="text-primary hover:underline break-all" rel="noopener noreferrer">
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
    <main className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-4 py-16">
        {languages && languages.length > 0 && (
          <nav className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
            {languages.map((l) => (
              <a key={l.href} href={l.href} className="text-gray-400 hover:text-primary transition-colors">
                {l.label}
              </a>
            ))}
          </nav>
        )}
        <h1 className="text-3xl md:text-4xl font-bold mt-4 mb-3">{policy.pageTitle}</h1>
        <p className="text-gray-500 mb-10">
          {policy.lastUpdatedLabel} {policy.lastUpdatedValue}
        </p>

        <div className="space-y-10">
          {policy.sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-xl md:text-2xl font-semibold mb-3">{section.title}</h2>
              <div className="space-y-3 text-gray-400 leading-relaxed">
                {section.body.map((p, idx) => (
                  <Paragraph key={idx} text={p} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
