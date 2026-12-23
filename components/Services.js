import Section from "./Section";
import { serviceDetails, specialised } from "@/data/servicesData";

export default function Services() {
  return (
    <Section title="Our services">
      <p className="mb-12 max-w-3xl text-lg">
        Whatever you ship and wherever it needs to go, we match your freight
        with the right mode and a vetted carrier, then stay on it until it is
        delivered.
      </p>
      <div className="space-y-16">
        {serviceDetails.map((s, i) => (
          <article
            key={s.title}
            className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14"
          >
            <img
              src={s.image}
              alt={s.alt}
              className={`h-64 w-full rounded-3xl bg-soft object-cover shadow-lg sm:h-80 ${i % 2 ? "lg:order-2" : ""}`}
            />
            <div>
              <span className="text-sm font-semibold uppercase tracking-widest text-muted">
                0{i + 1}
              </span>
              <h3 className="mb-3 mt-1 text-3xl font-bold text-brand">
                {s.title}
              </h3>
              <p className="mb-5">{s.text}</p>
              <ul className="grid gap-2 sm:grid-cols-2">
                {s.points.map((p) => (
                  <li key={p} className="flex gap-2">
                    <span className="mt-2 size-2 shrink-0 rounded-full bg-bright" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-16 rounded-3xl border border-soft bg-soft/30 p-6 sm:p-8">
        <h3 className="mb-4 text-xl font-bold">
          Specialised freight we handle
        </h3>
        <div className="flex flex-wrap gap-2">
          {specialised.map((item) => (
            <span
              key={item}
              className="rounded-full border border-soft bg-white px-4 py-1.5 text-sm font-medium text-brand"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </Section>
  );
}
