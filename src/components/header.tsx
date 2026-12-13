"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import { profile } from "@/content/site";
import { CopyEmail } from "./copy-email";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#research", label: "Research" },
  { href: "/#experience", label: "Experience" },
  { href: "/#contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Close the mobile menu with Escape and return focus to its button.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const initials = profile.name
    .split(" ")
    .map((n) => n[0])
    .join("");

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-5 sm:pt-4">
      <div className="flex items-center justify-between gap-3">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="pill h-11 pr-4 pl-1.5 text-sm font-semibold"
          aria-label={`${profile.name}, home`}
        >
          <span
            aria-hidden
            className="grid size-8 place-items-center rounded-full bg-text text-[11px] font-bold tracking-tight text-white"
          >
            {initials}
          </span>
          {profile.name.split(" ")[0]}
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="pill h-11 gap-0 px-2">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="rounded-full px-3.5 py-2 text-sm font-medium transition-colors hover:bg-ink-raised"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden md:block">
          <CopyEmail />
        </div>

        <button
          ref={buttonRef}
          type="button"
          className="pill size-11 cursor-pointer justify-center md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
        </button>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <m.nav
            id="mobile-nav"
            aria-label="Main"
            className="mt-3 rounded-3xl border-[1.5px] border-text bg-white p-3 shadow-[0_3px_0_#111] md:hidden"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: 0.22, ease: [0.25, 1, 0.5, 1] } }}
            exit={{ opacity: 0, y: -6, transition: { duration: 0.14 } }}
          >
            <ul>
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="flex min-h-12 items-center rounded-2xl px-3 text-2xl font-bold tracking-[-0.04em] hover:bg-ink-raised"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-3 border-t border-line pt-3">
              <CopyEmail />
            </div>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
