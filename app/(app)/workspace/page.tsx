import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import { getWorkspacePreferences } from "@/lib/users";
import { Button } from "@/components/ui/button";
import { TradingWorkspace } from "@/components/workspace/trading-workspace";

export const metadata: Metadata = {
  title: "RAW Trading Workspace",
  description: "Institutional-grade execution cockpit with live data and saved layouts.",
};

export default async function WorkspacePage() {
  const session = await getSession();

  if (!session) {
    redirect("/login?redirect=/workspace");
  }

  const preferences = await getWorkspacePreferences(session.email);

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-start justify-between gap-4 rounded-3xl border border-white/70 bg-gradient-to-r from-white/90 to-blue-50/80 p-6 shadow-sm backdrop-blur-xl">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="flex h-3 w-3 rounded-full bg-emerald-500 shadow-lg shadow-emerald-500/50" />
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-emerald-600">Live Session</p>
          </div>
          <h1 className="text-3xl font-semibold text-zinc-900">Professional Trading Workspace</h1>
          <p className="max-w-2xl text-sm text-zinc-600">
            Real-time TradingView charts, market data, technical analysis, and advanced trading tools.
            Your preferences and layouts sync automatically across sessions.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button asChild variant="outline">
            <Link href="/">Back to Dashboard</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/markets">View Markets</Link>
          </Button>
          <Button asChild>
            <Link href="/trading">Start Trading</Link>
          </Button>
        </div>
      </header>

      <TradingWorkspace user={session} preferences={preferences} />
    </div>
  );
}
