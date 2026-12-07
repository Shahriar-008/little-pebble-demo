import type { Metadata } from "next";
import { IssueTracker, RoiCalculator } from "./Dashboard";
import { ISSUES } from "./issues";

export const metadata: Metadata = {
  title: "Reozix Presenter Dashboard",
  robots: { index: false, follow: false },
};

const PHASES = [
  {
    n: "Phase 1",
    t: "Brand Rescue & Local SEO Foundation",
    w: "Weeks 1 to 3",
    items: ["Replace watermarked, competitor and blank product photos", "Fix typos, stale promos, dead nav, postal codes and phones", "One h1 per page, clean slugs with 301s, meta descriptions, alt text", "Multi-location JSON-LD, hours, Google Business Profile alignment", "Privacy (PIPEDA), Terms & Refunds, AODA accessibility pages"],
  },
  {
    n: "Phase 2",
    t: "Unified Direct Ordering & 3-Location Experience",
    w: "Weeks 4 to 8",
    items: ["Live daily menu for all three cafes with allergen filters", "Same-day pickup and local delivery, cafe-aware cart", "One consistent 24h pre-order rule with cake inscriptions", "Location pages with live Open/Closed and transit", "Board Games Cafe table reservations"],
  },
  {
    n: "Phase 3",
    t: "B2B Wholesale, Catering & Loyalty Automation",
    w: "Weeks 9 to 12",
    items: ["Wholesale portal with weekly cutoffs and invoices", "Catering estimator feeding a quote pipeline", "Loyalty and reorder emails that pull app customers direct", "Monthly report: direct vs. app orders and commission saved"],
  },
];

export default function PitchAudit() {
  const high = ISSUES.filter((i) => i.impact === "High").length;
  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 pt-28 md:px-8 md:pt-36">
      <p className="text-sm font-semibold text-muted">Reozix × Little Pebbles · presenter view, not linked publicly</p>
      <h1 className="mt-3 font-display text-5xl font-medium leading-[1.02] md:text-7xl">Your website hasn&apos;t grown with you yet.</h1>
      <p className="mt-5 max-w-2xl text-lg text-muted">
        Little Pebbles became three cafes. The site still works like one pre-order shop. We verified <span className="tabular-nums">{ISSUES.length}</span> issues on the live site, <span className="tabular-nums">{high}</span> of them high impact, and fixed every one in this demo.
      </p>

      <section className="mt-16" aria-labelledby="tracker">
        <h2 id="tracker" className="mb-6 font-display text-4xl">Before and after</h2>
        <IssueTracker />
      </section>

      <section className="mt-20" aria-labelledby="roi">
        <h2 id="roi" className="font-display text-4xl">What direct ordering keeps</h2>
        <p className="mb-6 mt-2 max-w-2xl text-muted">Move with the owners&apos; real numbers. Every order moved off a delivery app keeps its 25 to 30% commission.</p>
        <RoiCalculator />
      </section>

      <section className="mt-20" aria-labelledby="roadmap">
        <h2 id="roadmap" className="mb-6 font-display text-4xl">Phased roadmap</h2>
        <ol className="grid gap-4 lg:grid-cols-3">
          {PHASES.map((p) => (
            <li key={p.n} className="flex flex-col rounded-3xl border border-line bg-white p-7">
              <p className="text-sm font-semibold text-matcha">{p.n} · {p.w}</p>
              <h3 className="mt-2 font-display text-3xl leading-tight">{p.t}</h3>
              <ul className="mt-5 space-y-2 text-sm text-muted">
                {p.items.map((x) => <li key={x} className="border-t border-line pt-2">{x}</li>)}
              </ul>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-sm text-muted">Investment for each phase is scoped together on the discovery call.</p>
      </section>
    </div>
  );
}
