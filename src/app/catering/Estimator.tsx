"use client";

import { useState } from "react";
import { MapPin } from "@phosphor-icons/react";
import { CATERING, LOCATIONS, locationOptions } from "@/lib/data";
import { money, HST } from "@/lib/calc";
import { Field } from "@/components/CartContext";
import { useIsoDateIn } from "@/components/OpenBadge";
import { Receipt, nextCode } from "@/components/ui";
import { SelectMenu } from "@/components/SelectMenu";
import { AnimatedNumber } from "@/components/MotionPrimitives";

export function Estimator() {
  const [pkg, setPkg] = useState<string>(CATERING[0].id);
  const [guests, setGuests] = useState(40);
  const [locSlug, setLocSlug] = useState<string>(LOCATIONS[0].slug);
  const [sent, setSent] = useState<{ code: string; date: string; cafe: string } | null>(null);
  const p = CATERING.find((c) => c.id === pkg)!;
  const sub = p.perPerson * guests;
  const minDate = useIsoDateIn(3);

  if (sent)
    return (
      <Receipt
        title="Quote request"
        code={sent.code}
        meta={[["Prepared by", sent.cafe], ["Event date", sent.date], ["Guests", String(guests)]]}
        items={[[`${p.name}, ${guests} × ${money(p.perPerson)}`, money(sub)], ["HST (13%)", money(sub * HST)]]}
        total={money(sub * (1 + HST))}
        onReset={() => setSent(null)}
      />
    );

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        const date = new Date(`${f.get("date")}T12:00:00`).toLocaleDateString("en-CA", { weekday: "short", month: "short", day: "numeric" });
        const cafe = LOCATIONS.find((l) => l.slug === f.get("loc"))?.label ?? String(f.get("loc"));
        setSent({ code: nextCode(), date, cafe });
      }}
      className="grid gap-10 lg:grid-cols-[1.4fr_1fr]"
    >
      <div className="min-w-0 space-y-8">
        <fieldset>
          <legend className="mb-4 font-display text-3xl">1. Choose a package</legend>
          <div className="grid gap-3">
            {CATERING.map((c) => (
              <label key={c.id} className={`flex cursor-pointer gap-4 rounded-2xl border p-5 transition-colors duration-300 ease-silk ${pkg === c.id ? "border-matcha bg-white" : "border-line hover:border-ink"}`}>
                <input type="radio" name="pkg" value={c.id} checked={pkg === c.id} onChange={() => setPkg(c.id)} className="mt-1 size-4 accent-matcha" />
                <span className="flex-1">
                  <span className="flex justify-between gap-4 font-semibold">{c.name}<span className="tabular-nums">{money(c.perPerson)} / guest</span></span>
                  <span className="mt-1 block text-sm text-muted">{c.desc}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset className="space-y-4">
          <legend className="mb-4 font-display text-3xl">2. Your event</legend>
          <label className="block text-sm">
            <span className="mb-1.5 flex justify-between font-medium">Guests <span className="tabular-nums">{guests}</span></span>
            <input type="range" min={10} max={200} step={5} value={guests} onChange={(e) => setGuests(+e.target.value)} className="w-full" />
          </label>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Event date" name="date" type="date" min={minDate} required />
            <div className="text-sm">
              <label htmlFor="catering-loc" className="mb-1.5 block font-medium">Prepared by</label>
              <SelectMenu
                id="catering-loc"
                name="loc"
                variant="field"
                value={locSlug}
                onChange={setLocSlug}
                options={locationOptions}
                icon={<MapPin size={16} weight="light" />}
                ariaLabel="Prepared by"
              />
            </div>
            <Field label="Name" name="name" autoComplete="name" required />
            <Field label="Work email" name="email" type="email" autoComplete="email" required />
          </div>
          <label className="block text-sm">
            <span className="mb-1.5 block font-medium">Dietary notes</span>
            <textarea name="notes" rows={3} placeholder="e.g. 6 vegetarian, 2 nut allergies, 1 gluten-free" className="min-h-11 w-full rounded-xl border border-line bg-white px-3 py-2.5" />
          </label>
        </fieldset>
      </div>

      <aside id="estimate" className="h-fit scroll-mt-24 space-y-4 rounded-3xl bg-ink p-8 text-canvas lg:sticky lg:top-28">
        <h2 className="font-display text-3xl">Your estimate</h2>
        <dl className="space-y-2 text-sm tabular-nums">
          <div className="flex justify-between"><dt className="text-canvas/75">Per guest</dt><dd>{money(p.perPerson)}</dd></div>
          <div className="flex justify-between"><dt className="text-canvas/75">Guests</dt><dd>{guests}</dd></div>
          <div className="flex justify-between"><dt className="text-canvas/75">Subtotal</dt><dd><AnimatedNumber value={sub} format={money} /></dd></div>
          <div className="flex justify-between"><dt className="text-canvas/75">HST 13%</dt><dd><AnimatedNumber value={sub * HST} format={money} /></dd></div>
        </dl>
        <p className="border-t border-canvas/20 pt-4 font-display text-5xl tabular-nums"><AnimatedNumber value={sub * (1 + HST)} format={money} /></p>
        <p className="text-xs text-canvas/70">Includes setup and compostable serviceware within downtown Toronto.</p>
        <button className="w-full rounded-full bg-canvas py-3.5 font-semibold text-ink transition-colors duration-300 ease-silk hover:bg-surface">Request this quote</button>
      </aside>

      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-4 border-t border-canvas/10 bg-ink px-5 py-3 text-canvas lg:hidden">
        <div className="min-w-0">
          <p className="whitespace-nowrap text-xs text-canvas/70 tabular-nums">{guests} guests · incl. HST</p>
          <p className="font-display text-2xl leading-none tabular-nums"><AnimatedNumber value={sub * (1 + HST)} format={money} /></p>
        </div>
        <a href="#estimate" className="press shrink-0 rounded-full bg-canvas px-5 py-3 text-sm font-semibold text-ink">Review &amp; Request Quote</a>
      </div>
    </form>
  );
}
