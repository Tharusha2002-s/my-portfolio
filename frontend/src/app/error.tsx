"use client";

import { useEffect } from "react";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main id="main" className="shell flex min-h-[85vh] flex-col items-start justify-center pt-16">
      <h1 className="display text-[clamp(2.5rem,7vw,4.5rem)]">This page couldn&apos;t load</h1>
      <p className="mt-5 max-w-lg text-lg leading-relaxed">
        Something went wrong while loading the content. Trying again usually fixes it.
      </p>
      <button type="button" onClick={reset} className="btn btn-primary mt-8">Try again</button>
    </main>
  );
}
