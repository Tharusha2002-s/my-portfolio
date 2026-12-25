"use client";

import { useEffect } from "react";
import { glideTo } from "@/utils/scroll";

/** Makes every link to a section of the current page glide there. */
export default function SmoothScroll() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element ? event.target.closest("a") : null;
      if (!link || link.target || link.origin !== location.origin || link.pathname !== location.pathname) return;

      const section = link.hash ? document.getElementById(link.hash.slice(1)) : null;
      // The logo links to the page itself, which means "back to the top".
      if (link.hash && !section) return;

      event.preventDefault();
      if (link.hash !== location.hash) history.pushState(null, "", link.pathname + link.hash);
      glideTo(section);
      if (section) {
        // Keyboard and screen reader users continue from the section, as with a normal anchor.
        section.tabIndex = -1;
        section.focus({ preventScroll: true });
      }
    };
    // Capturing lets this run before next/link, which skips clicks that are already handled.
    window.addEventListener("click", onClick, true);
    return () => window.removeEventListener("click", onClick, true);
  }, []);

  return null;
}
