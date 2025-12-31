"use client";

import { useEffect, useRef, memo } from "react";

interface ScreenerProps {
  width?: number | string;
  height?: number | string;
  colorTheme?: "light" | "dark";
  defaultColumn?: "overview" | "performance" | "oscillators" | "trend_following" | "dividends";
  defaultScreen?: "general" | "top_gainers" | "top_losers" | "ath" | "atl" | "above_52wk_high" | "below_52wk_low" | "most_capitalized" | "volume_leaders" | "unusual_volume" | "new_highs" | "new_lows" | "most_volatile" | "overbought" | "oversold" | "outperforming_SMA50" | "underperforming_SMA50";
  market?: "america" | "uk" | "germany" | "india" | "russia" | "australia" | "brazil" | "japan" | "newzealand" | "canada" | "china" | "france" | "indonesia" | "italy" | "korea" | "spain" | "taiwan" | "turkey" | "vietnam";
  showToolbar?: boolean;
  locale?: string;
}

function ScreenerComponent({
  width = "100%",
  height = 500,
  colorTheme = "light",
  defaultColumn = "overview",
  defaultScreen = "general",
  market = "america",
  showToolbar = true,
  locale = "en",
}: ScreenerProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    containerRef.current.innerHTML = "";

    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-screener.js";
    script.async = true;
    script.innerHTML = JSON.stringify({
      width: "100%",
      height: "100%",
      colorTheme,
      defaultColumn,
      defaultScreen,
      market,
      showToolbar,
      locale,
    });

    containerRef.current.appendChild(script);

    return () => {
      if (containerRef.current) {
        containerRef.current.innerHTML = "";
      }
    };
  }, [colorTheme, defaultColumn, defaultScreen, market, showToolbar, locale]);

  return (
    <div className="tradingview-widget-container" style={{ width, height }}>
      <div ref={containerRef} style={{ width: "100%", height: "100%" }} />
    </div>
  );
}

export const Screener = memo(ScreenerComponent);
