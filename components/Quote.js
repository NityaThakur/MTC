"use client";
import { useState } from "react";
import Section from "./Section";
import { company } from "@/data/content";

const field =
  "mt-1 block w-full rounded-lg border border-soft bg-white p-3 font-normal outline-none transition focus:border-bright focus:ring-2 focus:ring-bright/30";

export default function Quote() {
  const [sent, setSent] = useState(false);

  const mapAddress = encodeURIComponent(company.address);

  return (
    <Section id="quote" title="Get a quote" className="bg-soft/30">
      <div className="space-y-8">
        {/* Description */}
        <div className="max-w-3xl">
          <p className="text-lg leading-relaxed">
            Tell us about your shipment and we will get back to you with a rate.
            For urgent help, call{" "}
            <a
              href={`tel:${company.phone}`}
              className="font-semibold text-brand hover:text-bright"
            >
              {company.phone}
            </a>
            . Our team is ready to help you find the right transportation
            solution.
          </p>
        </div>

        {/* Form and Location Map */}
        <div className="grid items-stretch gap-8 lg:grid-cols-2">
          {/* Quote Form */}
          <form
            className="grid content-start gap-4 rounded-2xl border border-soft bg-white p-6 font-semibold shadow-lg sm:p-8"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
              e.currentTarget.reset();
            }}
          >
            <h3 className="mb-2 text-xl font-bold text-brand">
              Request a Shipping Quote
            </h3>

            <label>
              Your name
              <input name="name" required className={field} />
            </label>

            <label>
              Email
              <input name="email" type="email" required className={field} />
            </label>

            <label>
              Subject
              <input name="subject" required className={field} />
            </label>

            <label>
              Message (optional)
              <textarea name="message" rows={4} className={field} />
            </label>

            <button
              type="submit"
              className="rounded-lg bg-brand px-6 py-3 text-white transition duration-300 hover:scale-[1.02] hover:bg-bright sm:justify-self-start"
            >
              Request quote
            </button>

            {sent && (
              <p role="status" className="font-normal text-brand">
                This is a demo, so your request was not sent. Please call or
                email us.
              </p>
            )}
          </form>

          {/* Google Maps */}
          <div className="flex flex-col overflow-hidden rounded-2xl border border-soft bg-white shadow-lg">
            <div className="p-6 sm:p-8">
              <h3 className="text-xl font-bold text-brand">
                Visit Our Location
              </h3>

              <p className="mt-3 text-muted">{company.address}</p>

              <a
                href={`https://www.google.com/maps/search/?api=1&query=${mapAddress}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block font-semibold text-brand transition hover:text-bright"
              >
                Get Directions →
              </a>
            </div>

            <div className="min-h-[300px] flex-1 sm:min-h-[400px]">
              <iframe
                title="MTC company location"
                src={`https://maps.google.com/maps?q=${mapAddress}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "300px" }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
