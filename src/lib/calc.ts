export const HST = 0.13;
export const DELIVERY_FEE = 5.99;
export const INSCRIPTION_FEE = 5;

const fmt = new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD" });
export const money = (n: number) => fmt.format(n);
const round2 = (n: number) => Math.round(n * 100) / 100;

export function cartTotals(lines: { price: number; qty: number }[], delivery: boolean) {
  const subtotal = round2(lines.reduce((s, l) => s + l.price * l.qty, 0));
  const fee = delivery && subtotal > 0 ? DELIVERY_FEE : 0;
  const tax = round2((subtotal + fee) * HST);
  return { subtotal, fee, tax, total: round2(subtotal + fee + tax) };
}

/** Minutes since midnight + weekday in Toronto for a given instant. */
export function torontoNow(d: Date) {
  const p = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Toronto",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(d);
  const get = (t: string) => p.find((x) => x.type === t)!.value;
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  return { day, mins: Number(get("hour")) * 60 + Number(get("minute")) };
}

const toMins = (hhmm: string) => Number(hhmm.slice(0, 2)) * 60 + Number(hhmm.slice(3));

export function openStatus(hours: [string, string][], d: Date) {
  const { day, mins } = torontoNow(d);
  const [o, c] = hours[day];
  const open = mins >= toMins(o) && mins < toMins(c);
  return { open, label: open ? `Open until ${fmtTime(c)}` : mins < toMins(o) ? `Opens ${fmtTime(o)}` : `Opens ${fmtTime(hours[(day + 1) % 7][0])} tomorrow` };
}

export function fmtTime(hhmm: string) {
  const h = Number(hhmm.slice(0, 2));
  const m = hhmm.slice(3);
  return `${h % 12 || 12}${m === "00" ? "" : `:${m}`} ${h < 12 ? "AM" : "PM"}`;
}

export function roi(o: { orders: number; ticket: number; commission: number; shift: number }) {
  // Monthly third-party delivery orders x avg ticket x commission rate x share moved to direct.
  const monthly = round2(o.orders * o.ticket * (o.commission / 100) * (o.shift / 100));
  return { monthly, annual: round2(monthly * 12) };
}

export function wholesaleTotal(lines: { qty: number; unit: number }[]) {
  return round2(lines.reduce((s, l) => s + l.qty * l.unit, 0));
}

const isoToronto = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Toronto" });

/** Inline checkout validation for the pickup slot. "" means valid. */
export function pickupError(o: { mode: "same-day" | "preorder"; date: string; time: string; hours: [string, string][]; now: Date }) {
  if (o.mode === "preorder") {
    if (!o.date) return "Choose a pickup day.";
    if (o.date < isoToronto.format(new Date(o.now.getTime() + 86400000))) return "Pre-orders need 24 hours notice. Choose tomorrow or later.";
    if (!o.time) return "Choose a pickup time.";
    const t = toMins(o.time);
    return t < 660 || t > 1080 ? "Pre-order pickup runs 11 AM to 6 PM." : "";
  }
  if (!o.time) return "Choose a pickup time.";
  const t = toMins(o.time);
  const { day, mins } = torontoNow(o.now);
  const [op, cl] = o.hours[day];
  if (t < toMins(op) || t >= toMins(cl)) return `Today's pickup window is ${fmtTime(op)} to ${fmtTime(cl)}.`;
  return t < mins + 20 ? "Allow at least 20 minutes for us to prepare it." : "";
}
