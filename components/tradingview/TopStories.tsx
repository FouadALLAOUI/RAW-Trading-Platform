"use client";

import { useEffect, useRef, memo } from "react";

interface TopStoriesProps {
  width?: number | string;
  height?: number | string;
  colorTheme?: "light" | "dark";
  isTransparent?: boolean;
  feedMode?: "all_symbols" | "symbol";
  symbol?: string;
  locale?: string;
}

function TopStoriesComponent({
  width = "100%",
  height = 400,
  colorTheme = "light",
  isTransparent = true,
  feedMode = "all_symbols",
  symbol,
  locale = "en",
}: TopStoriesProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    containerRef.current.innerHTML = "";

    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-timeline.js";
    script.async = true;
    
    const config: Record<string, unknown> = {
      width: "100%",
      height: "100%",
      colorTheme,
      isTransparent,
      feedMode,
      locale,
      displayMode: "regular",
    };

    if (feedMode === "symbol" && symbol) {
      config.symbol = symbol;
    }

    script.innerHTML = JSON.stringify(config);

    containerRef.current.appendChild(script);

    return () => {
      if (containerRef.current) {
        containerRef.current.innerHTML = "";
      }
    };
  }, [colorTheme, isTransparent, feedMode, symbol, locale]);

  return (
    <div className="tradingview-widget-container" style={{ width, height }}>
      <div ref={containerRef} style={{ width: "100%", height: "100%" }} />
    </div>
  );
}

export const TopStories = memo(TopStoriesComponent);
