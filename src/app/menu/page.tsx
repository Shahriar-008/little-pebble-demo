import type { Metadata } from "next";
import { PageIntro } from "@/components/ui";
import { MenuBoard } from "./MenuBoard";

export const metadata: Metadata = {
  title: "Today's Cafe Menu",
  description: "Live daily menu for all three Little Pebbles cafes: Uji matcha, black sesame lattes, croissants, Montreal bagels and College St. brunch. Order for same-day pickup.",
};

export default function MenuPage() {
  return (
    <>
      <PageIntro title="Today's menu">Pick your cafe, filter for what you eat, and order for pickup within the hour.</PageIntro>
      <MenuBoard />
    </>
  );
}
