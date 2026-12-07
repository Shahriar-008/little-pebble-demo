// Run: node scripts/check.mts  (Node 24 strips TS types natively)
import assert from "node:assert/strict";
import { cartTotals, openStatus, roi, wholesaleTotal, fmtTime, pickupError } from "../src/lib/calc.ts";

assert.deepEqual(cartTotals([{ price: 10, qty: 2 }], false), { subtotal: 20, fee: 0, tax: 2.6, total: 22.6 });
assert.deepEqual(cartTotals([{ price: 10, qty: 1 }], true), { subtotal: 10, fee: 5.99, tax: 2.08, total: 18.07 });
assert.equal(cartTotals([], true).total, 0);

const week = Array.from({ length: 7 }, () => ["08:00", "19:00"] as [string, string]);
// 2026-12-07 is a Monday. 15:00Z = 10:00 Toronto (EST, UTC-5).
assert.equal(openStatus(week, new Date("2026-12-07T15:00:00Z")).open, true);
assert.equal(openStatus(week, new Date("2026-12-08T01:00:00Z")).open, false); // 20:00 Toronto
assert.equal(openStatus(week, new Date("2026-12-07T12:00:00Z")).label, "Opens 8 AM"); // 07:00 Toronto
assert.equal(fmtTime("19:30"), "7:30 PM");

assert.deepEqual(roi({ orders: 1000, ticket: 28, commission: 30, shift: 40 }), { monthly: 3360, annual: 40320 });
assert.equal(wholesaleTotal([{ qty: 0, unit: 2.05 }, { qty: 60, unit: 2.3 }]), 138);
const now = new Date("2026-12-07T15:00:00Z"); // Mon 10:00 Toronto
const pe = (mode: "same-day" | "preorder", date: string, time: string) => pickupError({ mode, date, time, hours: week, now });
assert.equal(pe("same-day", "", "10:30"), "");
assert.match(pe("same-day", "", "10:05"), /20 minutes/);
assert.match(pe("same-day", "", "19:00"), /window/);
assert.match(pe("preorder", "2026-12-07", "12:00"), /24 hours/);
assert.equal(pe("preorder", "2026-12-08", "12:00"), "");
assert.match(pe("preorder", "2026-12-08", "19:00"), /11 AM/);
console.log("calc checks passed");
