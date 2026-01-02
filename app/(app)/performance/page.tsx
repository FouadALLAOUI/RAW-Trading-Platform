import { PerformanceAnalytics } from "@/components/performance/PerformanceAnalytics";
import { ArrowLeft, Download, Share2 } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Performance Analytics | Trading Platform",
  description: "Comprehensive trading performance analysis with professional metrics",
};

export default function PerformancePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-50 via-white to-blue-50/30">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-zinc-200/50 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="subtle" size="sm" className="gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back
              </Button>
            </Link>
            <div className="hidden h-6 w-px bg-zinc-200 sm:block" />
            <div className="hidden sm:block">
              <h1 className="text-lg font-bold text-zinc-900">Performance Analytics</h1>
              <p className="text-xs text-zinc-500">Professional trading metrics & insights</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="gap-2">
              <Share2 className="h-4 w-4" />
              <span className="hidden sm:inline">Share</span>
            </Button>
            <Button variant="outline" size="sm" className="gap-2">
              <Download className="h-4 w-4" />
              <span className="hidden sm:inline">Export PDF</span>
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <PerformanceAnalytics />
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-200/50 bg-white/50 py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs text-zinc-500">
            Performance data is calculated based on your trading history. Past performance does not guarantee future results.
          </p>
        </div>
      </footer>
    </div>
  );
}
