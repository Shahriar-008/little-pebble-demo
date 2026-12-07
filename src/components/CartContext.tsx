"use client";

import { createContext, useContext, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Minus, Plus, X, Storefront, Moped, ShoppingBag, MapPin } from "@phosphor-icons/react";
import { LOCATIONS, locationOptions, type LocationSlug } from "@/lib/data";
import { cartTotals, money, fmtTime, pickupError } from "@/lib/calc";
import { useIsoDateIn } from "./OpenBadge";
import { Receipt, nextCode } from "./ui";
import { SelectMenu } from "./SelectMenu";
import { SILK_EASE } from "./MotionPrimitives";

export type Line = {
  key: string;
  name: string;
  price: number;
  qty: number;
  image?: string;
  kind: "cafe" | "preorder";
  note?: string;
  size?: string; // cake size metadata, e.g. `8" · Serves 10–14`
};
type Settings = { mode: "same-day" | "preorder"; fulfil: "pickup" | "delivery"; location: LocationSlug };
type State = { lines: Line[]; settings: Settings };

/* ---- tiny external store, persisted to localStorage ---- */
const KEY = "lp-cart-v1";
const EMPTY: State = { lines: [], settings: { mode: "same-day", fulfil: "pickup", location: "baldwin-village" } };
let state: State = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function read(): State {
  if (!loaded && typeof window !== "undefined") {
    loaded = true;
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) state = { ...EMPTY, ...JSON.parse(raw) };
    } catch {}
  }
  return state;
}
function write(next: State) {
  state = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {}
  listeners.forEach((l) => l());
}
const subscribe = (l: () => void) => (listeners.add(l), () => listeners.delete(l));

type Ctx = State & {
  count: number;
  add: (l: Omit<Line, "qty">, qty?: number) => void;
  setQty: (key: string, qty: number) => void;
  setSettings: (s: Partial<Settings>) => void;
  clear: () => void;
  openCart: () => void;
};
const CartCtx = createContext<Ctx | null>(null);

export function useCart() {
  const c = useContext(CartCtx);
  if (!c) throw new Error("useCart outside CartProvider");
  return c;
}

/** Escape closes, page scroll locks, focus returns to the opener. */
export function useOverlay(open: boolean, close: () => void) {
  const closeRef = useRef(close);
  useEffect(() => {
    closeRef.current = close;
  });
  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement as HTMLElement | null;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeRef.current();
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      opener?.focus?.();
    };
  }, [open]);
}

export function CartProvider({ children }: { children: ReactNode }) {
  const s = useSyncExternalStore(subscribe, read, () => EMPTY);
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState<{ name: string; id: number } | null>(null);
  useOverlay(open, () => setOpen(false));

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3500);
    return () => clearTimeout(t);
  }, [toast]);

  const ctx: Ctx = {
    ...s,
    count: s.lines.reduce((n, l) => n + l.qty, 0),
    add: (line, qty = 1) => {
      const cur = read();
      const hit = cur.lines.find((l) => l.key === line.key);
      const lines = hit
        ? cur.lines.map((l) => (l.key === line.key ? { ...l, qty: l.qty + qty } : l))
        : [...cur.lines, { ...line, qty }];
      write({ lines, settings: { ...cur.settings, mode: line.kind === "preorder" ? "preorder" : cur.settings.mode } });
      setToast({ name: line.name, id: Date.now() });
    },
    setQty: (key, qty) => {
      const cur = read();
      write({ ...cur, lines: qty <= 0 ? cur.lines.filter((l) => l.key !== key) : cur.lines.map((l) => (l.key === key ? { ...l, qty } : l)) });
    },
    setSettings: (p) => write({ ...read(), settings: { ...read().settings, ...p } }),
    clear: () => write({ ...read(), lines: [] }),
    openCart: () => {
      setToast(null);
      setOpen(true);
    },
  };

  return (
    <CartCtx.Provider value={ctx}>
      {children}
      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-50">
            <motion.div
              className="absolute inset-0 bg-ink/55"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setOpen(false)}
              aria-hidden
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Your order"
              className="absolute inset-y-0 right-0 w-full max-w-md bg-canvas text-ink shadow-2xl"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.5, ease: SILK_EASE }}
            >
              <CartPanel close={() => setOpen(false)} />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-5 z-40 flex justify-center px-4">
        <AnimatePresence>
          {toast && !open && (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 24 }}
              transition={{ duration: 0.4, ease: SILK_EASE }}
              className="pointer-events-auto flex max-w-full items-center gap-4 rounded-full bg-ink py-2 pl-5 pr-2 text-sm text-canvas shadow-xl"
            >
              <span className="min-w-0 truncate">Added {toast.name}</span>
              <button onClick={ctx.openCart} className="shrink-0 rounded-full bg-canvas px-4 py-2 font-semibold text-ink transition-colors duration-300 ease-silk hover:bg-surface">
                View bag
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </CartCtx.Provider>
  );
}

