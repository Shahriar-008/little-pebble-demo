"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useAnimate, useReducedMotion } from "motion/react";
import { List, X, ShoppingBag, Phone } from "@phosphor-icons/react";
import { LOCATIONS } from "@/lib/data";
import { useCart, useOverlay } from "./CartContext";
import { OpenBadge } from "./OpenBadge";
import { SILK_EASE } from "./MotionPrimitives";

const NAV = [
  { href: "/locations", label: "Locations" },
  { href: "/menu", label: "Menu" },
  { href: "/order", label: "Order Online" },
  { href: "/catering", label: "Catering" },
  { href: "/wholesale", label: "Wholesale" },
];

export function Header() {
  const path = usePathname();
  const { count, openCart } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  useOverlay(menu, () => setMenu(false));
  const [badge, animateBadge] = useAnimate<HTMLSpanElement>();
  const prevCount = useRef(count);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (count > prevCount.current && !reduce) animateBadge(badge.current, { scale: [1, 1.22, 1] }, { duration: 0.35, ease: SILK_EASE });
    prevCount.current = count;
  }, [count, reduce, animateBadge, badge]);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const overlay = path === "/" && !scrolled;

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-[background-color,border-color,box-shadow,color] duration-500 ease-silk ${
        overlay
          ? "border-transparent bg-transparent text-canvas"
          : scrolled
            ? "border-line bg-canvas/94 text-ink shadow-[0_10px_30px_-18px_rgb(28_23_20/0.22)] backdrop-blur-md"
            : "border-line bg-canvas text-ink"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 md:h-20 md:px-8">
        <Link href="/" className="flex items-center gap-2.5" aria-label="Little Pebbles home">
          <span aria-hidden className="size-7 shrink-0 bg-current [mask:url(/images/logo-mark.png)_center/contain_no-repeat] md:size-8" />
          <span className="whitespace-nowrap font-display text-xl font-semibold tracking-tight sm:text-2xl">Little Pebbles</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 text-sm font-medium lg:flex">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={path === n.href || path.startsWith(`${n.href}/`) ? "page" : undefined}
              className="whitespace-nowrap opacity-90 transition-opacity duration-300 ease-silk hover:opacity-100 aria-[current=page]:underline aria-[current=page]:underline-offset-8"
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <button
            onClick={openCart}
            aria-label={`Cart, ${count} items`}
            className={`flex min-h-11 items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-300 ease-silk ${overlay ? "bg-canvas text-ink hover:bg-surface" : "bg-matcha text-canvas hover:bg-matcha-dark"}`}
          >
            <ShoppingBag size={18} weight="light" aria-hidden />
            <span className="hidden sm:inline">Cart</span> <span ref={badge} className="inline-block tabular-nums">({count})</span>
          </button>
          <button onClick={() => setMenu(true)} aria-label="Open menu" aria-expanded={menu} className="grid size-11 place-items-center rounded-full lg:hidden">
            <List size={26} weight="light" />
          </button>
        </div>
      </div>
    </header>

      <AnimatePresence>
        {menu && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div className="absolute inset-0 bg-ink/40 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMenu(false)} aria-hidden />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Site menu"
              className="absolute inset-y-0 right-0 flex w-full max-w-sm flex-col overflow-y-auto bg-ink text-canvas"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.45, ease: SILK_EASE }}
            >
              <div className="flex h-16 shrink-0 items-center justify-between px-5">
                <span className="font-display text-2xl font-semibold">Little Pebbles</span>
                <button autoFocus onClick={() => setMenu(false)} aria-label="Close menu" className="grid size-11 place-items-center rounded-full bg-canvas text-ink">
                  <X size={22} weight="light" />
                </button>
              </div>
              <motion.nav
                aria-label="Mobile"
                className="flex flex-col px-5 pt-4"
                initial="hidden"
                animate="show"
                variants={{ hidden: {}, show: { transition: { staggerChildren: 0.045, delayChildren: 0.1 } } }}
              >
                {NAV.map((n) => (
                  <motion.div key={n.href} variants={{ hidden: { opacity: 0, x: 16 }, show: { opacity: 1, x: 0, transition: { duration: 0.4, ease: SILK_EASE } } }}>
                    <Link href={n.href} onClick={() => setMenu(false)} className="block border-b border-canvas/15 py-3.5 font-display text-4xl">
                      {n.label}
                    </Link>
                  </motion.div>
                ))}
              </motion.nav>
              <div className="mt-auto space-y-5 px-5 pb-8 pt-8">
                <ul className="space-y-3 text-sm">
                  {LOCATIONS.map((l) => (
                    <li key={l.slug} className="flex flex-wrap items-center justify-between gap-2">
                      <a href={`tel:${l.tel}`} className="flex items-center gap-2 tabular-nums">
                        <Phone size={16} weight="light" aria-hidden /> {l.short} · {l.phone}
                      </a>
                      <OpenBadge hours={l.hours} />
                    </li>
                  ))}
                </ul>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => {
                      setMenu(false);
                      openCart();
                    }}
                    className="flex items-center justify-center gap-2 rounded-full border border-canvas/40 py-3.5 text-sm font-semibold"
                  >
                    <ShoppingBag size={18} weight="light" aria-hidden /> Cart <span className="tabular-nums">({count})</span>
                  </button>
                  <Link href="/order" onClick={() => setMenu(false)} className="flex items-center justify-center rounded-full bg-canvas py-3.5 text-sm font-semibold text-ink">
                    Order Direct
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
