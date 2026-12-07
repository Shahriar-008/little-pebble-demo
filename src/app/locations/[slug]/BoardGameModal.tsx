"use client";

import { useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { X, DiceFive } from "@phosphor-icons/react";
import { money, fmtTime } from "@/lib/calc";
import { Field, useOverlay } from "@/components/CartContext";
import { CtaArrow, Receipt, nextCode } from "@/components/ui";
import { useIsoDateIn } from "@/components/OpenBadge";
import { SILK_EASE } from "@/components/MotionPrimitives";

const RATE = 8;
const GAMES = ["Strategy", "Party", "Co-op", "Classic", "Teach us something new"];
const noop = () => () => {};
type Done = { code: string; when: string; size: number; prefs: string[] };

export function BoardGameModal() {
  const [open, setOpen] = useState(false);
  const [size, setSize] = useState(4);
  const [prefs, setPrefs] = useState<string[]>([]);
  const [done, setDone] = useState<Done | null>(null);
  const today = useIsoDateIn(0);
  const mounted = useSyncExternalStore(noop, () => true, () => false);
  const close = () => setOpen(false);
  useOverlay(open, close);

  return (
    <>
      <button
        onClick={() => {
          setDone(null);
          setOpen(true);
        }}
        className="group inline-flex items-center gap-3 rounded-full bg-matcha py-2 pl-6 pr-2 font-semibold text-canvas transition-colors duration-300 ease-silk hover:bg-matcha-dark"
      >
        <DiceFive size={20} weight="light" aria-hidden /> Reserve a games table
        <CtaArrow className="ml-1 bg-canvas/15" />
      </button>
      {mounted &&
        createPortal(
          <AnimatePresence>
            {open && (
              <div className="fixed inset-0 z-50 grid place-items-center overflow-y-auto p-4">
                <motion.div className="fixed inset-0 bg-ink/45 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close} aria-hidden />
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="bg-title"
                  className="relative w-full max-w-[34rem] rounded-3xl bg-canvas text-ink shadow-2xl"
                  initial={{ opacity: 0, scale: 0.96, y: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 8 }}
                  transition={{ duration: 0.35, ease: SILK_EASE }}
                >
                  <div className="flex items-center justify-between border-b border-line px-6 py-4">
                    <h2 id="bg-title" className="font-display text-3xl">{done ? "Table held" : "Reserve a games table"}</h2>
                    <button autoFocus onClick={close} aria-label="Close reservation" className="grid size-11 place-items-center rounded-full transition-colors duration-300 ease-silk hover:bg-surface">
                      <X size={22} weight="light" />
                    </button>
                  </div>
                  {done ? (
                    <div className="p-6">
                      <Receipt
                        title="Reservation request"
                        code={done.code}
                        meta={[["Cafe", "540 College St."], ["When", done.when], ["Party", `${done.size} guests`]]}
                        items={[[`Game fee, ${done.size} × ${money(RATE)}`, money(done.size * RATE)], ...(done.prefs.length ? [["Games", done.prefs.join(", ")] as [string, string]] : [])]}
                        total={money(done.size * RATE)}
                        onReset={() => {
                          setDone(null);
                          setPrefs([]);
                          setSize(4);
                        }}
                      />
                    </div>
                  ) : (
                    <form
                      className="space-y-4 p-6"
                      onSubmit={(e) => {
                        e.preventDefault();
                        const f = new FormData(e.currentTarget);
                        const day = new Date(`${f.get("date")}T12:00:00`).toLocaleDateString("en-CA", { weekday: "short", month: "short", day: "numeric" });
                        setDone({ code: nextCode(), when: `${day}, ${fmtTime(String(f.get("time")))}`, size, prefs });
                      }}
                    >
                      <label className="block text-sm">
                        <span className="mb-1.5 flex justify-between font-medium">
                          Party size <span className="tabular-nums">{size} guests</span>
                        </span>
                        <input type="range" min={2} max={10} value={size} onChange={(e) => setSize(+e.target.value)} className="w-full" />
                      </label>
                      <div className="grid grid-cols-2 gap-3">
                        <Field label="Date" name="date" type="date" min={today} required />
                        <Field label="Time" name="time" type="time" min="10:00" max="21:00" step={1800} required />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <Field label="Name" name="name" autoComplete="name" required />
                        <Field label="Mobile" name="tel" type="tel" autoComplete="tel" required />
                      </div>
                      <fieldset>
                        <legend className="mb-2 text-sm font-medium">Games you like</legend>
                        <div className="flex flex-wrap gap-2">
                          {GAMES.map((g) => (
                            <button
                              type="button"
                              key={g}
                              aria-pressed={prefs.includes(g)}
                              onClick={() => setPrefs(prefs.includes(g) ? prefs.filter((x) => x !== g) : [...prefs, g])}
                              className={`rounded-full border px-3 py-1.5 text-sm transition-colors duration-300 ease-silk ${prefs.includes(g) ? "border-matcha bg-matcha text-canvas" : "border-line text-muted hover:text-ink"}`}
                            >
                              {g}
                            </button>
                          ))}
                        </div>
                      </fieldset>
                      <div className="flex items-center justify-between rounded-2xl bg-surface px-4 py-3 text-sm tabular-nums">
                        <span className="text-muted">Game fee: {size} × {money(RATE)} per person</span>
                        <span className="font-semibold">{money(size * RATE)}</span>
                      </div>
                      <button className="w-full rounded-full bg-matcha py-3.5 font-semibold text-canvas transition-colors duration-300 ease-silk hover:bg-matcha-dark">Request table</button>
                    </form>
                  )}
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}
