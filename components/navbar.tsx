"use client";

import { useEffect, useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About RAW", href: "/#about" },
  { label: "Trading", href: "/trading" },
  { label: "Markets", href: "/trading#instruments" },
  { label: "Reviews", href: "#reviews" },
  { label: "Pricing", href: "#pricing" },
  { label: "Support", href: "#support" },
  { label: "Contact", href: "#contact" },
];

type NavbarProps = {
  session?: {
    email: string;
    name?: string;
  } | null;
};

export function Navbar({ session }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [activeNav, setActiveNav] = useState<string>(NAV_LINKS[0]?.href ?? "#home");

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const authenticated = Boolean(session);
  const userLabel = session?.name || session?.email?.split("@")[0] || "Account";

  const handleLogout = () => {
    startTransition(async () => {
      await fetch("/api/auth/logout", { method: "POST" });
      window.location.href = "/";
    });
  };

  const handleNavSelect = (href: string) => {
    setActiveNav(href);
    setMenuOpen(false);
  };


  return (
    <header className="sticky top-0 z-40 bg-transparent">
      <div className="mx-auto w-full px-4 pt-4">
        <div className="flex flex-col gap-3">
          {/* Desktop navbar - three sections */}
          <div className="hidden lg:flex items-center gap-6 w-full">
            {/* Left container: Logo + Live session together */}
            <div className="flex items-center gap-4 rounded-2xl border border-white/70 bg-white/80 px-4 py-3 shadow-[0_12px_45px_rgba(15,23,42,0.07)] backdrop-blur-xl">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-black text-xs font-semibold uppercase tracking-wider text-white">
                RAW
              </div>
              <div className="leading-tight">
                <p className="text-sm font-semibold text-zinc-900">RAW Trading</p>
                <p className="text-xs text-zinc-500">Performance • Transparency • Reliability</p>
              </div>
              <div className="hidden xl:flex flex-col border-l border-zinc-200 pl-4 text-[11px] text-zinc-500">
                <span className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-emerald-600">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Live session
                </span>
                <span>London desk • latency &lt; 45ms</span>
              </div>
            </div>

            {/* Middle: Navigation links */}
            <nav className="flex-1 flex items-center justify-center">
              <div className="flex items-center gap-1 rounded-2xl border border-white/70 bg-white/80 px-3 py-2 shadow-[0_12px_45px_rgba(15,23,42,0.07)] backdrop-blur-xl">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    aria-current={activeNav === link.href ? "page" : undefined}
                    onClick={() => handleNavSelect(link.href)}
                    className={cn(
                      "rounded-full px-3 py-2 text-xs font-semibold transition-all",
                      activeNav === link.href
                        ? "bg-zinc-900 text-white shadow-[0_8px_18px_rgba(15,23,42,0.18)]"
                        : "text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100"
                    )}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </nav>

            {/* Right container: Actions */}
            <div className="flex items-center gap-3 rounded-2xl border border-white/70 bg-white/80 px-4 py-3 shadow-[0_12px_45px_rgba(15,23,42,0.07)] backdrop-blur-xl">
              {!authenticated && (
                <>
                  <Button variant="subtle" className="text-xs text-zinc-700" asChild>
                    <a href="/login">Client Login</a>
                  </Button>
                  <Button className="rounded-full bg-emerald-500 hover:bg-emerald-600 px-4 py-2 text-xs" asChild>
                    <a href="/register">Open Account</a>
                  </Button>
                </>
              )}
              {authenticated && (
                <>
                  <div className="flex items-center gap-2 text-xs text-zinc-700">
                    <span className="flex h-8 w-8 items-center justify-center rounded-2xl bg-zinc-900 text-[11px] font-semibold uppercase tracking-wide text-white">
                      {userLabel.slice(0, 2).toUpperCase()}
                    </span>
                    <div className="leading-tight">
                      <span className="block text-sm font-semibold text-zinc-900">{userLabel}</span>
                      <span className="text-xs text-zinc-500">RAW Dashboard</span>
                    </div>
                  </div>
                  <Button className="rounded-full px-4 py-2 text-xs" asChild>
                    <a href="/workspace">Workspace</a>
                  </Button>
                  <Button
                    variant="outline"
                    className="rounded-full border-zinc-200 px-4 py-2 text-xs"
                    onClick={handleLogout}
                    disabled={isPending}
                  >
                    {isPending ? "Signing out..." : "Logout"}
                  </Button>
                </>
              )}
            </div>
          </div>

          {/* Mobile navbar - single merged block */}
          <div className="flex lg:hidden flex-wrap items-center gap-3 rounded-2xl border border-white/70 bg-white/80 px-4 py-3 shadow-[0_12px_45px_rgba(15,23,42,0.07)] backdrop-blur-xl">
            <div className="flex flex-1 items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-black text-xs font-semibold uppercase tracking-wider text-white">
                RAW
              </div>
              <div className="leading-tight">
                <p className="text-sm font-semibold text-zinc-900">RAW Trading</p>
                <p className="text-xs text-zinc-500">Performance • Transparency • Reliability</p>
              </div>
            </div>
            <button
              type="button"
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              className="relative flex h-11 w-11 items-center justify-center rounded-2xl border border-zinc-200 bg-white"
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

          <div className="lg:hidden">
            <div className="flex flex-wrap gap-2 rounded-2xl border border-white/70 bg-white/85 p-2 text-xs font-semibold text-zinc-600 shadow-inner">
              {NAV_LINKS.map((link) => (
                <a
                  key={`${link.href}-chip`}
                  href={link.href}
                  onClick={() => handleNavSelect(link.href)}
                  className={cn(
                    "rounded-full px-3 py-2",
                    activeNav === link.href ? "bg-zinc-900 text-white" : "bg-white text-zinc-600"
                  )}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="lg:hidden">
        <div className="border-t border-white/60 bg-gradient-to-b from-white/90 to-white/70">
          <div className="flex flex-wrap gap-2 px-4 py-3 text-xs font-medium text-zinc-600">
            {!authenticated ? (
              <>
                <a href="/login" className="rounded-full border border-zinc-200 px-3 py-2">
                  Login
                </a>
                <a href="/register" className="rounded-full border border-zinc-900 bg-zinc-900 px-3 py-2 text-white">
                  Open Account
                </a>
              </>
            ) : (
              <>
                <a href="/workspace" className="rounded-full border border-zinc-200 px-3 py-2">
                  Workspace
                </a>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="rounded-full border border-zinc-200 px-3 py-2"
                  disabled={isPending}
                >
                  {isPending ? "Signing out..." : "Logout"}
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      <div
        className={cn(
          "lg:hidden fixed inset-x-4 top-24 rounded-3xl border border-zinc-100 bg-white p-5 shadow-2xl transition-all duration-300",
          menuOpen ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0"
        )}
      >
        <nav className="flex flex-col gap-3 text-base font-semibold text-zinc-900">
          {NAV_LINKS.map((link) => (
            <a
              key={`${link.href}-mobile`}
              href={link.href}
              aria-current={activeNav === link.href ? "page" : undefined}
              onClick={() => handleNavSelect(link.href)}
              className={cn(
                "rounded-2xl px-4 py-3",
                activeNav === link.href ? "bg-zinc-900 text-white" : "bg-zinc-50"
              )}
            >
              {link.label}
            </a>
          ))}
          {!authenticated && (
            <>
              <a
                href="/login"
                onClick={() => setMenuOpen(false)}
                className="rounded-2xl bg-zinc-50 px-4 py-3"
              >
                Login
              </a>
              <a
                href="/register"
                onClick={() => setMenuOpen(false)}
                className="rounded-2xl bg-zinc-50 px-4 py-3"
              >
                Sign Up
              </a>
            </>
          )}
          {authenticated && (
            <>
              <a
                href="/workspace"
                onClick={() => setMenuOpen(false)}
                className="rounded-2xl bg-zinc-50 px-4 py-3"
              >
                Workspace
              </a>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  handleLogout();
                }}
                className="rounded-2xl bg-zinc-900 px-4 py-3 text-white"
                disabled={isPending}
              >
                {isPending ? "Signing out..." : "Logout"}
              </button>
            </>
          )}
        </nav>
        <div className="mt-6 flex flex-col gap-3">
          <Button asChild>
            <a href={authenticated ? "/workspace" : "/trading"} onClick={() => setMenuOpen(false)}>
              {authenticated ? "Go to Workspace" : "Start Trading"}
            </a>
          </Button>
          <Button variant="outline" onClick={() => setMenuOpen(false)}>
            Support Desk
          </Button>
        </div>
      </div>
    </header>
  );
}
