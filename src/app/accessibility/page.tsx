import type { Metadata } from "next";
import { Legal } from "@/components/Legal";

export const metadata: Metadata = { title: "Accessibility", description: "Little Pebbles accessibility statement and AODA customer service policy, with our WCAG 2.0 AA commitment." };

export default function Page() {
  return (
    <Legal
      title="Accessibility Statement"
      updated="December 2026"
      sections={[
        ["Our commitment", "Little Pebbles is committed to serving everyone with dignity and independence, in line with the Accessibility for Ontarians with Disabilities Act, 2005 (AODA) and its Integrated Accessibility Standards Regulation."],
        ["This website", "We design and test this site to meet the Web Content Accessibility Guidelines (WCAG) 2.0 Level AA: keyboard navigation, visible focus, text contrast of at least 4.5:1, descriptive image text, labelled forms and support for reduced-motion settings."],
        ["In our cafes", "Service animals and support persons are welcome at all three locations. Staff are trained to read menus aloud and describe allergens. Let us know if you need a step-free entrance or a table reserved near the door."],
        ["Alternate formats and feedback", "We provide menus and policies in alternate formats on request. Tell us about any barrier by email or phone and we will respond within five business days."],
      ]}
    />
  );
}
