"use client";

import type { PointerEvent } from "react";
import Image from "next/image";
import { LinkedInIcon, WaveIcon } from "@/components/ui/Icons";
import { LINKEDIN_URL } from "@/lib/site";

export default function Hero() {
  // The name tag drifts slightly with the pointer.
  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    event.currentTarget.style.setProperty("--drift", `${(event.clientX / window.innerWidth - 0.5) * 28}px`);
  };

  return (
    <section
      id="hero"
      onPointerMove={onPointerMove}
      onPointerLeave={(event) => event.currentTarget.style.removeProperty("--drift")}
      className="grid-paper relative z-10 rounded-b-(--radius-panel)"
    >
      <div className="shell flex min-h-[min(48rem,86svh)] flex-col items-center justify-center pb-16 pt-28 text-center lg:pb-20">
        <div className="hero-photo enter relative max-sm:mr-36">
          <div className="size-28 overflow-hidden rounded-full bg-[#d6d6d3] sm:size-32">
            <Image
              src="/profile-cutout.webp"
              alt="Portrait of Tharusha Sangeeth"
              width={1016}
              height={971}
              preload
              sizes="240px"
              className="portrait mt-2 size-full origin-[25%_0] scale-[1.45] object-cover object-top"
            />
          </div>
          <p className="tag absolute left-[68%] top-5 sm:top-7">
            Tharusha Sangeeth <WaveIcon className="size-[1.125rem]" />
          </p>
        </div>
        <h1 className="title title-hero enter mt-8 max-w-[11em] [--i:1]">
          Building <span className="whitespace-nowrap">full-stack</span> web products, from database to browser.
        </h1>
        <p className="enter mt-5 max-w-md text-lg leading-relaxed [--i:2]">
          Full-stack developer and Software Engineering undergraduate in Sri Lanka.
        </p>
        <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary enter mt-8 [--i:3]">
          Connect on LinkedIn <LinkedInIcon className="size-[1.125rem]" />
        </a>
      </div>
    </section>
  );
}
