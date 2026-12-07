"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { MagnifyingGlass, Leaf, SlidersHorizontal, ArrowsLeftRight } from "@phosphor-icons/react";
import { LOCATIONS, MENU, MENU_CATEGORIES, type LocationSlug, type MenuCategory, type MenuItem } from "@/lib/data";
import { money } from "@/lib/calc";
import { useCart } from "@/components/CartContext";
import { AddButton } from "@/components/ui";
import { OpenBadge } from "@/components/OpenBadge";
import { SILK_EASE, StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";

const ALLERGENS = ["Milk", "Egg", "Wheat", "Sesame", "Tree Nuts", "Fish", "Soy"];
const BRUNCH: MenuCategory = "College St. Brunch";

const chip = (on: boolean) =>
  `min-h-11 shrink-0 rounded-full border px-4 py-2 text-sm md:min-h-10 font-medium transition-colors duration-300 ease-silk ${on ? "border-matcha bg-matcha text-canvas" : "border-line bg-white text-muted hover:border-ink hover:text-ink"}`;

export function MenuBoard() {
  const { settings, setSettings } = useCart();
  const [cat, setCat] = useState<MenuCategory | "All">("All");
  const [veg, setVeg] = useState(false);
  const [nutFree, setNutFree] = useState(false);
  const [avoid, setAvoid] = useState<string[]>([]);
  const [q, setQ] = useState("");
  const [filters, setFilters] = useState(false);
  const loc = LOCATIONS.find((l) => l.slug === settings.location)!;
  const active = avoid.length + +veg + +nutFree;
  const brunchElsewhere = cat === BRUNCH && settings.location !== "college-street";

  const items = MENU.filter(
    (m) =>
      m.locations.includes(settings.location) &&
      (cat === "All" || m.category === cat) &&
      (!veg || m.vegetarian) &&
      (!nutFree || m.nutFree) &&
      !m.allergens.some((a) => avoid.includes(a)) &&
      (q === "" || `${m.name} ${m.desc}`.toLowerCase().includes(q.toLowerCase())),
  );
  const cats = MENU_CATEGORIES.filter((c) => items.some((m) => m.category === c));

  return (
    <div className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
      <div className="sticky top-16 z-20 -mx-5 space-y-3 border-b border-line bg-canvas/90 px-5 py-3 backdrop-blur-md md:top-20 md:-mx-8 md:px-8">
        <div className="flex items-center gap-2">
          <label className="shrink-0">
            <span className="sr-only">Cafe</span>
            <select
              value={settings.location}
              onChange={(e) => setSettings({ location: e.target.value as LocationSlug })}
              className="h-11 rounded-full border border-line bg-white px-3 text-sm font-medium md:h-10"
            >
              {LOCATIONS.map((l) => <option key={l.slug} value={l.slug}>{l.short}</option>)}
            </select>
          </label>
          <span className="hidden shrink-0 sm:block"><OpenBadge hours={loc.hours} /></span>
          <label className="relative ml-auto min-w-0 flex-1 sm:max-w-64">
            <span className="sr-only">Search the menu</span>
            <MagnifyingGlass size={18} weight="light" className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" aria-hidden />
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search matcha, lox..." className="h-11 w-full rounded-full border border-line bg-white pl-10 pr-4 text-sm md:h-10" />
          </label>
        </div>
        <div className="flex items-center gap-2">
          <div role="tablist" aria-label="Category" className="no-scrollbar flex min-w-0 flex-1 gap-2 overflow-x-auto pr-8 [mask-image:linear-gradient(to_right,black_calc(100%-2.5rem),transparent)]">
            {(["All", ...MENU_CATEGORIES] as const).map((c) => (
              <button key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)} className={chip(cat === c)}>{c}</button>
            ))}
          </div>
          <button
            aria-expanded={filters}
            aria-controls="menu-filters"
            onClick={() => setFilters(!filters)}
            className={`flex shrink-0 items-center gap-1.5 ${chip(filters || active > 0)}`}
          >
            <SlidersHorizontal size={16} weight="light" aria-hidden />
            <span className="hidden sm:inline">Filters</span>
            {active > 0 && <span className="tabular-nums">{active}</span>}
            <span className="sr-only sm:hidden">Dietary filters</span>
          </button>
        </div>
        <AnimatePresence initial={false}>
          {filters && (
            <motion.div
              id="menu-filters"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: SILK_EASE }}
              className="overflow-hidden"
            >
              <div className="flex flex-wrap items-center gap-2 pb-1 text-sm">
                <button aria-pressed={veg} onClick={() => setVeg(!veg)} className={chip(veg)}>Vegetarian</button>
                <button aria-pressed={nutFree} onClick={() => setNutFree(!nutFree)} className={chip(nutFree)}>Nut-Free</button>
                <span className="px-1 text-muted">Exclude:</span>
                {ALLERGENS.map((a) => (
                  <button key={a} aria-pressed={avoid.includes(a)} onClick={() => setAvoid(avoid.includes(a) ? avoid.filter((x) => x !== a) : [...avoid, a])} className={chip(avoid.includes(a))}>
                    {a}
                  </button>
                ))}
                {active > 0 && (
                  <button onClick={() => { setVeg(false); setNutFree(false); setAvoid([]); }} className="min-h-11 px-2 font-semibold underline underline-offset-4 md:min-h-10">Clear</button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {brunchElsewhere && (
        <div role="status" className="mt-10 flex flex-col items-start gap-4 rounded-2xl bg-surface p-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-muted"><span className="font-semibold text-ink">Brunch is served exclusively at our 540 College St. Board Games Café.</span></p>
          <button
            onClick={() => setSettings({ location: "college-street" })}
            className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-matcha px-5 py-2.5 text-sm font-semibold text-canvas transition-colors duration-300 ease-silk hover:bg-matcha-dark"
          >
            <ArrowsLeftRight size={16} weight="light" aria-hidden /> Switch to 540 College St.
          </button>
        </div>
      )}

      {items.length === 0 && !brunchElsewhere && <p className="py-20 text-center text-muted">Nothing matches those filters at {loc.short}. Try clearing a filter.</p>}

      {cats.map((c) => (
        <MenuSection key={`${settings.location}-${c}`} category={c} items={items.filter((m) => m.category === c)} />
      ))}
    </div>
  );
}

function Tags({ m }: { m: MenuItem }) {
  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
      {m.vegetarian && <span className="inline-flex items-center gap-1 text-matcha"><Leaf size={14} weight="light" aria-hidden />Vegetarian</span>}
      {m.nutFree && <span>Nut-free</span>}
      {m.allergens.length > 0 && <span>Contains: {m.allergens.join(", ")}</span>}
    </p>
  );
}

