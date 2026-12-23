import Link from "next/link";
import { company, nav, services } from "@/data/content";

export default function Footer() {
  const link = "text-white/70 transition-colors duration-300 hover:text-white";

  const socialLinks = [
    {
      name: "Twitter",
      href: "https://twitter.com/",
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
          <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-4.9-7.4L5.5 22H2.3l7.3-8.4L1.8 2h6.5l4.4 6.8L18.9 2Zm-1.1 17.9h1.7L7.3 4H5.5l12.3 15.9Z" />
        </svg>
      ),
    },
    {
      name: "Instagram",
      href: "https://www.instagram.com/",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          className="h-5 w-5"
        >
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="18" cy="6.5" r="0.8" fill="currentColor" />
        </svg>
      ),
    },
    {
      name: "LinkedIn",
      href: company.linkedin,
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
          <path d="M20.4 2H3.6C2.7 2 2 2.7 2 3.6v16.8c0 .9.7 1.6 1.6 1.6h16.8c.9 0 1.6-.7 1.6-1.6V3.6c0-.9-.7-1.6-1.6-1.6ZM8 19H5V9h3v10ZM6.5 7.7a1.7 1.7 0 1 1 0-3.4 1.7 1.7 0 0 1 0 3.4ZM19 19h-3v-4.9c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V19h-3V9h2.9v1.4h.1c.4-.8 1.5-1.7 3.1-1.7 3.2 0 3.6 2.1 3.6 4.8V19Z" />
        </svg>
      ),
    },
    {
      name: "WhatsApp",
      href: `https://wa.me/1${company.phone.replace(/\D/g, "")}`,
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
          <path d="M20.5 3.5A11.8 11.8 0 0 0 12.1 0C5.5 0 .1 5.4.1 12c0 2.1.6 4.2 1.6 6L0 24l6.2-1.6a12 12 0 0 0 5.9 1.5h.1c6.6 0 12-5.4 12-12 0-3.2-1.3-6.2-3.7-8.4ZM12.1 21.9c-1.8 0-3.6-.5-5.1-1.4l-.4-.2-3.7 1 1-3.6-.3-.5a9.9 9.9 0 0 1-1.5-5.2c0-5.5 4.5-10 10-10 2.7 0 5.2 1 7.1 2.9a10 10 0 0 1 2.9 7.1c0 5.4-4.5 9.9-10 9.9Zm5.5-7.5c-.3-.1-1.8-.9-2.1-1-.3-.1-.5-.1-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.1-1.3-.5-2.5-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.7l.5-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5-.1-.1-.7-1.7-1-2.3-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1 2.9 1.2 3.1c.1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.1-.3-.2-.6-.3Z" />
        </svg>
      ),
    },
  ];

  return (
    <footer className="border-t-4 border-bright bg-black text-white/80">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 lg:grid-cols-6">
        {/* Company Information */}
        <div className="lg:col-span-2">
          <Link href="/" className="inline-block">
            <img
              src="/mtc-logo.webp"
              alt="MTC Pvt. Ltd."
              className="mb-5 h-32 w-32 rounded-lg bg-white object-contain p-2"
            />
          </Link>

          <h3 className="mb-3 text-lg font-bold text-white">
            Moving Beyond Expectations
          </h3>

          <p className="max-w-md text-sm leading-7 text-white/70">
            MTC is a flexible and dedicated 3PL logistics service partner with
            assets specializing in transportation management and freight
            brokerage. We are a global supplier of Transport Solutions and use
            cutting-edge technology to organize, monitor, and track shipments
            from the point of origin to the point of destination with extensive
            operations.
          </p>

          {/* Social Media Links */}
          <div className="mt-6">
            <h3 className="mb-4 font-bold text-white">Follow Us</h3>

            <div className="flex flex-wrap gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  title={social.name}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition-all duration-300 hover:border-bright hover:bg-brand hover:text-white"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Links - Unchanged */}
        <div>
          <h3 className="mb-5 text-lg font-bold text-white">Quick links</h3>

          <ul className="space-y-3">
            {nav.map(([label, href]) => (
              <li key={href}>
                <Link href={href} className={link}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services - Unchanged */}
        <div>
          <h3 className="mb-5 text-lg font-bold text-white">Services</h3>

          <ul className="space-y-3">
            {services.map(([name]) => (
              <li key={name}>
                <span className={link}>{name}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Information */}
        <div className="lg:col-span-2">
          <h3 className="mb-5 text-lg font-bold text-white">Contact Us</h3>

          <ul className="space-y-4 text-sm">
            {/* Phone */}
            <li className="flex items-start gap-3">
              <span className="mt-1 text-bright">☎</span>
              <div>
                <p className="mb-1 font-semibold text-white">Phone</p>
                <a href={`tel:${company.phone}`} className={link}>
                  {company.phone}
                </a>
              </div>
            </li>

            {/* Email */}
            <li className="flex items-start gap-3">
              <span className="mt-1 text-bright">✉</span>
              <div>
                <p className="mb-1 font-semibold text-white">Email</p>
                <a href={`mailto:${company.email}`} className={link}>
                  {company.email}
                </a>
              </div>
            </li>

            {/* Address */}
            <li className="flex items-start gap-3">
              <span className="mt-1 text-bright">⌖</span>
              <div>
                <p className="mb-1 font-semibold text-white">Office Address</p>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={link}
                >
                  {company.address}
                </a>
              </div>
            </li>
          </ul>

          {/* Google Maps */}
          <div className="mt-6 overflow-hidden rounded-xl border border-white/10">
            <iframe
              title="MTC Office Location"
              src={`https://maps.google.com/maps?q=${encodeURIComponent(company.address)}&t=&z=13&ie=UTF8&iwloc=&output=embed`}
              width="100%"
              height="160"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-5 py-5 text-center text-sm text-white/60 sm:px-8">
          © {new Date().getFullYear()} MTC. All rights reserved.
          <span className="mx-2">|</span>
          Moving Beyond Expectations.
        </p>
      </div>
    </footer>
  );
}
