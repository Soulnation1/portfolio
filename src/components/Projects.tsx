"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "@/components/icons/SocialIcons";
import Reveal from "@/components/animations/Reveal";
import type { Project } from "@/types/portfolio";

function BrowserFrame({ project }: { project: Project }) {
  const host = project.demoUrl ? new URL(project.demoUrl).host : project.title.toLowerCase();

  return (
    <div className="group overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-[0_30px_60px_-25px_rgba(0,0,0,0.25)] transition duration-500 hover:-translate-y-1 hover:shadow-[0_40px_70px_-25px_rgba(79,70,229,0.35)]">
      <div className="flex h-9 items-center gap-1.5 border-b border-stone-200 bg-stone-100 px-3.5">
        <span className="h-2.5 w-2.5 rounded-full bg-stone-300" />
        <span className="h-2.5 w-2.5 rounded-full bg-stone-300" />
        <span className="h-2.5 w-2.5 rounded-full bg-stone-300" />
        <span className="ml-3 truncate rounded-md bg-white px-3 py-0.5 text-[11px] text-stone-500">
          {host}
        </span>
      </div>
      <div className="relative aspect-[16/10] overflow-hidden bg-stone-100">
        <Image
          src={project.image}
          alt={`${project.title} screenshot`}
          fill
          className="object-cover object-top transition duration-700 group-hover:scale-[1.03]"
          sizes="(max-width: 1024px) 100vw, 620px"
        />
      </div>
    </div>
  );
}

function CaseStudy({ project, index }: { project: Project; index: number }) {
  const reversed = index % 2 === 1;

  return (
    <Reveal className="grid items-center gap-8 lg:grid-cols-[1fr_1.25fr] lg:gap-14">
      <div className={reversed ? "lg:order-2" : ""}>
        <span className="text-sm font-bold text-stone-400">
          {String(index + 1).padStart(2, "0")}
        </span>
        <h3 className="mt-2 text-3xl font-bold tracking-tight text-stone-950 sm:text-4xl">
          {project.title}
        </h3>
        <p className="mt-4 text-base leading-relaxed text-stone-600">{project.description}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-stone-200 bg-stone-100 px-3 py-1 text-xs font-medium text-stone-700"
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="mt-6 flex items-center gap-5">
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
            >
              Visit live site
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-stone-600 hover:text-stone-950"
            >
              <GitHubIcon className="h-4 w-4" />
              GitHub
            </a>
          )}
        </div>
      </div>

      <div className={reversed ? "lg:order-1" : ""}>
        {project.demoUrl ? (
          <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title}`}>
            <BrowserFrame project={project} />
          </a>
        ) : (
          <BrowserFrame project={project} />
        )}
      </div>
    </Reveal>
  );
}

export default function Projects({ projects }: { projects: Project[] }) {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-28">
      <Reveal variant="clip">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-indigo-600">Selected work</p>
        <h2 className="mt-2 text-4xl font-bold tracking-tight text-stone-950 sm:text-5xl">
          Case studies
        </h2>
      </Reveal>

      <div className="mt-14 space-y-20 sm:space-y-28">
        {projects.map((project, index) => (
          <CaseStudy key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
