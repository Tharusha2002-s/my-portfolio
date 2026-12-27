"use client";

import { usePathname } from "next/navigation";
import SlashLinks from "@/components/ui/SlashLinks";

export default function Footer() {
  if (usePathname()?.startsWith("/admin")) return null;

  return (
    <footer className="bg-panel text-sm">
      <div className="flex flex-col items-center justify-between gap-x-8 gap-y-1 px-[clamp(1.25rem,3.4vw,3rem)] pb-8 pt-4 sm:flex-row">
        <p>© {new Date().getFullYear()} Tharusha Sangeeth. All rights reserved.</p>
        <SlashLinks />
      </div>
    </footer>
  );
}
