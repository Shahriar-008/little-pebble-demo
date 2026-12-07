import type { Metadata } from "next";
import Link from "next/link";
import { LOCATIONS } from "@/lib/data";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[80dvh] max-w-3xl flex-col items-center justify-center px-5 pb-20 pt-32 text-center">
      <span aria-hidden className="size-14 bg-matcha [mask:url(/images/logo-mark.png)_center/contain_no-repeat]" />
      <h1 className="mt-8 font-display text-5xl font-medium leading-[1.02] tracking-tight md:text-7xl">This page crumbled</h1>
      <p className="mt-5 max-w-md text-lg text-muted">The link may be from our old website. Everything you need is one step away.</p>
      <div className="mt-9 flex flex-wrap justify-center gap-3">
        <Link href="/order" className="press rounded-full bg-matcha px-7 py-3.5 font-semibold text-canvas transition-colors duration-300 ease-silk hover:bg-matcha-dark">Order direct</Link>
        <Link href="/menu" className="press rounded-full border border-ink px-7 py-3.5 font-semibold transition-colors duration-300 ease-silk hover:bg-ink hover:text-canvas">See the menu</Link>
      </div>
      <ul className="mt-12 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted">
        {LOCATIONS.map((l) => (
          <li key={l.slug}><Link href={`/locations/${l.slug}`} className="underline-offset-4 hover:text-ink hover:underline">{l.short}</Link></li>
        ))}
      </ul>
    </div>
  );
}
