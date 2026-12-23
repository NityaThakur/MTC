"use client";

import Section from "./Section";
import { faqs } from "@/data/content";

export default function Faq() {
  return (
    <Section title="Frequently asked questions">
      <div className="mx-auto w-full max-w-3xl space-y-3">
        {faqs.map(([question, answer]) => (
          <details
            key={question}
            onMouseEnter={(e) => {
              e.currentTarget.open = true;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.open = false;
            }}
            onFocus={(e) => {
              e.currentTarget.open = true;
            }}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) {
                e.currentTarget.open = false;
              }
            }}
            className="group cursor-pointer rounded-xl border border-soft bg-white px-5 py-4 shadow-sm transition-all duration-300 hover:border-bright hover:shadow-lg open:border-bright open:bg-soft/30"
          >
            <summary className="flex list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
              {question}

              <span className="shrink-0 text-2xl text-brand transition-transform duration-300 group-open:rotate-45">
                +
              </span>
            </summary>

            <p className="mt-3 cursor-default leading-relaxed text-gray-600">
              {answer}
            </p>
          </details>
        ))}
      </div>
    </Section>
  );
}
