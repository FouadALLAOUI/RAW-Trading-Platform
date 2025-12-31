"use client";

import { useEffect, useRef, memo, useMemo } from "react";

interface TechnicalAnalysisProps {
  symbol?: string;
  width?: number | string;
  height?: number | string;
  colorTheme?: "light" | "dark";
  isTransparent?: boolean;
  showIntervalTabs?: boolean;
  displayMode?: "single" | "multiple";
  interval?: "1m" | "5m" | "15m" | "30m" | "1h" | "2h" | "4h" | "1D" | "1W" | "1M";
  locale?: string;
}

function TechnicalAnalysisComponent({
  symbol = "NASDAQ:AAPL",
  width = "100%",
  height = 400,
  colorTheme = "light",
  isTransparent = true,
  showIntervalTabs = true,
  displayMode = "single",
  interval = "1D",
  locale = "en",
}: TechnicalAnalysisProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const scriptLoadedRef = useRef(false);

  const configString = useMemo(() => JSON.stringify({
    symbol,
    width: "100%",
    height: "100%",
    colorTheme,
    isTransparent,
    showIntervalTabs,
    displayMode,
    interval,
    locale,
  }), [symbol, colorTheme, interval]); // Only essential props

  useEffect(() => {
    if (!containerRef.current || scriptLoadedRef.current) return;

    scriptLoadedRef.current = true;
    containerRef.current.innerHTML = "";

    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-technical-analysis.js";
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

export const TechnicalAnalysis = memo(TechnicalAnalysisComponent);
