"use client";

import { useEffect, useRef, memo } from "react";

interface SymbolInfoProps {
  symbol?: string;
  width?: number | string;
  colorTheme?: "light" | "dark";
  isTransparent?: boolean;
  locale?: string;
}

function SymbolInfoComponent({
  symbol = "NASDAQ:AAPL",
  width = "100%",
  colorTheme = "light",
  isTransparent = true,
  locale = "en",
}: SymbolInfoProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    containerRef.current.innerHTML = "";

    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-symbol-info.js";
    script.async = true;
    script.innerHTML = JSON.stringify({
      symbol,
      width: "100%",
      colorTheme,
      isTransparent,
      locale,
    });

    containerRef.current.appendChild(script);

    return () => {
      if (containerRef.current) {
        containerRef.current.innerHTML = "";
      }
    };
  }, [symbol, colorTheme, isTransparent, locale]);

  return (
    <div className="tradingview-widget-container" style={{ width }}>
      <div ref={containerRef} style={{ width: "100%" }} />
    </div>
  );
}

export const SymbolInfo = memo(SymbolInfoComponent);
