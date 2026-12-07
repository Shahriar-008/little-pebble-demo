"use client";

import Image from "next/image";
import Link from "next/link";
import { Fragment, useEffect, useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { Plus, Check, CheckCircle, ArrowUpRight } from "@phosphor-icons/react";
import { useCart, type Line } from "./CartContext";
import { money } from "@/lib/calc";
import { SILK_EASE } from "./MotionPrimitives";

export function PageIntro({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="mx-auto max-w-7xl px-5 pb-10 pt-28 md:px-8 md:pt-36">
      <h1 className="max-w-3xl font-display text-5xl font-medium leading-[1.02] tracking-tight md:text-7xl">{title}</h1>
      {children && <div className="mt-5 max-w-2xl text-lg text-muted">{children}</div>}
    </div>
  );
}

/** Shows "Added ✓" for 1.2s after a click. */
export function useAdded() {
  const [added, setAdded] = useState(false);
  useEffect(() => {
    if (!added) return;
    const t = setTimeout(() => setAdded(false), 1200);
    return () => clearTimeout(t);
  }, [added]);
  return [added, () => setAdded(true)] as const;
}

export function AddButton({ line, label = "Add", className = "" }: { line: Omit<Line, "qty">; label?: string; className?: string }) {
  const { add } = useCart();
  const [added, flash] = useAdded();
  return (
    <button
      onClick={() => {
        add(line);
        flash();
      }}
      aria-label={added ? `${line.name} added to cart` : `Add ${line.name} to cart`}
      className={`inline-flex min-h-11 min-w-[5.5rem] items-center justify-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold text-canvas transition-colors duration-300 ease-silk md:min-h-9 ${added ? "bg-matcha-dark" : "bg-matcha hover:bg-matcha-dark"} ${className}`}
    >
      {added ? <><Check size={14} weight="bold" aria-hidden /> Added</> : <><Plus size={14} weight="bold" aria-hidden /> {label}</>}
    </button>
  );
}

export function ProductCard({ id, name, desc, price, image, alt, kind, from }: { id: string; name: string; desc: string; price: number; image: string; alt: string; kind: Line["kind"]; from?: boolean }) {
  return (
    <article className="group flex h-full flex-col">
      <Mat className="aspect-[4/5]">
        <Image src={image} alt={alt} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover transition-transform duration-700 ease-silk group-hover:scale-[1.03]" />
      </Mat>
      <div className="mt-3 flex flex-col gap-1 sm:mt-4 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
        <h3 className="font-display text-xl leading-tight sm:text-2xl">{name}</h3>
        <p className="shrink-0 text-sm font-semibold tabular-nums sm:pt-1">{from && <span className="font-normal text-muted">from </span>}{money(price)}</p>
      </div>
      <p className="mt-1 text-sm text-muted">{desc}</p>
      <div className="mt-auto pt-4">
        <AddButton line={{ key: `${kind}:${id}`, name, price, image, kind }} />
      </div>
    </article>
  );
}

/** Machined "gallery mat" around a photo, with a faint warm veil so real and generated shots read as one shoot. */
export function Mat({ className = "", children }: { className?: string; children: ReactNode }) {
  return (
    <div className="rounded-[1.35rem] bg-ink/[0.03] p-1.5 ring-1 ring-ink/[0.06]">
      <div className={`relative overflow-hidden rounded-[1rem] bg-surface after:pointer-events-none after:absolute after:inset-0 after:bg-[#2B1D12]/[0.035] ${className}`}>{children}</div>
    </div>
  );
}

/** Nested circular arrow for button-in-button CTAs. Parent needs `group`. */
export function CtaArrow({ className = "bg-ink/10" }: { className?: string }) {
  return (
    <span aria-hidden className={`grid size-8 shrink-0 place-items-center rounded-full transition-transform duration-300 ease-silk group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${className}`}>
      <ArrowUpRight size={16} weight="light" />
    </span>
  );
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="group relative inline-flex min-h-11 items-center gap-1.5 font-semibold transition-colors duration-300 ease-silk hover:text-matcha before:absolute before:inset-x-0 before:bottom-2 before:h-px before:bg-current before:opacity-30 after:absolute after:inset-x-0 after:bottom-2 after:h-px after:origin-left after:scale-x-0 after:bg-matcha after:transition-transform after:duration-500 after:ease-silk hover:after:scale-x-100"
    >
      {children}
      <ArrowUpRight size={14} weight="light" aria-hidden className="transition-transform duration-300 ease-silk group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </Link>
  );
}

let seq = 2047;
/** Sequential receipt codes: #LP-2048, #LP-2049 ... */
export const nextCode = () => `#LP-${++seq}`;

export function Receipt({ title, code, meta, items, total, onReset }: { title: string; code: string; meta: [string, ReactNode][]; items: [string, string][]; total: string; onReset: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, ease: SILK_EASE }}
      className="relative mx-auto w-full max-w-md rounded-3xl border border-line bg-white p-6 text-left text-ink shadow-[0_24px_60px_-30px_rgb(28_23_20/0.35)] md:p-8"
      role="status"
    >
      <span aria-hidden className="pointer-events-none absolute right-5 top-5 size-28 bg-ink/[0.05] [mask:url(/images/logo-mark.png)_center/contain_no-repeat]" />
      <div className="relative flex items-start justify-between gap-4 border-b-[3px] border-double border-line pb-5">
        <div>
          <h2 className="text-sm font-medium text-muted">{title}</h2>
          <p className="font-display text-4xl">{code}</p>
        </div>
        <CheckCircle size={36} weight="light" className="shrink-0 text-matcha" aria-hidden />
      </div>
      <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-sm">
        {meta.map(([k, v]) => (
          <Fragment key={k}>
            <dt className="text-muted">{k}</dt>
            <dd className="text-right font-medium">{v}</dd>
          </Fragment>
        ))}
      </dl>
      <div aria-hidden className="relative -mx-6 mt-5 border-t border-dashed border-line md:-mx-8">
        <span className="absolute -left-3 top-0 size-6 -translate-y-1/2 rounded-full border border-line bg-canvas [clip-path:inset(0_0_0_50%)]" />
        <span className="absolute -right-3 top-0 size-6 -translate-y-1/2 rounded-full border border-line bg-canvas [clip-path:inset(0_50%_0_0)]" />
      </div>
      <ul className="mt-5 space-y-2 text-sm tabular-nums">
        {items.map(([k, v], i) => (
          <li key={i} className="flex justify-between gap-4">
            <span className="min-w-0">{k}</span>
            <span className="shrink-0 tabular-nums">{v}</span>
          </li>
        ))}
      </ul>
      <div className="mt-5 flex items-baseline justify-between border-t border-line pt-4">
        <span className="font-semibold">Total</span>
        <span className="font-display text-3xl tabular-nums">{total}</span>
      </div>
      <p className="mt-5 text-xs text-muted">Interactive pitch preview · live payment &amp; POS sync connects in production</p>
      <button type="button" onClick={onReset} className="mt-5 w-full rounded-full border border-ink py-3 text-sm font-semibold transition-colors duration-300 ease-silk hover:bg-ink hover:text-canvas">
        Reset / New Request
      </button>
    </motion.div>
  );
}
