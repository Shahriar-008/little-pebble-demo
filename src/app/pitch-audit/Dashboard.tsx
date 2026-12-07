"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "@phosphor-icons/react";
import { CATEGORIES, ISSUES, type Category } from "./issues";
import { money, roi } from "@/lib/calc";
import { AnimatedNumber, SPRING } from "@/components/MotionPrimitives";

const PRESETS = [
  { label: "Conservative · 1 Café", v: { orders: 600, ticket: 28, commission: 25, shift: 20 } },
  { label: "All 3 Cafés · Typical", v: { orders: 1200, ticket: 28, commission: 28, shift: 35 } },
  { label: "Peak Weekend Volume", v: { orders: 2000, ticket: 28, commission: 30, shift: 50 } },
];

function Slider({ label, value, set, min, max, step = 1, fmt }: { label: string; value: number; set: (n: number) => void; min: number; max: number; step?: number; fmt: (n: number) => string }) {
  return (
    <label className="block text-sm">
      <span className="mb-2 flex justify-between font-medium">{label}<span className="tabular-nums">{fmt(value)}</span></span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => set(+e.target.value)} className="w-full" />
    </label>
  );
}

export function IssueTracker() {
  const [cat, setCat] = useState<Category | "All">("All");
  const list = ISSUES.filter((i) => cat === "All" || i.cat === cat);
  return (
    <>
      <div role="tablist" aria-label="Issue category" className="flex flex-wrap gap-2">
        {(["All", ...CATEGORIES] as const).map((c) => (
          <button key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)} className={`relative rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-300 ease-silk ${cat === c ? "border-ink text-canvas" : "border-line text-muted hover:text-ink"}`}>
            {cat === c && <motion.span layoutId="audit-tab" className="absolute inset-0 rounded-full bg-ink" transition={SPRING} />}
            <span className="relative">{c} <span className="tabular-nums opacity-70">{c === "All" ? ISSUES.length : ISSUES.filter((i) => i.cat === c).length}</span></span>
          </button>
        ))}
      </div>
      <ul className="mt-8 space-y-4">
        {list.map((i) => (
          <li key={i.title} className="rounded-2xl border border-line bg-white p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h3 className="font-display text-2xl">{i.title}</h3>
              <span className={`text-xs font-semibold uppercase tracking-wide ${i.impact === "High" ? "text-berry" : "text-muted"}`}>{i.impact} impact · {i.cat}</span>
            </div>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div className="rounded-xl bg-[#f7ecee] p-4 text-sm"><p className="mb-1 font-semibold text-berry">Live site today</p><p className="text-ink/85">{i.before}</p></div>
              <div className="rounded-xl bg-[#e8efe9] p-4 text-sm"><p className="mb-1 font-semibold text-matcha">In the redesign</p><p className="text-ink/85">{i.after}</p></div>
            </div>
            <Link href={i.href} className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-matcha underline-offset-4 hover:underline">
              View fix in demo <ArrowUpRight size={14} weight="light" aria-hidden />
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

export function RoiCalculator() {
  const [orders, setOrders] = useState(1200);
  const [ticket, setTicket] = useState(28);
  const [commission, setCommission] = useState(28);
  const [shift, setShift] = useState(35);
  const r = roi({ orders, ticket, commission, shift });
  const preset = (v: (typeof PRESETS)[number]["v"]) => {
    setOrders(v.orders);
    setTicket(v.ticket);
    setCommission(v.commission);
    setShift(v.shift);
  };
  const isOn = (v: (typeof PRESETS)[number]["v"]) => v.orders === orders && v.ticket === ticket && v.commission === commission && v.shift === shift;
  return (
    <div className="grid gap-8 rounded-3xl bg-white p-6 md:p-10 lg:grid-cols-2">
      <div className="space-y-6">
        <div className="flex flex-wrap gap-2" aria-label="Scenario presets">
          {PRESETS.map((p) => (
            <button key={p.label} aria-pressed={isOn(p.v)} onClick={() => preset(p.v)} className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-300 ease-silk ${isOn(p.v) ? "border-matcha bg-matcha text-canvas" : "border-line text-muted hover:border-ink hover:text-ink"}`}>
              {p.label}
            </button>
          ))}
        </div>
        <Slider label="Monthly delivery-app orders (all 3 cafes)" value={orders} set={setOrders} min={100} max={5000} step={50} fmt={(n) => n.toLocaleString("en-CA")} />
        <Slider label="Average ticket" value={ticket} set={setTicket} min={10} max={60} fmt={(n) => money(n)} />
        <Slider label="App commission" value={commission} set={setCommission} min={25} max={30} fmt={(n) => `${n}%`} />
        <Slider label="Share moved to direct ordering" value={shift} set={setShift} min={0} max={100} step={5} fmt={(n) => `${n}%`} />
      </div>
      <div className="flex flex-col justify-center rounded-2xl bg-matcha p-8 text-canvas">
        <p className="text-sm text-canvas/80">Commission kept every month</p>
        <p className="font-display text-6xl tabular-nums"><AnimatedNumber value={r.monthly} format={money} /></p>
        <p className="mt-6 text-sm text-canvas/80">Commission kept every year</p>
        <p className="font-display text-5xl tabular-nums"><AnimatedNumber value={r.annual} format={money} /></p>
        <p className="mt-6 text-xs text-canvas/75">
          {orders.toLocaleString("en-CA")} orders x {money(ticket)} x {commission}% x {shift}% shifted. Excludes payment processing (about 3%) and any delivery cost the cafe chooses to absorb.
        </p>
      </div>
    </div>
  );
}
