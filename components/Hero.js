"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import Counter from "./Counter";
import { company, stats } from "@/data/content";
import { slides } from "@/data/hero";

const button =
  "w-full rounded-lg border-2 px-6 py-3 text-center font-semibold transition duration-300 hover:scale-105 sm:w-auto";

export default function Hero() {
  const [index, setIndex] = useState(0);
  const previous = (index - 1 + slides.length) % slides.length;

  useEffect(() => {
    const timer = setInterval(
      () => setIndex((i) => (i + 1) % slides.length),
      3500,
    );
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative isolate overflow-hidden bg-brand text-white">
      {slides.map((slide, i) => (
        <img
          key={slide.word}
          src={slide.image}
          alt=""
          aria-hidden="true"
          className={`absolute inset-0 -z-20 size-full object-cover transition-opacity duration-1000 ${i === index ? "opacity-100" : "opacity-0"}`}
        />
      ))}
      <div className="absolute inset-0 -z-10 bg-linear-to-br from-brand/95 via-brand/85 to-black/75" />
      <div className="pointer-events-none absolute -right-32 -top-32 -z-10 size-96 rounded-full bg-soft/25 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 sm:px-8 lg:grid-cols-2 lg:gap-14 lg:py-12">
        <div>
          <h2 className="mb-5 inline-block rounded-full border border-white/30 bg-white/10 px-4 py-1 text-sm font-semibold tracking-wide">
            We are MTC · Freight brokerage
          </h2>
          <h1
            aria-label="We believe in moving beyond expectations"
            className="text-4xl font-bold leading-tight sm:text-5xl xl:text-6xl"
          >
            We believe in moving beyond
            <span
              key={index}
              className="mt-3 block w-fit animate-rise rounded-lg bg-white px-3 py-1 text-brand motion-reduce:animate-none"
            >
              {slides[index].word}
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-base text-white/85 sm:text-lg">
            A versatile 3PL logistics partner with our own resources in freight
            brokerage and transportation management. We organise, track and
            monitor shipments from start to finish.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <Link
              href="/contact#quote"
              className={`${button} border-white bg-white text-brand hover:border-soft hover:bg-soft`}
            >
              Get a quote
            </Link>
            <a
              href={`tel:${company.phone}`}
              className={`${button} border-white/60 text-white hover:border-white hover:bg-white/15`}
            >
              Call {company.phone}
            </a>
          </div>
          <dl className="mt-10 grid grid-cols-3 gap-2 sm:gap-4">
            {stats.map(([number, label]) => (
              <div
                key={label}
                className="rounded-xl border border-white/20 bg-white/10 p-3 text-center backdrop-blur sm:p-4"
              >
                <dt className="text-xl font-bold tabular-nums sm:text-3xl">
                  <Counter value={number} />
                </dt>
                <dd className="text-xs text-white/80 sm:text-sm">{label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative h-72 overflow-hidden rounded-3xl bg-brand shadow-2xl shadow-black/30 ring-1 ring-white/30 sm:h-96 lg:h-[520px]">
          {slides.map((slide, i) => (
            <img
              key={slide.word}
              src={slide.image}
              alt={slide.alt}
              aria-hidden={i !== index}
              className={`absolute inset-0 size-full object-cover transition-all duration-1000 motion-reduce:transition-none ${i === index ? "translate-x-0 opacity-100" : i === previous ? "-translate-x-1/3 opacity-0" : "translate-x-full opacity-0"}`}
            />
          ))}
          <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/60 via-brand/10 to-transparent" />
          <div className="pointer-events-none absolute -left-1/3 inset-y-0 w-1/4 -skew-x-12 animate-sheen bg-linear-to-r from-transparent via-white/20 to-transparent motion-reduce:hidden" />
          <span
            key={slides[index].tag}
            className="absolute left-4 top-4 animate-rise rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-brand shadow motion-reduce:animate-none sm:text-sm"
          >
            {slides[index].tag}
          </span>
          <div className="absolute bottom-4 left-4 flex gap-2">
            {slides.map((slide, i) => (
              <button
                key={slide.word}
                aria-label={`Show slide ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-2 rounded-full transition-all ${i === index ? "w-8 bg-white" : "w-2 bg-white/50"}`}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="h-1 bg-linear-to-r from-soft via-muted to-bright" />
    </section>
  );
}
