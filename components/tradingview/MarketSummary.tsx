"use client";

import { useEffect, useRef, memo, useMemo } from "react";

interface MarketSummaryProps {
  width?: number | string;
  height?: number | string;
  colorTheme?: "light" | "dark";
  isTransparent?: boolean;
  showSymbolLogo?: boolean;
  locale?: string;
  backgroundColor?: string;
}

const defaultSymbolsGroups = [
  {
    name: "Indices",
    symbols: [
      { name: "FOREXCOM:SPXUSD", displayName: "S&P 500" },
      { name: "FOREXCOM:NSXUSD", displayName: "NASDAQ 100" },
      { name: "FOREXCOM:DJI", displayName: "Dow Jones" },
      { name: "INDEX:NKY", displayName: "Nikkei 225" },
      { name: "INDEX:DEU40", displayName: "DAX 40" },
    ],
  },
  {
    name: "Forex",
    symbols: [
      { name: "FX:EURUSD", displayName: "EUR/USD" },
      { name: "FX:GBPUSD", displayName: "GBP/USD" },
      { name: "FX:USDJPY", displayName: "USD/JPY" },
      { name: "FX:AUDUSD", displayName: "AUD/USD" },
      { name: "FX:USDCAD", displayName: "USD/CAD" },
    ],
  },
  {
    name: "Crypto",
    symbols: [
      { name: "CRYPTO:BTCUSD", displayName: "Bitcoin" },
      { name: "CRYPTO:ETHUSD", displayName: "Ethereum" },
      { name: "CRYPTO:SOLUSD", displayName: "Solana" },
      { name: "CRYPTO:BNBUSD", displayName: "BNB" },
      { name: "CRYPTO:XRPUSD", displayName: "XRP" },
    ],
  },
  {
    name: "Commodities",
    symbols: [
      { name: "TVC:GOLD", displayName: "Gold" },
      { name: "TVC:SILVER", displayName: "Silver" },
      { name: "TVC:USOIL", displayName: "Crude Oil WTI" },
      { name: "TVC:UKOIL", displayName: "Brent Oil" },
      { name: "NYMEX:NG1!", displayName: "Natural Gas" },
    ],
  },
];

function MarketSummaryComponent({
  width = "100%",
  height = 400,
  colorTheme = "light",
  isTransparent = false,
  showSymbolLogo = true,
  locale = "en",
  backgroundColor = "#ffffff",
}: MarketSummaryProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const scriptLoadedRef = useRef(false);

  const configString = useMemo(() => JSON.stringify({
    width: "100%",
    height: "100%",
    symbolsGroups: defaultSymbolsGroups,
    showSymbolLogo,
    isTransparent,
    colorTheme,
    locale,
    backgroundColor: isTransparent ? "rgba(0,0,0,0)" : backgroundColor,
  }), [colorTheme]); // Only essential props

  useEffect(() => {
    if (!containerRef.current || scriptLoadedRef.current) return;

    scriptLoadedRef.current = true;
    containerRef.current.innerHTML = "";

    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-market-quotes.js";
    script.async = true;
    script.innerHTML = configString;

    containerRef.current.appendChild(script);

    return () => {
      scriptLoadedRef.current = false;
      if (containerRef.current) {
        containerRef.current.innerHTML = "";
      }
    };
  }, [configString]);

  return (
    <div className="tradingview-widget-container" style={{ width, height }}>
      <div ref={containerRef} style={{ width: "100%", height: "100%" }} />
    </div>
  );
}

export const MarketSummary = memo(MarketSummaryComponent);
