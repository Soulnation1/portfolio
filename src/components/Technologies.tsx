import Image from "next/image";
import { resolveTechnologyIcon } from "@/lib/technologies";
import type { Technology } from "@/types/portfolio";

export default function Technologies({ technologies }: { technologies: Technology[] }) {
  const items = [...technologies, ...technologies];

  return (
    <div className="relative mt-20 overflow-hidden py-2 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
      <div className="animate-marquee flex w-max items-center gap-3">
        {items.map((technology, index) => (
          <div
            key={`${technology.id}-${index}`}
            className="flex shrink-0 items-center gap-2.5 rounded-full border border-stone-200 bg-white py-2 pl-2 pr-4"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-stone-100">
              <Image src={resolveTechnologyIcon(technology)} alt="" width={16} height={16} className="h-4 w-4 object-contain" />
            </span>
            <span className="whitespace-nowrap text-sm font-medium text-stone-700">{technology.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
