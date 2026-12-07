import type { Metadata } from "next";
import { Legal } from "@/components/Legal";

export const metadata: Metadata = { title: "Privacy Policy", description: "How Little Pebbles collects, uses and protects personal information under Canada's PIPEDA." };

export default function Page() {
  return (
    <Legal
      title="Privacy Policy"
      updated="December 2026"
      sections={[
        ["What we collect", "When you order, reserve a table, request catering or join our newsletter we collect your name, phone, email, delivery address where needed, and order details. Payments are processed by our payment provider; we never store full card numbers."],
        ["Why we use it", "To prepare and hand over your order, contact you about it, confirm reservations and quotes, and, only if you opt in, send seasonal menu emails. We do not sell personal information."],
        ["Consent and your rights", "Under the Personal Information Protection and Electronic Documents Act (PIPEDA) you may access, correct or withdraw consent for your information at any time. Newsletter emails include a one-click unsubscribe, consistent with Canada's Anti-Spam Legislation (CASL)."],
        ["Retention and safeguards", "Order records are kept for seven years for tax purposes, then deleted. Data is stored with Canadian or equivalent-protection providers using encryption in transit and at rest."],
        ["Contact our privacy officer", "Email us with the subject line Privacy and we will respond within 30 days."],
      ]}
    />
  );
}
