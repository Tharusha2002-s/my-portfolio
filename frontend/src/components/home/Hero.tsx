"use client";

import type { CSSProperties, PointerEvent } from "react";
import Image from "next/image";
import { GITHUB_URL, LINKEDIN_URL } from "@/lib/site";

const REACH = 260;

interface HeroProps {
  projectCount: number;
  skillCount: number;
}

export default function Hero({ projectCount, skillCount }: HeroProps) {
  // The greeting gains weight near the pointer and the portrait drifts slightly against it.
  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const section = event.currentTarget;
    section.style.setProperty("--drift", `${(0.5 - event.clientX / window.innerWidth) * 22}px`);
    section.querySelectorAll<HTMLElement>("[data-letter]").forEach((letter) => {
      const box = letter.getBoundingClientRect();
      const distance = Math.hypot(event.clientX - box.left - box.width / 2, event.clientY - box.top - box.height / 2);
      letter.style.fontWeight = String(Math.round(250 + 450 * Math.max(0, 1 - distance / REACH)));
    });
  };
  const onPointerLeave = (event: PointerEvent<HTMLElement>) => {
    event.currentTarget.style.removeProperty("--drift");
    event.currentTarget.querySelectorAll<HTMLElement>("[data-letter]").forEach((letter) => {
      letter.style.fontWeight = "";
    });
  };

  const stats = [
    { value: projectCount, label: "Projects built" },
    { value: skillCount, label: "Technologies" },
  ];

  return (
    <section
      id="hero"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="relative overflow-clip lg:h-svh lg:max-h-[62rem] lg:min-h-[40rem]"
    >
      {/* Side rail */}
      <div aria-hidden="true" className="absolute inset-y-0 left-10 hidden w-5 flex-col items-center gap-6 pb-9 pt-32 text-sm text-muted lg:flex">
        <span className="rotate-180 [writing-mode:vertical-rl]">Full-stack developer</span>
        <span className="w-px flex-1 bg-line" />
        <span className="rotate-180 [writing-mode:vertical-rl]">Sri Lanka</span>
      </div>

      <div className="relative z-10 flex flex-col px-5 pb-6 pt-26 sm:px-8 lg:pointer-events-none lg:h-full lg:pb-9 lg:pl-32 lg:pt-36 lg:*:pointer-events-auto lg:*:self-start">
        <dl className="flex gap-10 sm:gap-14">
          {stats.map(({ value, label }) => (
            <div key={label} className="flex flex-col-reverse">
              <dt className="mt-1 text-sm text-muted">{label}</dt>
              <dd className="text-4xl font-light tracking-tight text-ink sm:text-5xl">{value}</dd>
            </div>
          ))}
        </dl>

        <h1 className="mt-10 text-ink lg:my-auto">
          <span className="sr-only">Hello, I&apos;m Tharusha Sangeeth, a full-stack developer</span>
          <span aria-hidden="true" className="-ml-[0.06em] block select-none text-[28vw] sm:text-[min(24vw,13rem)] lg:text-[clamp(7rem,15.5vw,16rem)] leading-[0.95] tracking-[-0.055em]">
            {[..."Hello"].map((letter, index) => (
              <span key={index} data-letter style={{ "--i": index } as CSSProperties} className="greeting-letter font-[250] transition-[font-weight] duration-300 ease-out">
                {letter}
              </span>
            ))}
          </span>
          <span aria-hidden="true" className="hero-late mt-4 block max-w-[39vw] text-base sm:text-xl lg:max-w-72 xl:max-w-none">
            — I&apos;m Tharusha Sangeeth, a <span className="whitespace-nowrap">full-stack</span> developer
          </span>
        </h1>

        <div className="hero-late mt-6 flex flex-col items-start text-[0.9375rem] lg:mt-0 lg:flex-row lg:items-center lg:gap-x-7">
          <a href="#projects" className="link-plain">Scroll down <span aria-hidden="true">↓</span></a>
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="link-line">LinkedIn</a>
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="link-line">GitHub</a>
        </div>
      </div>

      <div className="hero-portrait absolute bottom-0 right-0 w-[60vw] sm:w-[52vw] lg:right-[3vw] lg:w-[min(57vw,90svh,56rem)]">
        <Image
          src="/profile-cutout.webp"
          alt="Portrait of Tharusha Sangeeth"
          width={1016}
          height={971}
          preload
          sizes="(max-width: 640px) 60vw, 57vw"
          className="photo h-auto w-full"
        />
      </div>
    </section>
  );
}
