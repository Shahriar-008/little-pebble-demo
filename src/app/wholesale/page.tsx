import type { Metadata } from "next";
import Image from "next/image";
import { IMG } from "@/lib/data";
import { PageIntro } from "@/components/ui";
import { Portal } from "./Portal";

export const metadata: Metadata = {
  title: "Wholesale Croissants for Cafes",
  description: "Little Pebbles wholesale: butter croissants and pain au chocolat, baked or frozen, for Toronto cafes and restaurants. Weekly ordering, Wednesday pickup.",
};

export default function WholesalePage() {
  return (
    <>
      <PageIntro title="Wholesale for Toronto cafes">
        Our butter croissant and pain au chocolat, baked fresh or frozen to proof in your own oven. Order by Friday, pick up Wednesday.
      </PageIntro>
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="relative mb-16 aspect-[16/9] overflow-hidden rounded-3xl bg-surface md:aspect-[16/7]">
          <Image src={IMG.wholesale} alt="Trays of golden butter croissants and pain au chocolat cooling on a steel bakery rack" fill priority sizes="100vw" className="object-cover object-[center_60%]" />
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
        <Portal />
      </div>
    </>
  );
}
