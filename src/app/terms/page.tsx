import type { Metadata } from "next";
import { Legal } from "@/components/Legal";

export const metadata: Metadata = { title: "Terms & Refund Policy", description: "Ordering, pickup, pre-order, cancellation and refund terms for Little Pebbles Toronto." };

export default function Page() {
  return (
    <Legal
      title="Terms & Refund Policy"
      updated="December 2026"
      sections={[
        ["Same-day orders", "Same-day orders are prepared at the cafe you choose and held for 60 minutes after the pickup time. Local delivery covers about 5 km from the preparing cafe."],
        ["Pre-orders", "Cakes, boxes and platters need 24 hours notice. Pickup is 11 AM to 6 PM at the cafe selected at checkout. Cake inscriptions are up to 30 characters."],
        ["Cancellations and refunds", "Cancel a pre-order more than 24 hours before pickup for a full refund. Within 24 hours we offer store credit, since your order is already in production. If anything is wrong with your order, tell us the same day and we will make it right."],
        ["Allergens", "Our kitchen handles milk, egg, wheat, sesame, soy, fish and tree nuts. We label allergens on every item but cannot guarantee against cross-contact."],
        ["Wholesale and catering", "Wholesale orders close Friday at 6 PM for Wednesday pickup. Catering quotes are confirmed in writing and require a deposit."],
        ["Pricing and tax", "Prices are in Canadian dollars. Ontario HST of 13% is added at checkout where applicable."],
      ]}
    />
  );
}