const addLine = (m: MenuItem) => ({ key: `cafe:${m.id}`, name: m.name, price: m.price, image: m.image, kind: "cafe" as const });

/** One menu category: uniform photo cards with gallery mat framing and dietary tags. */
export function MenuSection({ category, items }: { category: MenuCategory; items: MenuItem[] }) {
  const id = `h-${category.replace(/\W+/g, "-").toLowerCase()}`;
  return (
    <section className="pt-12" aria-labelledby={id}>
      <h2 id={id} className="font-display text-4xl">{category}</h2>
      <StaggerGrid className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((m) => (
          <StaggerItem key={m.id} className="h-full">
            <article className="group flex h-full gap-4 rounded-2xl border border-line bg-white p-3 sm:p-4">
              <div className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-surface ring-1 ring-ink/[0.06] after:pointer-events-none after:absolute after:inset-0 after:bg-[#2B1D12]/[0.035] sm:size-24">
                <Image src={m.image} alt={`${m.name}, ${m.desc}`} fill sizes="96px" className="object-cover transition-transform duration-700 ease-silk group-hover:scale-[1.04]" />
              </div>
              <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-xl leading-tight sm:text-2xl">{m.name}</h3>
                  <span className="shrink-0 text-sm font-semibold tabular-nums">{money(m.price)}</span>
                </div>
                <p className="mt-1 text-sm text-muted">{m.desc}</p>
                <div className="mt-auto flex items-end justify-between gap-3 pt-3">
                  <Tags m={m} />
                  <AddButton className="shrink-0" line={addLine(m)} />
                </div>
              </div>
            </article>
          </StaggerItem>
        ))}
      </StaggerGrid>
    </section>
  );
}