function Seg<T extends string>({ value, options, onChange, label }: { value: T; options: { v: T; label: ReactNode }[]; onChange: (v: T) => void; label: string }) {
  return (
    <div role="radiogroup" aria-label={label} className="grid grid-flow-col auto-cols-fr rounded-full bg-surface p-1 text-sm">
      {options.map((o) => (
        <button
          key={o.v}
          type="button"
          role="radio"
          aria-checked={value === o.v}
          onClick={() => onChange(o.v)}
          className={`relative flex items-center justify-center gap-1.5 rounded-full px-3 py-2 font-medium transition-colors duration-300 ease-silk ${value === o.v ? "text-canvas" : "text-muted hover:text-ink"}`}
        >
          {value === o.v && <motion.span layoutId={`seg-${label}`} className="absolute inset-0 -z-0 rounded-full bg-matcha" transition={{ type: "spring", stiffness: 320, damping: 32, mass: 0.9 }} />}
          <span className="relative flex items-center gap-1.5">{o.label}</span>
        </button>
      ))}
    </div>
  );
}

type Done = { code: string; cafe: string; when: string; items: [string, string][]; total: string; fulfil: string };

function CartPanel({ close }: { close: () => void }) {
  const { lines, settings, setQty, setSettings, clear } = useCart();
  const [step, setStep] = useState<"cart" | "checkout">("cart");
  const [done, setDone] = useState<Done | null>(null);
  const [slot, setSlot] = useState({ date: "", time: "" });
  const [err, setErr] = useState("");
  const [tried, setTried] = useState(false);
  const delivery = settings.fulfil === "delivery";
  const pre = settings.mode === "preorder";
  const t = cartTotals(lines, delivery);
  const loc = LOCATIONS.find((l) => l.slug === settings.location)!;
  const tomorrow = useIsoDateIn(1);

  const check = (next = slot) => pickupError({ mode: settings.mode, date: next.date, time: next.time, hours: loc.hours, now: new Date() });
  const update = (p: Partial<typeof slot>) => {
    const next = { ...slot, ...p };
    setSlot(next);
    if (tried) setErr(check(next));
  };

  if (done)
    return (
      <div className="flex h-full flex-col overflow-y-auto p-6">
        <div className="flex justify-end">
          <button onClick={close} aria-label="Close cart" className="grid size-11 place-items-center rounded-full transition-colors duration-300 ease-silk hover:bg-surface">
            <X size={22} weight="light" />
          </button>
        </div>
        <div className="my-auto py-6">
          <Receipt
            title="Order received"
            code={done.code}
            meta={[["Cafe", done.cafe], [done.fulfil, done.when]]}
            items={done.items}
            total={done.total}
            onReset={() => {
              setDone(null);
              setStep("cart");
              setSlot({ date: "", time: "" });
            }}
          />
        </div>
      </div>
    );

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-line px-6 py-4">
        <h2 className="font-display text-3xl">{step === "cart" ? "Your order" : "Checkout"}</h2>
        <button onClick={close} aria-label="Close cart" className="grid size-11 place-items-center rounded-full text-ink transition-colors duration-300 ease-silk hover:bg-surface">
          <X size={22} weight="light" />
        </button>
      </div>

      <div className="flex-1 space-y-5 overflow-y-auto px-6 py-6">
        <Seg label="Order timing" value={settings.mode} onChange={(mode) => { setSettings({ mode }); setErr(""); }} options={[{ v: "same-day", label: "Same day" }, { v: "preorder", label: "24h pre-order" }]} />
        <Seg
          label="Fulfilment"
          value={settings.fulfil}
          onChange={(fulfil) => setSettings({ fulfil })}
          options={[
            { v: "pickup", label: <><Storefront size={16} weight="light" aria-hidden /> Pickup</> },
            { v: "delivery", label: <><Moped size={16} weight="light" aria-hidden /> Delivery</> },
          ]}
        />
        <div className="text-sm">
          <label htmlFor="cart-loc" className="mb-1.5 block font-medium">{delivery ? "Delivered from" : "Pickup cafe"}</label>
          <SelectMenu
            id="cart-loc"
            variant="field"
            value={settings.location}
            onChange={(v) => setSettings({ location: v as LocationSlug })}
            options={locationOptions}
            icon={<MapPin size={16} weight="light" />}
            ariaLabel={delivery ? "Delivered from" : "Pickup cafe"}
          />
        </div>
        {pre && (
          <p className="rounded-xl bg-surface px-4 py-3 text-sm text-muted">
            Pre-orders need 24 hours notice. Pickup window {fmtTime("11:00")} to {fmtTime("18:00")} at the cafe you choose.
          </p>
        )}

        {lines.length === 0 ? (
          <div className="flex flex-col items-center gap-3 py-10 text-center text-muted">
            <ShoppingBag size={40} weight="light" aria-hidden />
            <p>Your order is empty.</p>
          </div>
        ) : step === "cart" ? (
          <ul className="divide-y divide-line">
            {lines.map((l) => (
              <li key={l.key} className="flex gap-4 py-4">
                {l.image ? (
                  <Image src={l.image} alt="" width={64} height={64} className="size-16 shrink-0 rounded-lg object-cover" />
                ) : (
                  <div className="size-16 shrink-0 rounded-lg bg-surface" aria-hidden />
                )}
                <div className="min-w-0 flex-1">
                  <p className="font-medium leading-snug">{l.name}</p>
                  {l.size && <p className="text-xs text-muted">{l.size}</p>}
                  {l.note && <p className="truncate text-xs text-muted">Inscription: &ldquo;{l.note}&rdquo;</p>}
                  <p className="text-sm text-muted tabular-nums">{money(l.price)}</p>
                </div>
                <div className="flex items-center gap-1 self-center">
                  <button onClick={() => setQty(l.key, l.qty - 1)} aria-label={`Remove one ${l.name}`} className="grid size-9 place-items-center rounded-full transition-colors duration-300 ease-silk hover:bg-surface"><Minus size={14} /></button>
                  <span className="w-6 text-center tabular-nums">{l.qty}</span>
                  <button onClick={() => setQty(l.key, l.qty + 1)} aria-label={`Add one ${l.name}`} className="grid size-9 place-items-center rounded-full transition-colors duration-300 ease-silk hover:bg-surface"><Plus size={14} /></button>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <form
            id="checkout"
            noValidate
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              setTried(true);
              const msg = check();
              setErr(msg);
              if (msg || !e.currentTarget.checkValidity()) {
                e.currentTarget.reportValidity();
                return;
              }
              const day = pre ? new Date(`${slot.date}T12:00:00`).toLocaleDateString("en-CA", { weekday: "short", month: "short", day: "numeric" }) : "Today";
              setDone({
                code: nextCode(),
                cafe: `${loc.short}`,
                fulfil: delivery ? "Delivery" : "Pickup",
                when: `${day}, ${fmtTime(slot.time)}`,
                items: [
                  ...lines.map((l): [string, string] => [`${l.qty} × ${l.name}${l.size ? ` (${l.size.split(" ·")[0]})` : ""}`, money(l.price * l.qty)]),
                  ...(delivery ? [["Local delivery", money(t.fee)] as [string, string]] : []),
                  ["HST (13%)", money(t.tax)],
                ],
                total: money(t.total),
              });
              clear();
            }}
          >
            <fieldset aria-describedby={err ? "slot-err" : undefined}>
              <legend className="mb-1.5 text-sm font-medium">{delivery ? "Delivery" : "Pickup"} {pre ? "day and time" : "time today"}</legend>
              <div className={`grid gap-2 ${pre ? "grid-cols-2" : "grid-cols-1"}`}>
                {pre && (
                  <input aria-label="Day" type="date" min={tomorrow} value={slot.date} onChange={(e) => update({ date: e.target.value })} aria-invalid={!!err} className="w-full rounded-xl border border-line bg-white px-3 py-2.5 aria-[invalid=true]:border-berry" />
                )}
                <input aria-label="Time" type="time" step={900} value={slot.time} onChange={(e) => update({ time: e.target.value })} aria-invalid={!!err} className="w-full rounded-xl border border-line bg-white px-3 py-2.5 aria-[invalid=true]:border-berry" />
              </div>
              {err && <p id="slot-err" className="mt-1.5 text-sm text-berry">{err}</p>}
            </fieldset>
            <Field label="Full name" name="name" autoComplete="name" required />
            <div className="grid grid-cols-2 gap-3">
              <Field label="Mobile" name="tel" type="tel" autoComplete="tel" required />
              <Field label="Email" name="email" type="email" autoComplete="email" required />
            </div>
            {delivery && <Field label="Delivery address (within 5 km)" name="address" autoComplete="street-address" required />}
          </form>
        )}
      </div>

      {lines.length > 0 && (
        <div className="space-y-3 border-t border-line px-6 py-5 text-sm tabular-nums">
          <Row k="Subtotal" v={money(t.subtotal)} />
          {delivery && <Row k="Local delivery" v={money(t.fee)} />}
          <Row k="HST (13%)" v={money(t.tax)} />
          <Row k={<span className="font-semibold">Total</span>} v={<span className="text-lg font-semibold">{money(t.total)}</span>} />
          {step === "cart" ? (
            <button onClick={() => setStep("checkout")} className="w-full rounded-full bg-matcha py-3.5 font-semibold text-canvas transition-colors duration-300 ease-silk hover:bg-matcha-dark">
              Continue to checkout
            </button>
          ) : (
            <div className="flex gap-3">
              <button onClick={() => setStep("cart")} className="rounded-full border border-line px-5 py-3.5 font-medium transition-colors duration-300 ease-silk hover:bg-surface">Back</button>
              <button form="checkout" className="flex-1 rounded-full bg-matcha py-3.5 font-semibold text-canvas transition-colors duration-300 ease-silk hover:bg-matcha-dark">
                Place order {money(t.total)}
              </button>
            </div>
          )}
          <p className="text-center text-xs text-muted">Ordering direct keeps 100% of your order with our bakers.</p>
        </div>
      )}
    </div>
  );
}

const Row = ({ k, v }: { k: ReactNode; v: ReactNode }) => (
  <div className="flex items-center justify-between">
    <span className="text-muted">{k}</span>
    <span>{v}</span>
  </div>
);

export function Field({ label, ...p }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block text-sm">
      <span className="mb-1.5 block font-medium">{label}</span>
      <input {...p} className="w-full rounded-xl border border-line bg-white px-3 py-2.5 text-ink placeholder:text-muted/70" />
    </label>
  );
}
