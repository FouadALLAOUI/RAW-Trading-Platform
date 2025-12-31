import type { ReactNode } from "react";
import { Navbar } from "@/components/navbar";
import { getSession } from "@/lib/session";
import { TickerTape } from "@/components/tradingview";

export default async function AppLayout({
  children,
}: {
  children: ReactNode;
}) {
  const session = await getSession();

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f8fafc] via-white to-[#eff4ff] font-sans">
      {/* TradingView Ticker Tape - z-30 to stay below navbar */}
      <div className="sticky top-0 z-30 border-b border-zinc-200/50 bg-white/80 backdrop-blur-xl">
        <TickerTape colorTheme="light" isTransparent={true} />
      </div>
      <Navbar session={session} />
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-4 py-16 lg:gap-20">
        {children}
      </main>
    </div>
  );
}
