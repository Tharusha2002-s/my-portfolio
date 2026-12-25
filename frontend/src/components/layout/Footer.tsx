"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { GITHUB_URL, LINKEDIN_URL } from "@/lib/site";

const linkClass = "inline-flex min-h-11 items-center transition-colors hover:text-white";

export default function Footer() {
  if (usePathname()?.startsWith("/admin")) return null;

  return (
    <footer className="border-t border-[#333] bg-black text-sm text-[#a8a8a8]">
      <div className="shell flex flex-col gap-3 py-7 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Tharusha Sangeeth. All rights reserved.</p>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-7">
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>LinkedIn</a>
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>GitHub</a>
          <Link href="/resume" className={linkClass}>Resume</Link>
          <Link href="/blog" className={linkClass}>Blog</Link>
        </nav>
      </div>
    </footer>
  );
}
