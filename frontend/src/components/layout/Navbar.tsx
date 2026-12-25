"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { GITHUB_URL, LINKEDIN_URL } from "@/lib/site";

const LINKS = [
  { label: "About me", href: "/#about", section: "about" },
  { label: "Portfolio", href: "/#projects", section: "projects" },
  { label: "Services", href: "/#services", section: "services" },
  { label: "Skills", href: "/#skills", section: "skills" },
  { label: "Blog", href: "/blog", section: "" },
];
const SECTION_IDS = ["projects", "services", "skills", "about", "contact"];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("");
  const navRef = useRef<HTMLElement>(null);
  const markerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 20);
      const line = window.innerHeight * 0.35;
      setActive(SECTION_IDS.findLast((id) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= line) ?? "");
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

  // One underline slides between the menu items.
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
    link.section ? pathname === "/" && active === link.section : pathname === link.href;
  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`site-header fixed inset-x-0 top-0 z-50 border-b text-[0.9375rem] transition-colors duration-300 ${
        scrolled || menuOpen ? "border-line bg-canvas" : "border-transparent"
      }`}
    >
      <div className="flex h-18 items-center justify-between px-5 sm:px-8 lg:px-10">
        <div className="flex items-center gap-12">
          <Link href="/" onClick={closeMenu} aria-label="Tharusha Sangeeth, home" className="flex h-11 min-w-11 items-center text-2xl font-semibold tracking-[-0.08em] text-ink">
            TS
          </Link>
          <nav ref={navRef} aria-label="Main" className="relative hidden gap-8 lg:flex">
            {LINKS.map((link) => (
              <Link key={link.label} href={link.href} aria-current={isCurrent(link) ? "true" : undefined} className="nav-link">
                {link.label}
              </Link>
            ))}
            <span ref={markerRef} aria-hidden="true" className="nav-marker" />
          </nav>
        </div>
        <div className="hidden items-center gap-8 lg:flex">
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="nav-link">LinkedIn</a>
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="nav-link">GitHub</a>
          <Link href="/#contact" className="link-line">Contact me <span aria-hidden="true">↗</span></Link>
        </div>
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          className="-mr-2.5 grid size-11 place-items-center text-ink lg:hidden"
        >
          <span aria-hidden="true" className="relative block h-2.5 w-6">
            <span className={`absolute left-0 top-0 h-px w-6 bg-current transition-transform duration-300 ${menuOpen ? "translate-y-[5px] rotate-45" : ""}`} />
            <span className={`absolute bottom-0 left-0 h-px w-6 bg-current transition-transform duration-300 ${menuOpen ? "-translate-y-[4px] -rotate-45" : ""}`} />
          </span>
        </button>
      </div>

      <nav id="mobile-menu" aria-label="Mobile" inert={!menuOpen} data-open={menuOpen} className="mobile-menu absolute inset-x-0 top-full flex h-[calc(100svh-4.5rem)] flex-col overflow-y-auto bg-canvas px-5 pb-8 pt-4 sm:px-8 lg:hidden">
          {[...LINKS, { label: "Contact", href: "/#contact", section: "contact" }].map((link, index) => (
            <Link key={link.label} href={link.href} style={{ transitionDelay: menuOpen ? `${80 + index * 45}ms` : "0ms" }} onClick={closeMenu} className="border-b border-line py-3 text-3xl font-light tracking-tight text-ink">
              {link.label}
            </Link>
          ))}
          <div className="mt-auto flex gap-7 pt-8 text-ink">
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="link-line">LinkedIn</a>
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="link-line">GitHub</a>
            <Link href="/resume" onClick={closeMenu} className="link-line">Resume</Link>
          </div>
      </nav>
    </header>
  );
}
