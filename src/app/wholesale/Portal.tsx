"use client";

import { useState } from "react";
import { CreditCard, MapPin } from "@phosphor-icons/react";
import { LOCATIONS, WHOLESALE, WHOLESALE_QTYS, locationOptions } from "@/lib/data";
import { money, wholesaleTotal } from "@/lib/calc";
import { Field } from "@/components/CartContext";
import { Receipt, nextCode } from "@/components/ui";
import { SelectMenu } from "@/components/SelectMenu";
import { AnimatedNumber } from "@/components/MotionPrimitives";

type Key = `${(typeof WHOLESALE)[number]["id"]}:${"baked" | "frozen"}`;

const QTY_OPTIONS = WHOLESALE_QTYS.map((n) => ({ value: String(n), label: `${n} pcs` }));

const PAY_OPTIONS = [
  { value: "E-transfer", label: "E-transfer" },
  { value: "Cheque", label: "Cheque" },
  { value: "Cash at pickup", label: "Cash at pickup" },
];

export function Portal() {
  const [qty, setQty] = useState<Record<string, number>>({});
  const [locSlug, setLocSlug] = useState<string>(LOCATIONS[0].slug);
  const [pay, setPay] = useState("E-transfer");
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
        const cafe = LOCATIONS.find((l) => l.slug === f.get("loc"))?.label ?? String(f.get("loc"));
        setSent({ code: nextCode(), cafe, pay: String(f.get("pay")) });
      }} className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
      <div className="min-w-0 space-y-8">
        <div role="region" aria-label="Wholesale croissant order" className="text-sm tabular-nums">
          <div className="hidden grid-cols-[1.5fr_5rem_8.5rem_5.5rem] items-center gap-4 border-b border-line py-3 font-medium text-muted sm:grid">
            <span>Item</span>
            <span>Unit</span>
            <span>Quantity</span>
            <span className="text-right">Line</span>
          </div>
          <ul className="divide-y divide-line border-t border-line sm:border-t-0">
            {rows.map((r) => (
              <li key={r.key} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-3 py-4 sm:grid-cols-[1.5fr_5rem_8.5rem_5.5rem]">
                <div>
                  <p className="font-semibold">{r.name}</p>
                  <p className="text-xs capitalize text-muted">
                    {r.form} <span className="sm:hidden">· {money(r.unit)} each</span>
                  </p>
                </div>
                <span className="hidden sm:block">{money(r.unit)}</span>
                <div className="justify-self-end sm:justify-self-start">
                  <SelectMenu
                    variant="pill"
                    align="right"
                    menuMinWidth="min-w-[8rem]"
                    ariaLabel={`${r.name} ${r.form} quantity`}
                    value={String(qty[r.key] ?? 0)}
                    onChange={(v) => setQty({ ...qty, [r.key]: +v })}
                    options={QTY_OPTIONS}
                  />
                </div>
                <span className="col-span-2 text-right font-medium sm:col-span-1">
                  <span className="mr-2 text-xs font-normal text-muted sm:hidden">Line:</span>
                  {money((qty[r.key] ?? 0) * r.unit)}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Business name" name="biz" autoComplete="organization" required />
          <Field label="Contact email" name="email" type="email" autoComplete="email" required />
          <div className="text-sm">
            <label htmlFor="wholesale-loc" className="mb-1.5 block font-medium">Wednesday pickup cafe</label>
            <SelectMenu
              id="wholesale-loc"
              name="loc"
              variant="field"
              value={locSlug}
              onChange={setLocSlug}
              options={locationOptions}
              icon={<MapPin size={16} weight="light" />}
              ariaLabel="Wednesday pickup cafe"
            />
          </div>
          <div className="text-sm">
            <label htmlFor="wholesale-pay" className="mb-1.5 block font-medium">Payment</label>
            <SelectMenu
              id="wholesale-pay"
              name="pay"
              variant="field"
              value={pay}
              onChange={setPay}
              options={PAY_OPTIONS}
              icon={<CreditCard size={16} weight="light" />}
              ariaLabel="Payment"
            />
          </div>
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
