"use client";

import { useEffect } from "react";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main id="main" className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <h1 className="text-3xl sm:text-6xl font-light tracking-tight">This page couldn&apos;t load</h1>
      <p className="mt-4 max-w-md text-sm sm:text-base leading-relaxed text-[#666666]">
        Something went wrong while loading the content. Trying again usually fixes it.
      </p>
      <button type="button" onClick={reset} className="mt-8 bg-[#111111] hover:bg-black px-6 py-3 text-sm font-medium text-white transition-colors">Try again</button>
    </main>
  );
}
