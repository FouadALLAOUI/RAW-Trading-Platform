"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { MarketOverview, MarketSummary, TechnicalAnalysis, MiniChart } from "@/components/tradingview";

// ============================================================================
// MARKET DATA
// ============================================================================

type Instrument = {
  symbol: string;
  name: string;
  category: Category;
  price: number;
  change: number;
  changePercent: number;
  high24h: number;
  low24h: number;
  volume: string;
  spread: string;
  leverage: string;
  sentiment: number; // 0-100, buyers percentage
};

type Category = "forex" | "crypto" | "indices" | "commodities" | "stocks";

type TradeDirection = "buy" | "sell";

const CATEGORIES: { key: Category; label: string; icon: string }[] = [
  { key: "forex", label: "Forex", icon: "💱" },
  { key: "crypto", label: "Crypto", icon: "₿" },
  { key: "indices", label: "Indices", icon: "📊" },
  { key: "commodities", label: "Commodities", icon: "🛢️" },
  { key: "stocks", label: "Stocks", icon: "📈" },
];

const INITIAL_INSTRUMENTS: Instrument[] = [
  // Forex - Major Pairs
  { symbol: "EUR/USD", name: "Euro / US Dollar", category: "forex", price: 1.0842, change: 0.0012, changePercent: 0.11, high24h: 1.0878, low24h: 1.0815, volume: "5.2B", spread: "0.6", leverage: "1:100", sentiment: 58 },
  { symbol: "GBP/USD", name: "British Pound / US Dollar", category: "forex", price: 1.2631, change: -0.0008, changePercent: -0.06, high24h: 1.2685, low24h: 1.2598, volume: "3.1B", spread: "0.8", leverage: "1:100", sentiment: 45 },
  { symbol: "USD/JPY", name: "US Dollar / Japanese Yen", category: "forex", price: 142.11, change: 0.42, changePercent: 0.30, high24h: 142.65, low24h: 141.22, volume: "4.8B", spread: "0.8", leverage: "1:100", sentiment: 62 },
  { symbol: "AUD/USD", name: "Australian Dollar / US Dollar", category: "forex", price: 0.6712, change: 0.0005, changePercent: 0.07, high24h: 0.6745, low24h: 0.6688, volume: "1.9B", spread: "0.9", leverage: "1:100", sentiment: 52 },
  { symbol: "USD/CHF", name: "US Dollar / Swiss Franc", category: "forex", price: 0.8765, change: -0.0012, changePercent: -0.14, high24h: 0.8812, low24h: 0.8742, volume: "1.4B", spread: "1.0", leverage: "1:100", sentiment: 41 },
  { symbol: "USD/CAD", name: "US Dollar / Canadian Dollar", category: "forex", price: 1.3542, change: 0.0018, changePercent: 0.13, high24h: 1.3578, low24h: 1.3505, volume: "2.1B", spread: "1.0", leverage: "1:100", sentiment: 55 },
  { symbol: "NZD/USD", name: "New Zealand Dollar / US Dollar", category: "forex", price: 0.6234, change: -0.0003, changePercent: -0.05, high24h: 0.6268, low24h: 0.6212, volume: "0.8B", spread: "1.2", leverage: "1:100", sentiment: 48 },
  { symbol: "EUR/GBP", name: "Euro / British Pound", category: "forex", price: 0.8584, change: 0.0008, changePercent: 0.09, high24h: 0.8612, low24h: 0.8558, volume: "1.2B", spread: "0.9", leverage: "1:100", sentiment: 54 },
  { symbol: "EUR/JPY", name: "Euro / Japanese Yen", category: "forex", price: 154.05, change: 0.65, changePercent: 0.42, high24h: 154.88, low24h: 153.12, volume: "1.8B", spread: "1.2", leverage: "1:100", sentiment: 61 },
  { symbol: "GBP/JPY", name: "British Pound / Japanese Yen", category: "forex", price: 179.48, change: 0.32, changePercent: 0.18, high24h: 180.22, low24h: 178.65, volume: "1.5B", spread: "1.5", leverage: "1:100", sentiment: 57 },

  // Crypto
  { symbol: "BTC/USD", name: "Bitcoin", category: "crypto", price: 98234, change: 1845, changePercent: 1.91, high24h: 99450, low24h: 95820, volume: "42.5B", spread: "15", leverage: "1:20", sentiment: 72 },
  { symbol: "ETH/USD", name: "Ethereum", category: "crypto", price: 3550, change: 38.5, changePercent: 1.10, high24h: 3612, low24h: 3485, volume: "18.2B", spread: "1.2", leverage: "1:20", sentiment: 68 },
  { symbol: "SOL/USD", name: "Solana", category: "crypto", price: 184.12, change: 4.82, changePercent: 2.69, high24h: 188.45, low24h: 178.22, volume: "4.8B", spread: "0.15", leverage: "1:10", sentiment: 75 },
  { symbol: "XRP/USD", name: "Ripple", category: "crypto", price: 2.18, change: 0.045, changePercent: 2.11, high24h: 2.24, low24h: 2.12, volume: "8.5B", spread: "0.002", leverage: "1:10", sentiment: 65 },
  { symbol: "ADA/USD", name: "Cardano", category: "crypto", price: 0.89, change: 0.012, changePercent: 1.37, high24h: 0.92, low24h: 0.87, volume: "1.2B", spread: "0.001", leverage: "1:10", sentiment: 58 },
  { symbol: "DOGE/USD", name: "Dogecoin", category: "crypto", price: 0.3245, change: 0.0085, changePercent: 2.69, high24h: 0.3312, low24h: 0.3142, volume: "2.8B", spread: "0.0003", leverage: "1:10", sentiment: 71 },
  { symbol: "AVAX/USD", name: "Avalanche", category: "crypto", price: 38.72, change: 0.95, changePercent: 2.52, high24h: 39.45, low24h: 37.28, volume: "0.9B", spread: "0.05", leverage: "1:10", sentiment: 63 },
  { symbol: "DOT/USD", name: "Polkadot", category: "crypto", price: 7.24, change: 0.12, changePercent: 1.68, high24h: 7.42, low24h: 7.08, volume: "0.6B", spread: "0.01", leverage: "1:10", sentiment: 55 },
  { symbol: "LINK/USD", name: "Chainlink", category: "crypto", price: 22.85, change: 0.48, changePercent: 2.14, high24h: 23.42, low24h: 22.15, volume: "0.8B", spread: "0.03", leverage: "1:10", sentiment: 67 },
  { symbol: "MATIC/USD", name: "Polygon", category: "crypto", price: 0.485, change: 0.008, changePercent: 1.68, high24h: 0.498, low24h: 0.472, volume: "0.5B", spread: "0.0005", leverage: "1:10", sentiment: 52 },

  // Indices
  { symbol: "US500", name: "S&P 500", category: "indices", price: 5174.2, change: 14.2, changePercent: 0.28, high24h: 5198.5, low24h: 5142.8, volume: "3.2B", spread: "0.4", leverage: "1:50", sentiment: 64 },
  { symbol: "US100", name: "NASDAQ 100", category: "indices", price: 17894.2, change: 78.5, changePercent: 0.44, high24h: 17985.4, low24h: 17742.1, volume: "2.8B", spread: "1.0", leverage: "1:50", sentiment: 68 },
  { symbol: "US30", name: "Dow Jones 30", category: "indices", price: 38542.8, change: -45.2, changePercent: -0.12, high24h: 38725.4, low24h: 38412.5, volume: "1.5B", spread: "2.0", leverage: "1:50", sentiment: 48 },
  { symbol: "UK100", name: "FTSE 100", category: "indices", price: 7682.5, change: 22.4, changePercent: 0.29, high24h: 7712.8, low24h: 7645.2, volume: "0.8B", spread: "1.0", leverage: "1:50", sentiment: 56 },
  { symbol: "DE40", name: "DAX 40", category: "indices", price: 16224.5, change: -28.5, changePercent: -0.18, high24h: 16342.8, low24h: 16185.2, volume: "0.6B", spread: "1.2", leverage: "1:50", sentiment: 44 },
  { symbol: "JP225", name: "Nikkei 225", category: "indices", price: 38520, change: 135, changePercent: 0.35, high24h: 38745, low24h: 38285, volume: "0.9B", spread: "8.0", leverage: "1:50", sentiment: 62 },
  { symbol: "HK50", name: "Hang Seng 50", category: "indices", price: 17245.8, change: -82.4, changePercent: -0.48, high24h: 17485.2, low24h: 17142.5, volume: "0.5B", spread: "4.0", leverage: "1:50", sentiment: 38 },
  { symbol: "AU200", name: "ASX 200", category: "indices", price: 7845.2, change: 18.5, changePercent: 0.24, high24h: 7882.4, low24h: 7812.8, volume: "0.3B", spread: "1.5", leverage: "1:50", sentiment: 58 },
  { symbol: "EU50", name: "Euro Stoxx 50", category: "indices", price: 4512.8, change: 12.4, changePercent: 0.28, high24h: 4542.5, low24h: 4485.2, volume: "0.4B", spread: "0.8", leverage: "1:50", sentiment: 55 },
  { symbol: "VIX", name: "Volatility Index", category: "indices", price: 14.28, change: -0.42, changePercent: -2.86, high24h: 15.12, low24h: 14.05, volume: "0.2B", spread: "0.05", leverage: "1:20", sentiment: 32 },

  // Commodities
  { symbol: "XAU/USD", name: "Gold", category: "commodities", price: 2421.4, change: 5.2, changePercent: 0.22, high24h: 2438.5, low24h: 2408.2, volume: "185B", spread: "0.3", leverage: "1:50", sentiment: 66 },
  { symbol: "XAG/USD", name: "Silver", category: "commodities", price: 28.45, change: 0.32, changePercent: 1.14, high24h: 28.82, low24h: 28.05, volume: "42B", spread: "0.02", leverage: "1:50", sentiment: 62 },
  { symbol: "WTI", name: "Crude Oil WTI", category: "commodities", price: 74.32, change: -0.45, changePercent: -0.60, high24h: 75.28, low24h: 73.85, volume: "28B", spread: "0.03", leverage: "1:50", sentiment: 42 },
  { symbol: "BRENT", name: "Brent Crude Oil", category: "commodities", price: 78.65, change: -0.38, changePercent: -0.48, high24h: 79.42, low24h: 78.12, volume: "22B", spread: "0.03", leverage: "1:50", sentiment: 44 },
  { symbol: "NGAS", name: "Natural Gas", category: "commodities", price: 2.845, change: 0.082, changePercent: 2.97, high24h: 2.912, low24h: 2.745, volume: "8.5B", spread: "0.003", leverage: "1:30", sentiment: 58 },
  { symbol: "XPT/USD", name: "Platinum", category: "commodities", price: 985.4, change: 8.2, changePercent: 0.84, high24h: 998.5, low24h: 972.8, volume: "2.1B", spread: "0.5", leverage: "1:50", sentiment: 54 },
  { symbol: "XPD/USD", name: "Palladium", category: "commodities", price: 1024.8, change: -12.5, changePercent: -1.21, high24h: 1048.2, low24h: 1012.5, volume: "0.8B", spread: "1.0", leverage: "1:50", sentiment: 38 },
  { symbol: "COPPER", name: "Copper", category: "commodities", price: 4.285, change: 0.045, changePercent: 1.06, high24h: 4.325, low24h: 4.228, volume: "5.2B", spread: "0.002", leverage: "1:30", sentiment: 61 },
  { symbol: "WHEAT", name: "Wheat", category: "commodities", price: 5.82, change: 0.08, changePercent: 1.39, high24h: 5.92, low24h: 5.72, volume: "1.2B", spread: "0.01", leverage: "1:20", sentiment: 55 },
  { symbol: "CORN", name: "Corn", category: "commodities", price: 4.48, change: -0.05, changePercent: -1.10, high24h: 4.58, low24h: 4.42, volume: "0.9B", spread: "0.01", leverage: "1:20", sentiment: 42 },

  // Stocks (CFDs)
  { symbol: "AAPL", name: "Apple Inc.", category: "stocks", price: 248.52, change: 2.85, changePercent: 1.16, high24h: 251.45, low24h: 245.12, volume: "52M", spread: "0.05", leverage: "1:20", sentiment: 72 },
  { symbol: "MSFT", name: "Microsoft Corp.", category: "stocks", price: 432.18, change: 4.22, changePercent: 0.99, high24h: 436.85, low24h: 427.42, volume: "28M", spread: "0.08", leverage: "1:20", sentiment: 68 },
  { symbol: "GOOGL", name: "Alphabet Inc.", category: "stocks", price: 178.45, change: 1.85, changePercent: 1.05, high24h: 180.22, low24h: 176.18, volume: "18M", spread: "0.04", leverage: "1:20", sentiment: 65 },
  { symbol: "AMZN", name: "Amazon.com Inc.", category: "stocks", price: 215.82, change: 3.45, changePercent: 1.62, high24h: 218.45, low24h: 212.05, volume: "35M", spread: "0.05", leverage: "1:20", sentiment: 71 },
  { symbol: "TSLA", name: "Tesla Inc.", category: "stocks", price: 385.42, change: -8.25, changePercent: -2.10, high24h: 398.85, low24h: 382.15, volume: "85M", spread: "0.12", leverage: "1:20", sentiment: 45 },
  { symbol: "NVDA", name: "NVIDIA Corp.", category: "stocks", price: 142.85, change: 5.42, changePercent: 3.94, high24h: 145.28, low24h: 136.82, volume: "125M", spread: "0.04", leverage: "1:20", sentiment: 78 },
  { symbol: "META", name: "Meta Platforms", category: "stocks", price: 612.45, change: 8.52, changePercent: 1.41, high24h: 618.82, low24h: 602.15, volume: "15M", spread: "0.15", leverage: "1:20", sentiment: 66 },
  { symbol: "JPM", name: "JPMorgan Chase", category: "stocks", price: 242.85, change: 1.45, changePercent: 0.60, high24h: 245.42, low24h: 240.18, volume: "8M", spread: "0.06", leverage: "1:20", sentiment: 58 },
  { symbol: "V", name: "Visa Inc.", category: "stocks", price: 298.42, change: 2.18, changePercent: 0.74, high24h: 301.25, low24h: 295.82, volume: "6M", spread: "0.07", leverage: "1:20", sentiment: 62 },
  { symbol: "WMT", name: "Walmart Inc.", category: "stocks", price: 92.45, change: 0.85, changePercent: 0.93, high24h: 93.28, low24h: 91.42, volume: "12M", spread: "0.02", leverage: "1:20", sentiment: 55 },
];

