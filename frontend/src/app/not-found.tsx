import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main id="main" className="shell flex min-h-[85vh] flex-col items-start justify-center pt-16">
      <h1 className="enter display text-[clamp(2.75rem,8vw,5.5rem)]">This page doesn&apos;t exist</h1>
      <p className="enter mt-5 max-w-lg text-lg leading-relaxed">
        The link may be out of date, or the address may have a typo.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="btn btn-primary">Go to the home page</Link>
        <Link href="/#contact" className="btn btn-quiet">Contact me</Link>
      </div>
    </main>
  );
}
