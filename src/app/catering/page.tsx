import type { Metadata } from "next";
import Image from "next/image";
import { IMG } from "@/lib/data";
import { PageIntro } from "@/components/ui";
import { Estimator } from "./Estimator";

export const metadata: Metadata = {
  title: "Event & Office Catering",
  description: "Croissant and espresso bars, bagel and lox spreads, and Japanese-French dessert tables for 10 to 200 guests in Toronto. Get an instant estimate.",
};

export default function CateringPage() {
  return (
    <>
      <PageIntro title="Catering for 10 to 200 guests">Office mornings, launches and weddings. Pick a package, set your headcount, and see your estimate before you ask for a quote.</PageIntro>
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="relative mb-16 aspect-[16/9] md:aspect-[16/7] overflow-hidden rounded-3xl bg-surface">
          <Image src={IMG.catering} alt="Catering table with tiered ceramic platters of croissants, matcha pastries, Montreal bagels and mini chiffon cakes beside brass coffee carafes" fill priority sizes="100vw" className="object-cover" />
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
        <Estimator />
      </div>
    </>
  );
}
