import { GitHubIcon, LinkedInIcon } from "@/components/ui/Icons";
import { GITHUB_URL, LINKEDIN_URL } from "@/lib/site";

const links = [
  { label: "LinkedIn", href: LINKEDIN_URL, Icon: LinkedInIcon },
  { label: "GitHub", href: GITHUB_URL, Icon: GitHubIcon },
];

export default function SocialLinks() {
  return links.map(({ label, href, Icon }) => (
    <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="btn btn-quiet">
      <Icon className="size-[1.125rem] text-accent" />
      {label}
    </a>
  ));
}
