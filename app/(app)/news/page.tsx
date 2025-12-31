"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TopStories, MarketOverview } from "@/components/tradingview";

export default function NewsPage() {
  return (
    <div className="space-y-8 pb-20">
      {/* Hero Section */}
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight text-zinc-900 lg:text-5xl">
          Market News
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-zinc-600">
          Stay informed with the latest market news, analysis, and insights.
          Quick briefs designed to be read in 20 seconds or less.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Main News Feed */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="overflow-hidden rounded-3xl border-white/70 bg-white/80 backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="text-2xl">📰</span>
                Top Stories
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <TopStories
                height={600}
                colorTheme="light"
                isTransparent={true}
                feedMode="all_symbols"
              />
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Market Overview */}
          <Card className="overflow-hidden rounded-3xl border-white/70 bg-white/80 backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="text-xl">📊</span>
                Market Overview
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <MarketOverview
                height={400}
                colorTheme="light"
                isTransparent={true}
              />
            </CardContent>
          </Card>

          {/* Quick Links */}
          <Card className="rounded-3xl border-white/70 bg-white/80 backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="text-lg">Quick Access</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <a
                href="/calendar"
                className="flex items-center gap-3 rounded-xl bg-zinc-50/80 p-3 transition-colors hover:bg-zinc-100"
              >
                <span className="text-xl">📅</span>
                <div>
                  <p className="font-medium text-zinc-900">Economic Calendar</p>
                  <p className="text-xs text-zinc-500">Upcoming events</p>
                </div>
              </a>
              <a
                href="/screener"
                className="flex items-center gap-3 rounded-xl bg-zinc-50/80 p-3 transition-colors hover:bg-zinc-100"
              >
                <span className="text-xl">🔍</span>
                <div>
                  <p className="font-medium text-zinc-900">Stock Screener</p>
                  <p className="text-xs text-zinc-500">Find opportunities</p>
                </div>
              </a>
              <a
                href="/markets"
                className="flex items-center gap-3 rounded-xl bg-zinc-50/80 p-3 transition-colors hover:bg-zinc-100"
              >
                <span className="text-xl">💹</span>
                <div>
                  <p className="font-medium text-zinc-900">Markets</p>
                  <p className="text-xs text-zinc-500">Live prices</p>
                </div>
              </a>
            </CardContent>
          </Card>

          {/* Categories */}
          <Card className="rounded-3xl border-white/70 bg-white/80 backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="text-lg">News Categories</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {["Stocks", "Forex", "Crypto", "Commodities", "Indices", "Economy"].map((cat) => (
                  <span
                    key={cat}
                    className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-700"
                  >
                    {cat}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
