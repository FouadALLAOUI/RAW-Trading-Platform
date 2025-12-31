"use client";

import { useEffect, useMemo, useRef, useState, useTransition, memo } from "react";
import {
  AreaSeries,
  HistogramSeries,
  createChart,
  ColorType,
  type IChartApi,
  type ISeriesApi,
  type UTCTimestamp,
  LineStyle,
} from "lightweight-charts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { saveWorkspacePreferencesAction } from "@/app/(app)/workspace/actions";
import type { WorkspacePreferences } from "@/lib/users";
import { AdvancedChart, TechnicalAnalysis, MarketSummary, MiniChart } from "@/components/tradingview";

// ============================================================================
// STABLE TRADINGVIEW WIDGETS - These won't re-render with market updates
// ============================================================================

const StableAdvancedChart = memo(function StableAdvancedChart() {
  return (
    <div className="h-[500px] w-full overflow-hidden rounded-2xl border border-zinc-100">
      <AdvancedChart
        symbol="FX:EURUSD"
        height={500}
        colorTheme="light"
        interval="60"
        allowSymbolChange={true}
        hideTopToolbar={false}
        hideSideToolbar={false}
        withdateranges={true}
        details={true}
        calendar={false}
      />
    </div>
  );
});

const StableMiniCharts = memo(function StableMiniCharts() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <Card className="overflow-hidden border-white/70 bg-white/80 backdrop-blur-xl p-0">
        <CardContent className="p-0">
          <MiniChart symbol="FX:GBPUSD" height={180} colorTheme="light" />
        </CardContent>
      </Card>
      <Card className="overflow-hidden border-white/70 bg-white/80 backdrop-blur-xl p-0">
        <CardContent className="p-0">
          <MiniChart symbol="CRYPTO:BTCUSD" height={180} colorTheme="light" />
        </CardContent>
      </Card>
      <Card className="overflow-hidden border-white/70 bg-white/80 backdrop-blur-xl p-0">
        <CardContent className="p-0">
          <MiniChart symbol="TVC:GOLD" height={180} colorTheme="light" />
        </CardContent>
      </Card>
      <Card className="overflow-hidden border-white/70 bg-white/80 backdrop-blur-xl p-0">
        <CardContent className="p-0">
          <MiniChart symbol="FOREXCOM:NSXUSD" height={180} colorTheme="light" />
        </CardContent>
      </Card>
    </div>
  );
});

const StableTechnicalAnalysis = memo(function StableTechnicalAnalysis() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card className="overflow-hidden border-white/70 bg-white/80 backdrop-blur-xl">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <span className="text-xl">📊</span>
            EUR/USD Technical Analysis
          </CardTitle>
          <CardDescription>Buy/Sell/Hold ratings based on technical indicators</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <div className="h-[350px]">
            <TechnicalAnalysis symbol="FX:EURUSD" height={350} colorTheme="light" />
          </div>
        </CardContent>
      </Card>
      <Card className="overflow-hidden border-white/70 bg-white/80 backdrop-blur-xl">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <span className="text-xl">₿</span>
            BTC/USD Technical Analysis
          </CardTitle>
          <CardDescription>Crypto market sentiment indicators</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <div className="h-[350px]">
            <TechnicalAnalysis symbol="CRYPTO:BTCUSD" height={350} colorTheme="light" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
});

const StableMarketSummary = memo(function StableMarketSummary() {
  return (
    <div className="h-[350px] overflow-hidden">
      <MarketSummary height={350} colorTheme="light" />
    </div>
  );
});

const BASE_MARKETS = [
  { symbol: "EUR/USD", price: 1.0842, change: 0.12 },
  { symbol: "GBP/USD", price: 1.2631, change: -0.05 },
  { symbol: "USD/JPY", price: 142.11, change: 0.32 },
  { symbol: "AUD/USD", price: 0.6712, change: 0.08 },
  { symbol: "USD/CHF", price: 0.8765, change: -0.14 },
  { symbol: "XAU/USD", price: 2421.4, change: 0.21 },
  { symbol: "WTI", price: 74.32, change: -0.18 },
  { symbol: "NAS100", price: 17894.2, change: 0.44 },
  { symbol: "BTC/USD", price: 98234, change: 1.91 },
  { symbol: "ETH/USD", price: 3550, change: 1.12 },
];

