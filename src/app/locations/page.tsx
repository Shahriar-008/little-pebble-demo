import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { LOCATIONS } from "@/lib/data";
import { PageIntro } from "@/components/ui";
import { OpenBadge } from "@/components/OpenBadge";
import { StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Locations",
  description: "Three Little Pebbles cafes in Toronto: Baldwin Village patisserie, the 540 College St. board games cafe, and wood-fired bagels on Augusta Ave. Hours, phone and directions.",
};

export default function LocationsPage() {
  return (
    <>
      <PageIntro title="Three cafes, one kitchen">Find your nearest counter, check if it is open right now, and order ahead for pickup.</PageIntro>
      <StaggerGrid className="mx-auto grid max-w-7xl gap-6 px-5 pb-24 md:grid-cols-3 md:px-8">
        {LOCATIONS.map((l) => (
          <StaggerItem key={l.slug} className="h-full">
            <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white">
              <div className="relative aspect-[4/3] overflow-hidden bg-surface">
                <Image src={l.image} alt={l.imageAlt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition-transform duration-700 ease-silk group-hover:scale-[1.03]" />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <OpenBadge hours={l.hours} className="self-start" />
                <h2 className="mt-4 font-display text-3xl leading-tight">{l.name}</h2>
                <p className="mt-2 text-sm text-muted">{l.blurb}</p>
                <div className="mt-5 space-y-2 text-sm">
                  <p className="flex items-start gap-2"><MapPin size={18} weight="light" className="mt-0.5 shrink-0" aria-hidden /> {l.street}, Toronto, ON {l.postal}</p>
                  <p className="flex items-center gap-2"><Phone size={18} weight="light" className="shrink-0" aria-hidden /> <a href={`tel:${l.tel}`} className="tabular-nums underline-offset-4 hover:underline">{l.phone}</a></p>
                </div>
                <div className="mt-auto pt-6">
                  <Link href={`/locations/${l.slug}`} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-matcha px-5 py-2.5 text-sm font-semibold text-canvas transition-colors duration-300 ease-silk hover:bg-matcha-dark">
                    Hours, menu &amp; directions <ArrowRight size={16} weight="light" aria-hidden />
                  </Link>
                </div>
              </div>
            </article>
          </StaggerItem>
        ))}
      </StaggerGrid>
    </>
  );
}
