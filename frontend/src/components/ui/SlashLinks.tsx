import Link from "next/link";
import { GITHUB_URL, LINKEDIN_URL } from "@/lib/site";

const LINKS = [
  { label: "LinkedIn", href: LINKEDIN_URL },
  { label: "GitHub", href: GITHUB_URL },
  { label: "Blog", href: "/blog" },
];

/** Text links separated by slashes, used in the header, the phone menu and the footer. */
export default function SlashLinks({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <ul className="flex items-center font-semibold text-ink">
      {LINKS.map(({ label, href }, index) => (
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