const WATCHLIST = [
  { symbol: "SPX", last: 5174.2, change: 0.27 },
  { symbol: "DAX", last: 16224.5, change: -0.18 },
  { symbol: "NIKKEI", last: 38520, change: 0.35 },
  { symbol: "BTC", last: 98234, change: 1.84 },
  { symbol: "ETH", last: 3550, change: 1.12 },
  { symbol: "SOL", last: 184.12, change: 2.63 },
  { symbol: "ADA", last: 0.64, change: 1.05 },
];

const DIGITAL_ASSETS = [
  { pair: "BTC/USD", dominance: 48.2, flow: "+$3.4B", regime: "High momentum" },
  { pair: "ETH/BTC", dominance: 18.4, flow: "+$950M", regime: "Rotation" },
  { pair: "SOL/USD", dominance: 5.5, flow: "+$410M", regime: "Breakout" },
  { pair: "XRP/USD", dominance: 2.8, flow: "-$120M", regime: "Range" },
];

const POSITIONS = [
  { symbol: "EUR/USD", side: "Long", size: "4.5M", entry: 1.0812, last: 1.0845, pnl: 12450 },
  { symbol: "XAU/USD", side: "Short", size: "85 oz", entry: 2438.1, last: 2421.4, pnl: 14365 },
  { symbol: "NAS100", side: "Long", size: "30 lots", entry: 17680, last: 17894.2, pnl: 64200 },
];

const PENDING_ORDERS = [
  { symbol: "GBP/USD", type: "Limit Buy", level: 1.258, size: "2.0M", ttl: "2h" },
  { symbol: "USD/JPY", type: "Stop Sell", level: 141.6, size: "5.0M", ttl: "GTC" },
];

const TRADE_HISTORY = [
  { symbol: "EUR/USD", action: "Closed long", time: "09:32:11", pnl: 5400 },
  { symbol: "XAU/USD", action: "Reduced short", time: "09:08:44", pnl: 3150 },
  { symbol: "NAS100", action: "Added long", time: "08:55:02", pnl: -1425 },
];

const MARKET_GROUPS = [
  { label: "Forex", detail: "68 pairs" },
  { label: "Crypto", detail: "36 listings" },
  { label: "Indices", detail: "18 majors" },
  { label: "Commodities", detail: "24 contracts" },
];

const QUICK_NAV = [
  { label: "Dashboard", href: "/" },
  { label: "Workspace", href: "/workspace" },
  { label: "Analytics", href: "#analytics" },
  { label: "Settings", href: "#settings" },
];

const TIMEFRAMES = ["1M", "5M", "1H", "4H", "1D"] as const;
const INDICATORS = ["MA", "RSI", "MACD"] as const;
const LAYOUT_PRESETS = ["Multi-asset execution", "Single-asset focus", "Risk overlay"] as const;

type TimeframeKey = (typeof TIMEFRAMES)[number];
type IndicatorKey = (typeof INDICATORS)[number];
type LayoutPreset = (typeof LAYOUT_PRESETS)[number];
type ChartPoint = { time: UTCTimestamp; value: number };
type PriceLineHandle = ReturnType<ISeriesApi<"Area">["createPriceLine"]>;
type SaveBannerTone = "muted" | "success" | "error";

type SaveBanner = {
  message: string;
  tone: SaveBannerTone;
};

const DEFAULT_TIMEFRAME: TimeframeKey = "1H";
const DEFAULT_INDICATORS: Record<IndicatorKey, boolean> = {
  MA: true,
  RSI: false,
  MACD: false,
};
const DEFAULT_LAYOUT_PRESET: LayoutPreset = LAYOUT_PRESETS[0];

const CHART_SERIES: Record<TimeframeKey, number[]> = {
  "1M": [45, 50, 48, 53, 47, 55, 60, 58, 63, 59],
  "5M": [62, 65, 68, 64, 71, 69, 75, 79, 74, 80],
  "1H": [70, 74, 72, 76, 81, 79, 83, 90, 88, 92],
  "4H": [80, 84, 89, 94, 90, 96, 102, 97, 105, 111],
  "1D": [95, 101, 98, 107, 112, 118, 121, 128, 124, 133],
};

