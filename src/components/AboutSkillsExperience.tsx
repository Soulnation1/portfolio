"use client";

import Reveal, { StaggerReveal } from "@/components/animations/Reveal";
import { companyName, experienceDates } from "@/components/WorkedWith";
import type { Experience, Profile, Skill } from "@/types/portfolio";

function SectionLabel({ label, title }: { label: string; title: string }) {
  return (
    <>
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-indigo-600">{label}</p>
      <h2 className="mt-2 text-3xl font-bold tracking-tight text-stone-950 sm:text-4xl">{title}</h2>
    </>
  );
}

export default function AboutSkillsExperience({
  profile,
  skills,
  experience,
}: {
  profile: Profile;
  skills: Skill[];
  experience: Experience[];
}) {
  const paragraphs = profile.aboutMeContent.split("\n\n").filter(Boolean);

  return (
    <>
      <section className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-28">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <Reveal id="about" className="scroll-mt-28">
            <SectionLabel label="About" title={profile.aboutMeHeader} />
            <div className="mt-6 space-y-4 text-base leading-relaxed text-stone-600">
              {paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </Reveal>

          <Reveal id="skills" delay={0.08} className="scroll-mt-28">
            <SectionLabel label="Stack" title="Tools I build with" />
            <StaggerReveal className="mt-6 divide-y divide-stone-200 rounded-3xl border border-stone-200 bg-white" stagger={0.06} y={24}>
              {skills.map((skill) => (
                <div key={skill.id} className="grid gap-3 p-5 sm:grid-cols-[130px_1fr] sm:gap-5">
                  <p className="text-sm font-semibold text-stone-950">{skill.category}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {skill.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full bg-stone-100 px-2.5 py-1 text-xs font-medium text-stone-700"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </StaggerReveal>
          </Reveal>
        </div>
      </section>

      <section id="experience" className="scroll-mt-28 border-y border-stone-200 bg-white">
        <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-28">
          <Reveal variant="clip">
            <SectionLabel label="Experience" title="Where I've worked" />
          </Reveal>

          <StaggerReveal className="mt-12 divide-y divide-stone-200 border-y border-stone-200" stagger={0.08} y={24}>
            {experience.map((item) => (
              <div key={item.id} className="grid gap-3 py-8 md:grid-cols-[240px_1fr] md:gap-10">
                <div>
                  <p className="text-lg font-bold tracking-tight text-stone-950">{companyName(item)}</p>
                  <p className="mt-1 text-sm text-stone-500">{experienceDates(item)}</p>
                </div>
                <div>
                  <p className="font-semibold text-indigo-600">{item.title}</p>
                  <p className="mt-2 max-w-2xl leading-relaxed text-stone-600">{item.description}</p>
                </div>
              </div>
            ))}
          </StaggerReveal>
        </div>
      </section>
    </>
  );
}
