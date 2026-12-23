import Section from "./Section";
import { offers } from "@/data/content";

export default function Offer() {
  return (
    <Section
      title="What we offer: timely, cost-effective delivery"
      className="bg-linear-to-br from-[#5150dd] via-[#6261e8] to-[#3433a8] text-white"
      dark
    >
      <div className="grid gap-6 md:grid-cols-3">
        {offers.map(([title, text]) => (
          <div
            key={title}
            className="rounded-2xl border border-white/25 bg-white/10 p-7 shadow-lg backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:border-white/50 hover:bg-white/20 hover:shadow-2xl"
          >
            <h3 className="mb-3 text-xl font-bold text-white">{title}</h3>

            <p className="leading-relaxed text-white/90">{text}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
