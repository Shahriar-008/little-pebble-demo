"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "motion/react";
import { Check, Gift, MapPin } from "@phosphor-icons/react";
import { GIFT_CARD, LOCATIONS, MENU, MENU_CATEGORIES, PREORDER, locationOptions, type LocationSlug, type PreorderItem } from "@/lib/data";
import { money, fmtTime, INSCRIPTION_FEE } from "@/lib/calc";
import { useCart } from "@/components/CartContext";
import { Mat, TextLink, useAdded } from "@/components/ui";
import { SelectMenu } from "@/components/SelectMenu";
import { MenuSection } from "@/app/menu/MenuBoard";
import { SPRING } from "@/components/MotionPrimitives";

const GROUPS: { g: PreorderItem["group"]; id: string }[] = [
  { g: "Cakes", id: "cakes" },
  { g: "Pastry Boxes", id: "pastry-boxes" },
  { g: "Bagels & Platters", id: "bagels-platters" },
];
type View = "same-day" | "preorder" | "gift";
const VIEWS: { v: View; label: string; note: string }[] = [
  { v: "same-day", label: "Same-day", note: "Ready in about 20 minutes. Same prices as the counter, no app fees." },
  { v: "preorder", label: "24h Pre-order", note: "Custom cakes, boxes and platters. 24 hours notice, every item." },
  { v: "gift", label: "Gift cards", note: "Emailed instantly or picked up. Good at all three cafes, never expires." },
];
const SIZES = [
  { v: '6"', serves: "Serves 6–8", extra: 0 },
  { v: '8"', serves: "Serves 10–14", extra: 18 },
];
const GRID = "grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-4";

function PreorderCard({ p }: { p: PreorderItem }) {
  const { add } = useCart();
  const [added, flash] = useAdded();
  const [size, setSize] = useState(0);
  const [inscribe, setInscribe] = useState(false);
  const [msg, setMsg] = useState("");
  const sz = SIZES[size];
  const price = p.price + (p.sized ? sz.extra : 0) + (inscribe ? INSCRIPTION_FEE : 0);
  const blocked = inscribe && msg.trim() === "";
  return (
    <article id={p.slug} className="group flex h-full scroll-mt-40 flex-col">
      <Mat className="aspect-[4/5]">
        <Image src={p.image} alt={p.alt} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover transition-transform duration-700 ease-silk group-hover:scale-[1.03]" />
      </Mat>
      <div className="mt-3 flex flex-col gap-1 sm:mt-4 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
        <h3 className="font-display text-xl leading-tight sm:text-2xl">{p.name}</h3>
        <p className="shrink-0 text-sm font-semibold tabular-nums sm:pt-1">{money(price)}</p>
      </div>
      <p className="mt-1 text-sm text-muted">{p.desc}</p>
      {p.sized && (
        <div role="radiogroup" aria-label={`${p.name} size`} className="mt-3 grid grid-cols-2 gap-1.5">
          {SIZES.map((s, i) => (
            <button
              key={s.v}
              type="button"
              role="radio"
              aria-checked={size === i}
              onClick={() => setSize(i)}
              className={`min-h-11 rounded-xl border px-2 py-1.5 text-left text-xs transition-colors duration-300 ease-silk ${size === i ? "border-matcha bg-matcha text-canvas" : "border-line bg-white text-muted hover:border-ink"}`}
            >
              <span className="block font-semibold tabular-nums">{s.v}{s.extra > 0 && ` +${money(s.extra)}`}</span>
              {s.serves}
            </button>
          ))}
        </div>
      )}
      {p.cake && (
        <div className="mt-3 space-y-2 text-sm">
          <label className="flex items-start gap-2">
            <input type="checkbox" checked={inscribe} onChange={(e) => setInscribe(e.target.checked)} className="mt-0.5 size-4 shrink-0 accent-matcha" />
            <span>Add a message (+{money(INSCRIPTION_FEE)})</span>
          </label>
          {inscribe && (
            <>
              <input
                value={msg}
                maxLength={30}
                onChange={(e) => setMsg(e.target.value)}
                placeholder="Happy birthday, Mina"
                aria-label={`Cake message for ${p.name}, 30 characters max`}
                aria-describedby={blocked ? `${p.slug}-help` : undefined}
                className="w-full rounded-xl border border-line bg-white px-3 py-2"
              />
              {blocked && <p id={`${p.slug}-help`} className="text-xs text-muted">Enter your cake message above (up to 30 characters) to enable Pre-order.</p>}
            </>
          )}
        </div>
      )}
      <div className="mt-auto pt-4">
        <button
          disabled={blocked}
          onClick={() => {
            const note = inscribe ? msg.trim() : undefined;
            const sizeLabel = p.sized ? `${sz.v} · ${sz.serves}` : undefined;
            add({ key: `preorder:${p.slug}:${sizeLabel ?? ""}:${note ?? ""}`, name: p.name, price, image: p.image, kind: "preorder", note, size: sizeLabel });
            flash();
            setMsg("");
            setInscribe(false);
          }}
          className={`inline-flex min-h-11 min-w-[6.5rem] items-center justify-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold text-canvas transition-colors duration-300 ease-silk disabled:cursor-not-allowed disabled:opacity-50 md:min-h-9 ${added ? "bg-matcha-dark" : "bg-matcha hover:bg-matcha-dark"}`}
        >
          {added ? <><Check size={14} weight="bold" aria-hidden /> Added</> : "Pre-order"}
        </button>
      </div>
    </article>
  );
}