const VOLUME_SERIES: Record<TimeframeKey, number[]> = {
  "1M": [220, 180, 260, 190, 230, 280, 240, 300, 260, 320],
  "5M": [420, 360, 500, 480, 520, 610, 580, 640, 620, 700],
  "1H": [1200, 980, 1450, 1320, 1500, 1620, 1480, 1700, 1680, 1820],
  "4H": [2200, 2100, 2600, 2450, 2700, 3100, 2880, 3300, 3200, 3500],
  "1D": [4600, 4200, 5100, 4880, 5400, 6000, 5800, 6400, 6100, 6800],
};

const TIMEFRAME_SECONDS: Record<TimeframeKey, number> = {
  "1M": 60,
  "5M": 300,
  "1H": 3600,
  "4H": 14400,
  "1D": 86400,
};

const RISK_SNAPSHOT = {
  balance: 1_250_000,
  available: 690_000,
  exposure: 0.42,
  var: 38_000,
  maxDrawdown: "-2.1% (30d)",
  riskLevel: "Balanced",
};

function formatUsd(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: value >= 1000 ? 0 : 2,
  }).format(value);
}

function formatPnl(value: number) {
  const sign = value >= 0 ? "+" : "-";
  return `${sign}${formatUsd(Math.abs(value))}`;
}

function normalizeTimeframe(value?: string): TimeframeKey {
  return TIMEFRAMES.includes(value as TimeframeKey) ? (value as TimeframeKey) : DEFAULT_TIMEFRAME;
}

function normalizeLayoutPreset(value?: string): LayoutPreset {
  return LAYOUT_PRESETS.includes(value as LayoutPreset) ? (value as LayoutPreset) : DEFAULT_LAYOUT_PRESET;
}

function normalizeIndicators(source?: WorkspacePreferences["indicators"]): Record<IndicatorKey, boolean> {
  return {
    ...DEFAULT_INDICATORS,
    ...(source ?? {}),
  };
}

function buildChartSeries(timeframe: TimeframeKey): ChartPoint[] {
  const now = Math.floor(Date.now() / 1000);
  const step = TIMEFRAME_SECONDS[timeframe];
  const series = CHART_SERIES[timeframe];

  return series.map((value, index) => ({
    time: (now - (series.length - index) * step) as UTCTimestamp,
    value,
  }));
}

function buildVolumeSeries(timeframe: TimeframeKey, priceData?: ChartPoint[]) {
  const points = priceData ?? buildChartSeries(timeframe);
  const volumes = VOLUME_SERIES[timeframe];
  return points.map((point, index) => {
    const previous = points[index - 1]?.value ?? point.value;
    const rising = point.value >= previous;
    return {
      time: point.time,
      value: volumes[index % volumes.length],
      color: rising ? "rgba(16,185,129,0.6)" : "rgba(239,68,68,0.55)",
    };
  });
}

type TradingWorkspaceProps = {
  user: {
    name?: string;
    email: string;
  };
  preferences: WorkspacePreferences;
};

