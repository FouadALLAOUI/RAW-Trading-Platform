"use client";

import { useEffect, useRef, useState, useMemo } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  TrendingUp,
  TrendingDown,
  Target,
  Activity,
  BarChart3,
  Clock,
  Award,
  AlertTriangle,
  ArrowUpRight,
  ArrowDownRight,
  Percent,
  DollarSign,
  Calendar,
  Zap,
  Shield,
  LineChart,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Trade,
  DailyEquity,
  PerformanceMetrics,
  calculateAllMetrics,
  generateMockTrades,
  generateMockEquityCurve,
  formatCurrency,
  formatPercent,
  getMetricRating,
} from "@/lib/performance";
import { createChart, IChartApi, ISeriesApi, Time, ColorType, AreaData, HistogramData, AreaSeries, HistogramSeries } from "lightweight-charts";

const TIME_PERIODS = ["1W", "1M", "3M", "YTD", "1Y", "ALL"] as const;
type TimePeriod = (typeof TIME_PERIODS)[number];

interface MetricCardProps {
  title: string;
  value: string;
  subtitle?: string;
  icon: React.ReactNode;
  trend?: "up" | "down" | "neutral";
  rating?: "excellent" | "good" | "average" | "poor";
}

function MetricCard({ title, value, subtitle, icon, trend, rating }: MetricCardProps) {
  const ratingColors = {
    excellent: "text-emerald-600 bg-emerald-50 border-emerald-200",
    good: "text-blue-600 bg-blue-50 border-blue-200",
    average: "text-amber-600 bg-amber-50 border-amber-200",
    poor: "text-red-600 bg-red-50 border-red-200",
  };

  const trendIcon = trend === "up" ? (
    <ArrowUpRight className="h-4 w-4 text-emerald-500" />
  ) : trend === "down" ? (
    <ArrowDownRight className="h-4 w-4 text-red-500" />
  ) : null;

  return (
    <Card className={cn("relative overflow-hidden transition-all hover:shadow-lg", rating && ratingColors[rating])}>
      <CardContent className="p-5">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">{title}</p>
            <div className="flex items-center gap-2">
              <p className="text-2xl font-bold">{value}</p>
              {trendIcon}
            </div>
            {subtitle && <p className="text-xs text-zinc-500">{subtitle}</p>}
          </div>
          <div className={cn("rounded-xl p-2.5", rating ? "bg-white/50" : "bg-zinc-100")}>
            {icon}
          </div>
        </div>
        {rating && (
          <div className="absolute -right-6 -top-6 h-16 w-16 rounded-full bg-white/20" />
        )}
      </CardContent>
    </Card>
  );
}

interface TradeRowProps {
  trade: Trade;
}

function TradeRow({ trade }: TradeRowProps) {
  const isProfit = trade.pnl > 0;
  return (
    <div className="flex items-center justify-between rounded-xl border border-zinc-100 bg-white px-4 py-3 transition-colors hover:bg-zinc-50">
      <div className="flex items-center gap-3">
        <div className={cn("flex h-8 w-8 items-center justify-center rounded-lg", isProfit ? "bg-emerald-100" : "bg-red-100")}>
          {isProfit ? (
            <TrendingUp className="h-4 w-4 text-emerald-600" />
          ) : (
            <TrendingDown className="h-4 w-4 text-red-600" />
          )}
        </div>
        <div>
          <p className="text-sm font-semibold text-zinc-900">{trade.symbol}</p>
          <p className="text-xs text-zinc-500 capitalize">{trade.type}</p>
        </div>
      </div>
      <div className="text-right">
        <p className={cn("text-sm font-semibold", isProfit ? "text-emerald-600" : "text-red-600")}>
          {formatCurrency(trade.pnl)}
        </p>
        <p className="text-xs text-zinc-500">{formatPercent(trade.pnlPercent)}</p>
      </div>
    </div>
  );
}

