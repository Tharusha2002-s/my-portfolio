import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="flex min-h-screen flex-col items-center justify-center bg-[#f7f7f7] px-6 text-center">
      <div className="relative z-10 max-w-md border border-[#dadada] bg-white p-8 sm:p-12">
        <span className="inline-block bg-[#f7f7f7] border border-[#dadada] text-[11px] font-mono uppercase tracking-wider text-[#3f3f3f] px-3 py-0.5">
          Error 404 // Not Found
        </span>

        <h1 className="mt-4 text-8xl font-light tracking-tight text-[#111111]">
          404
        </h1>

        <p className="mt-4 text-sm leading-relaxed text-[#666666]">
          The page or endpoint you are looking for does not exist or has been relocated.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="bg-[#111111] hover:bg-black px-6 py-2.5 text-xs font-semibold text-white transition-all"
          >
            ← Return to Portfolio
          </Link>
          <Link
            href="/#contact"
            className="border border-[#dadada] bg-white hover:bg-gray-50 px-6 py-2.5 text-xs font-medium text-[#111111] transition-all"
          >
            Contact
          </Link>
        </div>
      </div>
    </main>
  );
}
