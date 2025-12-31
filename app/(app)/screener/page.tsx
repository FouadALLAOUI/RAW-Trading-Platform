"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Screener, CryptoScreener } from "@/components/tradingview";

type ScreenType = "stocks" | "crypto";
type Market = "america" | "uk" | "germany" | "japan" | "australia";

export default function ScreenerPage() {
  const [screenType, setScreenType] = useState<ScreenType>("stocks");
  const [market, setMarket] = useState<Market>("america");

  return (
    <div className="space-y-8 pb-20">
      {/* Hero Section */}
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight text-zinc-900 lg:text-5xl">
          Market Screener
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-zinc-600">
          Filter and discover trading opportunities using technical and fundamental indicators.
          Find top gainers, losers, and most volatile assets.
        </p>
      </div>

      {/* Screen Type Toggle */}
      <Card className="rounded-3xl border-white/70 bg-white/80 backdrop-blur-xl">
        <CardHeader>
          <CardTitle className="text-lg">Select Market Type</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Button
              variant={screenType === "stocks" ? "default" : "outline"}
              className="rounded-full"
              onClick={() => setScreenType("stocks")}
            >
              📈 Stocks
            </Button>
            <Button
              variant={screenType === "crypto" ? "default" : "outline"}
              className="rounded-full"
              onClick={() => setScreenType("crypto")}
            >
              ₿ Cryptocurrency
            </Button>
          </div>

          {screenType === "stocks" && (
            <div className="flex flex-wrap gap-2">
              <span className="text-sm text-zinc-500">Region:</span>
              {(["america", "uk", "germany", "japan", "australia"] as Market[]).map((m) => (
                <Button
                  key={m}
                  variant={market === m ? "default" : "outline"}
                  size="sm"
                  className="rounded-full capitalize"
                  onClick={() => setMarket(m)}
                >
                  {m === "america" ? "🇺🇸 USA" : m === "uk" ? "🇬🇧 UK" : m === "germany" ? "🇩🇪 Germany" : m === "japan" ? "🇯🇵 Japan" : "🇦🇺 Australia"}
                </Button>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Screener Widget */}
      <Card className="overflow-hidden rounded-3xl border-white/70 bg-white/80 backdrop-blur-xl">
        <CardContent className="p-0">
          {screenType === "stocks" ? (
            <Screener
              height={600}
              colorTheme="light"
              market={market}
              defaultColumn="overview"
              defaultScreen="general"
              showToolbar={true}
            />
          ) : (
            <CryptoScreener
              height={600}
              colorTheme="light"
              defaultColumn="overview"
              displayCurrency="USD"
            />
          )}
        </CardContent>
      </Card>

      {/* Quick Screens */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="rounded-2xl border-white/70 bg-gradient-to-br from-emerald-50 to-emerald-100/50 backdrop-blur-xl">
          <CardContent className="p-5">
            <div className="text-2xl">📈</div>
            <h3 className="mt-2 font-semibold text-zinc-900">Top Gainers</h3>
            <p className="mt-1 text-xs text-zinc-500">Biggest price increases today</p>
          </CardContent>
        </Card>
        <Card className="rounded-2xl border-white/70 bg-gradient-to-br from-red-50 to-red-100/50 backdrop-blur-xl">
          <CardContent className="p-5">
            <div className="text-2xl">📉</div>
            <h3 className="mt-2 font-semibold text-zinc-900">Top Losers</h3>
            <p className="mt-1 text-xs text-zinc-500">Biggest price decreases today</p>
          </CardContent>
        </Card>
        <Card className="rounded-2xl border-white/70 bg-gradient-to-br from-blue-50 to-blue-100/50 backdrop-blur-xl">
          <CardContent className="p-5">
            <div className="text-2xl">🔥</div>
            <h3 className="mt-2 font-semibold text-zinc-900">Most Volatile</h3>
            <p className="mt-1 text-xs text-zinc-500">High volatility opportunities</p>
          </CardContent>
        </Card>
        <Card className="rounded-2xl border-white/70 bg-gradient-to-br from-purple-50 to-purple-100/50 backdrop-blur-xl">
          <CardContent className="p-5">
            <div className="text-2xl">💰</div>
            <h3 className="mt-2 font-semibold text-zinc-900">Volume Leaders</h3>
            <p className="mt-1 text-xs text-zinc-500">Highest trading volume</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
