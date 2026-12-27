"use client";

import { useEffect } from "react";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main id="main" className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <h1 className="title">This page couldn&apos;t load</h1>
      <p className="mt-4 max-w-md text-sm sm:text-base leading-relaxed text-muted">
        Something went wrong while loading the content. Trying again usually fixes it.
      </p>
      <button type="button" onClick={reset} className="btn btn-primary mt-8">Try again</button>
    </main>
  );
}
