import Reveal from "./Reveal";

export default function Section({
  title,
  id,
  className = "",
  dark = false,
  children,
}) {
  return (
    <section id={id} className={className}>
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <Reveal>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            {title}
          </h2>
          <div
            className={`mb-10 mt-4 h-1 w-14 rounded-full ${dark ? "bg-white" : "bg-bright"}`}
          />
          {children}
        </Reveal>
      </div>
    </section>
  );
}