// Market movers data
const MARKET_STATS = {
  totalInstruments: 266,
  marketsOpen: 5,
  avgSpread: "0.8 pips",
  execution: "< 45ms",
};

// ============================================================================
// TRADE MODAL COMPONENT
// ============================================================================

type TradeModalProps = {
  instrument: Instrument | null;
  onClose: () => void;
  formatPrice: (price: number) => string;
};

type OrderType = "market" | "limit" | "stop";

function TradeModal({ instrument, onClose, formatPrice }: TradeModalProps) {
  const [direction, setDirection] = useState<TradeDirection | null>(null);
  const [orderType, setOrderType] = useState<OrderType>("market");
  const [volume, setVolume] = useState("0.01");
  const [stopLoss, setStopLoss] = useState("");
  const [takeProfit, setTakeProfit] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderResult, setOrderResult] = useState<{
    success: boolean;
    orderId?: string;
    message?: string;
  } | null>(null);

  // Calculate spread and prices
  const spreadValue = instrument ? parseFloat(instrument.spread) : 0;
  const bidPrice = instrument ? instrument.price : 0;
  const askPrice = instrument ? instrument.price + spreadValue * (instrument.price > 100 ? 0.01 : 0.0001) : 0;

  // Calculate margin
  const volumeNum = parseFloat(volume) || 0.01;
  const leverageNum = instrument ? parseInt(instrument.leverage.split(":")[1]) : 100;
  const contractSize = instrument?.category === "forex" ? 100000 : instrument?.category === "crypto" ? 1 : 1;
  const marginRequired = ((volumeNum * contractSize * bidPrice) / leverageNum).toFixed(2);

  const handleSubmit = async () => {
    if (!direction || !instrument) return;

    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1200));

    const orderId = `RAW-${Date.now().toString(36).toUpperCase()}`;

    setOrderResult({
      success: true,
      orderId,
      message: `${direction.toUpperCase()} ${volume} lots of ${instrument.symbol} at ${formatPrice(direction === "buy" ? askPrice : bidPrice)}`,
    });
    setIsSubmitting(false);
  };

  if (!instrument) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-zinc-900/50 backdrop-blur-md" onClick={onClose} />

      {/* Modal Card */}
      <div className="relative w-full max-w-md animate-in fade-in zoom-in-95 duration-200">
        <div className="rounded-3xl border border-white/60 bg-white/90 shadow-2xl shadow-zinc-900/20 backdrop-blur-2xl">
          
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute -right-2 -top-2 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-lg text-zinc-400 transition-all hover:text-zinc-900 hover:scale-110"
          >
            ✕
          </button>

          {orderResult ? (
            /* Success State */
            <div className="p-6 text-center">
              <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 text-2xl text-white shadow-lg shadow-emerald-500/30">
                ✓
              </div>
              <h3 className="text-lg font-bold text-zinc-900">Order Executed!</h3>
              <p className="mt-1 text-sm text-zinc-500">{orderResult.message}</p>
              <div className="mt-3 rounded-xl bg-zinc-100/80 px-3 py-2">
                <p className="font-mono text-xs text-zinc-500">ID: {orderResult.orderId}</p>
              </div>
              <Button className="mt-4 w-full rounded-xl" onClick={onClose}>
                Done
              </Button>
            </div>
          ) : (
            <>
              {/* Header - Compact */}
              <div className="flex items-center gap-3 px-5 pt-5 pb-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-zinc-100 to-zinc-200 text-base">
                  {CATEGORIES.find((c) => c.key === instrument.category)?.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <h2 className="text-base font-bold text-zinc-900 truncate">{instrument.symbol}</h2>
                  <p className="text-[11px] text-zinc-500 truncate">{instrument.name}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-zinc-400">Spread</p>
                  <p className="text-xs font-semibold text-zinc-700">{instrument.spread}</p>
                </div>
              </div>

              {/* Buy/Sell Buttons - Compact */}
              <div className="grid grid-cols-2 gap-2 px-5">
                <button
                  onClick={() => setDirection("sell")}
                  className={cn(
                    "relative overflow-hidden rounded-xl py-3 text-center transition-all duration-200",
                    direction === "sell"
                      ? "bg-gradient-to-br from-red-500 to-red-600 text-white shadow-lg shadow-red-500/40 scale-[1.02]"
                      : "bg-gradient-to-br from-red-50 to-red-100 text-red-600 hover:shadow-md"
                  )}
                >
                  <p className="text-[9px] font-bold uppercase tracking-widest opacity-70">Sell</p>
                  <p className="text-lg font-bold">{formatPrice(bidPrice)}</p>
                </button>
                <button
                  onClick={() => setDirection("buy")}
                  className={cn(
                    "relative overflow-hidden rounded-xl py-3 text-center transition-all duration-200",
                    direction === "buy"
                      ? "bg-gradient-to-br from-emerald-500 to-emerald-600 text-white shadow-lg shadow-emerald-500/40 scale-[1.02]"
                      : "bg-gradient-to-br from-emerald-50 to-emerald-100 text-emerald-600 hover:shadow-md"
                  )}
                >
                  <p className="text-[9px] font-bold uppercase tracking-widest opacity-70">Buy</p>
                  <p className="text-lg font-bold">{formatPrice(askPrice)}</p>
                </button>
              </div>

              {/* Order Type - Inline */}
              <div className="flex items-center gap-2 px-5 pt-3">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400">Type</span>
                <div className="flex flex-1 gap-1">
                  {(["market", "limit", "stop"] as OrderType[]).map((type) => (
                    <button
                      key={type}
                      onClick={() => setOrderType(type)}
                      className={cn(
                        "flex-1 rounded-lg py-1.5 text-[11px] font-semibold transition-all",
                        orderType === type
                          ? "bg-zinc-900 text-white"
                          : "bg-zinc-100 text-zinc-500 hover:bg-zinc-200"
                      )}
                    >
                      {type.charAt(0).toUpperCase() + type.slice(1)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Volume - Compact */}
              <div className="px-5 pt-3">
                <div className="rounded-xl bg-zinc-100/60 p-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">Volume</span>
                    <span className="text-[10px] text-zinc-400">{instrument.leverage}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setVolume((prev) => Math.max(0.01, parseFloat(prev) - 0.01).toFixed(2))}
                      className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-base font-bold text-zinc-600 shadow-sm transition-all hover:shadow active:scale-95"
                    >
                      −
                    </button>
                    <div className="flex-1 rounded-lg bg-white px-3 py-1.5 text-center shadow-sm">
                      <span className="font-mono text-base font-bold text-zinc-900">{volume}</span>
                      <span className="ml-1 text-[10px] text-zinc-400">lots</span>
                    </div>
                    <button
                      onClick={() => setVolume((prev) => (parseFloat(prev) + 0.01).toFixed(2))}
                      className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-base font-bold text-zinc-600 shadow-sm transition-all hover:shadow active:scale-95"
                    >
                      +
                    </button>
                  </div>
                  <div className="mt-2 flex justify-center gap-1">
                    {["0.01", "0.05", "0.10", "0.50", "1.00"].map((v) => (
                      <button
                        key={v}
                        onClick={() => setVolume(v)}
                        className={cn(
                          "rounded-md px-2 py-0.5 text-[10px] font-semibold transition-all",
                          volume === v 
                            ? "bg-zinc-900 text-white" 
                            : "bg-white text-zinc-500 hover:bg-zinc-200"
                        )}
                      >
                        {v}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* SL/TP - Compact Row */}
              <div className="grid grid-cols-2 gap-2 px-5 pt-3">
                <div className="rounded-xl bg-zinc-100/60 p-2.5">
                  <label className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">Stop Loss</label>
                  <Input
                    type="number"
                    step="any"
                    value={stopLoss}
                    onChange={(e) => setStopLoss(e.target.value)}
                    placeholder="Optional"
                    className="mt-1 h-8 rounded-lg border-0 bg-white text-center text-sm font-mono shadow-sm placeholder:text-zinc-300"
                  />
                </div>
                <div className="rounded-xl bg-zinc-100/60 p-2.5">
                  <label className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">Take Profit</label>
                  <Input
                    type="number"
                    step="any"
                    value={takeProfit}
                    onChange={(e) => setTakeProfit(e.target.value)}
                    placeholder="Optional"
                    className="mt-1 h-8 rounded-lg border-0 bg-white text-center text-sm font-mono shadow-sm placeholder:text-zinc-300"
                  />
                </div>
              </div>

              {/* Info Row - Ultra Compact */}
              <div className="flex items-center justify-between px-5 pt-3 text-center">
                <div>
                  <p className="text-[9px] uppercase text-zinc-400">Margin</p>
                  <p className="text-xs font-bold text-zinc-700">${marginRequired}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[9px] text-red-400">Sell</span>
                  <div className="h-1.5 w-16 overflow-hidden rounded-full bg-zinc-200">
                    <div
                      className="h-full bg-gradient-to-r from-red-400 to-emerald-400"
                      style={{ width: `${instrument.sentiment}%` }}
                    />
                  </div>
                  <span className="text-[9px] text-emerald-500">Buy</span>
                </div>
                <div>
                  <p className="text-[9px] uppercase text-zinc-400">Sentiment</p>
                  <p className="text-xs font-bold text-emerald-600">{instrument.sentiment}%</p>
                </div>
              </div>

              {/* Submit Button */}
              <div className="p-5 pt-3">
                <Button
                  onClick={handleSubmit}
                  disabled={!direction || isSubmitting}
                  className={cn(
                    "h-11 w-full rounded-xl text-sm font-bold shadow-lg transition-all",
                    direction === "buy" && "bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 shadow-emerald-500/30",
                    direction === "sell" && "bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 shadow-red-500/30",
                    !direction && "bg-zinc-200 text-zinc-400 shadow-none"
                  )}
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      Processing...
                    </span>
                  ) : direction ? (
                    `Place ${orderType.toUpperCase()} ${direction.toUpperCase()} Order`
                  ) : (
                    "Select Buy or Sell"
                  )}
                </Button>
                <p className="mt-2 text-center text-[9px] text-zinc-400">
                  Trading involves risk. 76% of retail accounts lose money.
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// MAIN COMPONENT
// ============================================================================

export default function MarketsPage() {
  const [instruments, setInstruments] = useState(INITIAL_INSTRUMENTS);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<Category | "all">("all");
  const [sortBy, setSortBy] = useState<"symbol" | "change" | "volume">("symbol");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [selectedInstrument, setSelectedInstrument] = useState<Instrument | null>(null);

  // Simulate live price updates
  useEffect(() => {
    const interval = setInterval(() => {
      setInstruments((prev) =>
        prev.map((inst) => {
          const drift = (Math.random() - 0.5) * 0.3;
          const newPrice = Number((inst.price * (1 + drift / 100)).toFixed(inst.price > 100 ? 2 : 4));
          const newChange = Number((inst.change + drift * inst.price * 0.01).toFixed(inst.price > 100 ? 2 : 4));
          const newChangePercent = Number(((newChange / inst.price) * 100).toFixed(2));
          const newSentiment = Math.max(10, Math.min(90, inst.sentiment + Math.floor((Math.random() - 0.5) * 4)));
          return {
            ...inst,
            price: newPrice,
            change: newChange,
            changePercent: newChangePercent,
            sentiment: newSentiment,
          };
        })
      );
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  // Update selected instrument with live prices
  useEffect(() => {
    if (selectedInstrument) {
      const updated = instruments.find((i) => i.symbol === selectedInstrument.symbol);
      if (updated) setSelectedInstrument(updated);
    }
  }, [instruments, selectedInstrument]);

  // Filter and sort instruments
  const filteredInstruments = useMemo(() => {
    let result = instruments;

    // Filter by category
    if (activeCategory !== "all") {
      result = result.filter((inst) => inst.category === activeCategory);
    }

    // Filter by search
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (inst) =>
          inst.symbol.toLowerCase().includes(query) ||
          inst.name.toLowerCase().includes(query)
      );
    }

    // Sort
    result = [...result].sort((a, b) => {
      let comparison = 0;
      if (sortBy === "symbol") {
        comparison = a.symbol.localeCompare(b.symbol);
      } else if (sortBy === "change") {
        comparison = a.changePercent - b.changePercent;
      } else if (sortBy === "volume") {
        const parseVolume = (v: string) => {
          const num = parseFloat(v);
          if (v.includes("B")) return num * 1e9;
          if (v.includes("M")) return num * 1e6;
          return num;
        };
        comparison = parseVolume(a.volume) - parseVolume(b.volume);
      }
      return sortOrder === "asc" ? comparison : -comparison;
    });

    return result;
  }, [instruments, activeCategory, searchQuery, sortBy, sortOrder]);

  // Top movers
  const topGainers = useMemo(
    () => [...instruments].sort((a, b) => b.changePercent - a.changePercent).slice(0, 5),
    [instruments]
  );
  const topLosers = useMemo(
    () => [...instruments].sort((a, b) => a.changePercent - b.changePercent).slice(0, 5),
    [instruments]
  );
  const mostActive = useMemo(() => {
    const parseVolume = (v: string) => {
      const num = parseFloat(v);
      if (v.includes("B")) return num * 1e9;
      if (v.includes("M")) return num * 1e6;
      return num;
    };
    return [...instruments].sort((a, b) => parseVolume(b.volume) - parseVolume(a.volume)).slice(0, 5);
  }, [instruments]);

  const handleSort = (column: "symbol" | "change" | "volume") => {
    if (sortBy === column) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortBy(column);
      setSortOrder(column === "symbol" ? "asc" : "desc");
    }
  };

  const formatPrice = useCallback((price: number) => {
    if (price >= 1000) return price.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    if (price >= 1) return price.toFixed(4);
    return price.toFixed(6);
  }, []);

  const openTradeModal = (inst: Instrument) => {
    setSelectedInstrument(inst);
  };

  return (
    <div className="space-y-8 pb-20">
      {/* Trade Modal */}
      {selectedInstrument && (
        <TradeModal
          instrument={selectedInstrument}
          onClose={() => setSelectedInstrument(null)}
          formatPrice={formatPrice}
        />
      )}

      {/* Hero / Stats Bar */}
      <section className="rounded-3xl border border-white/70 bg-white/80 p-8 backdrop-blur-xl">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-blue-500">Live Markets</p>
            <h1 className="mt-2 text-3xl font-bold text-zinc-900">Explore {MARKET_STATS.totalInstruments}+ Instruments</h1>
            <p className="mt-1 text-zinc-600">Real-time prices across forex, crypto, indices, commodities, and stocks</p>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="rounded-2xl bg-zinc-50 p-4 text-center">
              <p className="text-2xl font-bold text-zinc-900">{MARKET_STATS.totalInstruments}+</p>
              <p className="text-xs text-zinc-500">Instruments</p>
            </div>
            <div className="rounded-2xl bg-zinc-50 p-4 text-center">
              <p className="text-2xl font-bold text-emerald-600">{MARKET_STATS.marketsOpen}</p>
              <p className="text-xs text-zinc-500">Markets Open</p>
            </div>
            <div className="rounded-2xl bg-zinc-50 p-4 text-center">
              <p className="text-2xl font-bold text-zinc-900">{MARKET_STATS.avgSpread}</p>
              <p className="text-xs text-zinc-500">Avg. Spread</p>
            </div>
            <div className="rounded-2xl bg-zinc-50 p-4 text-center">
              <p className="text-2xl font-bold text-blue-500">{MARKET_STATS.execution}</p>
              <p className="text-xs text-zinc-500">Execution</p>
            </div>
          </div>
        </div>
      </section>

      {/* TradingView Watchlists Section */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-blue-500">Real-Time Data</p>
            <h2 className="mt-1 text-2xl font-bold text-zinc-900">TradingView Watchlists</h2>
          </div>
        </div>
        
        {/* Main Watchlist Grid */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Market Overview Widget */}
          <div className="rounded-3xl border border-white/70 bg-white/80 p-4 backdrop-blur-xl">
            <h3 className="mb-3 text-sm font-semibold text-zinc-700">📊 Global Markets Overview</h3>
            <div className="h-[400px] overflow-hidden rounded-2xl">
              <MarketOverview colorTheme="light" height={400} />
            </div>
          </div>

          {/* Market Summary Widget */}
          <div className="rounded-3xl border border-white/70 bg-white/80 p-4 backdrop-blur-xl">
            <h3 className="mb-3 text-sm font-semibold text-zinc-700">📈 Market Summary</h3>
            <div className="h-[400px] overflow-hidden rounded-2xl">
              <MarketSummary colorTheme="light" height={400} />
            </div>
          </div>
        </div>

        {/* Mini Charts Row */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-white/70 bg-white/80 p-3 backdrop-blur-xl">
            <MiniChart symbol="FX:EURUSD" colorTheme="light" height={180} />
          </div>
          <div className="rounded-2xl border border-white/70 bg-white/80 p-3 backdrop-blur-xl">
            <MiniChart symbol="BITSTAMP:BTCUSD" colorTheme="light" height={180} />
          </div>
          <div className="rounded-2xl border border-white/70 bg-white/80 p-3 backdrop-blur-xl">
            <MiniChart symbol="FOREXCOM:XAUUSD" colorTheme="light" height={180} />
          </div>
          <div className="rounded-2xl border border-white/70 bg-white/80 p-3 backdrop-blur-xl">
            <MiniChart symbol="FOREXCOM:SPXUSD" colorTheme="light" height={180} />
          </div>
        </div>

        {/* Technical Analysis Row */}
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-white/70 bg-white/80 p-4 backdrop-blur-xl">
            <h3 className="mb-3 text-sm font-semibold text-zinc-700">EUR/USD Analysis</h3>
            <div className="h-[300px] overflow-hidden rounded-xl">
              <TechnicalAnalysis symbol="FX:EURUSD" colorTheme="light" height={300} />
            </div>
          </div>
          <div className="rounded-2xl border border-white/70 bg-white/80 p-4 backdrop-blur-xl">
            <h3 className="mb-3 text-sm font-semibold text-zinc-700">BTC/USD Analysis</h3>
            <div className="h-[300px] overflow-hidden rounded-xl">
              <TechnicalAnalysis symbol="BITSTAMP:BTCUSD" colorTheme="light" height={300} />
            </div>
          </div>
          <div className="rounded-2xl border border-white/70 bg-white/80 p-4 backdrop-blur-xl">
            <h3 className="mb-3 text-sm font-semibold text-zinc-700">Gold Analysis</h3>
            <div className="h-[300px] overflow-hidden rounded-xl">
              <TechnicalAnalysis symbol="FOREXCOM:XAUUSD" colorTheme="light" height={300} />
            </div>
          </div>
        </div>
      </section>

      {/* Market Movers */}
      <section className="grid gap-6 lg:grid-cols-3">
        <Card className="rounded-2xl border-white/70 bg-white/80 backdrop-blur-xl">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg">
              <span className="text-emerald-500">▲</span> Top Gainers
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {topGainers.map((inst) => (
              <button
                key={inst.symbol}
                onClick={() => openTradeModal(inst)}
                className="flex w-full items-center justify-between rounded-xl bg-zinc-50/50 px-3 py-2 text-left transition-colors hover:bg-emerald-50"
              >
                <div>
                  <p className="text-sm font-semibold text-zinc-900">{inst.symbol}</p>
                  <p className="text-xs text-zinc-500">{inst.name}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-zinc-900">{formatPrice(inst.price)}</p>
                  <p className="text-xs font-medium text-emerald-600">+{inst.changePercent.toFixed(2)}%</p>
                </div>
              </button>
            ))}
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-white/70 bg-white/80 backdrop-blur-xl">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg">
              <span className="text-red-500">▼</span> Top Losers
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {topLosers.map((inst) => (
              <button
                key={inst.symbol}
                onClick={() => openTradeModal(inst)}
                className="flex w-full items-center justify-between rounded-xl bg-zinc-50/50 px-3 py-2 text-left transition-colors hover:bg-red-50"
              >
                <div>
                  <p className="text-sm font-semibold text-zinc-900">{inst.symbol}</p>
                  <p className="text-xs text-zinc-500">{inst.name}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-zinc-900">{formatPrice(inst.price)}</p>
                  <p className="text-xs font-medium text-red-500">{inst.changePercent.toFixed(2)}%</p>
                </div>
              </button>
            ))}
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-white/70 bg-white/80 backdrop-blur-xl">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg">
              <span className="text-blue-500">◆</span> Most Active
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {mostActive.map((inst) => (
              <button
                key={inst.symbol}
                onClick={() => openTradeModal(inst)}
                className="flex w-full items-center justify-between rounded-xl bg-zinc-50/50 px-3 py-2 text-left transition-colors hover:bg-blue-50"
              >
                <div>
                  <p className="text-sm font-semibold text-zinc-900">{inst.symbol}</p>
                  <p className="text-xs text-zinc-500">{inst.name}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-zinc-900">{formatPrice(inst.price)}</p>
                  <p className="text-xs text-zinc-500">Vol: {inst.volume}</p>
                </div>
              </button>
            ))}
          </CardContent>
        </Card>
      </section>

      {/* Search & Filters */}
      <section className="rounded-3xl border border-white/70 bg-white/80 p-6 backdrop-blur-xl">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Search */}
          <div className="relative w-full max-w-md">
            <Input
              type="search"
              placeholder="Search instruments by symbol or name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-12 rounded-xl border-zinc-200 bg-white/60 pl-12 backdrop-blur focus:border-blue-500 focus:ring-blue-500"
            />
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400">🔍</span>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setActiveCategory("all")}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-semibold transition-all",
                activeCategory === "all"
                  ? "bg-zinc-900 text-white shadow-lg"
                  : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
              )}
            >
              All Markets
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-semibold transition-all",
                  activeCategory === cat.key
                    ? "bg-zinc-900 text-white shadow-lg"
                    : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
                )}
              >
                {cat.icon} {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Instruments Table */}
      <section className="rounded-3xl border border-white/70 bg-white/80 backdrop-blur-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-zinc-100 bg-zinc-50/50">
                <th className="px-6 py-4 text-left">
                  <button
                    onClick={() => handleSort("symbol")}
                    className="flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-zinc-500 hover:text-zinc-900"
                  >
                    Instrument {sortBy === "symbol" && (sortOrder === "asc" ? "↑" : "↓")}
                  </button>
                </th>
                <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  Price
                </th>
                <th className="px-6 py-4 text-right">
                  <button
                    onClick={() => handleSort("change")}
                    className="ml-auto flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-zinc-500 hover:text-zinc-900"
                  >
                    Change {sortBy === "change" && (sortOrder === "asc" ? "↑" : "↓")}
                  </button>
                </th>
                <th className="hidden px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-zinc-500 md:table-cell">
                  24h High/Low
                </th>
                <th className="hidden px-6 py-4 text-right lg:table-cell">
                  <button
                    onClick={() => handleSort("volume")}
                    className="ml-auto flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-zinc-500 hover:text-zinc-900"
                  >
                    Volume {sortBy === "volume" && (sortOrder === "asc" ? "↑" : "↓")}
                  </button>
                </th>
                <th className="hidden px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider text-zinc-500 xl:table-cell">
                  Sentiment
                </th>
                <th className="hidden px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-zinc-500 sm:table-cell">
                  Spread
                </th>
                <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredInstruments.map((inst) => (
                <tr
                  key={inst.symbol}
                  className="border-b border-zinc-50 transition-colors hover:bg-zinc-50/50"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-100 text-lg">
                        {CATEGORIES.find((c) => c.key === inst.category)?.icon}
                      </div>
                      <div>
                        <p className="font-semibold text-zinc-900">{inst.symbol}</p>
                        <p className="text-xs text-zinc-500">{inst.name}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <p className="font-mono font-semibold text-zinc-900">{formatPrice(inst.price)}</p>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <p
                      className={cn(
                        "font-semibold",
                        inst.changePercent >= 0 ? "text-emerald-600" : "text-red-500"
                      )}
                    >
                      {inst.changePercent >= 0 ? "+" : ""}
                      {inst.changePercent.toFixed(2)}%
                    </p>
                    <p className="text-xs text-zinc-500">
                      {inst.change >= 0 ? "+" : ""}
                      {inst.change.toFixed(inst.price > 100 ? 2 : 4)}
                    </p>
                  </td>
                  <td className="hidden px-6 py-4 text-right md:table-cell">
                    <p className="text-xs text-emerald-600">{formatPrice(inst.high24h)}</p>
                    <p className="text-xs text-red-500">{formatPrice(inst.low24h)}</p>
                  </td>
                  <td className="hidden px-6 py-4 text-right font-mono text-sm text-zinc-600 lg:table-cell">
                    {inst.volume}
                  </td>
                  <td className="hidden px-6 py-4 xl:table-cell">
                    <div className="flex items-center justify-center gap-2">
                      <div className="h-2 w-16 overflow-hidden rounded-full bg-zinc-200">
                        <div
                          className="h-full bg-gradient-to-r from-red-400 via-zinc-300 to-emerald-400"
                          style={{
                            background: `linear-gradient(to right, #f87171 0%, #f87171 ${100 - inst.sentiment}%, #34d399 ${100 - inst.sentiment}%, #34d399 100%)`,
                          }}
                        />
                      </div>
                      <span className="text-xs text-zinc-500">{inst.sentiment}%</span>
                    </div>
                  </td>
                  <td className="hidden px-6 py-4 text-right sm:table-cell">
                    <p className="text-sm text-zinc-600">{inst.spread}</p>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Button
                      size="sm"
                      className="rounded-full"
                      onClick={() => openTradeModal(inst)}
                    >
                      Trade
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredInstruments.length === 0 && (
          <div className="p-12 text-center">
            <p className="text-lg font-semibold text-zinc-500">No instruments found</p>
            <p className="text-sm text-zinc-400">Try adjusting your search or filter</p>
          </div>
        )}
      </section>

      {/* CTA */}
      <section className="rounded-3xl border border-white/70 bg-gradient-to-r from-blue-500 to-blue-600 p-10 text-center text-white">
        <h2 className="text-3xl font-bold">Ready to Trade?</h2>
        <p className="mx-auto mt-4 max-w-xl text-blue-100">
          Open your account in minutes and start trading with competitive spreads and fast execution.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Button size="lg" className="rounded-full bg-white px-8 text-blue-600 hover:bg-zinc-100" asChild>
            <a href="/register">Create Account</a>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="rounded-full border-white/50 px-8 text-white hover:bg-white/10"
            asChild
          >
            <a href="/workspace">Go to Workspace</a>
          </Button>
        </div>
      </section>
    </div>
  );
}
