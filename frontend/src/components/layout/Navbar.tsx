"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { GITHUB_URL, LINKEDIN_URL, SECTIONS } from "@/lib/site";
import { ArrowOut, GitHubIcon, LinkedInIcon, SearchIcon } from "@/components/ui/Icons";
import ThemeToggle from "@/components/ui/ThemeToggle";

/** Tracks which home page section crosses the upper-middle of the screen. */
function useActiveSection(enabled: boolean): string {
  const [active, setActive] = useState("");

  useEffect(() => {
    if (!enabled) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-35% 0px -64% 0px" }
    );
    for (const id of ["hero", ...SECTIONS.map((section) => section.id)]) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, [enabled]);

  return enabled ? active : "";
}

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const activeSection = useActiveSection(isHome);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const listRef = useRef<HTMLUListElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Slide the indicator under the active link.
  useEffect(() => {
    const place = () => {
      const indicator = indicatorRef.current;
      if (!indicator) return;
      const link = listRef.current?.querySelector<HTMLElement>(`[data-section="${activeSection}"]`);
      indicator.style.opacity = link ? "1" : "0";
      if (link) {
        indicator.style.width = `${link.offsetWidth}px`;
        indicator.style.transform = `translateX(${link.offsetLeft}px)`;
      }
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [activeSection]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  if (pathname?.startsWith("/admin")) return null;

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`site-header fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled || menuOpen ? "border-line bg-canvas/90 backdrop-blur-md" : "border-transparent"
      }`}
    >
      <div className="shell flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          onClick={closeMenu}
          className="flex min-h-11 items-center text-lg font-semibold tracking-tight text-ink"
        >
          Tharusha Sangeeth
        </Link>

        <nav aria-label="Main" className="relative hidden lg:block">
          <ul ref={listRef} className="flex">
            {SECTIONS.map((section) => (
              <li key={section.id}>
                <Link
                  href={`/#${section.id}`}
                  data-section={section.id}
                  aria-current={activeSection === section.id ? "true" : undefined}
                  className={`block px-3.5 py-2.5 text-[0.9375rem] font-medium transition-colors ${
                    activeSection === section.id ? "text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  {section.label}
                </Link>
              </li>
            ))}
          </ul>
          <span
            ref={indicatorRef}
            aria-hidden="true"
            className="absolute bottom-0 left-0 h-0.5 origin-left rounded-full bg-accent opacity-0 transition-[transform,width,opacity] duration-300 ease-out-soft"
          />
        </nav>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event("open-command-palette"))}
            aria-label="Search the site"
            title="Search (Ctrl K)"
            className="icon-btn"
          >
            <SearchIcon />
          </button>
          <ThemeToggle />
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" title="GitHub" className="icon-btn hidden! lg:inline-grid!"><GitHubIcon /></a>
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" title="LinkedIn" className="icon-btn hidden! lg:inline-grid!"><LinkedInIcon /></a>
          <Link href="/resume" className="btn btn-quiet ml-2 hidden min-h-10! lg:inline-flex">
            Résumé
          </Link>
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="icon-btn text-ink! lg:hidden"
          >
            <span className="relative block h-3 w-5" aria-hidden="true">
              <span className={`absolute left-0 top-0 h-0.5 w-5 rounded bg-current transition-transform duration-300 ${menuOpen ? "translate-y-[5px] rotate-45" : ""}`} />
              <span className={`absolute bottom-0 left-0 h-0.5 w-5 rounded bg-current transition-transform duration-300 ${menuOpen ? "-translate-y-[5px] -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        inert={!menuOpen}
        className={`grid transition-[grid-template-rows,visibility] duration-300 ease-out-soft lg:hidden ${
          menuOpen ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <nav aria-label="Mobile" className="shell max-h-[calc(100dvh-4rem)] overflow-y-auto pb-6">
            <ul>
              {SECTIONS.map((section) => (
                <li key={section.id} className="border-b border-line">
                  <Link
                    href={`/#${section.id}`}
                    onClick={closeMenu}
                    className={`flex min-h-14 items-center text-2xl font-semibold tracking-tight ${
                      activeSection === section.id ? "text-accent" : "text-ink"
                    }`}
                  >
                    {section.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex items-center gap-2">
              <Link href="/resume" onClick={closeMenu} className="btn btn-primary flex-1">
                View résumé
              </Link>
              <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="icon-btn"><GitHubIcon /></a>
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="icon-btn"><LinkedInIcon /></a>
            </div>
            <Link href="/blog" onClick={closeMenu} className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-muted">
              Blog <ArrowOut />
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
