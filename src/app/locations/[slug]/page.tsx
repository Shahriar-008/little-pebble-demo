import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { MapPin, Phone, Train } from "@phosphor-icons/react/dist/ssr";
import { LOCATIONS, MENU, locationBySlug } from "@/lib/data";
import { fmtTime, money } from "@/lib/calc";
import { OpenBadge } from "@/components/OpenBadge";
import { AddButton } from "@/components/ui";
import { BoardGameModal } from "./BoardGameModal";

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export const dynamicParams = false;
export const generateStaticParams = () => LOCATIONS.map((l) => ({ slug: l.slug }));

export async function generateMetadata({ params }: PageProps<"/locations/[slug]">): Promise<Metadata> {
  const l = locationBySlug((await params).slug);
  if (!l) return {};
  return {
    title: `${l.name}, ${l.street}`,
    description: `${l.name} at ${l.street}, Toronto ${l.postal}. Hours, directions, menu and same-day ordering. Call ${l.phone}.`,
  };
}

export default async function LocationPage({ params }: PageProps<"/locations/[slug]">) {
  const l = locationBySlug((await params).slug);
  if (!l) notFound();
  const games = l.slug === "college-street";
  const items = MENU.filter((m) => m.locations.includes(l.slug)).slice(0, games ? 10 : 8);
  const mapQ = encodeURIComponent(`${l.street}, Toronto, ON ${l.postal}`);

  return (
    <>
      <div className="mx-auto grid max-w-7xl gap-10 px-5 pb-16 pt-28 md:px-8 md:pt-36 lg:grid-cols-2 lg:gap-16">
        <div>
          <OpenBadge hours={l.hours} />
          <h1 className="mt-5 font-display text-5xl font-medium leading-[1.02] tracking-tight md:text-7xl">{l.name}</h1>
          <p className="mt-5 text-lg text-muted">{l.blurb}</p>
          <div className="mt-8 space-y-3">
            <a href={`https://maps.google.com/?q=${mapQ}`} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 hover:underline">
              <MapPin size={20} weight="light" className="mt-0.5 shrink-0" aria-hidden /> {l.street}, Toronto, ON {l.postal}
            </a>
            <a href={`tel:${l.tel}`} className="flex items-center gap-3 tabular-nums hover:underline">
              <Phone size={20} weight="light" className="shrink-0" aria-hidden /> {l.phone}
            </a>
          </div>
          {games && <div className="mt-8"><BoardGameModal /></div>}
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-surface lg:aspect-auto">
          <Image src={l.image} alt={l.imageAlt} fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-12 px-5 pb-20 md:px-8 lg:grid-cols-2">
        <section aria-labelledby="hours">
          <h2 id="hours" className="font-display text-4xl">Hours</h2>
          <table className="mt-5 w-full text-left tabular-nums">
            <caption className="sr-only">Opening hours for {l.short}</caption>
            <tbody>
              {l.hours.map(([o, c], i) => (
                <tr key={i} className="border-b border-line">
                  <th scope="row" className="py-3 font-medium">{DAYS[i]}</th>
                  <td className="py-3 text-right text-muted">{fmtTime(o)} to {fmtTime(c)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
        <section aria-labelledby="getting-here">
          <h2 id="getting-here" className="font-display text-4xl">Getting here</h2>
          <ul className="mt-5 space-y-4">
            {l.transit.map((t) => (
              <li key={t} className="flex gap-3 text-muted"><Train size={20} weight="light" className="mt-0.5 shrink-0 text-ink" aria-hidden />{t}</li>
            ))}
          </ul>
        </section>
      </div>

      {games && (
        <section className="bg-ink text-canvas">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-20 md:px-8 lg:grid-cols-2">
            <div className="relative aspect-video overflow-hidden rounded-3xl">
              <Image src="/images/real/loc-college-pastry-case.jpg" alt="Pastry case at College Street filled with cream-topped croissants, matcha rolls and choux pastries" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
            <div>
              <h2 className="font-display text-5xl leading-tight">The Board Games Cafe</h2>
              <ul className="mt-6 space-y-3 text-canvas/85">
                <li>200+ games, from Catan and Codenames to Japanese party games. Our staff will teach any of them.</li>
                <li><span className="tabular-nums">{money(8)}</span> per person, unlimited play, no time limit on weekdays.</li>
                <li>Weekend brunch from 9 AM: matcha French toast, croque monsieur, tamago sando.</li>
                <li>Groups of 10 or more, birthdays and team nights: use the reservation form or call <a href={`tel:${l.tel}`} className="underline">{l.phone}</a>.</li>
              </ul>
            </div>
          </div>
        </section>
      )}

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8" aria-labelledby="here-menu">
        <h2 id="here-menu" className="font-display text-4xl">On the counter at {l.short}</h2>
        <ul className="mt-6 grid gap-x-10 md:grid-cols-2">
          {items.map((m) => (
            <li key={m.id} className="flex items-center justify-between gap-4 border-b border-line py-4">
              <div className="min-w-0">
                <p className="font-semibold">{m.name}</p>
                <p className="text-sm text-muted">{m.desc}</p>
              </div>
              <span className="shrink-0 font-semibold tabular-nums">{money(m.price)}</span>
              <AddButton line={{ key: `cafe:${m.id}`, name: m.name, price: m.price, image: m.image, kind: "cafe" }} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
