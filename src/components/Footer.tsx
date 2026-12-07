"use client";

import Link from "next/link";
import { useState } from "react";
import { InstagramLogo, FacebookLogo, TiktokLogo, EnvelopeSimple } from "@phosphor-icons/react";
import { LOCATIONS, SITE } from "@/lib/data";
import { OpenBadge } from "./OpenBadge";

function Newsletter() {
  const [state, setState] = useState<"idle" | "error" | "done">("idle");
  if (state === "done")
    return <p role="status" className="text-canvas">Thank you. Your first seasonal menu note lands next Friday.</p>;
  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        const input = e.currentTarget.elements.namedItem("email") as HTMLInputElement;
        setState(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(input.value.trim()) ? "done" : "error");
      }}
      className="space-y-2"
    >
      <label htmlFor="nl-email" className="block text-sm text-canvas/80">
        Seasonal menus and cake drops, twice a month.
      </label>
      <div className="flex gap-2">
        <input
          id="nl-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          aria-invalid={state === "error"}
          aria-describedby={state === "error" ? "nl-err" : undefined}
          onChange={() => state === "error" && setState("idle")}
          className="min-w-0 flex-1 rounded-full border border-canvas/25 bg-transparent px-4 py-2.5 text-canvas placeholder:text-canvas/60"
        />
        <button className="rounded-full bg-canvas px-5 py-2.5 text-sm font-semibold text-ink transition-colors duration-300 ease-silk hover:bg-surface">
          Join
        </button>
      </div>
      {state === "error" && (
        <p id="nl-err" role="alert" className="text-sm text-[#f3b7bf]">
          Please enter a valid email address.
        </p>
      )}
    </form>
  );
}

export function Footer() {
  return (
    <footer className="bg-ink text-canvas">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:px-8 lg:grid-cols-[1.2fr_2fr]">
        <div className="space-y-6">
          <p className="font-display text-4xl leading-tight">Japanese craft, French butter, Toronto mornings.</p>
          <Newsletter />
          <div className="flex gap-3">
            {[
              { href: SITE.instagram, label: "Instagram", Icon: InstagramLogo },
              { href: SITE.facebook, label: "Facebook", Icon: FacebookLogo },
              { href: SITE.tiktok, label: "TikTok", Icon: TiktokLogo },
            ].map(({ href, label, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={`Little Pebbles on ${label}`} className="rounded-full border border-canvas/25 p-2.5 transition-colors duration-300 ease-silk hover:bg-canvas hover:text-ink">
                <Icon size={20} weight="light" />
              </a>
            ))}
          </div>
        </div>

        <div className="grid gap-10 sm:grid-cols-3">
          {LOCATIONS.map((l) => (
            <address key={l.slug} className="space-y-1.5 text-sm not-italic text-canvas/80">
              <Link href={`/locations/${l.slug}`} className="block font-display text-xl text-canvas hover:underline">{l.short}</Link>
              <p>{l.street}, Toronto, ON {l.postal}</p>
              <p><a href={`tel:${l.tel}`} className="tabular-nums hover:text-canvas hover:underline">{l.phone}</a></p>
              <OpenBadge hours={l.hours} className="mt-1" />
            </address>
          ))}
        </div>
      </div>
      <div className="border-t border-canvas/15">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 text-xs text-canvas/70 md:flex-row md:items-center md:justify-between md:px-8">
          <a href={`mailto:${SITE.email}`} className="inline-flex items-center gap-1.5 hover:text-canvas">
            <EnvelopeSimple size={16} weight="light" aria-hidden /> {SITE.email}
          </a>
          <nav aria-label="Legal" className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/privacy-policy" className="hover:text-canvas">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-canvas">Terms & Refunds</Link>
            <Link href="/accessibility" className="hover:text-canvas">Accessibility (AODA)</Link>
            <span>© 2026 Little Pebbles Toronto</span>
          </nav>
        </div>
      </div>
    </footer>
  );
}
