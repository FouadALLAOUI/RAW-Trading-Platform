"use client";

import { useEffect, useRef, memo } from "react";

interface MiniChartProps {
  symbol?: string;
  width?: number | string;
  height?: number | string;
  colorTheme?: "light" | "dark";
  isTransparent?: boolean;
  autosize?: boolean;
  chartType?: "area" | "bars" | "candles" | "line";
  dateRange?: "1D" | "1M" | "3M" | "12M" | "60M" | "ALL";
  locale?: string;
  trendLineColor?: string;
  underLineColor?: string;
  underLineBottomColor?: string;
}

function MiniChartComponent({
  symbol = "NASDAQ:AAPL",
  width = "100%",
  height = 220,
  colorTheme = "light",
  isTransparent = true,
  autosize = false,
  chartType = "area",
  dateRange = "1M",
  locale = "en",
  trendLineColor = "rgba(41, 98, 255, 1)",
  underLineColor = "rgba(41, 98, 255, 0.3)",
  underLineBottomColor = "rgba(41, 98, 255, 0)",
}: MiniChartProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    containerRef.current.innerHTML = "";

    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-mini-symbol-overview.js";
    script.async = true;
    script.innerHTML = JSON.stringify({
      symbol,
      width: autosize ? "100%" : width,
      height: autosize ? "100%" : height,
      locale,
      dateRange,
      colorTheme,
      isTransparent,
      autosize,
      chartType,
      trendLineColor,
      underLineColor,
      underLineBottomColor,
    });

    containerRef.current.appendChild(script);

    return () => {
      if (containerRef.current) {
        containerRef.current.innerHTML = "";
      }
    };
  }, [symbol, width, height, colorTheme, isTransparent, autosize, chartType, dateRange, locale, trendLineColor, underLineColor, underLineBottomColor]);

  return (
    <div className="tradingview-widget-container" style={{ width, height }}>
      <div ref={containerRef} style={{ width: "100%", height: "100%" }} />
    </div>
  );
}

export const MiniChart = memo(MiniChartComponent);
