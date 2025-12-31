"use client";

import { useEffect, useRef, memo } from "react";

interface SymbolOverviewProps {
  symbols?: string[][];
  width?: number | string;
  height?: number | string;
  colorTheme?: "light" | "dark";
  isTransparent?: boolean;
  showSymbolLogo?: boolean;
  showFloatingTooltip?: boolean;
  chartType?: "area" | "bars" | "candles" | "line";
  dateRange?: "1D" | "1M" | "3M" | "12M" | "60M" | "ALL";
  locale?: string;
  scalePosition?: "right" | "left" | "no";
  scaleMode?: "Normal" | "Percentage" | "Logarithmic";
  fontFamily?: string;
  fontSize?: string;
  noTimeScale?: boolean;
  valuesTracking?: string;
  changeMode?: "price-and-percent" | "no-values";
  chartOnly?: boolean;
  lineWidth?: number;
  lineType?: number;
  gridLineColor?: string;
  fontColor?: string;
  underLineColor?: string;
  underLineBottomColor?: string;
  trendLineColor?: string;
  backgroundColor?: string;
}

function SymbolOverviewComponent({
  symbols = [["Apple", "AAPL|1D"]],
  width = "100%",
  height = 400,
  colorTheme = "light",
  isTransparent = true,
  showSymbolLogo = true,
  showFloatingTooltip = false,
  chartType = "area",
  dateRange = "12M",
  locale = "en",
  scalePosition = "right",
  scaleMode = "Normal",
  fontFamily = "-apple-system, BlinkMacSystemFont, Trebuchet MS, Roboto, Ubuntu, sans-serif",
  fontSize = "10",
  noTimeScale = false,
  valuesTracking = "1",
  changeMode = "price-and-percent",
  chartOnly = false,
  lineWidth = 2,
  lineType = 0,
  gridLineColor = "rgba(240, 243, 250, 0)",
  fontColor = "rgba(106, 109, 120, 1)",
  underLineColor = "rgba(41, 98, 255, 0.3)",
  underLineBottomColor = "rgba(41, 98, 255, 0)",
  trendLineColor = "rgba(41, 98, 255, 1)",
  backgroundColor = "rgba(255, 255, 255, 0)",
}: SymbolOverviewProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    containerRef.current.innerHTML = "";

    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-symbol-overview.js";
    script.async = true;
    script.innerHTML = JSON.stringify({
      symbols,
      width: "100%",
      height: "100%",
      colorTheme,
      isTransparent,
      showSymbolLogo,
      showFloatingTooltip,
      chartType,
      dateRange,
      locale,
      scalePosition,
      scaleMode,
      fontFamily,
      fontSize,
      noTimeScale,
      valuesTracking,
      changeMode,
      chartOnly,
      lineWidth,
      lineType,
      gridLineColor,
      fontColor,
      underLineColor,
      underLineBottomColor,
      trendLineColor,
      backgroundColor,
    });

    containerRef.current.appendChild(script);

    return () => {
      if (containerRef.current) {
        containerRef.current.innerHTML = "";
      }
    };
  }, [
    symbols, colorTheme, isTransparent, showSymbolLogo, showFloatingTooltip,
    chartType, dateRange, locale, scalePosition, scaleMode, fontFamily, fontSize,
    noTimeScale, valuesTracking, changeMode, chartOnly, lineWidth, lineType,
    gridLineColor, fontColor, underLineColor, underLineBottomColor, trendLineColor, backgroundColor
  ]);

  return (
    <div className="tradingview-widget-container" style={{ width, height }}>
      <div ref={containerRef} style={{ width: "100%", height: "100%" }} />
    </div>
  );
}

export const SymbolOverview = memo(SymbolOverviewComponent);
