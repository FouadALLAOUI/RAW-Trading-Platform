"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About RAW", href: "#about" },
  { label: "Trading", href: "#trading" },
  { label: "Markets", href: "#markets" },
  { label: "Reviews", href: "#reviews" },
  { label: "Pricing", href: "#pricing" },
  { label: "Support", href: "#support" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-100/70 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4">
        <div className="flex items-center gap-2">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-black text-white">
            RAW
          </div>
          <div>
            <p className="text-sm font-medium text-zinc-900">RAW Trading Platform</p>
            <p className="text-xs text-zinc-500">Performance. Transparency. Reliability.</p>
          </div>
        </div>
        <nav className="hidden items-center gap-6 text-sm font-medium text-zinc-600 md:flex">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="transition-colors hover:text-black">
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="hidden md:inline-flex" asChild>
            <a href="#pricing">Pricing</a>
          </Button>
          <Button className="hidden md:inline-flex" asChild>
            <a href="#trading">Start Trading</a>
          </Button>
          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            className="relative flex h-11 w-11 items-center justify-center rounded-2xl border border-zinc-200 md:hidden"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span
              className={cn(
                "absolute block h-0.5 w-6 bg-zinc-900 transition-all duration-300",
                menuOpen ? "translate-y-0 rotate-45" : "-translate-y-2"
              )}
            />
            <span
              className={cn(
                "absolute block h-0.5 w-6 bg-zinc-900 transition-opacity duration-300",
                menuOpen ? "opacity-0" : "opacity-100"
              )}
            />
            <span
              className={cn(
                "absolute block h-0.5 w-6 bg-zinc-900 transition-all duration-300",
                menuOpen ? "translate-y-0 -rotate-45" : "translate-y-2"
              )}
            />
          </button>
        </div>
      </div>

      <div className="md:hidden border-t border-zinc-100/80">
        <div className="flex gap-4 overflow-x-auto px-4 py-3 text-sm font-medium text-zinc-600">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="whitespace-nowrap rounded-full border border-zinc-200 px-4 py-2">
              {link.label}
            </a>
          ))}
        </div>
      </div>

      <div
        className={cn(
          "md:hidden fixed inset-x-4 top-24 rounded-3xl border border-zinc-100 bg-white p-6 shadow-2xl transition-all duration-300",
          menuOpen ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0"
        )}
      >
        <nav className="flex flex-col gap-3 text-base font-semibold text-zinc-900">
          {NAV_LINKS.map((link) => (
            <a
              key={`${link.href}-mobile`}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="rounded-2xl bg-zinc-50 px-4 py-3"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="mt-6 flex flex-col gap-3">
          <Button onClick={() => setMenuOpen(false)}>Start Trading</Button>
          <Button variant="outline" onClick={() => setMenuOpen(false)}>
            Support Desk
          </Button>
        </div>
      </div>
    </header>
  );
}
