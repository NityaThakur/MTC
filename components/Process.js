"use client";
import { useEffect, useRef, useState } from "react";
import Section from "./Section";
import { steps } from "@/data/content";
import { processImages } from "@/data/hero";

export default function Process() {
  const [active, setActive] = useState(0);
  const refs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number(e.target.dataset.i));
        });
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <Section title="Working process" className="bg-soft/30">
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="relative hidden h-[30rem] self-start overflow-hidden rounded-3xl bg-brand shadow-xl lg:sticky lg:top-28 lg:block">
          {processImages.map((image, i) => (
            <img
              key={image.alt}
              src={image.src}
              alt={image.alt}
              aria-hidden={i !== active}
              className={`absolute inset-0 size-full object-cover transition-all duration-700 ${i === active ? "translate-x-0 opacity-100" : "translate-x-10 opacity-0"}`}
            />
          ))}
          <div className="absolute inset-0 bg-linear-to-t from-black/70 via-brand/10 to-transparent" />
          <p className="absolute bottom-6 left-6 text-lg font-semibold text-white">
            Step {active + 1}: {steps[active][0]}
          </p>
        </div>

        <ol>
          {steps.map(([title, text], i) => (
            <li
              key={title}
              ref={(el) => (refs.current[i] = el)}
              data-i={i}
              className="flex items-center py-3 lg:min-h-[55vh]"
            >
              <div
                className={`w-full rounded-2xl border bg-white p-6 transition duration-500 sm:p-8 ${active === i ? "border-bright shadow-xl lg:scale-[1.03]" : "border-soft shadow-sm lg:opacity-50"}`}
              >
                <img
                  src={processImages[i].src}
                  alt={processImages[i].alt}
                  className="mb-5 h-48 w-full rounded-xl bg-soft object-cover lg:hidden"
                />
                <span
                  className={`mb-4 grid size-11 place-items-center rounded-full font-bold transition duration-500 ${active === i ? "bg-brand text-white" : "bg-soft text-brand"}`}
                >
                  {i + 1}
                </span>
                <h3 className="mb-2 text-xl font-bold">{title}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
