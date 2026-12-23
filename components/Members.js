import Section from "./Section";
import { members } from "@/data/content";

export default function Members() {
  const loop = [...members, ...members];

  return (
    <Section title="Member of" className="bg-soft/30">
      <div className="@container mx-auto w-full max-w-5xl overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_5%,black_95%,transparent)]">
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:animate-none">
          {loop.map((src, i) => (
            <div
              key={i}
              className="h-36 w-[33.3333cqw] min-w-[220px] shrink-0 p-3 sm:h-40"
            >
              <div className="grid size-full place-items-center rounded-xl border border-soft bg-white p-5 shadow-sm transition duration-300 hover:shadow-md">
                <img
                  src={src}
                  alt={`MTC membership ${(i % members.length) + 1}`}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
