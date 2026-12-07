import Image from "next/image";
import Link from "next/link";
import { IMG, PREORDER } from "@/lib/data";
import { LocationSwitcher } from "@/components/LocationSwitcher";
import { CtaArrow, ProductCard, TextLink } from "@/components/ui";
import { Enter, Reveal, Settle, StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";

const CRAFT = [
  { n: "01", t: "72-hour French butter lamination", d: "Slow-fermented croissants folded by hand every morning at Baldwin Village." },
  { n: "02", t: "Ceremonial Uji matcha, whisked to order", d: "First-harvest stone-milled tea paired with house-whipped Japanese chiffon." },
  { n: "03", t: "Hand-rolled, wood-fired Montreal bagels", d: "Boiled in honey water and baked fresh daily on Augusta Avenue." },
];

const SIGNATURE = ["matcha-strawberry-shortcake", "assorted-croissant-box", "dubai-chewy-cookies", "rose-lychee-chiffon-cream-cake"];

export default function Home() {
  const picks = SIGNATURE.map((s) => PREORDER.find((p) => p.slug === s)!);
  return (
    <>
      <section className="relative isolate flex min-h-[92dvh] items-end overflow-hidden bg-ink">
        <Settle className="absolute inset-0 -z-10">
        <Image
          src={IMG.hero}
          alt="Golden croissants, an iced Uji matcha latte, a black sesame latte and a strawberry chiffon slice on a limestone counter by the window"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[65%_center]"
        />
        </Settle>
        <div className="absolute inset-x-0 top-0 -z-10 h-[28%] bg-gradient-to-b from-ink/65 via-ink/20 to-transparent" aria-hidden />
        <div className="absolute inset-0 -z-10 bg-gradient-to-tr from-ink/90 via-ink/55 to-transparent" aria-hidden />
        <div className="mx-auto w-full max-w-7xl px-5 pb-16 pt-32 md:px-8 md:pb-24">
          <Enter>
            <h1 className="max-w-4xl font-display text-[2.6rem] font-medium leading-[1.02] tracking-tight text-canvas sm:text-7xl lg:text-8xl">
              Kyoto patience, <em className="font-normal">Paris butter,</em> three Toronto cafes.
            </h1>
          </Enter>
          <Enter delay={0.1}>
            <p className="mt-6 max-w-xl text-lg text-canvas/90">
              Chiffon cream cakes, matcha and wood-fired bagels in Baldwin Village, College Street and Kensington. Order same day, no app needed.
            </p>
          </Enter>
          <Enter delay={0.18}>
            <Link
              href="/order"
              className="press group mt-9 inline-flex items-center gap-4 rounded-full bg-canvas py-2 pl-8 pr-2 font-semibold text-ink transition-colors duration-300 ease-silk hover:bg-surface"
            >
              Order direct
              <CtaArrow />
            </Link>
          </Enter>
        </div>
      </section>

      <section id="locations" className="scroll-mt-20 mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <h2 className="mb-10 max-w-2xl font-display text-5xl leading-tight md:text-6xl">Three cafes, one kitchen.</h2>
        <LocationSwitcher />
      </section>

      <section aria-label="Our craft" className="mx-auto max-w-7xl px-5 md:px-8">
        <StaggerGrid className="grid divide-y divide-line border-y border-line py-12 md:grid-cols-3 md:divide-x md:divide-y-0 md:py-16">
          {CRAFT.map((c) => (
            <StaggerItem key={c.n} className="py-6 first:pt-0 last:pb-0 md:px-10 md:py-0 md:first:pl-0 md:last:pr-0">
              <p className="font-display text-2xl italic text-matcha">{c.n}</p>
              <h3 className="mt-3 font-display text-3xl leading-tight">{c.t}</h3>
              <p className="mt-3 text-muted">{c.d}</p>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>

      <section className="mt-24 bg-surface py-24 md:mt-32 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <h2 className="max-w-xl font-display text-5xl leading-tight md:text-6xl">The pieces people cross town for.</h2>
            <TextLink href="/order">See all cakes and boxes</TextLink>
          </div>
          <StaggerGrid className="grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-4">
            {picks.map((p) => (
              <StaggerItem key={p.slug} className="h-full">
                <ProductCard id={p.slug} name={p.name} desc={p.desc} price={p.price} image={p.image} alt={p.alt} kind="preorder" from={!!p.cake} />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <section className="bg-matcha text-canvas">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 md:px-8 md:py-32 lg:grid-cols-2 lg:gap-20">
          <Reveal className="rounded-[1.75rem] bg-canvas/10 p-2 ring-1 ring-canvas/15">
            <div className="relative aspect-square overflow-hidden rounded-[1.35rem]">
              <Image src="/images/real/gallery-croissant-box.jpg" alt="Box of six laminated croissants: strawberry cream, black sesame, matcha raspberry, chocolate hazelnut and almond" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="border-b border-canvas/20 pb-8 font-display text-5xl leading-tight text-canvas md:text-6xl">
              Baking, <em className="font-normal">simply.</em> Every day.
            </h2>
            <div className="mt-8 space-y-4 text-lg text-canvas/80">
              <p>
                Little Pebbles began as a single counter in Baldwin Village, folding Japanese restraint into French technique. Our chiffon is whipped by hand, our croissants laminate over three days, and our matcha comes from Uji.
              </p>
              <p>Today the same kitchen feeds a board games cafe on College Street and a wood-fired bagel bakery in Kensington Market.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <StaggerGrid className="grid gap-6 md:grid-cols-3">
          {[
            { href: "/locations/college-street", title: "Board games, brunch, late matcha", cta: "Reserve a table", img: IMG.boardGames, alt: "Oak cafe table set with a wooden board game, dice, espresso, a matcha latte and croissants" },
            { href: "/catering", title: "Catering for 10 to 200", cta: "Estimate your event", img: IMG.catering, alt: "Catering table with tiered platters of croissants, matcha pastries, bagels and mini cakes beside brass coffee carafes" },
            { href: "/wholesale", title: "Wholesale for cafes", cta: "Open the wholesale portal", img: IMG.wholesale, alt: "Trays of golden butter croissants and pain au chocolat cooling on a bakery rack" },
          ].map((c) => (
            <StaggerItem key={c.href}>
            <Link href={c.href} className="group relative flex aspect-[4/5] items-end overflow-hidden rounded-3xl bg-ink p-7 text-canvas">
              <Image src={c.img} alt={c.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="-z-0 object-cover opacity-70 transition-transform duration-700 ease-silk group-hover:scale-[1.03]" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 to-transparent" aria-hidden />
              <div className="relative">
                <h3 className="font-display text-4xl leading-tight">{c.title}</h3>
                <span className="mt-3 inline-block border-b border-canvas/60 pb-0.5 text-sm font-semibold">{c.cta}</span>
              </div>
            </Link>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>
    </>
  );
}