function GiftCards() {
  const { add } = useCart();
  const [amt, setAmt] = useState(GIFT_CARD.amounts[1]);
  const [added, flash] = useAdded();
  return (
    <section id="gift-cards" aria-labelledby="h-gift-cards" className="pt-8">
      <div className="grid items-center gap-8 rounded-3xl bg-surface p-6 md:grid-cols-[1fr_1.2fr] md:p-10">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-white">
          <Image src={GIFT_CARD.image} alt={GIFT_CARD.alt} fill sizes="(min-width: 768px) 40vw, 90vw" className="object-contain p-6" />
        </div>
        <div>
          <h2 id="h-gift-cards" className="font-display text-4xl">Digital &amp; In-Store Gift Cards</h2>
          <p className="mt-3 text-muted">Emailed instantly or picked up at the counter. Good at all three cafes, never expires.</p>
          <div role="radiogroup" aria-label="Gift card amount" className="mt-6 grid grid-cols-4 gap-2">
            {GIFT_CARD.amounts.map((a) => (
              <button
                key={a}
                role="radio"
                aria-checked={amt === a}
                onClick={() => setAmt(a)}
                className={`rounded-xl border py-3 font-display text-2xl tabular-nums transition-colors duration-300 ease-silk ${amt === a ? "border-matcha bg-matcha text-canvas" : "border-line bg-white hover:border-ink"}`}
              >
                ${a}
              </button>
            ))}
          </div>
          <button
            onClick={() => {
              add({ key: `preorder:gift-card:${amt}`, name: `Gift Card ${money(amt)}`, price: amt, image: GIFT_CARD.image, kind: "preorder" });
              flash();
            }}
            className={`mt-5 inline-flex min-h-11 items-center gap-2 rounded-full px-6 py-3 font-semibold text-canvas transition-colors duration-300 ease-silk ${added ? "bg-matcha-dark" : "bg-matcha hover:bg-matcha-dark"}`}
          >
            {added ? <><Check size={16} weight="bold" aria-hidden /> Added</> : <><Gift size={18} weight="light" aria-hidden /> Add {money(amt)} gift card</>}
          </button>
        </div>
      </div>
    </section>
  );
}

export function OrderHub() {
  const { settings, setSettings } = useCart();
  const [gift, setGift] = useState(false);
  const view: View = gift ? "gift" : settings.mode;
  const loc = LOCATIONS.find((l) => l.slug === settings.location)!;
  const sameDay = MENU.filter((m) => m.locations.includes(settings.location));
  const pick = (v: View) => {
    setGift(v === "gift");
    if (v !== "gift") setSettings({ mode: v });
  };

  return (
    <div className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
      <div role="radiogroup" aria-label="Order type" className="grid grid-cols-3 gap-1 rounded-full border border-line bg-white p-1 sm:inline-grid">
        {VIEWS.map(({ v, label }) => (
          <button
            key={v}
            role="radio"
            aria-checked={view === v}
            onClick={() => pick(v)}
            className={`relative min-h-11 whitespace-nowrap rounded-full px-2 text-sm font-semibold transition-colors duration-300 ease-silk sm:px-6 ${view === v ? "text-canvas" : "text-muted hover:text-ink"}`}
          >
            {view === v && <motion.span layoutId="order-mode-pill" className="absolute inset-0 rounded-full bg-matcha" transition={SPRING} />}
            <span className="relative">{label}</span>
          </button>
        ))}
      </div>
      <p className="mt-3 text-sm text-muted">{VIEWS.find((x) => x.v === view)!.note}</p>

      {view !== "gift" && (
        <div className="relative z-30 mt-5 flex flex-wrap items-center gap-3 text-sm">
          <label htmlFor="order-loc" className="font-medium">{view === "preorder" ? "Pickup cafe" : "Ordering from"}</label>
          <SelectMenu
            id="order-loc"
            variant="pill"
            value={settings.location}
            onChange={(v) => setSettings({ location: v as LocationSlug })}
            options={locationOptions}
            icon={<MapPin size={16} weight="light" />}
            ariaLabel={view === "preorder" ? "Pickup cafe" : "Ordering from"}
          />
          {view === "preorder" && <span className="text-muted tabular-nums">Pickup {fmtTime("11:00")} to {fmtTime("18:00")} daily at {loc.short}</span>}
          {view === "same-day" && <span className="ml-auto"><TextLink href="/menu">Full menu with filters</TextLink></span>}
        </div>
      )}

      {view === "same-day" &&
        MENU_CATEGORIES.filter((c) => sameDay.some((m) => m.category === c)).map((c) => (
          <MenuSection key={`${settings.location}-${c}`} category={c} items={sameDay.filter((m) => m.category === c)} />
        ))}

      {view === "preorder" && (
        <>
          <nav aria-label="Jump to section" className="sticky top-16 z-20 -mx-5 mt-6 border-b border-line bg-canvas/90 px-5 py-3 backdrop-blur-md md:top-20 md:-mx-8 md:px-8">
            <ul className="no-scrollbar flex gap-2 overflow-x-auto">
              {GROUPS.map(({ g, id }) => (
                <li key={id} className="shrink-0">
                  <a href={`#${id}`} className="flex min-h-11 items-center rounded-full border border-line bg-white px-4 text-sm font-medium transition-colors duration-300 ease-silk hover:border-ink md:min-h-10">
                    {g}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          {GROUPS.map(({ g, id }) => (
            <section key={g} id={id} aria-labelledby={`h-${id}`} className="scroll-mt-40 pt-14">
              <h2 id={`h-${id}`} className="font-display text-4xl">{g}</h2>
              <div className={`mt-8 ${GRID}`}>
                {PREORDER.filter((p) => p.group === g).map((p) => <PreorderCard key={p.slug} p={p} />)}
              </div>
            </section>
          ))}
        </>
      )}

      {view === "gift" && <GiftCards />}
    </div>
  );
}
