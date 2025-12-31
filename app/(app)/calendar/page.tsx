"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { EconomicCalendar } from "@/components/tradingview";

export default function CalendarPage() {
  const [importance, setImportance] = useState<"-1,0,1" | "0,1" | "1">("-1,0,1");

  return (
    <div className="space-y-8 pb-20">
      {/* Hero Section */}
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight text-zinc-900 lg:text-5xl">
          Economic Calendar
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-zinc-600">
          Track key economic events, announcements, and indicators that move the markets.
          Filter by importance and currencies.
        </p>
      </div>

      {/* Filters */}
      <Card className="rounded-3xl border-white/70 bg-white/80 backdrop-blur-xl">
        <CardHeader>
          <CardTitle className="text-lg">Filter by Importance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            <Button
              variant={importance === "-1,0,1" ? "default" : "outline"}
              className="rounded-full"
              onClick={() => setImportance("-1,0,1")}
            >
              All Events
            </Button>
            <Button
              variant={importance === "0,1" ? "default" : "outline"}
              className="rounded-full"
              onClick={() => setImportance("0,1")}
            >
              Medium & High
            </Button>
            <Button
              variant={importance === "1" ? "default" : "outline"}
              className="rounded-full"
              onClick={() => setImportance("1")}
            >
              High Impact Only
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Calendar Widget */}
      <Card className="overflow-hidden rounded-3xl border-white/70 bg-white/80 backdrop-blur-xl">
        <CardContent className="p-0">
          <EconomicCalendar
            height={700}
            colorTheme="light"
            isTransparent={true}
            importanceFilter={importance}
          />
        </CardContent>
      </Card>

      {/* Info Cards */}
      <div className="grid gap-6 md:grid-cols-3">
        <Card className="rounded-2xl border-white/70 bg-white/80 backdrop-blur-xl">
          <CardContent className="p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-100 text-2xl">
              🔴
            </div>
            <h3 className="mt-4 font-semibold text-zinc-900">High Impact</h3>
            <p className="mt-2 text-sm text-zinc-500">
              Major events like NFP, interest rate decisions, and GDP releases that cause significant volatility.
            </p>
          </CardContent>
        </Card>
        <Card className="rounded-2xl border-white/70 bg-white/80 backdrop-blur-xl">
          <CardContent className="p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-100 text-2xl">
              🟠
            </div>
            <h3 className="mt-4 font-semibold text-zinc-900">Medium Impact</h3>
            <p className="mt-2 text-sm text-zinc-500">
              Important indicators like retail sales, PMI data, and housing reports.
            </p>
          </CardContent>
        </Card>
        <Card className="rounded-2xl border-white/70 bg-white/80 backdrop-blur-xl">
          <CardContent className="p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-yellow-100 text-2xl">
              🟡
            </div>
            <h3 className="mt-4 font-semibold text-zinc-900">Low Impact</h3>
            <p className="mt-2 text-sm text-zinc-500">
              Minor economic releases with limited market impact.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
