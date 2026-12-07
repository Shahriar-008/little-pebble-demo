import { SITE } from "@/lib/data";

export function Legal({ title, updated, sections }: { title: string; updated: string; sections: [string, string][] }) {
  return (
    <article className="mx-auto max-w-3xl px-5 pb-24 pt-28 md:px-8 md:pt-36">
      <h1 className="font-display text-5xl font-medium leading-tight md:text-6xl">{title}</h1>
      <p className="mt-3 text-sm text-muted">Last updated {updated}</p>
      {sections.map(([h, body]) => (
        <section key={h} className="mt-10">
          <h2 className="font-display text-3xl">{h}</h2>
          <p className="mt-3 leading-relaxed text-muted">{body}</p>
        </section>
      ))}
      <p className="mt-12 text-muted">
        Questions: <a href={`mailto:${SITE.email}`} className="font-semibold text-ink underline underline-offset-4">{SITE.email}</a>
      </p>
    </article>
  );
}
