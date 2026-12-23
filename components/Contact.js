import Section from "./Section";
import { company } from "@/data/content";

const icons = {
  Phone: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-7 w-7"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.58 2.8.7a2 2 0 0 1 1.73 2.03Z" />
    </svg>
  ),
  Email: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-7 w-7"
    >
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-10 7L2 7" />
    </svg>
  ),
  Office: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-7 w-7"
    >
      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  ),
};

export default function Contact() {
  const items = [
    {
      label: "Phone",
      value: company.phone,
      href: `tel:${company.phone}`,
    },
    {
      label: "Email",
      value: company.email,
      href: `mailto:${company.email}`,
    },
    {
      label: "Office",
      value: company.address,
      href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.address)}`,
    },
  ];

  return (
    <Section title="Contact us">
      <div className="grid gap-6 md:grid-cols-3">
        {items.map((item) => (
          <a
            key={item.label}
            href={item.href}
            target={item.label === "Office" ? "_blank" : undefined}
            rel={item.label === "Office" ? "noopener noreferrer" : undefined}
            className="group rounded-2xl border border-soft bg-white p-7 transition-all duration-300 hover:-translate-y-2 hover:border-bright hover:shadow-xl"
          >
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-brand/10 text-brand transition-all duration-300 group-hover:bg-brand group-hover:text-white">
              {icons[item.label]}
            </div>

            <h3 className="mb-3 text-sm font-semibold uppercase tracking-widest text-muted">
              {item.label === "Office" ? "Location" : item.label}
            </h3>

            <p className="break-words text-lg font-semibold text-brand">
              {item.value}
            </p>
          </a>
        ))}
      </div>
    </Section>
  );
}
