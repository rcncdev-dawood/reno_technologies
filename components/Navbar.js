"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  ["Solutions", "#solutions"],
  ["Modules", "#modules"],
  ["Platforms", "#platforms"],
  ["Products", "#products"],
  ["Offices", "#offices"],
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav ${scrolled || open ? "scrolled" : ""}`}>
      <div className="container-x flex items-center justify-between py-4">
        <a href="#top" className="flex items-center gap-3">
          <span className="logo-mark font-display">R</span>
          <span className="font-display text-lg font-bold tracking-tight">
            Reno<span className="text-[var(--teal-2)]">Technologies</span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="link">
              {label}
            </a>
          ))}
          <a href="#demo" className="btn btn-primary !py-2.5">
            Book a Demo
          </a>
        </nav>

        <button
          className="grid h-11 w-11 place-items-center md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <nav className="container-x flex max-h-[calc(100dvh-72px)] flex-col gap-4 overflow-y-auto pb-6 md:hidden">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="link text-base" onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <a href="#demo" className="btn btn-primary justify-center" onClick={() => setOpen(false)}>
            Book a Demo
          </a>
        </nav>
      )}
    </header>
  );
}
