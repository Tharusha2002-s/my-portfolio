"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowDown } from "./Icons";

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  const isAdmin = usePathname()?.startsWith("/admin");

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (isAdmin) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0 })}
      inert={!visible}
      aria-label="Scroll to top"
      className={`no-print fixed bottom-5 right-5 z-40 grid size-11 place-items-center rounded-[0.625rem] border border-line-strong bg-surface text-ink shadow-panel transition-[opacity,transform,background-color] duration-300 hover:bg-raised ${
        visible ? "" : "translate-y-3 opacity-0"
      }`}
    >
      <ArrowDown className="size-5 rotate-180" />
    </button>
  );
}
