import type { ReactNode } from "react";
import Link from "next/link";

export default function AuthLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 text-white">
      <div className="mx-auto flex min-h-screen w-full max-w-5xl flex-col items-center justify-center px-4 py-16">
        <div className="mb-10 flex flex-col items-center gap-3 text-center">
          <Link href="/" className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-lg font-semibold">
            RAW
          </Link>
          <div>
            <p className="text-sm uppercase tracking-[0.45em] text-slate-300">RAW Trading Platform</p>
            <p className="text-base text-slate-400">Secure access to the professional dashboard</p>
          </div>
        </div>
        <div className="w-full max-w-3xl">{children}</div>
      </div>
    </div>
  );
}
