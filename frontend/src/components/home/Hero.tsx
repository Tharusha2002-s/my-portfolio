import type { CSSProperties } from "react";
import Image from "next/image";
import StackExplorer from "./StackExplorer";
import { ArrowDown, GitHubIcon, LinkedInIcon } from "@/components/ui/Icons";
import { GITHUB_URL, LINKEDIN_URL } from "@/lib/site";
import type { Project } from "@/utils/api";

const order = (i: number) => ({ "--i": i }) as CSSProperties;

export default function Hero({ projects }: { projects: Project[] }) {
  return (
    <section id="hero" className="pb-16 pt-24 sm:pt-28 lg:pt-32">
      <div className="shell grid items-center gap-x-16 gap-y-10 md:grid-cols-[1.45fr_1fr]">
        <div>
          <h1 className="enter display text-[clamp(2.6rem,6.3vw,4.9rem)]" style={order(0)}>
            I build web apps end to end, from interface to server.
          </h1>
          <p className="enter mt-6 max-w-[34rem] text-lg leading-relaxed sm:text-xl" style={order(1)}>
            I&apos;m Tharusha Sangeeth, a Software Engineering undergraduate at Sabaragamuwa
            University of Sri Lanka. I work across the full stack and I&apos;m learning AI and
            machine learning with Python.
          </p>
          <div className="enter mt-8 flex flex-wrap items-center gap-3" style={order(2)}>
            <a href="#projects" className="btn btn-primary">
              See my projects <ArrowDown />
            </a>
            <a href="#contact" className="btn btn-quiet">
              Get in touch
            </a>
            <span className="flex max-lg:-ml-3 max-lg:w-full">
              <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="icon-btn">
                <GitHubIcon />
              </a>
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="icon-btn">
                <LinkedInIcon />
              </a>
            </span>
          </div>
        </div>

        <figure className="mx-auto w-full max-w-72 sm:max-w-80 md:max-w-none">
          <Image
            src="/profile.jpg"
            alt="Portrait of Tharusha Sangeeth"
            width={1000}
            height={1000}
            preload
            sizes="(max-width: 768px) 320px, 460px"
            className="aspect-[4/4.4] w-full rounded-2xl object-cover"
          />
          <figcaption className="mt-3 flex items-center gap-2 text-[0.9375rem]">
            <span className="size-2 rounded-full bg-ok" aria-hidden="true" />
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
