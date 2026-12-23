"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { nav } from "@/data/content";

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  const isActive = (href) => path === href;

  return (
    <header className="sticky top-0 z-50 border-b border-soft bg-white/95 backdrop-blur">
      <div className="relative mx-auto flex min-h-[76px] max-w-7xl items-center justify-between px-4 sm:px-8">
        {/* Logo */}
        <Link href="/" onClick={closeMenu} className="shrink-0">
          <img
            src="/mtc-logo.webp"
            alt="MTC Pvt. Ltd. - Moving Beyond Expectations"
            className="h-14 w-14 object-contain sm:h-16 sm:w-16"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-7 md:flex">
          {nav.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              className={`relative py-2 font-medium transition-colors duration-300
                ${
                  isActive(href)
                    ? "text-brand"
                    : "text-gray-700 hover:text-brand"
                }
                after:absolute after:bottom-0 after:left-0 after:h-[2px]
                after:bg-brand after:transition-all after:duration-300
                ${
                  isActive(href)
                    ? "after:w-full"
                    : "after:w-0 hover:after:w-full"
                }
              `}
            >
              {label}
            </Link>
          ))}

          <Link
            href="/contact#quote"
            className="rounded-lg bg-brand px-5 py-2.5 font-semibold text-white transition hover:bg-bright"
          >
            Get a quote
          </Link>
        </nav>

        {/* Mobile Toggle Button */}
        <button
          type="button"
          onClick={() => setOpen((previous) => !previous)}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-brand text-brand transition hover:bg-brand hover:text-white md:hidden"
        >
          {open ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="23"
              height="23"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="23"
              height="23"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M4 6h16" />
              <path d="M4 12h16" />
              <path d="M4 18h16" />
            </svg>
          )}
        </button>

        {/* Mobile Dropdown */}
        {open && (
          <nav
            id="mobile-navigation"
            className="absolute left-0 right-0 top-full flex flex-col gap-1 border-t border-soft bg-white px-5 py-4 shadow-xl md:hidden"
          >
            {nav.map(([label, href]) => (
              <Link
                key={href}
                href={href}
                onClick={closeMenu}
                className={`relative rounded-lg px-4 py-3 font-medium transition-colors duration-300
                  ${
                    isActive(href)
                      ? "bg-soft/30 text-brand"
                      : "text-gray-700 hover:bg-soft/30 hover:text-brand"
                  }
                  after:absolute after:bottom-1 after:left-4 after:h-[2px]
                  after:bg-brand after:transition-all after:duration-300
                  ${
                    isActive(href) ? "after:w-10" : "after:w-0 hover:after:w-10"
                  }
                `}
              >
                {label}
              </Link>
            ))}

            <Link
              href="/contact#quote"
              onClick={closeMenu}
              className="mt-2 rounded-lg bg-brand px-4 py-3 text-center font-semibold text-white transition hover:bg-bright"
            >
              Get a quote
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
