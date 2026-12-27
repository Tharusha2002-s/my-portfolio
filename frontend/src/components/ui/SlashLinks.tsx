"use client";

import Link from "next/link";
import { useSiteContent } from "@/components/SiteContentProvider";

/** Text links separated by slashes, used in the header, the phone menu and the footer. */
export default function SlashLinks({ onNavigate }: { onNavigate?: () => void }) {
  const { linkedin, github } = useSiteContent();
  const links = [
    { label: "LinkedIn", href: linkedin },
    { label: "GitHub", href: github },
    { label: "Blog", href: "/blog" },
  ];

  return (
    <ul className="flex items-center font-semibold text-ink">
      {links.map(({ label, href }, index) => (
        <li key={label} className="flex items-center">
          {index > 0 && <span aria-hidden="true" className="mx-2.5 text-muted">/</span>}
          {href.startsWith("http") ? (
            <a href={href} target="_blank" rel="noopener noreferrer" className="link-plain">{label}</a>
          ) : (
            <Link href={href} onClick={onNavigate} className="link-plain">{label}</Link>
          )}
        </li>
      ))}
    </ul>
  );
}
