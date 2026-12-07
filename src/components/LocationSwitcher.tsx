"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { MapPin, Phone, ArrowRight } from "@phosphor-icons/react";
import { LOCATIONS } from "@/lib/data";
import { fmtTime } from "@/lib/calc";
import { OpenBadge } from "./OpenBadge";
import { useCart } from "./CartContext";
import { SPRING } from "./MotionPrimitives";
import { Mat } from "./ui";

const DAY = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function LocationSwitcher() {
  const [i, setI] = useState(0);
  const { setSettings } = useCart();
  const router = useRouter();
  const l = LOCATIONS[i];

  return (
    <div>
      <div role="tablist" aria-label="Choose a cafe" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:px-0">
        {LOCATIONS.map((x, n) => (
          <button
            key={x.slug}
            role="tab"
            id={`tab-${x.slug}`}
            aria-selected={n === i}
            aria-controls="loc-panel"
            onClick={() => setI(n)}
            className={`relative min-h-11 shrink-0 whitespace-nowrap rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors duration-300 ease-silk ${n === i ? "border-ink text-canvas" : "border-line text-muted hover:border-ink hover:text-ink"}`}
          >
            {n === i && <motion.span layoutId="location-pill" className="absolute inset-0 rounded-full bg-ink" transition={SPRING} />}
            <span className="relative">{x.short}</span>
          </button>
        ))}
      </div>

      <div id="loc-panel" role="tabpanel" aria-labelledby={`tab-${l.slug}`} className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
        <Mat className="aspect-[4/3]">
          <AnimatePresence initial={false}>
            <motion.div key={l.slug} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
              <Image src={l.image} alt={l.imageAlt} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
            </motion.div>
          </AnimatePresence>
        </Mat>
        <div className="flex flex-col">
          <OpenBadge hours={l.hours} className="self-start" />
          <h3 className="mt-5 font-display text-4xl leading-tight md:text-5xl">{l.name}</h3>
          <p className="mt-3 text-muted">{l.blurb}</p>
          <div className="mt-6 space-y-2 text-sm">
            <p className="flex items-start gap-2"><MapPin size={18} weight="light" className="mt-0.5 shrink-0" aria-hidden /> {l.street}, Toronto, ON {l.postal}</p>
            <p className="flex items-center gap-2"><Phone size={18} weight="light" className="shrink-0" aria-hidden /> <a href={`tel:${l.tel}`} className="tabular-nums underline-offset-4 hover:underline">{l.phone}</a></p>
          </div>
          <dl className="mt-6 grid grid-cols-[3rem_1fr] gap-y-1 text-sm tabular-nums">
            {l.hours.map(([o, c], d) => (
              <div key={d} className="contents">
                <dt className="text-muted">{DAY[d]}</dt>
                <dd>{fmtTime(o)} to {fmtTime(c)}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <button
              onClick={() => {
                setSettings({ location: l.slug, mode: "same-day" });
                router.push("/menu");
              }}
              className="inline-flex items-center gap-2 rounded-full bg-matcha px-6 py-3 font-semibold text-canvas transition-colors duration-300 ease-silk hover:bg-matcha-dark"
            >
              Order from this cafe <ArrowRight size={16} weight="light" aria-hidden />
            </button>
            <Link href={`/locations/${l.slug}`} className="inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4">Visit page</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