export function PerformanceAnalytics() {
  const [selectedPeriod, setSelectedPeriod] = useState<TimePeriod>("3M");
  const [trades, setTrades] = useState<Trade[]>([]);
  const [equityCurve, setEquityCurve] = useState<DailyEquity[]>([]);
  const [metrics, setMetrics] = useState<PerformanceMetrics | null>(null);
  
  const chartContainerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const areaSeriesRef = useRef<ISeriesApi<"Area", Time> | null>(null);
  const volumeSeriesRef = useRef<ISeriesApi<"Histogram", Time> | null>(null);

  // Generate mock data on mount
  useEffect(() => {
    const mockTrades = generateMockTrades(247); // 6 months of trading
    const mockEquity = generateMockEquityCurve(500000, 180); // $500K starting, 6 months
    
    setTrades(mockTrades);
    setEquityCurve(mockEquity);
    
    const equityValues = mockEquity.map(e => e.balance);
    const calculatedMetrics = calculateAllMetrics(mockTrades, equityValues, 500000);
    setMetrics(calculatedMetrics);
  }, []);

  // Initialize chart
  useEffect(() => {
    if (!chartContainerRef.current || equityCurve.length === 0) return;

    // Clean up existing chart
    if (chartRef.current) {
      chartRef.current.remove();
      chartRef.current = null;
    }

    const chart = createChart(chartContainerRef.current, {
      layout: {
        background: { type: ColorType.Solid, color: "transparent" },
        textColor: "#71717a",
        fontFamily: "Inter, system-ui, sans-serif",
      },
      grid: {
        vertLines: { color: "rgba(0, 0, 0, 0.04)" },
        horzLines: { color: "rgba(0, 0, 0, 0.04)" },
      },
      crosshair: {
        mode: 1,
        vertLine: { color: "#3b82f6", width: 1, style: 2 },
        horzLine: { color: "#3b82f6", width: 1, style: 2 },
      },
      rightPriceScale: {
        borderVisible: false,
        scaleMargins: { top: 0.1, bottom: 0.2 },
      },
      timeScale: {
        borderVisible: false,
        timeVisible: true,
        secondsVisible: false,
      },
      handleScale: { axisPressedMouseMove: true },
      handleScroll: { vertTouchDrag: true },
    });

    chartRef.current = chart;

    // Add area series for equity curve
    const areaSeries = chart.addSeries(AreaSeries, {
      lineColor: "#3b82f6",
      topColor: "rgba(59, 130, 246, 0.4)",
      bottomColor: "rgba(59, 130, 246, 0.0)",
      lineWidth: 2,
      priceFormat: { type: "custom", formatter: (price: number) => `$${price.toLocaleString()}` },
    });
    areaSeriesRef.current = areaSeries;

    // Add histogram for daily P&L
    const volumeSeries = chart.addSeries(HistogramSeries, {
      color: "#22c55e",
      priceFormat: { type: "custom", formatter: (price: number) => `$${price.toFixed(0)}` },
      priceScaleId: "",
    });
    volumeSeries.priceScale().applyOptions({
      scaleMargins: { top: 0.8, bottom: 0 },
    });
    volumeSeriesRef.current = volumeSeries;

    // Set data
    const equityData: AreaData<Time>[] = equityCurve.map(e => ({
      time: e.date.toISOString().split("T")[0] as Time,
      value: e.balance,
    }));
    areaSeries.setData(equityData);

    const pnlData: HistogramData<Time>[] = equityCurve.map(e => ({
      time: e.date.toISOString().split("T")[0] as Time,
      value: e.pnl,
      color: e.pnl >= 0 ? "#22c55e" : "#ef4444",
    }));
    volumeSeries.setData(pnlData);

    chart.timeScale().fitContent();

    // Handle resize
    const handleResize = () => {
      if (chartContainerRef.current && chartRef.current) {
        chartRef.current.applyOptions({
          width: chartContainerRef.current.clientWidth,
          height: 350,
        });
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      if (chartRef.current) {
        chartRef.current.remove();
        chartRef.current = null;
      }
    };
  }, [equityCurve]);

  // Recent trades (last 10)
  const recentTrades = useMemo(() => {
    return [...trades].sort((a, b) => b.exitDate.getTime() - a.exitDate.getTime()).slice(0, 8);
  }, [trades]);

  // Performance by symbol sorted by P&L
  const symbolPerformance = useMemo(() => {
    if (!metrics) return [];
    return Object.entries(metrics.performanceBySymbol)
      .map(([symbol, data]) => ({ symbol, ...data }))
      .sort((a, b) => b.pnl - a.pnl);
  }, [metrics]);

  if (!metrics) {
    return (
      <div className="flex h-96 items-center justify-center">
        <div className="flex items-center gap-3 text-zinc-500">
          <Activity className="h-5 w-5 animate-pulse" />
          <span>Loading performance data...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Time Period Filter */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-zinc-900">Performance Analytics</h2>
          <p className="text-sm text-zinc-500">Comprehensive trading performance analysis</p>
        </div>
        <div className="flex gap-2">
          {TIME_PERIODS.map((period) => (
            <Button
              key={period}
              size="sm"
              variant={selectedPeriod === period ? "default" : "outline"}
              onClick={() => setSelectedPeriod(period)}
              className="min-w-[50px]"
            >
              {period}
            </Button>
          ))}
        </div>
      </div>

      {/* KPI Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Total P&L"
          value={formatCurrency(metrics.totalPnL)}
          subtitle={formatPercent(metrics.totalPnLPercent)}
          icon={<DollarSign className="h-5 w-5 text-emerald-600" />}
          trend={metrics.totalPnL >= 0 ? "up" : "down"}
          rating={metrics.totalPnL >= 0 ? "excellent" : "poor"}
        />
        <MetricCard
          title="Win Rate"
          value={`${metrics.winRate.toFixed(1)}%`}
          subtitle={`${metrics.winningTrades}W / ${metrics.losingTrades}L`}
          icon={<Target className="h-5 w-5 text-blue-600" />}
          rating={getMetricRating("winRate", metrics.winRate)}
        />
        <MetricCard
          title="Sharpe Ratio"
          value={metrics.sharpeRatio.toFixed(2)}
          subtitle="Risk-adjusted return"
          icon={<Activity className="h-5 w-5 text-violet-600" />}
          rating={getMetricRating("sharpeRatio", metrics.sharpeRatio)}
        />
        <MetricCard
          title="Max Drawdown"
          value={`-${metrics.maxDrawdownPercent.toFixed(1)}%`}
          subtitle={formatCurrency(-metrics.maxDrawdown)}
          icon={<AlertTriangle className="h-5 w-5 text-amber-600" />}
          rating={getMetricRating("maxDrawdownPercent", metrics.maxDrawdownPercent)}
        />
      </div>

      {/* Equity Curve Chart */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <LineChart className="h-5 w-5 text-blue-600" />
                Equity Curve
              </CardTitle>
              <CardDescription>Account balance over time with daily P&L</CardDescription>
            </div>
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-blue-500" />
                <span className="text-zinc-600">Balance</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-emerald-500" />
                <span className="text-zinc-600">Daily P&L</span>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div ref={chartContainerRef} className="h-[350px] w-full rounded-xl" />
        </CardContent>
      </Card>

      {/* Secondary Metrics Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Profit Factor"
          value={metrics.profitFactor.toFixed(2)}
          subtitle="Gross profit / Gross loss"
          icon={<BarChart3 className="h-5 w-5 text-zinc-600" />}
          rating={getMetricRating("profitFactor", metrics.profitFactor)}
        />
        <MetricCard
          title="Risk/Reward"
          value={`${metrics.riskRewardRatio.toFixed(2)}:1`}
          subtitle="Avg win vs avg loss"
          icon={<Shield className="h-5 w-5 text-zinc-600" />}
          rating={getMetricRating("riskRewardRatio", metrics.riskRewardRatio)}
        />
        <MetricCard
          title="Expectancy"
          value={formatCurrency(metrics.expectancy)}
          subtitle="Expected value per trade"
          icon={<Zap className="h-5 w-5 text-zinc-600" />}
          trend={metrics.expectancy >= 0 ? "up" : "down"}
        />
        <MetricCard
          title="Sortino Ratio"
          value={metrics.sortinoRatio.toFixed(2)}
          subtitle="Downside risk adjusted"
          icon={<Activity className="h-5 w-5 text-zinc-600" />}
        />
      </div>

      {/* Two Column Layout */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Trade Statistics */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-blue-600" />
              Trade Statistics
            </CardTitle>
            <CardDescription>Detailed breakdown of your trading activity</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl bg-zinc-50 p-4">
                <p className="text-xs text-zinc-500">Total Trades</p>
                <p className="text-2xl font-bold text-zinc-900">{metrics.totalTrades}</p>
              </div>
              <div className="rounded-xl bg-zinc-50 p-4">
                <p className="text-xs text-zinc-500">Avg Holding</p>
                <p className="text-2xl font-bold text-zinc-900">{metrics.avgHoldingPeriod.toFixed(1)}h</p>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-zinc-600">Average Win</span>
                <span className="font-semibold text-emerald-600">{formatCurrency(metrics.avgWin)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-zinc-600">Average Loss</span>
                <span className="font-semibold text-red-600">{formatCurrency(metrics.avgLoss)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-zinc-600">Largest Win</span>
                <span className="font-semibold text-emerald-600">{formatCurrency(metrics.largestWin)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-zinc-600">Largest Loss</span>
                <span className="font-semibold text-red-600">{formatCurrency(metrics.largestLoss)}</span>
              </div>
            </div>

            <div className="border-t pt-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Award className="h-4 w-4 text-emerald-500" />
                  <span className="text-sm text-zinc-600">Best Streak</span>
                </div>
                <span className="font-semibold text-emerald-600">{metrics.consecutiveWins} wins</span>
              </div>
              <div className="mt-2 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-red-500" />
                  <span className="text-sm text-zinc-600">Worst Streak</span>
                </div>
                <span className="font-semibold text-red-600">{metrics.consecutiveLosses} losses</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Performance by Instrument */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Percent className="h-5 w-5 text-violet-600" />
              Performance by Instrument
            </CardTitle>
            <CardDescription>P&L breakdown by trading symbol</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {symbolPerformance.map((item) => (
              <div
                key={item.symbol}
                className="flex items-center justify-between rounded-xl border border-zinc-100 bg-white px-4 py-3"
              >
                <div>
                  <p className="font-semibold text-zinc-900">{item.symbol}</p>
                  <p className="text-xs text-zinc-500">{item.trades} trades • {item.winRate.toFixed(0)}% win</p>
                </div>
                <div className={cn("text-right font-semibold", item.pnl >= 0 ? "text-emerald-600" : "text-red-600")}>
                  {formatCurrency(item.pnl)}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Recent Trades */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-blue-600" />
                Recent Trades
              </CardTitle>
              <CardDescription>Your latest closed positions</CardDescription>
            </div>
            <Button variant="outline" size="sm">
              View All Trades
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {recentTrades.map((trade) => (
              <TradeRow key={trade.id} trade={trade} />
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Risk Metrics */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Recovery Factor"
          value={metrics.recoveryFactor.toFixed(2)}
          subtitle="Net profit / Max DD"
          icon={<TrendingUp className="h-5 w-5 text-zinc-600" />}
        />
        <MetricCard
          title="Calmar Ratio"
          value={metrics.calmarRatio.toFixed(2)}
          subtitle="Annual return / Max DD"
          icon={<Activity className="h-5 w-5 text-zinc-600" />}
        />
        <MetricCard
          title="Best Day"
          value={formatPercent(metrics.bestDay)}
          subtitle="Single day return"
          icon={<Calendar className="h-5 w-5 text-emerald-600" />}
          trend="up"
        />
        <MetricCard
          title="Worst Day"
          value={formatPercent(metrics.worstDay)}
          subtitle="Single day return"
          icon={<Calendar className="h-5 w-5 text-red-600" />}
          trend="down"
        />
      </div>
    </div>
  );
}
