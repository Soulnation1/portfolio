import type { Experience } from "@/types/portfolio";

export function companyName(experience: Experience) {
  return experience.period.split("·")[0].trim();
}

export function experienceDates(experience: Experience) {
  const [, dates] = experience.period.split("·");
  return dates?.trim() ?? "";
}

export default function WorkedWith({ experience }: { experience: Experience[] }) {
  const companies = experience.map(companyName).filter(Boolean);
  if (!companies.length) return null;

  return (
    <div className="border-y border-stone-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-10 gap-y-3 px-5 py-7 sm:px-8">
        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-stone-500">
          Worked with
        </span>
        {companies.map((company) => (
          <span key={company} className="text-[15px] font-semibold text-stone-400">
            {company}
          </span>
        ))}
      </div>
    </div>
  );
}
