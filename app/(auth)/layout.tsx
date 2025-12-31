import type { ReactNode } from "react";
import Link from "next/link";

export default function AuthLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50/80">
      <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-4 py-8">
        {/* Header with logo */}
        <header className="flex items-center gap-3">
          <Link
            href="/"
            className="flex h-12 w-12 items-center justify-center rounded-2xl bg-zinc-900 text-sm font-semibold text-white shadow-lg"
          >
            RAW
          </Link>
          <div className="leading-tight">
            <p className="text-sm font-semibold text-zinc-900">RAW Trading</p>
            <p className="text-xs text-zinc-500">Professional Trading Platform</p>
          </div>
        </header>

        {/* Main content */}
        <main className="flex flex-1 items-center justify-center py-8">
          <div className="w-full">{children}</div>
        </main>
      </div>
    </div>
  );
}
