"use client";

import { StaggerReveal } from "@/components/animations/Reveal";
import type { Stat } from "@/types/portfolio";

export default function Stats({ stats }: { stats: Stat[] }) {
  return (
    <section className="mx-auto max-w-6xl px-5 sm:px-8">
      <StaggerReveal className="grid grid-cols-2 overflow-hidden rounded-3xl border border-stone-200 bg-white lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="border-stone-200 p-6 sm:p-8 [&:not(:last-child)]:border-b lg:[&:not(:last-child)]:border-b-0 lg:[&:not(:last-child)]:border-r odd:border-r"
          >
            <p className="text-4xl font-extrabold tracking-[-0.04em] text-stone-950 sm:text-5xl">
              {stat.value}
            </p>
            <p className="mt-2 text-sm text-stone-500">{stat.label}</p>
          </div>
        ))}
      </StaggerReveal>
    </section>
  );
}