export function TradingWorkspace({ user, preferences }: TradingWorkspaceProps) {
  const [markets, setMarkets] = useState(BASE_MARKETS);
  const [streamPulse, setStreamPulse] = useState(false);
  const [activeTimeframe, setActiveTimeframe] = useState<TimeframeKey>(() => normalizeTimeframe(preferences.timeframe));
  const [activeLayoutPreset, setActiveLayoutPreset] = useState<LayoutPreset>(() => normalizeLayoutPreset(preferences.layoutPreset));
  const [activeIndicators, setActiveIndicators] = useState<Record<IndicatorKey, boolean>>(() => normalizeIndicators(preferences.indicators));
  const [saveBanner, setSaveBanner] = useState<SaveBanner | null>(null);
  const [isSaving, startSaving] = useTransition();

  const chartContainerRef = useRef<HTMLDivElement | null>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const seriesRef = useRef<ISeriesApi<"Area"> | null>(null);
  const volumeSeriesRef = useRef<ISeriesApi<"Histogram"> | null>(null);
  const priceLineRef = useRef<PriceLineHandle | null>(null);
  const initialTimeframeRef = useRef(activeTimeframe);

  useEffect(() => {
    const interval = setInterval(() => {
      setMarkets((prev) =>
        prev.map((market) => {
          const drift = (Math.random() - 0.5) * 0.2;
          const nextPrice = Number((market.price * (1 + drift / 100)).toFixed(4));
          const nextChange = Number((market.change + drift).toFixed(2));
          return { ...market, price: nextPrice, change: nextChange };
        })
      );
      setStreamPulse((prevPulse) => !prevPulse);
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const container = chartContainerRef.current;
    if (!container) {
      return;
    }

    const chart = createChart(container, {
      width: container.clientWidth,
      height: 320,
      layout: {
        background: { type: ColorType.Solid, color: "#ffffff" },
        textColor: "#0f172a",
      },
      grid: {
        vertLines: { color: "#f1f5f9" },
        horzLines: { color: "#f1f5f9" },
      },
      crosshair: {
        mode: 0,
      },
      rightPriceScale: {
        borderVisible: false,
        scaleMargins: { top: 0.2, bottom: 0.25 },
      },
      timeScale: {
        rightOffset: 8,
        barSpacing: 8,
        minBarSpacing: 3,
        borderVisible: false,
      },
    });

    const areaSeries = chart.addSeries(AreaSeries, {
      lineColor: "#18181b",
      topColor: "rgba(15,23,42,0.3)",
      bottomColor: "rgba(15,23,42,0.04)",
      lineWidth: 2,
      priceLineVisible: false,
    });

    const volumeSeries = chart.addSeries(HistogramSeries, {
      color: "rgba(37,99,235,0.4)",
      priceFormat: { type: "volume" },
      priceScaleId: "volume",
    });
    volumeSeries.priceScale().applyOptions({
      scaleMargins: { top: 0.8, bottom: 0 },
    });

    const initialPriceData = buildChartSeries(initialTimeframeRef.current);
    areaSeries.setData(initialPriceData);
    volumeSeries.setData(buildVolumeSeries(initialTimeframeRef.current, initialPriceData));

    const latestPrice = initialPriceData[initialPriceData.length - 1]?.value ?? initialPriceData[0]?.value ?? 0;
    priceLineRef.current = areaSeries.createPriceLine({
      price: latestPrice,
      color: "#2563eb",
      lineWidth: 2,
      lineStyle: LineStyle.Solid,
      axisLabelVisible: true,
      title: "RAW",
    });
    chart.timeScale().fitContent();

    chartRef.current = chart;
    seriesRef.current = areaSeries;
    volumeSeriesRef.current = volumeSeries;

    const resizeObserver = new ResizeObserver(() => {
      if (!chartContainerRef.current) {
        return;
      }
      chart.applyOptions({ width: chartContainerRef.current.clientWidth });
      chart.timeScale().fitContent();
    });
    resizeObserver.observe(container);

    return () => {
      resizeObserver.disconnect();
      chart.remove();
      chartRef.current = null;
      seriesRef.current = null;
      volumeSeriesRef.current = null;
      priceLineRef.current = null;
    };
  }, []);

  function updateSeriesForTimeframe(timeframe: TimeframeKey) {
    const priceData = buildChartSeries(timeframe);
    seriesRef.current?.setData(priceData);
    priceLineRef.current?.applyOptions({ price: priceData[priceData.length - 1]?.value ?? priceData[0]?.value ?? 0 });
    volumeSeriesRef.current?.setData(buildVolumeSeries(timeframe, priceData));
    chartRef.current?.timeScale().fitContent();
  }

  useEffect(() => {
    if (!seriesRef.current) {
      return;
    }
    updateSeriesForTimeframe(activeTimeframe);
  }, [activeTimeframe]);

  const traderLabel = useMemo(() => user.name || user.email.split("@")[0], [user]);
  const composePreferences = (overrides: Partial<WorkspacePreferences> = {}): WorkspacePreferences => ({
    timeframe: overrides.timeframe ?? activeTimeframe,
    layoutPreset: overrides.layoutPreset ?? activeLayoutPreset,
    indicators: overrides.indicators ?? activeIndicators,
  });

  const persistPreferences = (nextPreferences: WorkspacePreferences) => {
    setSaveBanner({ message: "Saving changes…", tone: "muted" });
    startSaving(() => {
      void saveWorkspacePreferencesAction(nextPreferences)
        .then(() => {
          setSaveBanner({ message: "Workspace synced", tone: "success" });
        })
        .catch(() => {
          setSaveBanner({ message: "Save failed • retry in a moment", tone: "error" });
        });
    });
  };

  const handleTimeframeChange = (timeframe: TimeframeKey) => {
    if (timeframe === activeTimeframe) {
      return;
    }
    setActiveTimeframe(timeframe);
    persistPreferences(
      composePreferences({
        timeframe,
      })
    );
  };

  const handleLayoutPresetChange = (preset: LayoutPreset) => {
    if (preset === activeLayoutPreset) {
      return;
    }
    setActiveLayoutPreset(preset);
    persistPreferences(
      composePreferences({
        layoutPreset: preset,
      })
    );
  };

  const toggleIndicator = (indicator: IndicatorKey) => {
    const nextIndicators = {
      ...activeIndicators,
      [indicator]: !activeIndicators[indicator],
    };
    setActiveIndicators(nextIndicators);
    persistPreferences(
      composePreferences({
        indicators: nextIndicators,
      })
    );
  };

  const handleResetPreferences = () => {
    const resetIndicators = { ...DEFAULT_INDICATORS };
    setActiveTimeframe(DEFAULT_TIMEFRAME);
    setActiveLayoutPreset(DEFAULT_LAYOUT_PRESET);
    setActiveIndicators(resetIndicators);
    persistPreferences({
      timeframe: DEFAULT_TIMEFRAME,
      layoutPreset: DEFAULT_LAYOUT_PRESET,
      indicators: resetIndicators,
    });
  };

  const saveBannerClass = saveBanner
    ? cn("text-xs font-semibold", {
        "text-zinc-500": saveBanner.tone === "muted",
        "text-emerald-600": saveBanner.tone === "success",
        "text-red-500": saveBanner.tone === "error",
      })
    : "";

  return (
    <div className="space-y-6">
      <section className="grid gap-4 rounded-3xl border border-white/70 bg-white/95 p-6 shadow-sm lg:grid-cols-[2fr,1fr]">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-blue-500">Account balance</p>
            <p className="text-3xl font-semibold text-zinc-900">{formatUsd(RISK_SNAPSHOT.balance)}</p>
            <p className="text-xs text-zinc-500">Session synced • layouts restored</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-blue-500">Available margin</p>
            <p className="text-3xl font-semibold text-zinc-900">{formatUsd(RISK_SNAPSHOT.available)}</p>
            <p className="text-xs text-zinc-500">Gross exposure {(RISK_SNAPSHOT.exposure * 100).toFixed(1)}%</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-blue-500">Risk level</p>
            <p className="text-3xl font-semibold text-amber-500">{RISK_SNAPSHOT.riskLevel}</p>
            <p className="text-xs text-zinc-500">VaR {formatUsd(RISK_SNAPSHOT.var)}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-blue-500">Session status</p>
            <p className="flex items-center gap-2 text-emerald-600">
              <span className="inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" /> Connected to RAW edge
            </p>
            <p className="text-xs text-zinc-500">User: {traderLabel}</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-end gap-3">
          <Button variant="outline">Modify Position</Button>
          <Button variant="outline">Close Trade</Button>
          <Button>Place Order</Button>
        </div>
      </section>

      <div className="grid gap-6 xl:grid-cols-[280px,minmax(0,1fr)]">
        <aside className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Markets</CardTitle>
              <CardDescription>Select venue & asset class</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {MARKET_GROUPS.map((group) => (
                <button
                  key={group.label}
                  type="button"
                  className="flex w-full items-center justify-between rounded-2xl border border-zinc-100 px-4 py-3 text-left transition hover:border-zinc-300"
                >
                  <span className="text-sm font-semibold text-zinc-900">{group.label}</span>
                  <span className="text-xs text-zinc-500">{group.detail}</span>
                </button>
              ))}
              <Button variant="outline" className="w-full">
                Add Market Scope
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>TradingView Watchlist</CardTitle>
              <CardDescription>Live market data</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <StableMarketSummary />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Custom Watchlists</CardTitle>
              <CardDescription>Your favorites</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {WATCHLIST.map((asset) => (
                <div key={asset.symbol} className="flex items-center justify-between rounded-2xl bg-zinc-50 px-4 py-3">
                  <div>
                    <p className="text-sm font-semibold text-zinc-900">{asset.symbol}</p>
                    <p className="text-xs text-zinc-500">Last</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-semibold text-zinc-900">{asset.last.toLocaleString()}</p>
                    <p className={cn("text-xs", asset.change >= 0 ? "text-emerald-600" : "text-red-500")}>{asset.change >= 0 ? "+" : ""}{asset.change}%</p>
                  </div>
                </div>
              ))}
              <Button size="sm" variant="outline" className="w-full">
                Add to Watchlist
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Digital asset tape</CardTitle>
              <CardDescription>Dominance + flow snapshot</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {DIGITAL_ASSETS.map((asset) => (
                <div key={asset.pair} className="rounded-2xl border border-zinc-100 p-4">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-zinc-900">{asset.pair}</p>
                    <span className="text-xs uppercase tracking-[0.3em] text-zinc-500">{asset.regime}</span>
                  </div>
                  <div className="mt-3 flex items-center justify-between text-xs text-zinc-500">
                    <div>
                      <p>Dominance</p>
                      <p className="text-base font-semibold text-zinc-900">{asset.dominance}%</p>
                    </div>
                    <div className="text-right">
                      <p>Net flow</p>
                      <p className={cn("text-base font-semibold", asset.flow.startsWith("-") ? "text-red-500" : "text-emerald-600")}>{asset.flow}</p>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Quick navigation</CardTitle>
              <CardDescription>Jump across workspaces</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              {QUICK_NAV.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="flex items-center justify-between rounded-2xl border border-zinc-100 px-4 py-3 text-sm font-semibold text-zinc-700 hover:border-zinc-300"
                >
                  {item.label}
                  <span aria-hidden="true">→</span>
                </a>
              ))}
            </CardContent>
          </Card>
        </aside>

        <div className="space-y-6">
          <Card className="border border-dashed border-zinc-200 bg-white/90">
            <CardHeader className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <CardTitle>Layout presets</CardTitle>
                <CardDescription>Restore and sync your preferred cockpit arrangement.</CardDescription>
              </div>
              <div className="text-right text-xs text-zinc-500">
                <p>Active preset</p>
                <p className="text-sm font-semibold text-zinc-900">{activeLayoutPreset}</p>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {LAYOUT_PRESETS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    disabled={isSaving}
                    onClick={() => handleLayoutPresetChange(preset)}
                    className={cn(
                      "rounded-full border px-4 py-2 text-xs font-semibold transition",
                      preset === activeLayoutPreset
                        ? "border-black bg-black text-white"
                        : "border-zinc-200 bg-white text-zinc-600 hover:border-zinc-400",
                      isSaving && "opacity-70"
                    )}
                  >
                    {preset}
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-3">
                {saveBanner ? <p className={saveBannerClass}>{saveBanner.message}</p> : <p className="text-xs text-zinc-500">Changes auto-sync via secure action.</p>}
                <div className="ml-auto flex gap-2">
                  <Button size="sm" variant="outline" onClick={handleResetPreferences} disabled={isSaving}>
                    Reset defaults
                  </Button>
                  <Button size="sm" onClick={() => persistPreferences(composePreferences())} disabled={isSaving}>
                    Sync now
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/95">
            <CardHeader className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <CardTitle>TradingView Advanced Chart</CardTitle>
                <CardDescription>Professional trading chart with full features</CardDescription>
              </div>
              <div className="flex items-center gap-2">
                <span className="flex h-2 w-2 rounded-full bg-emerald-500" />
                <span className="text-xs font-semibold text-emerald-600">Live</span>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <StableAdvancedChart />
            </CardContent>
          </Card>

          {/* Mini Charts Grid */}
          <StableMiniCharts />

          {/* Technical Analysis Section */}
          <StableTechnicalAnalysis />

          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader className="flex items-center justify-between">
                <div>
                  <CardTitle>Live Markets</CardTitle>
                  <CardDescription>Streaming ladder</CardDescription>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-600">
                  <span className={cn("inline-flex h-2.5 w-2.5 rounded-full", streamPulse ? "bg-emerald-400" : "bg-emerald-600")} />
                  Live
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {markets.map((market) => (
                  <div key={market.symbol} className="flex items-center justify-between rounded-2xl border border-zinc-100 px-4 py-3">
                    <div>
                      <p className="text-sm font-semibold text-zinc-900">{market.symbol}</p>
                      <p className="text-xs text-zinc-500">Exec ready</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-semibold text-zinc-900">{market.price.toFixed(4)}</p>
                      <p className={cn("text-xs", market.change >= 0 ? "text-emerald-600" : "text-red-500")}>
                        {market.change >= 0 ? "+" : ""}
                        {market.change.toFixed(2)}%
                      </p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Pending Orders</CardTitle>
                <CardDescription>Queued instructions</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {PENDING_ORDERS.map((order) => (
                  <div key={`${order.symbol}-${order.level}`} className="rounded-2xl border border-dashed border-zinc-200 p-4">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-semibold text-zinc-900">{order.symbol}</p>
                      <span className="text-xs uppercase tracking-[0.3em] text-zinc-500">{order.ttl}</span>
                    </div>
                    <p className="text-xs text-zinc-500">{order.type}</p>
                    <div className="mt-2 flex items-center justify-between text-sm">
                      <span>Level: {order.level}</span>
                      <span>Size: {order.size}</span>
                    </div>
                  </div>
                ))}
                <div className="flex gap-3">
                  <Button variant="outline" className="w-full">
                    Modify Position
                  </Button>
                  <Button className="w-full">Place Order</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <section className="rounded-3xl border border-white/70 bg-white/95 p-6 shadow-sm">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-blue-500">Workspace State</p>
            <h2 className="text-2xl font-semibold text-zinc-900">Positions • Orders • History</h2>
            <p className="text-sm text-zinc-500">Context persists when switching back to the Dashboard.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button variant="outline">Close Trade</Button>
            <Button>Start Trading</Button>
          </div>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="border border-zinc-100">
            <CardHeader>
              <CardTitle>Open Positions</CardTitle>
              <CardDescription>Real-time P&amp;L</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {POSITIONS.map((position) => (
                <div key={position.symbol} className="rounded-2xl border border-zinc-100 p-4">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-zinc-900">{position.symbol}</p>
                    <span className="text-xs font-medium uppercase tracking-[0.3em] text-zinc-500">{position.side}</span>
                  </div>
                  <div className="mt-2 grid grid-cols-2 gap-2 text-xs text-zinc-500">
                    <div>
                      <p>Size</p>
                      <p className="text-zinc-900">{position.size}</p>
                    </div>
                    <div>
                      <p>Entry</p>
                      <p className="text-zinc-900">{position.entry}</p>
                    </div>
                    <div>
                      <p>Last</p>
                      <p className="text-zinc-900">{position.last}</p>
                    </div>
                    <div>
                      <p>P&amp;L</p>
                      <p className={cn("text-sm font-semibold", position.pnl >= 0 ? "text-emerald-600" : "text-red-500")}>{formatPnl(position.pnl)}</p>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border border-zinc-100">
            <CardHeader>
              <CardTitle>Order Queue</CardTitle>
              <CardDescription>Pending + routed instructions</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {PENDING_ORDERS.map((order) => (
                <div key={`${order.symbol}-queue`} className="rounded-2xl border border-dashed border-zinc-200 p-4">
                  <p className="text-sm font-semibold text-zinc-900">{order.symbol}</p>
                  <p className="text-xs text-zinc-500">{order.type}</p>
                  <div className="mt-2 flex items-center justify-between text-xs">
                    <span>Level {order.level}</span>
                    <span>{order.size}</span>
                  </div>
                </div>
              ))}
              <Button size="sm" variant="outline" className="w-full">
                Modify Position
              </Button>
            </CardContent>
          </Card>

          <Card className="border border-zinc-100">
            <CardHeader>
              <CardTitle>Trade History</CardTitle>
              <CardDescription>Audit-ready timeline</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {TRADE_HISTORY.map((trade) => (
                <div key={`${trade.symbol}-${trade.time}`} className="rounded-2xl bg-zinc-50 p-4">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-zinc-900">{trade.symbol}</p>
                    <span className="text-xs text-zinc-500">{trade.time}</span>
                  </div>
                  <p className="text-xs text-zinc-500">{trade.action}</p>
                  <p className={cn("text-sm font-semibold", trade.pnl >= 0 ? "text-emerald-600" : "text-red-500")}>{formatPnl(trade.pnl)}</p>
                </div>
              ))}
              <Button size="sm" variant="outline" className="w-full">
                Export History
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
