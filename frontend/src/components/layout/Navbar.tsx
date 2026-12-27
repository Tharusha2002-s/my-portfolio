"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import CopyEmail from "@/components/ui/CopyEmail";
import SlashLinks from "@/components/ui/SlashLinks";
import { useSiteContent } from "@/components/SiteContentProvider";

const LINKS = [
  { label: "Home", href: "/", section: "home" },
  { label: "Services", href: "/#services", section: "services" },
  { label: "Work", href: "/#projects", section: "projects" },
  { label: "About", href: "/#about", section: "about" },
  { label: "Skills", href: "/#skills", section: "skills" },
  { label: "Contact", href: "/#contact", section: "contact" },
];
const SECTION_IDS = ["services", "projects", "about", "skills", "contact"];

export default function Navbar() {
  const pathname = usePathname();
  const { email } = useSiteContent();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  const navRef = useRef<HTMLElement>(null);
  const markerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 60);
      const line = window.innerHeight * 0.35;
      setActive(SECTION_IDS.findLast((id) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= line) ?? "home");
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  // One pill slides between the menu items.
  useEffect(() => {
    const place = () => {
      const marker = markerRef.current;
      if (!marker) return;
      const link = navRef.current?.querySelector<HTMLElement>("[aria-current]");
      marker.style.opacity = link ? "1" : "0";
      if (link) {
        marker.style.width = `${link.offsetWidth}px`;
        marker.style.transform = `translateX(${link.offsetLeft}px)`;
      }
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [active, pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  if (pathname?.startsWith("/admin")) return null;

  const isCurrent = (link: (typeof LINKS)[number]) =>
    pathname === "/" && active === link.section;
  const closeMenu = () => setMenuOpen(false);

  // Only the menu stays on screen while scrolling; the two sides belong to the top of the page.
  const side = `items-center gap-2 transition-[opacity,visibility] duration-300 ${scrolled ? "invisible opacity-0" : "pointer-events-auto"}`;

  return (
    <header className="site-header pointer-events-none fixed inset-x-0 top-0 z-50 px-[clamp(1.25rem,3.4vw,3rem)] pt-5 text-sm lg:pt-6">
      <div className="relative flex h-11 items-center justify-between">
        <div className={`flex ${side}`}>
          <a href={`mailto:${email}`} className="link-plain mr-2 hidden font-semibold text-ink xl:inline-flex">{email}</a>
          <CopyEmail label="Copy" className="btn-small hidden xl:inline-flex" />
          <CopyEmail label="Copy email" className="btn-small xl:hidden" />
          <Link href="/resume" className="btn btn-light btn-small">CV</Link>
        </div>

        <nav ref={navRef} aria-label="Main" className="pointer-events-auto absolute left-1/2 hidden -translate-x-1/2 rounded-full bg-white p-1 shadow-[0_4px_24px_rgb(0_0_0/0.08)] lg:flex">
          <span ref={markerRef} aria-hidden="true" className="nav-marker" />
          {LINKS.map((link) => (
            <Link key={link.label} href={link.href} aria-current={isCurrent(link) ? "true" : undefined} className="nav-link">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className={`hidden lg:flex ${side}`}><SlashLinks /></div>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          className="btn btn-primary pointer-events-auto relative z-10 min-h-11! px-5! text-sm! lg:hidden"
        >
          <span aria-hidden="true">{menuOpen ? "Close" : "Menu"}</span>
        </button>
      </div>

      <nav id="mobile-menu" aria-label="Mobile" inert={!menuOpen} data-open={menuOpen} className="mobile-menu pointer-events-auto absolute inset-x-2 top-2 flex max-h-[calc(100svh-1rem)] flex-col overflow-y-auto overscroll-contain bg-white px-6 pb-6 pt-20 lg:hidden">
        {LINKS.map((link, index) => (
          <Link key={link.label} href={link.href} style={{ transitionDelay: menuOpen ? `${80 + index * 45}ms` : "0ms" }} onClick={closeMenu} className="py-2 text-3xl font-semibold text-ink">
            {link.label}
          </Link>
        ))}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5 text-base">
          <SlashLinks onNavigate={closeMenu} />
          <Link href="/resume" onClick={closeMenu} className="btn btn-primary">My CV</Link>
        </div>
      </nav>
    </header>
  );
}
