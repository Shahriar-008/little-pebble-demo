import type { Metadata } from "next";
import { PageIntro } from "@/components/ui";
import { OrderHub } from "./OrderHub";

export const metadata: Metadata = {
  title: "Order Online",
  description: "Order Little Pebbles direct: same-day pickup or local delivery from three Toronto cafes, or pre-order custom chiffon cakes, croissant boxes and bagel platters with 24 hours notice.",
};

export default function OrderPage() {
  return (
    <>
      <PageIntro title="Order direct">Same-day from any of our three cafes, or custom cakes and platters with one simple rule: 24 hours notice.</PageIntro>
      <OrderHub />
    </>
  );
}
