"use client";

import { StaggerReveal } from "@/components/animations/Reveal";
import type { Stat } from "@/types/portfolio";

export default function Stats({ stats, coreSkills = [] }: { stats: Stat[]; coreSkills?: string[] }) {
  return (
    <section className="mx-auto max-w-6xl px-5 sm:px-8">
      <StaggerReveal className="grid grid-cols-2 overflow-hidden rounded-3xl border border-stone-200 bg-white lg:grid-cols-4">
        {stats.map((stat, index) => (
          <div
            key={stat.label}
            className={`border-b border-stone-200 p-6 sm:p-8 lg:border-b-0 lg:border-r ${index % 2 === 0 ? "border-r" : ""}`}
          >
            <p className="text-4xl font-extrabold tracking-[-0.04em] text-stone-950 sm:text-5xl">
              {stat.value}
            </p>
            <p className="mt-2 text-sm text-stone-500">{stat.label}</p>
          </div>
        ))}

        {coreSkills.length > 0 && (
          <div className="col-span-2 p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-indigo-600">Core skills</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {coreSkills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-stone-200 bg-stone-50 px-3 py-1.5 text-sm font-semibold text-stone-800"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}
      </StaggerReveal>
    </section>
  );
}
