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
      <header className="flex flex-wrap items-start justify-between gap-4 rounded-3xl border border-white/70 bg-white/90 p-6 shadow-sm">
        <div className="space-y-3">
          <p className="text-xs uppercase tracking-[0.4em] text-blue-500">Trading Workspace</p>
          <h1 className="text-3xl font-semibold text-zinc-900">Execution cockpit</h1>
          <p className="max-w-2xl text-sm text-zinc-600">
            Live market feeds, interactive charts, blotters, and risk controls stay in sync with your saved
            preferences. Switch between the dashboard and workspace instantly—session state and layouts follow every move.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button asChild variant="outline">
            <Link href="/">Back to Dashboard</Link>
          </Button>
          <Button asChild>
            <Link href="/workspace">Go to Workspace</Link>
          </Button>
        </div>
      </header>

      <TradingWorkspace user={session} preferences={preferences} />
    </div>
  );
}
