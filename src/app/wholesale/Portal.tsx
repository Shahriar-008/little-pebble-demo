"use client";

import { useState } from "react";
import { LOCATIONS, WHOLESALE, WHOLESALE_QTYS } from "@/lib/data";
import { money, wholesaleTotal } from "@/lib/calc";
import { Field } from "@/components/CartContext";
import { Receipt, nextCode } from "@/components/ui";
import { AnimatedNumber } from "@/components/MotionPrimitives";

type Key = `${(typeof WHOLESALE)[number]["id"]}:${"baked" | "frozen"}`;

export function Portal() {
  const [qty, setQty] = useState<Record<string, number>>({});
  const [sent, setSent] = useState<{ code: string; cafe: string; pay: string } | null>(null);
  const rows = WHOLESALE.flatMap((w) => (["baked", "frozen"] as const).map((form) => ({ key: `${w.id}:${form}` as Key, name: w.name, form, unit: w[form] })));
  const total = wholesaleTotal(rows.map((r) => ({ qty: qty[r.key] ?? 0, unit: r.unit })));
  const pieces = rows.reduce((n, r) => n + (qty[r.key] ?? 0), 0);

  if (sent)
    return (
      <Receipt
        title="Wholesale order request"
        code={sent.code}
        meta={[["Pickup cafe", sent.cafe], ["Pickup", "Wednesday, 12 to 7:45 PM"], ["Payment", sent.pay]]}
        items={rows.filter((r) => qty[r.key]).map((r) => [`${qty[r.key]} × ${r.name} (${r.form})`, money(qty[r.key] * r.unit)])}
        total={`${money(total)} + HST`}
        onReset={() => {
          setSent(null);
          setQty({});
        }}
      />
    );

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        setSent({ code: nextCode(), cafe: String(f.get("loc")).split(",")[0], pay: String(f.get("pay")) });
      }} className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
      <div className="min-w-0 space-y-8">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[22rem] text-left text-sm tabular-nums">
            <caption className="sr-only">Wholesale croissant order</caption>
            <thead className="text-muted">
              <tr className="border-b border-line">
                <th scope="col" className="py-3 font-medium">Item</th>
                <th scope="col" className="py-3 font-medium">Unit</th>
                <th scope="col" className="py-3 font-medium">Quantity</th>
                <th scope="col" className="py-3 text-right font-medium">Line</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.key} className="border-b border-line">
                  <th scope="row" className="py-4 font-semibold">{r.name} <span className="block text-xs font-normal capitalize text-muted">{r.form}</span></th>
                  <td className="py-4">{money(r.unit)}</td>
                  <td className="py-4">
                    <select
                      aria-label={`${r.name} ${r.form} quantity`}
                      value={qty[r.key] ?? 0}
                      onChange={(e) => setQty({ ...qty, [r.key]: +e.target.value })}
                      className="min-h-11 rounded-lg border border-line bg-white px-3 py-2"
                    >
                      {WHOLESALE_QTYS.map((n) => <option key={n} value={n}>{n} pcs</option>)}
                    </select>
                  </td>
                  <td className="py-4 text-right">{money((qty[r.key] ?? 0) * r.unit)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Business name" name="biz" autoComplete="organization" required />
          <Field label="Contact email" name="email" type="email" autoComplete="email" required />
          <label className="block text-sm">
            <span className="mb-1.5 block font-medium">Wednesday pickup cafe</span>
            <select name="loc" className="min-h-11 w-full rounded-xl border border-line bg-white px-3 py-2.5">
              {LOCATIONS.map((l) => <option key={l.slug}>{l.short}, {l.street}</option>)}
            </select>
          </label>
          <label className="block text-sm">
            <span className="mb-1.5 block font-medium">Payment</span>
            <select name="pay" className="min-h-11 w-full rounded-xl border border-line bg-white px-3 py-2.5">
              <option>E-transfer</option>
              <option>Cheque</option>
              <option>Cash at pickup</option>
            </select>
          </label>
        </div>
      </div>

      <aside className="h-fit space-y-4 rounded-3xl bg-ink p-8 text-canvas lg:sticky lg:top-28">
        <h2 className="font-display text-3xl">This week&apos;s order</h2>
        <p className="font-display text-5xl tabular-nums"><AnimatedNumber value={total} format={money} /></p>
        <p className="text-sm text-canvas/75 tabular-nums">{pieces} pieces, before HST</p>
        <ul className="space-y-1.5 border-t border-canvas/20 pt-4 text-sm text-canvas/85">
          <li>Order cutoff: Friday, 6 PM</li>
          <li>Pickup: Wednesday, 12:00 PM to 7:45 PM</li>
          <li>Minimum 30 pieces per item you choose</li>
        </ul>
        <button disabled={pieces === 0} className="w-full rounded-full bg-canvas py-3.5 font-semibold text-ink transition-colors duration-300 ease-silk hover:bg-surface disabled:cursor-not-allowed disabled:opacity-50">
          Send order request
        </button>
      </aside>
    </form>
  );
}
