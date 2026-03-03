"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const links = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`mx-auto mt-3 flex w-[calc(100%-1.5rem)] max-w-6xl items-center justify-between rounded-2xl border px-4 py-3 transition md:px-6 ${
          scrolled
            ? "border-[rgba(184,170,151,0.72)] bg-[rgba(250,244,236,0.88)] backdrop-blur"
            : "border-transparent bg-transparent"
        }`}
      >
        <a href="#" className="inline-flex items-center gap-2.5 no-underline">
          <span className="grid h-9 w-9 place-items-center rounded-md border border-[rgba(184,170,151,0.95)] bg-[var(--surface)] font-[var(--font-mono)] text-xs font-semibold tracking-[0.08em] text-[var(--accent)]">
            AN
          </span>
          <span className="text-sm font-semibold tracking-[0.04em] text-[var(--text)]">
            Ayush Nandi
          </span>
        </a>

        <ul className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)] transition hover:text-[var(--text)]"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a href="mailto:ayushnandi353@gmail.com" className="btn btn-outline hidden md:inline-flex">
          Hire Me
        </a>

        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          className="grid h-9 w-9 place-items-center rounded-md border border-[rgba(184,170,151,0.8)] bg-[var(--surface)] md:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label="Toggle navigation"
        >
          <span className="flex flex-col gap-1.5">
            {[0, 1, 2].map((index) => (
              <span
                key={index}
                className={`block h-0.5 w-4 rounded-full bg-[var(--text)] transition ${
                  mobileOpen
                    ? index === 0
                      ? "translate-y-2 rotate-45"
                      : index === 1
                        ? "opacity-0"
                        : "-translate-y-2 -rotate-45"
                    : ""
                }`}
              />
            ))}
          </span>
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-2 w-[calc(100%-1.5rem)] max-w-6xl rounded-xl border border-[rgba(184,170,151,0.8)] bg-[rgba(255,250,244,0.98)] p-4 shadow-[0_12px_30px_rgba(63,45,32,0.08)] md:hidden"
          >
            <ul className="space-y-1">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-md px-2 py-2 text-sm font-medium text-[var(--text-muted)] transition hover:bg-[var(--bg-soft)] hover:text-[var(--text)]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
