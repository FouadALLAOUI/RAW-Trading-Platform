"use client";

import { useEffect, useRef, memo, useMemo } from "react";

interface AdvancedChartProps {
  symbol?: string;
  width?: number | string;
  height?: number | string;
  colorTheme?: "light" | "dark";
  autosize?: boolean;
  interval?: string;
  timezone?: string;
  style?: "0" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9";
  locale?: string;
  allowSymbolChange?: boolean;
  hideTopToolbar?: boolean;
  hideSideToolbar?: boolean;
  hideLegend?: boolean;
  hideVolume?: boolean;
  saveImage?: boolean;
  calendar?: boolean;
  details?: boolean;
  hotlist?: boolean;
  watchlist?: string[];
  studies?: string[];
  compareSymbols?: { symbol: string; position: string }[];
  backgroundColor?: string;
  gridColor?: string;
  withdateranges?: boolean;
}

// Default values as constants to prevent recreation
const DEFAULT_WATCHLIST: string[] = [];
const DEFAULT_STUDIES: string[] = [];
const DEFAULT_COMPARE_SYMBOLS: { symbol: string; position: string }[] = [];

function AdvancedChartComponent({
  symbol = "NASDAQ:AAPL",
  width = "100%",
  height = 500,
  colorTheme = "light",
  autosize = true,
  interval = "D",
  timezone = "Etc/UTC",
  style = "1",
  locale = "en",
  allowSymbolChange = true,
  hideTopToolbar = false,
  hideSideToolbar = false,
  hideLegend = false,
  hideVolume = false,
  saveImage = true,
  calendar = false,
  details = false,
  hotlist = false,
  watchlist = DEFAULT_WATCHLIST,
  studies = DEFAULT_STUDIES,
  compareSymbols = DEFAULT_COMPARE_SYMBOLS,
  backgroundColor = "#ffffff",
  gridColor = "rgba(46, 46, 46, 0.06)",
  withdateranges = false,
}: AdvancedChartProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const scriptLoadedRef = useRef(false);

  // Memoize config to prevent unnecessary re-renders
  const configString = useMemo(() => JSON.stringify({
    symbol,
    width: autosize ? "100%" : width,
    height: autosize ? "100%" : height,
    autosize,
    interval,
    timezone,
    theme: colorTheme,
    style,
    locale,
    allow_symbol_change: allowSymbolChange,
    hide_top_toolbar: hideTopToolbar,
    hide_side_toolbar: hideSideToolbar,
    hide_legend: hideLegend,
    hide_volume: hideVolume,
    save_image: saveImage,
    calendar,
    details,
    hotlist,
    watchlist,
    studies,
    compareSymbols,
    backgroundColor: colorTheme === "light" ? backgroundColor : "#1e1e1e",
    gridColor,
    withdateranges,
  }), [symbol, colorTheme, interval, style]); // Only re-create on essential prop changes

  useEffect(() => {
    if (!containerRef.current || scriptLoadedRef.current) return;

    scriptLoadedRef.current = true;
    containerRef.current.innerHTML = "";

    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js";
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
    <div 
      className="tradingview-widget-container" 
      style={{ width: autosize ? "100%" : width, height: autosize ? "100%" : height }}
    >
      <div 
        ref={containerRef} 
        className="tradingview-widget-container__widget"
        style={{ width: "100%", height: "calc(100% - 32px)" }} 
      />
    </div>
  );
}

export const AdvancedChart = memo(AdvancedChartComponent);
