import type { CSSProperties } from "react";
import DotField from "./DotField";
import Portrait from "./Portrait";
import StackExplorer from "./StackExplorer";
import { ArrowDown } from "@/components/ui/Icons";
import SocialLinks from "@/components/ui/SocialLinks";
import type { Project } from "@/utils/api";

const order = (i: number) => ({ "--i": i }) as CSSProperties;

export default function Hero({ projects }: { projects: Project[] }) {
  return (
    <section id="hero" className="relative isolate pb-16 pt-24 sm:pt-28 lg:pt-36">
      <DotField />
      <div className="shell grid items-center gap-x-16 gap-y-10 md:grid-cols-[1fr_15rem] lg:grid-cols-[1fr_19rem] lg:gap-x-24">
        <div>
          <h1 className="enter display text-[clamp(2.6rem,6.6vw,5.4rem)]" style={order(0)}>
            I build web apps end to end, from <span className="text-accent">interface</span> to{" "}
            <span className="text-second">server</span>.
          </h1>
          <p className="enter mt-6 max-w-[36rem] text-lg leading-relaxed sm:text-xl" style={order(1)}>
            I&apos;m Tharusha Sangeeth, a Software Engineering undergraduate at Sabaragamuwa
            University of Sri Lanka. I work across the full stack and I&apos;m learning AI and
            machine learning with Python.
          </p>
          <div className="enter mt-8 flex flex-wrap items-center gap-3" style={order(2)}>
            <a href="#projects" className="btn btn-primary">
              See my projects <ArrowDown />
            </a>
            <SocialLinks />
          </div>
        </div>

        <figure className="w-52 sm:w-60 md:w-full">
          <Portrait />
          <figcaption className="mt-3.5 flex items-center gap-2.5 text-[0.9375rem]">
            <span className="size-2 shrink-0 rounded-full bg-ok" aria-hidden="true" />
            Available for internships and projects
          </figcaption>
        </figure>
      </div>

      <div className="shell mt-14 lg:mt-20">
        <StackExplorer projects={projects} />
      </div>
    </section>
  );
}
