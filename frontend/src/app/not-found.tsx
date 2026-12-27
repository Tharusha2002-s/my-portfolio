import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="flex min-h-svh flex-col items-center justify-center grid-paper px-6 text-center">
      <h1 className="title">Page not found</h1>
      <p className="mt-5 max-w-md text-lg leading-relaxed">
        The page you are looking for does not exist or has been moved.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn btn-primary">Back to home</Link>
        <Link href="/#contact" className="btn btn-light">Contact me</Link>
      </div>
    </main>
  );
}
