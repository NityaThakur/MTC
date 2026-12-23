import Reveal from "./Reveal";
import { values } from "@/data/content";
import { aboutImage } from "@/data/hero";

export default function About() {
  return (
    <section className="bg-soft/30">
      <div className="mx-auto grid max-w-7xl items-stretch gap-10 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:gap-14 lg:py-24">
        <Reveal>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            About us
          </h2>
          <div className="mb-6 mt-4 h-1 w-14 rounded-full bg-bright" />
          <p className="mb-8 text-base sm:text-lg">
            Founded in 2020, MTC-MI set out to solve real shipping challenges.
            We use current technology and ongoing research to save our clients
            time and give them connected logistics solutions with distinctive
            service.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            {values.map(([title, text]) => (
              <div
                key={title}
                className="rounded-2xl border border-soft bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-bright hover:shadow-xl"
              >
                <h3 className="mb-2 text-lg font-bold text-brand">{title}</h3>
                <p className="text-sm sm:text-base">{text}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal>
          <div className="relative h-80 overflow-hidden rounded-3xl shadow-xl ring-1 ring-soft sm:h-[28rem] lg:h-full lg:min-h-[32rem]">
            <img
              src={aboutImage.src}
              alt={aboutImage.alt}
              className="absolute inset-0 size-full object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/70 via-brand/10 to-transparent" />
            <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/30 bg-white/15 p-5 text-white backdrop-blur-md sm:inset-x-6 sm:bottom-6">
              <p className="text-sm font-semibold uppercase tracking-widest text-soft">
                The power of brokerage
              </p>
              <p className="mt-1 text-base sm:text-lg">
                One call connects your freight to a network of vetted carriers,
                with one team accountable from pickup to delivery.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
